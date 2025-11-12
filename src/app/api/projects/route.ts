import { NextRequest, NextResponse } from 'next/server';
import { Op } from 'sequelize';
import { Project, User, Category, Tag, ProjectTag, ProjectImage } from '@/src/lib/db/models';
import { projectSchema } from '@/src/lib/validations/projectSchema';
import { handleError } from '@/src/lib/utils/errorHandler';
import { requireAuth } from '@/src/lib/auth/session';
import { slugify, generateUniqueSlug } from '@/src/lib/utils/slugify';

// GET /api/projects - List projects with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '12'), 100);
    const category = searchParams.get('category');
    const userId = searchParams.get('userId');
    const status = searchParams.get('status') || 'published';
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'newest';

    const offset = (page - 1) * limit;

    // Build where clause
    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (featured !== null && featured !== undefined) {
      where.featured = featured === 'true';
    }

    if (userId) {
      where.userId = userId;
    }

    if (category) {
      const categoryRecord = await Category.findOne({ where: { slug: category } });
      if (categoryRecord) {
        where.categoryId = categoryRecord.id;
      }
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { shortDescription: { [Op.like]: `%${search}%` } },
      ];
    }

    // Build order clause
    let order: any = [];
    switch (sort) {
      case 'oldest':
        order = [['createdAt', 'ASC']];
        break;
      case 'most_viewed':
        order = [['viewCount', 'DESC']];
        break;
      case 'most_liked':
        order = [['likeCount', 'DESC']];
        break;
      case 'newest':
      default:
        order = [['createdAt', 'DESC']];
    }

    // Fetch projects
    const { count, rows: projects } = await Project.findAndCountAll({
      where,
      limit,
      offset,
      order,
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
      ],
    });

    return NextResponse.json({
      success: true,
      data: projects,
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    return handleError(error);
  }
}

// POST /api/projects - Create a new project
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth();
    const body = await request.json();

    // Validate input
    const validatedData = projectSchema.parse(body);

    // Generate slug
    const baseSlug = slugify(validatedData.title);
    const existingSlugs = (
      await Project.findAll({
        where: { slug: { [Op.like]: `${baseSlug}%` } },
        attributes: ['slug'],
      })
    ).map((p) => p.slug);

    const slug = generateUniqueSlug(baseSlug, existingSlugs);

    // Create project
    const project = await Project.create({
      userId: (user as any).id,
      title: validatedData.title,
      slug,
      shortDescription: validatedData.shortDescription,
      description: validatedData.description,
      thumbnail: validatedData.thumbnail,
      liveUrl: validatedData.liveUrl,
      githubUrl: validatedData.githubUrl,
      videoUrl: validatedData.videoUrl,
      categoryId: validatedData.categoryId,
      techStack: validatedData.techStack,
      status: validatedData.status,
      publishedAt: validatedData.status === 'published' ? new Date() : null,
    });

    // Handle tags
    if (validatedData.tags && validatedData.tags.length > 0) {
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

        // Increment tag usage count
        await tag.increment('usageCount');
      }
    }

    // Handle images
    if (validatedData.images && validatedData.images.length > 0) {
      for (const [index, image] of validatedData.images.entries()) {
        await ProjectImage.create({
          projectId: project.id,
          url: image.url,
          caption: image.caption,
          order: image.order ?? index,
        });
      }
    }

    // Increment category project count
    await Category.increment('projectCount', {
      where: { id: validatedData.categoryId },
    });

    // Fetch the created project with relations
    const createdProject = await Project.findByPk(project.id, {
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

    return NextResponse.json(
      {
        success: true,
        message: 'Project created successfully',
        data: createdProject,
      },
      { status: 201 }
    );
  } catch (error) {
    return handleError(error);
  }
}
