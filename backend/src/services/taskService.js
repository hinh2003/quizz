import db from '../utils/database.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class TaskService {
  async createTask(data) {
    const { collection_id, title, description, difficulty, order_index, is_published } = data;

    if (!collection_id || !title) {
      throw new AppError('Collection ID and title are required', 400);
    }

    if (difficulty && !['easy', 'medium', 'hard'].includes(difficulty)) {
      throw new AppError('Invalid difficulty level', 400);
    }

    // Check collection exists
    const collection = await db('collections')
      .where('id', collection_id)
      .first();
    if (!collection) {
      throw new AppError('Collection not found', 404);
    }

    const task = {
      id: generateId(),
      collection_id,
      title,
      description: description || null,
      difficulty: difficulty || null,
      order_index: order_index || null,
      is_published: is_published || false,
    };

    await db('tasks').insert(task);
    return task;
  }

  async getTask(id) {
    const task = await db('tasks').where('id', id).first();

    if (!task) {
      throw new AppError('Task not found', 404);
    }

    return task;
  }

  async updateTask(id, data) {
    await this.getTask(id);

    const updateData = {};
    if (data.title) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.difficulty) {
      if (!['easy', 'medium', 'hard'].includes(data.difficulty)) {
        throw new AppError('Invalid difficulty level', 400);
      }
      updateData.difficulty = data.difficulty;
    }
    if (data.order_index !== undefined) updateData.order_index = data.order_index;
    if (data.is_published !== undefined) updateData.is_published = data.is_published;

    const [task] = await db('tasks')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return task;
  }

  async deleteTask(id) {
    const task = await this.getTask(id);
    await db('tasks').where('id', id).delete();
    return task;
  }

  async listTasksByCollection(collectionId, filters = {}, limit = 20, offset = 0) {
    let query = db('tasks').where('collection_id', collectionId);

    if (filters.isPublished !== undefined) {
      query = query.where('is_published', filters.isPublished);
    }

    if (filters.difficulty) {
      query = query.where('difficulty', filters.difficulty);
    }

    return query
      .limit(limit)
      .offset(offset)
      .orderBy('order_index', 'asc');
  }

  async getTaskWithDetails(id) {
    const task = await this.getTask(id);

    const questions = await db('task_questions')
      .where('task_id', id)
      .orderBy('order_index', 'asc');

    const questionIds = questions.map(q => q.id);
    let options = [];

    if (questionIds.length > 0) {
      options = await db('question_options')
        .whereIn('question_id', questionIds);
    }

    const solutions = await db('task_solution_parts')
      .where('task_id', id)
      .orderBy('order_index', 'asc');

    return {
      ...task,
      questions: questions.map(q => ({
        ...q,
        options: options.filter(opt => opt.question_id === q.id),
      })),
      solutions,
    };
  }
}

export const taskService = new TaskService();
