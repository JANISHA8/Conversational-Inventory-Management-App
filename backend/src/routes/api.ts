import express from 'express';
import { generateToken } from '../controllers/agoraTokenController';
import { login, signup } from '../controllers/authController';
import { getAiInsights, getSupplierInfo } from '../controllers/recommendationsController';

const router = express.Router();

// Auth Routes
router.post('/auth/login', login);
router.post('/auth/signup', signup);

// Agora Token Route
router.get('/agora/token', generateToken);

// Data Routes
router.get('/insights', getAiInsights);
router.get('/supplier/:itemId', getSupplierInfo);

export default router;