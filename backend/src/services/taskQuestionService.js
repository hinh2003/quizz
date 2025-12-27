import db from '../utils/database.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class TaskQuestionService {
  async createQuestion(data) {
    const { task_id, type, prompt, metadata, order_index } = data;

    if (!task_id || !type || !prompt || order_index === undefined) {
      throw new AppError('Task ID, type, prompt, and order_index are required', 400);
    }

    if (!['mcq', 'free_response', 'coding'].includes(type)) {
      throw new AppError('Invalid question type', 400);
    }

    // Check task exists
    const task = await db('tasks').where('id', task_id).first();
    if (!task) {
      throw new AppError('Task not found', 404);
    }

    const question = {
      id: generateId(),
      task_id,
      type,
      prompt,
      metadata: metadata || null,
      order_index,
    };

    await db('task_questions').insert(question);
    return question;
  }

  async getQuestion(id) {
    const question = await db('task_questions').where('id', id).first();

    if (!question) {
      throw new AppError('Question not found', 404);
    }

    return question;
  }

  async updateQuestion(id, data) {
    await this.getQuestion(id);

    const updateData = {};
    if (data.type) {
      if (!['mcq', 'free_response', 'coding'].includes(data.type)) {
        throw new AppError('Invalid question type', 400);
      }
      updateData.type = data.type;
    }
    if (data.prompt) updateData.prompt = data.prompt;
    if (data.metadata !== undefined) updateData.metadata = data.metadata;
    if (data.order_index !== undefined) updateData.order_index = data.order_index;

    const [question] = await db('task_questions')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return question;
  }

  async deleteQuestion(id) {
    const question = await this.getQuestion(id);
    await db('task_questions').where('id', id).delete();
    return question;
  }

  async listQuestionsByTask(taskId, limit = 50, offset = 0) {
    return db('task_questions')
      .where('task_id', taskId)
      .limit(limit)
      .offset(offset)
      .orderBy('order_index', 'asc');
  }

  async getQuestionWithOptions(id) {
    const question = await this.getQuestion(id);

    const options = await db('question_options')
      .where('question_id', id)
      .orderBy('order_index', 'asc');

    return {
      ...question,
      options,
    };
  }
}

export const taskQuestionService = new TaskQuestionService();
