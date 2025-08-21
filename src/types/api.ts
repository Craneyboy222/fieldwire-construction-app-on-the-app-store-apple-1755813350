/**
 * API response structure.
 */
export interface ApiResponse<T> {
  data: T;
  error?: string;
}

/**
 * Pagination parameters.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}