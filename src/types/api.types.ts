export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  total: number;
  limit: number;
  page: number;
  pages: number;
  data: T;
}
