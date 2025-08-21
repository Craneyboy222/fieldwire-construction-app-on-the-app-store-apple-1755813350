import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { Client } from 'pg';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { logError } from '../middleware/logMiddleware';

const router = express.Router();
const db = new Client();

// Connect to PostgreSQL database
(async () => {
  try {
    await db.connect();
    console.log('Connected to PostgreSQL database');
  } catch (error) {
    console.error('Database connection error:', error);
  }
})();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logError(err);
  res.status(500).json({ error: 'An unexpected error occurred' });
};

// Validate request
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new project
router.post(
  '/projects',
  authenticate,
  authorize(['admin', 'manager']),
  body('name').isString().withMessage('Name must be a string'),
  body('description').isString().withMessage('Description must be a string'),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    const { name, description, start_date, end_date, status } = req.body;
    try {
      const result = await db.query(
        'INSERT INTO Projects (name, description, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, description, start_date, end_date, status]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

// Retrieve list of projects
router.get('/projects', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await db.query('SELECT * FROM Projects');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// Retrieve a specific project
router.get(
  '/projects/:id',
  authenticate,
  param('id').isNumeric().withMessage('ID must be a number'),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    try {
      const result = await db.query('SELECT * FROM Projects WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

// Update a specific project
router.put(
  '/projects/:id',
  authenticate,
  authorize(['admin', 'manager']),
  param('id').isNumeric().withMessage('ID must be a number'),
  body('name').optional().isString().withMessage('Name must be a string'),
  body('description').optional().isString().withMessage('Description must be a string'),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { name, description, start_date, end_date, status } = req.body;
    try {
      const result = await db.query(
        'UPDATE Projects SET name = COALESCE($1, name), description = COALESCE($2, description), start_date = COALESCE($3, start_date), end_date = COALESCE($4, end_date), status = COALESCE($5, status) WHERE id = $6 RETURNING *',
        [name, description, start_date, end_date, status, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

// Delete a specific project
router.delete(
  '/projects/:id',
  authenticate,
  authorize(['admin']),
  param('id').isNumeric().withMessage('ID must be a number'),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    try {
      const result = await db.query('DELETE FROM Projects WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json({ message: 'Project deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
);

router.use(errorHandler);

export default router;
