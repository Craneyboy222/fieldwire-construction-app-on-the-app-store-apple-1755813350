import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).send({ error: 'No token provided.' });

  jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
    if (err) return res.status(500).send({ error: 'Failed to authenticate token.' });
    req.user = decoded;
    next();
  });
};

export default authMiddleware;