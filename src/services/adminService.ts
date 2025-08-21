import { Request, Response, NextFunction } from 'express';
import { Users } from '../models/users';
import { Projects } from '../models/projects';

export class AdminService {
  static async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await Users.findAll();
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).send('Internal Server Error');
    }
  }

  static async getAllProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const projects = await Projects.findAll();
      res.json(projects);
    } catch (error) {
      console.error('Error fetching projects:', error);
      res.status(500).send('Internal Server Error');
    }
  }

  static async updateUserRole(req: Request, res: Response, next: NextFunction) {
    const { userId, newRole } = req.body;
    try {
      await Users.update({ role: newRole }, { where: { id: userId } });
      res.send('User role updated successfully');
    } catch (error) {
      console.error('Error updating user role:', error);
      res.status(500).send('Internal Server Error');
    }
  }
}
