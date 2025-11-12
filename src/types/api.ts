export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AnalyticsOverview {
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  totalProjects: number;
  viewsThisMonth: number;
  likesThisMonth: number;
  commentsThisMonth: number;
  topProjects: {
    id: string;
    title: string;
    views: number;
    likes: number;
    comments: number;
  }[];
  recentActivity: {
    type: 'view' | 'like' | 'comment';
    projectId: string;
    projectTitle: string;
    timestamp: Date;
  }[];
}

export interface ProjectAnalytics {
  projectId: string;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  viewsByDate: {
    date: string;
    views: number;
  }[];
  viewsByReferer: {
    referer: string;
    views: number;
  }[];
  engagementRate: number;
}
