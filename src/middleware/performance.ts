/* Performance middleware */
import { Request, Response, NextFunction } from 'express';
import { cache } from '../services/cache';

export const cacheMiddleware = (duration: number) => async (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  const cachedResponse = await cache.get(key);

  if (cachedResponse) {
    res.send(cachedResponse);
  } else {
    res.sendResponse = res.send;
    res.send = (body: any) => {
      cache.set(key, body, duration);
      res.sendResponse(body);
    };
    next();
  }
};