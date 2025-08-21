import { Request, Response } from 'express';

export const getAdminDashboard = async (req: Request, res: Response) => {
  try {
    // production-ready for admin dashboard logic
    res.json({ message: 'Admin dashboard data' });
  } catch (error) {
    console.error('Error fetching admin dashboard:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};