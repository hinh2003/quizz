import { taskService } from '../services/taskService.js';
import { asyncHandler } from '../utils/errors.js';

export const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body);
  res.status(201).json(task);
});

export const getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTask(req.params.id);
  res.json(task);
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);
  res.json(task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await taskService.deleteTask(req.params.id);
  res.json({ message: 'Task deleted', task });
});

export const listTasksByCollection = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const filters = {
    isPublished: req.query.published ? req.query.published === 'true' : undefined,
    difficulty: req.query.difficulty,
  };
  const tasks = await taskService.listTasksByCollection(
    req.params.collectionId,
    filters,
    limit,
    offset
  );
  res.json(tasks);
});

export const getTaskWithDetails = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskWithDetails(req.params.id);
  res.json(task);
});
