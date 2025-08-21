import { Router } from 'express';
import apiRoutes from './api';

const router = Router();

// Main API Route
router.use('/api', apiRoutes);

export default router;