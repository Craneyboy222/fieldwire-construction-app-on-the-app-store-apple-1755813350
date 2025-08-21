import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import session from 'express-session';
import morgan from 'morgan';

// Security Headers
const app = express();
app.use(helmet());

// CORS Configuration
app.use(cors({
  origin: 'https://yourapp.com',
  optionsSuccessStatus: 200
}));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Password Hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Session Management
app.use(session({
  secret: 'yourSecretKey',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true, maxAge: 60000 } // 1 minute session timeout
}));

// Audit Logging
app.use(morgan('combined', {
  stream: {
    write: (message: string) => {
      // Here you would write to an audit log
      console.log(message);
    }
  }
}));

// Input Validation and Sanitization
export const validateInput = [
  body('email').isEmail().withMessage('Must be a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Security Middleware
export const securityMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Additional security checks can be added here
  next();
};
