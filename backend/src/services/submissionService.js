import db from '../utils/database.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class SubmissionService {
  async createSubmission(data) {
    const { task_id, user_id, status } = data;

    if (!task_id || !user_id) {
      throw new AppError('Task ID and user ID are required', 400);
    }

    if (status && !['draft', 'pending_review', 'changes_requested', 'approved'].includes(status)) {
      throw new AppError('Invalid submission status', 400);
    }

    // Check task and user exist
    const task = await db('tasks').where('id', task_id).first();
    const user = await db('users').where('id', user_id).first();

    if (!task || !user) {
      throw new AppError('Task or user not found', 404);
    }

    const submission = {
      id: generateId(),
      task_id,
      user_id,
      status: status || 'draft',
      version: 1,
    };

    await db('submissions').insert(submission);
    return submission;
  }

  async getSubmission(id) {
    const submission = await db('submissions').where('id', id).first();

    if (!submission) {
      throw new AppError('Submission not found', 404);
    }

    return submission;
  }

  async updateSubmission(id, data) {
    await this.getSubmission(id);

    const updateData = {};
    if (data.status) {
      if (!['draft', 'pending_review', 'changes_requested', 'approved'].includes(data.status)) {
        throw new AppError('Invalid submission status', 400);
      }
      updateData.status = data.status;
    }
    if (data.version !== undefined) updateData.version = data.version;

    const [submission] = await db('submissions')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return submission;
  }

  async deleteSubmission(id) {
    const submission = await this.getSubmission(id);
    await db('submissions').where('id', id).delete();
    return submission;
  }

  async listSubmissionsByTask(taskId, limit = 20, offset = 0) {
    return db('submissions')
      .where('task_id', taskId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async listSubmissionsByUser(userId, limit = 20, offset = 0) {
    return db('submissions')
      .where('user_id', userId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async listSubmissionsByStatus(status, limit = 20, offset = 0) {
    if (!['draft', 'pending_review', 'changes_requested', 'approved'].includes(status)) {
      throw new AppError('Invalid submission status', 400);
    }

    return db('submissions')
      .where('status', status)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async getSubmissionWithParts(id) {
    const submission = await this.getSubmission(id);

    const parts = await db('submission_parts')
      .where('submission_id', id);

    const answers = await db('submission_answers')
      .where('submission_id', id);

    return {
      ...submission,
      parts,
      answers,
    };
  }

  async incrementVersion(id) {
    const submission = await this.getSubmission(id);
    return this.updateSubmission(id, { version: submission.version + 1 });
  }
}

export const submissionService = new SubmissionService();
