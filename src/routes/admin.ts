import express, { Request, Response, NextFunction } from 'express';
import { checkAdminAuth } from '../middlewares/auth';
import { body, param, validationResult } from 'express-validator';
import { createLogger } from '../utils/logger';
import { 
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getAllProjects,
  getProjectById,
  updateProjectStatus
} from '../controllers/adminController';

const router = express.Router();
const logger = createLogger('adminRoutes');

// Middleware to check admin authentication and authorization
router.use(checkAdminAuth);

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validate request
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin routes

// Get all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Get user by ID
router.get('/users/:id', [param('id').isUUID()], validateRequest, async (req: Request, res: Response) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    next(error);
  }
});

// Create a new user
router.post('/users', [
  body('name').isString(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], validateRequest, async (req: Request, res: Response) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

// Update a user
router.put('/users/:id', [
  param('id').isUUID(),
  body('name').optional().isString(),
  body('email').optional().isEmail()
], validateRequest, async (req: Request, res: Response) => {
  try {
    const user = await updateUser(req.params.id, req.body);
    res.json(user);
  } catch (error) {
    next(error);
  }
});

// Delete a user
router.delete('/users/:id', [param('id').isUUID()], validateRequest, async (req: Request, res: Response) => {
  try {
    await deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Get all projects
router.get('/projects', async (req: Request, res: Response) => {
  try {
    const projects = await getAllProjects();
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

// Get project by ID
router.get('/projects/:id', [param('id').isUUID()], validateRequest, async (req: Request, res: Response) => {
  try {
    const project = await getProjectById(req.params.id);
    res.json(project);
  } catch (error) {
    next(error);
  }
});

// Update project status
router.put('/projects/:id/status', [
  param('id').isUUID(),
  body('status').isIn(['active', 'completed', 'on-hold'])
], validateRequest, async (req: Request, res: Response) => {
  try {
    const project = await updateProjectStatus(req.params.id, req.body.status);
    res.json(project);
  } catch (error) {
    next(error);
  }
});

router.use(errorHandler);

export default router;
