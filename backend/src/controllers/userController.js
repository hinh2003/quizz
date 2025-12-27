import { userService } from '../services/userService.js';
import { asyncHandler } from '../utils/errors.js';

export const createUser = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);
  res.status(201).json(user);
});

export const getUser = asyncHandler(async (req, res) => {
  const user = await userService.getUser(req.params.id);
  res.json(user);
});

export const getUserByEmail = asyncHandler(async (req, res) => {
  const user = await userService.getUserByEmail(req.query.email);
  res.json(user);
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);
  res.json(user);
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await userService.deleteUser(req.params.id);
  res.json({ message: 'User deleted', user });
});

export const listUsers = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const offset = parseInt(req.query.offset) || 0;
  const users = await userService.listUsers(limit, offset);
  res.json(users);
});
