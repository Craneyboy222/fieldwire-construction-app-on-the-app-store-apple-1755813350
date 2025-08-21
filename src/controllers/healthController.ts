import { Request, Response } from 'express';

export const getHealthStatus = (req: Request, res: Response) => {
  try {
    res.json({ status: 'OK', timestamp: new Date() });
  } catch (error) {
    console.error('Error fetching health status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};