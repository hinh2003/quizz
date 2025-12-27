import express from 'express';
import { registerUser, loginUser, logoutUser, getCurrentUserInfo } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * POST /api/auth/register
 * Register new user
 */
router.post('/register', registerUser);

/**
 * POST /api/auth/login
 * Login user
 */
router.post('/login', loginUser);

/**
 * POST /api/auth/logout
 * Logout user (client-side token removal)
 */
router.post('/logout', logoutUser);

/**
 * GET /api/auth/me
 * Get current authenticated user
 * Requires: Bearer token in Authorization header
 */
router.get('/me', authenticate, getCurrentUserInfo);

export default router;
