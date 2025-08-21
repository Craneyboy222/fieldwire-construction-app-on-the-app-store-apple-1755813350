/**
 * Login request payload.
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Register request payload.
 */
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

/**
 * Authentication response.
 */
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}