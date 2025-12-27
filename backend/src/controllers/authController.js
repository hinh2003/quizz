import { register, login, getCurrentUser } from '../utils/auth.js';
import { AppError } from '../utils/errors.js';

/**
 * POST /auth/register
 * Register new user
 *
 * Request body:
 * {
 *   "email": "user@example.com",
 *   "password": "password123",
 *   "name": "John Doe"
 * }
 *
 * Response:
 * {
 *   "user": {
 *     "id": "uuid",
 *     "email": "user@example.com",
 *     "name": "John Doe"
 *   },
 *   "token": "base64_encoded_token"
 * }
 */
export async function registerUser(req, res, next) {
  try {
    const { email, password, name } = req.body;
    const result = await register(email, password, name);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /auth/login
 * Login user
 *
 * Request body:
 * {
 *   "email": "user@example.com",
 *   "password": "password123"
 * }
 *
 * Response:
 * {
 *   "user": {
 *     "id": "uuid",
 *     "email": "user@example.com",
 *     "name": "John Doe"
 *   },
 *   "token": "base64_encoded_token"
 * }
 */
export async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await login(email, password);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /auth/logout
 * Logout user
 */
export async function logoutUser(req, res) {
  // Token is managed client-side
  res.json({ message: 'Logged out successfully' });
}

/**
 * GET /auth/me
 * Get current user (requires authentication)
 */
export async function getCurrentUserInfo(req, res, next) {
  try {
    const user = await getCurrentUser(req);
    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
}
