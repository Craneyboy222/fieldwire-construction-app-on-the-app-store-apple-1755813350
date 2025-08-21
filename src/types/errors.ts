/**
 * Base error structure.
 */
export interface Error {
  message: string;
  code?: string;
}

/**
 * API error structure.
 */
export interface ApiError extends Error {
  status: number;
  details?: string;
}