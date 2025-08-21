import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

const corsOptions = {
  origin: ['https://example.com', 'https://another-allowed-origin.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;
