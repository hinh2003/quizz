import db from '../utils/database.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class QuestionOptionService {
  async createOption(data) {
    const { question_id, label, is_correct, order_index } = data;

    if (!question_id || !label || order_index === undefined) {
      throw new AppError('Question ID, label, and order_index are required', 400);
    }

    // Check question exists
    const question = await db('task_questions').where('id', question_id).first();
    if (!question) {
      throw new AppError('Question not found', 404);
    }

    const option = {
      id: generateId(),
      question_id,
      label,
      is_correct: is_correct || false,
      order_index,
    };

    await db('question_options').insert(option);
    return option;
  }

  async getOption(id) {
    const option = await db('question_options').where('id', id).first();

    if (!option) {
      throw new AppError('Question option not found', 404);
    }

    return option;
  }

  async updateOption(id, data) {
    await this.getOption(id);

    const updateData = {};
    if (data.label) updateData.label = data.label;
    if (data.is_correct !== undefined) updateData.is_correct = data.is_correct;
    if (data.order_index !== undefined) updateData.order_index = data.order_index;

    const [option] = await db('question_options')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return option;
  }

  async deleteOption(id) {
    const option = await this.getOption(id);
    await db('question_options').where('id', id).delete();
    return option;
  }

  async listOptionsByQuestion(questionId, limit = 50, offset = 0) {
    return db('question_options')
      .where('question_id', questionId)
      .limit(limit)
      .offset(offset)
      .orderBy('order_index', 'asc');
  }

  async getCorrectOptions(questionId) {
    return db('question_options')
      .where({ question_id: questionId, is_correct: true })
      .orderBy('order_index', 'asc');
  }
}

export const questionOptionService = new QuestionOptionService();
