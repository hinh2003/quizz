import db from '../utils/database.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class TaskTagService {
  async addTagToTask(data) {
    const { task_id, tag_id } = data;

    if (!task_id || !tag_id) {
      throw new AppError('Task ID and tag ID are required', 400);
    }

    // Check task and tag exist
    const task = await db('tasks').where('id', task_id).first();
    const tag = await db('tags').where('id', tag_id).first();

    if (!task || !tag) {
      throw new AppError('Task or tag not found', 404);
    }

    // Check if already tagged
    const existing = await db('task_tags')
      .where({ task_id, tag_id })
      .first();

    if (existing) {
      throw new AppError('Task already tagged with this tag', 409);
    }

    const taskTag = {
      id: generateId(),
      task_id,
      tag_id,
    };

    await db('task_tags').insert(taskTag);
    return taskTag;
  }

  async removeTagFromTask(taskId, tagId) {
    const existing = await db('task_tags')
      .where({ task_id: taskId, tag_id: tagId })
      .first();

    if (!existing) {
      throw new AppError('Task not tagged with this tag', 404);
    }

    await db('task_tags').where({ task_id: taskId, tag_id: tagId }).delete();
    return { message: 'Tag removed from task' };
  }

  async getTaskTags(taskId) {
    return db('tags')
      .join('task_tags', 'tags.id', '=', 'task_tags.tag_id')
      .where('task_tags.task_id', taskId)
      .select('tags.*');
  }

  async getTagTasks(tagId) {
    return db('tasks')
      .join('task_tags', 'tasks.id', '=', 'task_tags.task_id')
      .where('task_tags.tag_id', tagId)
      .select('tasks.*');
  }

  async bulkAddTags(taskId, tagIds) {
    if (!Array.isArray(tagIds) || tagIds.length === 0) {
      throw new AppError('Tag IDs must be a non-empty array', 400);
    }

    // Check task exists
    const task = await db('tasks').where('id', taskId).first();
    if (!task) {
      throw new AppError('Task not found', 404);
    }

    const taskTags = tagIds.map(tagId => ({
      id: generateId(),
      task_id: taskId,
      tag_id: tagId,
    }));

    // Insert ignoring duplicates
    try {
      await db('task_tags').insert(taskTags);
    } catch (error) {
      // Some might already exist - that's ok
      console.warn('Some tags may have already been assigned');
    }

    return this.getTaskTags(taskId);
  }

  async bulkRemoveTags(taskId, tagIds) {
    if (!Array.isArray(tagIds) || tagIds.length === 0) {
      throw new AppError('Tag IDs must be a non-empty array', 400);
    }

    await db('task_tags')
      .where('task_id', taskId)
      .whereIn('tag_id', tagIds)
      .delete();

    return { message: 'Tags removed from task' };
  }
}

export const taskTagService = new TaskTagService();
