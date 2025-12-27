import db from '../utils/database.js';
import { generateId } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class ReviewService {
  async createReview(data) {
    const { submission_id, reviewer_id, status, summary } = data;

    if (!submission_id || !reviewer_id) {
      throw new AppError('Submission ID and reviewer ID are required', 400);
    }

    if (status && !['in_progress', 'approved', 'changes_requested'].includes(status)) {
      throw new AppError('Invalid review status', 400);
    }

    // Check submission and reviewer exist
    const submission = await db('submissions').where('id', submission_id).first();
    const reviewer = await db('users').where('id', reviewer_id).first();

    if (!submission || !reviewer) {
      throw new AppError('Submission or reviewer not found', 404);
    }

    const review = {
      id: generateId(),
      submission_id,
      reviewer_id,
      status: status || 'in_progress',
      summary: summary || null,
    };

    await db('reviews').insert(review);
    return review;
  }

  async getReview(id) {
    const review = await db('reviews').where('id', id).first();

    if (!review) {
      throw new AppError('Review not found', 404);
    }

    return review;
  }

  async updateReview(id, data) {
    await this.getReview(id);

    const updateData = {};
    if (data.status) {
      if (!['in_progress', 'approved', 'changes_requested'].includes(data.status)) {
        throw new AppError('Invalid review status', 400);
      }
      updateData.status = data.status;
    }
    if (data.summary !== undefined) updateData.summary = data.summary;
    if (data.score !== undefined) {
      if (typeof data.score !== 'number' || data.score < 0 || data.score > 100) {
        throw new AppError('Score must be a number between 0 and 100', 400);
      }
      updateData.score = data.score;
    }

    const [review] = await db('reviews')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return review;
  }

  async deleteReview(id) {
    const review = await this.getReview(id);
    await db('reviews').where('id', id).delete();
    return review;
  }

  async getReviewBySubmission(submissionId) {
    const review = await db('reviews')
      .where('submission_id', submissionId)
      .first();

    if (!review) {
      throw new AppError('Review not found', 404);
    }

    return review;
  }

  async listReviewsByReviewer(reviewerId, limit = 20, offset = 0) {
    return db('reviews')
      .where('reviewer_id', reviewerId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async listReviewsByStatus(status, limit = 20, offset = 0) {
    if (!['in_progress', 'approved', 'changes_requested'].includes(status)) {
      throw new AppError('Invalid review status', 400);
    }

    return db('reviews')
      .where('status', status)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async getReviewWithComments(id) {
    const review = await this.getReview(id);

    const comments = await db('review_comments')
      .where('review_id', id)
      .orderBy('created_at', 'desc');

    return {
      ...review,
      comments,
    };
  }

  async giveScore(id, score) {
    if (typeof score !== 'number' || score < 0 || score > 100) {
      throw new AppError('Score must be a number between 0 and 100', 400);
    }

    const review = await this.getReview(id);

    const [updated] = await db('reviews')
      .where('id', id)
      .update({
        score,
        updated_at: new Date(),
      })
      .returning('*');

    return updated;
  }
}

export const reviewService = new ReviewService();
