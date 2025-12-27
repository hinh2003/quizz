import { reviewCommentService } from '../services/reviewCommentService.js';
import { asyncHandler } from '../utils/errors.js';

export const createComment = asyncHandler(async (req, res) => {
  const comment = await reviewCommentService.createComment(req.body);
  res.status(201).json(comment);
});

export const getComment = asyncHandler(async (req, res) => {
  const comment = await reviewCommentService.getComment(req.params.id);
  res.json(comment);
});

export const updateComment = asyncHandler(async (req, res) => {
  const comment = await reviewCommentService.updateComment(req.params.id, req.body);
  res.json(comment);
});

export const deleteComment = asyncHandler(async (req, res) => {
  const comment = await reviewCommentService.deleteComment(req.params.id);
  res.json({ message: 'Review comment deleted', comment });
});

export const listCommentsByReview = asyncHandler(async (req, res) => {
  const { review_id } = req.query;
  if (!review_id) {
    throw new Error('review_id query parameter is required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const comments = await reviewCommentService.listCommentsByReview(
    review_id,
    limit,
    offset
  );
  res.json(comments);
});

export const listCommentsBySubmissionPart = asyncHandler(async (req, res) => {
  const { submission_part_id } = req.query;
  if (!submission_part_id) {
    throw new Error('submission_part_id query parameter is required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const comments = await reviewCommentService.listCommentsBySubmissionPart(
    submission_part_id,
    limit,
    offset
  );
  res.json(comments);
});

export const listCommentsBySeverity = asyncHandler(async (req, res) => {
  const { review_id, severity } = req.query;
  if (!review_id || !severity) {
    throw new Error('review_id and severity query parameters are required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const comments = await reviewCommentService.listCommentsBySeverity(
    review_id,
    severity,
    limit,
    offset
  );
  res.json(comments);
});

export const getCommentWithPart = asyncHandler(async (req, res) => {
  const comment = await reviewCommentService.getCommentWithPart(req.params.id);
  res.json(comment);
});
