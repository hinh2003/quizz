import { UserRepository } from '../repositories/index.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

const userRepo = new UserRepository();

export class UserService {
  async createUser(data) {
    const { email, name, password_hash, role } = data;

    if (!email || !name || !password_hash) {
      throw new AppError('Email, name, and password are required', 400);
    }

    const existingUser = await userRepo.findByEmail(email);
    if (existingUser) {
      throw new AppError('User with this email already exists', 409);
    }

    if (role && !['user', 'reviewer', 'admin'].includes(role)) {
      throw new AppError('Invalid role', 400);
    }

    return userRepo.create({
      id: generateId(),
      email,
      name,
      password_hash,
      role: role || 'user',
      is_active: true,
    });
  }

  async getUser(id) {
    const user = await userRepo.findById(id);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return user;
  }

  async getUserByEmail(email) {
    const user = await userRepo.findByEmail(email);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return user;
  }

  async updateUser(id, data) {
    await this.getUser(id);

    const updateData = {};
    if (data.name) updateData.name = data.name;
    if (data.email) updateData.email = data.email;
    if (data.role) {
      if (!['user', 'reviewer', 'admin'].includes(data.role)) {
        throw new AppError('Invalid role', 400);
      }
      updateData.role = data.role;
    }
    if (data.is_active !== undefined) updateData.is_active = data.is_active;

    return userRepo.update(id, updateData);
  }

  async deleteUser(id) {
    const user = await this.getUser(id);
    await userRepo.delete(id);
    return user;
  }

  async listUsers(limit = 10, offset = 0) {
    return userRepo.list(limit, offset);
  }
}

export const userService = new UserService();
