import express from 'express';
import apiRoutes from './api';

const router = express.Router();

// All API routes will be prefixed with /api
router.use('/api', apiRoutes);

// Health check route
router.get('/', (req, res) => {
  res.status(200).json({ status: 'Backend is running' });
});

export default router;