import { z } from 'zod';

export const projectSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(500, 'Short description must be at most 500 characters'),
  description: z
    .string()
    .min(50, 'Description must be at least 50 characters')
    .max(50000, 'Description is too long'),
  thumbnail: z.string().url('Invalid thumbnail URL'),
  liveUrl: z.string().url('Invalid live URL').optional().or(z.literal('')),
  githubUrl: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  videoUrl: z.string().url('Invalid video URL').optional().or(z.literal('')),
  categoryId: z.string().uuid('Invalid category ID'),
  techStack: z
    .array(z.string())
    .min(1, 'At least one technology is required')
    .max(20, 'Too many technologies'),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed').optional(),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  images: z
    .array(
      z.object({
        url: z.string().url('Invalid image URL'),
        caption: z.string().max(200).optional(),
        order: z.number().int().min(0).optional(),
      })
    )
    .max(10, 'Maximum 10 images allowed')
    .optional(),
});

export const updateProjectSchema = projectSchema.partial().extend({
  id: z.string().uuid('Invalid project ID'),
});

export const projectFiltersSchema = z.object({
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  userId: z.string().uuid().optional(),
  status: z.enum(['draft', 'published', 'archived']).optional(),
  featured: z.boolean().optional(),
  search: z.string().optional(),
  sort: z.enum(['newest', 'oldest', 'most_viewed', 'most_liked']).optional(),
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectFiltersInput = z.infer<typeof projectFiltersSchema>;
