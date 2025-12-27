import crypto from 'crypto';
import db from '../utils/database.js';
import { AppError } from '../utils/errors.js';

/**
 * Hash password using SHA-256
 * TODO: Replace with bcrypt in production
 */
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

/**
 * Verify password against hash
 */
function verifyPassword(password, hash) {
  return hashPassword(password) === hash;
}

/**
 * Generate JWT token
 * TODO: Implement actual JWT generation
 */
function generateToken(userId) {
  const payload = {
    userId,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 86400 * 7, // 7 days
  };

  // TODO: Sign with secret key
  return Buffer.from(JSON.stringify(payload)).toString('base64');
}

/**
 * Register new user
 */
export async function register(email, password, name) {
  // Validate input
  if (!email || !password || !name) {
    throw new AppError('Email, password, and name are required', 400);
  }

  if (password.length < 6) {
    throw new AppError('Password must be at least 6 characters', 400);
  }

  // Check if user already exists
  const existingUser = await db('users').where({ email }).first();
  if (existingUser) {
    throw new AppError('Email already registered', 409);
  }

  // Hash password
  const passwordHash = hashPassword(password);

  // Create user
  const [user] = await db('users').insert({
    email,
    password_hash: passwordHash,
    name,
    created_at: new Date(),
    updated_at: new Date(),
  }).returning('*');

  // Generate token
  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  };
}

/**
 * Login user
 */
export async function login(email, password) {
  // Validate input
  if (!email || !password) {
    throw new AppError('Email and password are required', 400);
  }

  // Find user
  const user = await db('users').where({ email }).first();
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  // Verify password
  if (!verifyPassword(password, user.password_hash)) {
    throw new AppError('Invalid email or password', 401);
  }

  // Generate token
  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  };
}

/**
 * Verify token and return user
 * TODO: Implement actual JWT verification
 */
export async function verifyToken(token) {
  try {
    // TODO: Verify JWT signature
    const payload = JSON.parse(Buffer.from(token, 'base64').toString());

    // Check if token expired
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      throw new AppError('Token expired', 401);
    }

    // Get user from database
    const user = await db('users').where({ id: payload.userId }).first();
    if (!user) {
      throw new AppError('User not found', 401);
    }

    return user;
  } catch (error) {
    throw new AppError('Invalid token', 401);
  }
}

/**
 * Get current user from token
 */
export async function getCurrentUser(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Authorization header missing', 401);
  }

  const token = authHeader.substring(7);
  return verifyToken(token);
}
