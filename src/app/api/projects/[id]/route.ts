import { NextRequest, NextResponse } from 'next/server';
import { Op } from 'sequelize';
import { Project, User, Category, Tag, ProjectTag, ProjectImage, Comment } from '@/src/lib/db/models';
import { projectSchema } from '@/src/lib/validations/projectSchema';
import { handleError, AppError } from '@/src/lib/utils/errorHandler';
import { requireAuth, getCurrentUser } from '@/src/lib/auth/session';
import { slugify, generateUniqueSlug } from '@/src/lib/utils/slugify';

// GET /api/projects/[id] - Get a single project
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentUser = await getCurrentUser();

    const project = await Project.findOne({
      where: {
        [Op.or]: [{ id: params.id }, { slug: params.id }],
      },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'fullName', 'avatar', 'bio'],
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug', 'icon', 'color'],
        },
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'slug'],
          through: { attributes: [] },
        },
        {
          model: ProjectImage,
          as: 'images',
          attributes: ['id', 'url', 'caption', 'order'],
          order: [['order', 'ASC']],
        },
      ],
    });

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    // Check if user has permission to view draft projects
    if (
      project.status === 'draft' &&
      (!currentUser || (currentUser as any).id !== project.userId)
    ) {
      throw new AppError('Project not found', 404);
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    return handleError(error);
  }
}

// PUT /api/projects/[id] - Update a project
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth();
    const body = await request.json();

    const project = await Project.findByPk(params.id);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    // Check ownership
    if (project.userId !== (user as any).id && (user as any).role !== 'admin') {
      throw new AppError('You do not have permission to update this project', 403);
    }

    // Validate input
    const validatedData = projectSchema.partial().parse(body);

    // Update slug if title changed
    let slug = project.slug;
    if (validatedData.title && validatedData.title !== project.title) {
      const baseSlug = slugify(validatedData.title);
      const existingSlugs = (
        await Project.findAll({
          where: {
            slug: { [Op.like]: `${baseSlug}%` },
            id: { [Op.ne]: project.id },
          },
          attributes: ['slug'],
        })
      ).map((p) => p.slug);

      slug = generateUniqueSlug(baseSlug, existingSlugs);
    }

    // Update project
    await project.update({
      ...validatedData,
      slug,
      publishedAt:
        validatedData.status === 'published' && !project.publishedAt
          ? new Date()
          : project.publishedAt,
    });

    // Update category count if category changed
    if (validatedData.categoryId && validatedData.categoryId !== project.categoryId) {
      await Category.decrement('projectCount', { where: { id: project.categoryId } });
      await Category.increment('projectCount', { where: { id: validatedData.categoryId } });
    }

    // Handle tags update
    if (validatedData.tags) {
      // Remove existing tags
      const existingProjectTags = await ProjectTag.findAll({
        where: { projectId: project.id },
      });

      for (const pt of existingProjectTags) {
        await Tag.decrement('usageCount', { where: { id: pt.tagId } });
        await pt.destroy();
      }

      // Add new tags
      for (const tagName of validatedData.tags) {
        const tagSlug = slugify(tagName);
        const [tag] = await Tag.findOrCreate({
          where: { slug: tagSlug },
          defaults: { name: tagName, slug: tagSlug },
        });

        await ProjectTag.create({
          projectId: project.id,
          tagId: tag.id,
        });

        await tag.increment('usageCount');
      }
    }

    // Handle images update
    if (validatedData.images) {
      // Remove existing images
      await ProjectImage.destroy({ where: { projectId: project.id } });

      // Add new images
      for (const [index, image] of validatedData.images.entries()) {
        await ProjectImage.create({
          projectId: project.id,
          url: image.url,
          caption: image.caption,
          order: image.order ?? index,
        });
      }
    }

    // Fetch updated project
    const updatedProject = await Project.findByPk(project.id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'fullName', 'avatar'],
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug', 'icon', 'color'],
        },
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'slug'],
          through: { attributes: [] },
        },
        {
          model: ProjectImage,
          as: 'images',
          attributes: ['id', 'url', 'caption', 'order'],
        },
      ],
    });

    return NextResponse.json({
      success: true,
      message: 'Project updated successfully',
      data: updatedProject,
    });
  } catch (error) {
    return handleError(error);
  }
}

// DELETE /api/projects/[id] - Delete a project
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth();

    const project = await Project.findByPk(params.id);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    // Check ownership
    if (project.userId !== (user as any).id && (user as any).role !== 'admin') {
      throw new AppError('You do not have permission to delete this project', 403);
    }

    // Decrement category project count
    await Category.decrement('projectCount', { where: { id: project.categoryId } });

    // Decrement tag usage counts
    const projectTags = await ProjectTag.findAll({ where: { projectId: project.id } });
    for (const pt of projectTags) {
      await Tag.decrement('usageCount', { where: { id: pt.tagId } });
    }

    // Delete project (cascading deletes will handle related records)
    await project.destroy();

    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    return handleError(error);
  }
}
