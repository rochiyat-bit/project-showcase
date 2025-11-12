export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'Project Showcase',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  description: 'A platform for developers to showcase their projects',

  pagination: {
    defaultLimit: 12,
    maxLimit: 100,
  },

  upload: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxImages: 10,
  },

  project: {
    minTitleLength: 3,
    maxTitleLength: 100,
    minDescriptionLength: 50,
    maxDescriptionLength: 50000,
    maxTags: 10,
  },

  comment: {
    minLength: 1,
    maxLength: 1000,
  },
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'most_viewed', label: 'Most Viewed' },
  { value: 'most_liked', label: 'Most Liked' },
] as const;

export const PROJECT_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
} as const;

export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
} as const;
