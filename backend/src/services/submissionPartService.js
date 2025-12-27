import db from '../utils/database.js';
import { AppError } from '../utils/errors.js';
import { generateId } from '../utils/helpers.js';

export class SubmissionPartService {
  async createPart(data) {
    const {
      submission_id,
      question_id,
      type,
      content,
      metadata,
    } = data;

    if (!submission_id || !question_id || !type || !content) {
      throw new AppError('Required fields missing', 400);
    }

    const validTypes = ['idea', 'code', 'explanation'];
    if (!validTypes.includes(type)) {
      throw new AppError(
        `Invalid type. Must be one of: ${validTypes.join(', ')}`,
        400
      );
    }

    // Verify submission and question exist
    const submission = await db('submissions')
      .where('id', submission_id)
      .first();
    if (!submission) {
      throw new AppError('Submission not found', 404);
    }

    const question = await db('task_questions')
      .where('id', question_id)
      .first();
    if (!question) {
      throw new AppError('Question not found', 404);
    }

    const id = generateId();
    const part = await db('submission_parts')
      .insert({
        id,
        submission_id,
        question_id,
        type,
        content,
        metadata: metadata || null,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning('*');

    return part[0];
  }

  async getPart(id) {
    const part = await db('submission_parts')
      .where('id', id)
      .first();

    if (!part) {
      throw new AppError('Submission part not found', 404);
    }

    return part;
  }

  async updatePart(id, updateData) {
    const part = await this.getPart(id);

    const {
      type,
      content,
      metadata,
    } = updateData;

    if (type) {
      const validTypes = ['idea', 'code', 'explanation'];
      if (!validTypes.includes(type)) {
        throw new AppError(
          `Invalid type. Must be one of: ${validTypes.join(', ')}`,
          400
        );
      }
    }

    const updated = await db('submission_parts')
      .where('id', id)
      .update({
        type: type || part.type,
        content: content || part.content,
        metadata: metadata !== undefined ? metadata : part.metadata,
        updated_at: new Date(),
      })
      .returning('*');

    return updated[0];
  }

  async deletePart(id) {
    const part = await this.getPart(id);
    await db('submission_parts').where('id', id).delete();
    return part;
  }

  async listPartsBySubmission(submissionId, limit = 50, offset = 0) {
    // Verify submission exists
    const submission = await db('submissions')
      .where('id', submissionId)
      .first();
    if (!submission) {
      throw new AppError('Submission not found', 404);
    }

    return db('submission_parts')
      .where('submission_id', submissionId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'asc');
  }

  async listPartsByQuestion(questionId, submissionId, limit = 50, offset = 0) {
    const part = await db('submission_parts')
      .where({
        submission_id: submissionId,
        question_id: questionId,
      })
      .first();

    if (!part) {
      return [];
    }

    return db('submission_parts')
      .where({
        submission_id: submissionId,
        question_id: questionId,
      })
      .limit(limit)
      .offset(offset);
  }

  async getPartWithQuestion(id) {
    const part = await this.getPart(id);

    const question = await db('task_questions')
      .where('id', part.question_id)
      .first();

    return {
      ...part,
      question,
    };
  }
}

export const submissionPartService = new SubmissionPartService();
