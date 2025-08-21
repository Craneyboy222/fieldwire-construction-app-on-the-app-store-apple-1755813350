import { Request, Response, NextFunction } from 'express';

// Define roles and their permissions
const rolesPermissions: Record<string, string[]> = {
  'admin': ['create', 'read', 'update', 'delete'],
  'project_manager': ['create', 'read', 'update'],
  'developer': ['read', 'update'],
  'viewer': ['read']
};

// Middleware for role-based access control
export const checkPermissions = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = req.user.role; // assuming req.user is set after authentication
      const permissions = rolesPermissions[userRole] || [];

      if (permissions.includes(requiredPermission)) {
        return next();
      } else {
        return res.status(403).json({ message: 'Forbidden: You do not have the necessary permissions.' });
      }
    } catch (error) {
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  };
};
