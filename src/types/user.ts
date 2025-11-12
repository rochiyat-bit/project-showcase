export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  fullName: string;
  bio?: string;
  avatar?: string;
  portfolio?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  role: 'user' | 'admin';
  isEmailVerified: boolean;
  emailVerificationToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicUser {
  id: string;
  username: string;
  fullName: string;
  bio?: string;
  avatar?: string;
  portfolio?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  createdAt: Date;
}

export interface UserWithStats extends PublicUser {
  projectCount: number;
  totalViews: number;
  totalLikes: number;
}
