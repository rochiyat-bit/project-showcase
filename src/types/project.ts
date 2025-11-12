import { PublicUser } from './user';

export interface Project {
  id: string;
  userId: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  categoryId: string;
  techStack: string[];
  viewCount: number;
  likeCount: number;
  commentCount: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectWithRelations extends Project {
  user: PublicUser;
  category: Category;
  tags: Tag[];
  images: ProjectImage[];
  isLiked?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  projectCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  usageCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectImage {
  id: string;
  projectId: string;
  url: string;
  caption?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  projectId: string;
  userId: string;
  parentId?: string;
  content: string;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: PublicUser;
  replies?: Comment[];
}

export interface Like {
  id: string;
  projectId: string;
  userId: string;
  createdAt: Date;
}

export interface View {
  id: string;
  projectId: string;
  userId?: string;
  ipAddress: string;
  userAgent: string;
  referer?: string;
  viewDate: Date;
  createdAt: Date;
}

export interface ProjectFilters {
  category?: string;
  tags?: string[];
  userId?: string;
  status?: 'draft' | 'published' | 'archived';
  featured?: boolean;
  search?: string;
  sort?: 'newest' | 'oldest' | 'most_viewed' | 'most_liked';
  page?: number;
  limit?: number;
}
