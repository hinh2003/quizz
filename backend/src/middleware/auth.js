import { getCurrentUser } from '../utils/auth.js';
import { AppError } from '../utils/errors.js';

/**
 * Authentication middleware
 * Verifies JWT token and attaches user to request
 */
export async function authenticate(req, res, next) {
  try {
    const user = await getCurrentUser(req);
    req.user = user;
    next();
  } catch (error) {
    res.status(error.statusCode || 401).json({ error: error.message });
  }
}

/**
 * Optional authentication middleware
 * Doesn't fail if no token provided, but adds user if available
 */
export async function optionalAuth(req, res, next) {
  try {
    const user = await getCurrentUser(req);
    req.user = user;
  } catch (error) {
    // Continue without user if token is invalid
  }
  next();
}

/**
 * Role-based authorization middleware
 * TODO: Implement role checking after adding role column to users table
 */
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // TODO: Check user role
    // if (!allowedRoles.includes(req.user.role)) {
    //   return res.status(403).json({ error: 'Insufficient permissions' });
    // }

    next();
  };
}

/**
 * Organization membership middleware
 * Ensures user belongs to organization
 */
export async function requireOrgMembership(req, res, next) {
  try {
    if (!req.user) {
      throw new AppError('User not authenticated', 401);
    }

    const orgId = req.params.orgId || req.body.orgId;
    if (!orgId) {
      throw new AppError('Organization ID required', 400);
    }

    // Check if user is member of organization
    const membership = await req.app.locals.db('org_members')
      .where({
        org_id: orgId,
        user_id: req.user.id,
      })
      .first();

    if (!membership) {
      throw new AppError('Not a member of this organization', 403);
    }

    req.orgMembership = membership;
    next();
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message });
  }
}
