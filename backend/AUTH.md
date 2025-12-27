# Authentication System

Backend authentication middleware for LotusQuizz platform.

## Overview

The authentication system provides:
- User registration with email validation
- User login with JWT-style tokens
- Protected routes requiring authentication
- Role-based authorization (extensible)
- Organization membership verification

## Files

### Core Authentication
- `src/utils/auth.js` - Core authentication logic (register, login, token verification)
- `src/middleware/auth.js` - Express middleware for protecting routes
- `src/controllers/authController.js` - Request handlers for auth endpoints
- `src/routes/auth.js` - Auth route definitions

## API Endpoints

### Register User
```
POST /api/auth/register

Request:
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}

Response (201):
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "token": "base64_encoded_token"
}
```

### Login User
```
POST /api/auth/login

Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "token": "base64_encoded_token"
}
```

### Get Current User
```
GET /api/auth/me

Headers:
Authorization: Bearer <token>

Response (200):
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

### Logout User
```
POST /api/auth/logout

Response (200):
{
  "message": "Logged out successfully"
}
```

## Middleware Usage

### Require Authentication
```javascript
import { authenticate } from '../middleware/auth.js';

router.get('/protected-route', authenticate, (req, res) => {
  // req.user contains authenticated user
  console.log(req.user.id);
});
```

### Optional Authentication
```javascript
import { optionalAuth } from '../middleware/auth.js';

router.get('/public-route', optionalAuth, (req, res) => {
  // req.user may or may not exist
  if (req.user) {
    console.log('User logged in:', req.user.id);
  }
});
```

### Role-Based Authorization
```javascript
import { authorize } from '../middleware/auth.js';

router.post('/admin-only', authenticate, authorize('admin'), (req, res) => {
  // Only admins can access
});
```

### Organization Membership
```javascript
import { requireOrgMembership } from '../middleware/auth.js';

router.get('/orgs/:orgId/data', authenticate, requireOrgMembership, (req, res) => {
  // User must be member of organization
});
```

## Token Format

Currently using Base64-encoded JSON format (development):
```
Header: Bearer <base64_encoded_payload>
Payload: {
  "userId": "uuid",
  "iat": 1234567890,
  "exp": 1234654290
}
```

## Security Considerations

### TODO in Production:

1. **JWT Implementation**
   - Use `jsonwebtoken` package instead of Base64
   - Sign tokens with secret key
   - Implement proper token verification
   - Add refresh token mechanism

2. **Password Hashing**
   - Replace SHA-256 with bcrypt
   - Use appropriate salt rounds (10-12)
   - Hash passwords during registration

3. **Additional Security**
   - Add HTTPS requirement
   - Implement rate limiting on auth endpoints
   - Add email verification
   - Add password reset flow
   - Implement session timeout
   - Add CSRF protection

## Implementation Notes

### Password Hashing
- Current: SHA-256 (development only)
- Production: Use bcrypt with salt rounds 10-12
  ```bash
  npm install bcryptjs
  ```

### JWT Tokens
- Current: Base64-encoded JSON
- Production: Signed JWT tokens
  ```bash
  npm install jsonwebtoken
  ```

### Email Validation
- Current: Basic existence check
- Production: Add email verification with confirmation link

## Error Responses

```javascript
// 400 Bad Request - Missing fields
{
  "error": "Email, password, and name are required"
}

// 409 Conflict - Email already exists
{
  "error": "Email already registered"
}

// 401 Unauthorized - Invalid credentials
{
  "error": "Invalid email or password"
}

// 401 Unauthorized - Invalid/expired token
{
  "error": "Invalid token"
}

// 403 Forbidden - Insufficient permissions
{
  "error": "Insufficient permissions"
}
```

## Database Schema

Users table (already created):
```sql
- id (UUID, primary key)
- email (VARCHAR, unique, indexed)
- name (VARCHAR)
- password_hash (VARCHAR)
- role (VARCHAR) - user, reviewer, admin
- is_active (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Testing

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Get Current User
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <token_from_login>"
```

## Next Steps

1. Install JWT library: `npm install jsonwebtoken`
2. Install bcrypt: `npm install bcryptjs`
3. Implement actual JWT signing/verification
4. Implement proper password hashing
5. Add email verification
6. Add password reset flow
7. Add 2FA support (optional)
