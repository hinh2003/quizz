import db from '../utils/database.js';
import { AppError } from '../utils/errors.js';
import { generateId } from '../utils/helpers.js';

export class ReviewCommentService {
  async createComment(data) {
    const {
      review_id,
      submission_part_id,
      target_type,
      content,
      severity,
      metadata,
    } = data;

    if (!review_id || !target_type || !content) {
      throw new AppError('Required fields missing', 400);
    }

    const validTargetTypes = ['idea', 'code', 'general'];
    if (!validTargetTypes.includes(target_type)) {
      throw new AppError(
        `Invalid target_type. Must be one of: ${validTargetTypes.join(', ')}`,
        400
      );
    }

    const validSeverities = ['info', 'warning', 'critical'];
    if (severity && !validSeverities.includes(severity)) {
      throw new AppError(
        `Invalid severity. Must be one of: ${validSeverities.join(', ')}`,
        400
      );
    }

    // Verify review exists
    const review = await db('reviews')
      .where('id', review_id)
      .first();
    if (!review) {
      throw new AppError('Review not found', 404);
    }

    // Verify submission_part exists if provided
    if (submission_part_id) {
      const part = await db('submission_parts')
        .where('id', submission_part_id)
        .first();
      if (!part) {
        throw new AppError('Submission part not found', 404);
      }
    }

    const id = generateId();
    const comment = await db('review_comments')
      .insert({
        id,
        review_id,
        submission_part_id: submission_part_id || null,
        target_type,
        content,
        severity: severity || 'info',
        metadata: metadata || null,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning('*');

    return comment[0];
  }

  async getComment(id) {
    const comment = await db('review_comments')
      .where('id', id)
      .first();

    if (!comment) {
      throw new AppError('Review comment not found', 404);
    }

    return comment;
  }

  async updateComment(id, updateData) {
    const comment = await this.getComment(id);

    const {
      target_type,
      content,
      severity,
      metadata,
    } = updateData;

    if (target_type) {
      const validTargetTypes = ['idea', 'code', 'general'];
      if (!validTargetTypes.includes(target_type)) {
        throw new AppError(
          `Invalid target_type. Must be one of: ${validTargetTypes.join(', ')}`,
          400
        );
      }
    }

    if (severity) {
      const validSeverities = ['info', 'warning', 'critical'];
      if (!validSeverities.includes(severity)) {
        throw new AppError(
          `Invalid severity. Must be one of: ${validSeverities.join(', ')}`,
          400
        );
      }
    }

    const updated = await db('review_comments')
      .where('id', id)
      .update({
        target_type: target_type || comment.target_type,
        content: content || comment.content,
        severity: severity || comment.severity,
        metadata: metadata !== undefined ? metadata : comment.metadata,
        updated_at: new Date(),
      })
      .returning('*');

    return updated[0];
  }

  async deleteComment(id) {
    const comment = await this.getComment(id);
    await db('review_comments').where('id', id).delete();
    return comment;
  }

  async listCommentsByReview(reviewId, limit = 50, offset = 0) {
    // Verify review exists
    const review = await db('reviews')
      .where('id', reviewId)
      .first();
    if (!review) {
      throw new AppError('Review not found', 404);
    }

    return db('review_comments')
      .where('review_id', reviewId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'asc');
  }

  async listCommentsBySubmissionPart(submissionPartId, limit = 50, offset = 0) {
    // Verify submission part exists
    const part = await db('submission_parts')
      .where('id', submissionPartId)
      .first();
    if (!part) {
      throw new AppError('Submission part not found', 404);
    }

    return db('review_comments')
      .where('submission_part_id', submissionPartId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'asc');
  }

  async listCommentsBySeverity(reviewId, severity, limit = 50, offset = 0) {
    const validSeverities = ['info', 'warning', 'critical'];
    if (!validSeverities.includes(severity)) {
      throw new AppError(
        `Invalid severity. Must be one of: ${validSeverities.join(', ')}`,
        400
      );
    }

    // Verify review exists
    const review = await db('reviews')
      .where('id', reviewId)
      .first();
    if (!review) {
      throw new AppError('Review not found', 404);
    }

    return db('review_comments')
      .where({
        review_id: reviewId,
        severity,
      })
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'asc');
  }

  async getCommentWithPart(id) {
    const comment = await this.getComment(id);

    let part = null;
    if (comment.submission_part_id) {
      part = await db('submission_parts')
        .where('id', comment.submission_part_id)
        .first();
    }

    return {
      ...comment,
      submission_part: part,
    };
  }
}

export const reviewCommentService = new ReviewCommentService();
