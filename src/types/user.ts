/**
 * User roles in the system.
 */
export type UserRole = 'admin' | 'project_manager' | 'developer' | 'guest';

/**
 * User entity.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}