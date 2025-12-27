import { taskTagService } from '../services/taskTagService.js';
import { asyncHandler } from '../utils/errors.js';

export const addTagToTask = asyncHandler(async (req, res) => {
  const taskTag = await taskTagService.addTagToTask(req.body);
  res.status(201).json(taskTag);
});

export const removeTagFromTask = asyncHandler(async (req, res) => {
  const result = await taskTagService.removeTagFromTask(
    req.params.taskId,
    req.params.tagId
  );
  res.json(result);
});

export const getTaskTags = asyncHandler(async (req, res) => {
  const { task_id } = req.query;
  if (!task_id) {
    throw new Error('task_id query parameter is required');
  }
  const tags = await taskTagService.getTaskTags(task_id);
  res.json(tags);
});

export const getTagTasks = asyncHandler(async (req, res) => {
  const { tag_id } = req.query;
  if (!tag_id) {
    throw new Error('tag_id query parameter is required');
  }
  const tasks = await taskTagService.getTagTasks(tag_id);
  res.json(tasks);
});

export const bulkAddTags = asyncHandler(async (req, res) => {
  const { task_id, tag_ids } = req.body;
  if (!task_id || !tag_ids) {
    throw new Error('task_id and tag_ids are required');
  }
  const tags = await taskTagService.bulkAddTags(task_id, tag_ids);
  res.status(201).json(tags);
});

export const bulkRemoveTags = asyncHandler(async (req, res) => {
  const { task_id, tag_ids } = req.body;
  if (!task_id || !tag_ids) {
    throw new Error('task_id and tag_ids are required');
  }
  const result = await taskTagService.bulkRemoveTags(task_id, tag_ids);
  res.json(result);
});
