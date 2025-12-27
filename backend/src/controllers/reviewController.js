import { reviewService } from '../services/reviewService.js';
import { asyncHandler } from '../utils/errors.js';

export const createReview = asyncHandler(async (req, res) => {
  const review = await reviewService.createReview(req.body);
  res.status(201).json(review);
});

export const getReview = asyncHandler(async (req, res) => {
  const review = await reviewService.getReview(req.params.id);
  res.json(review);
});

export const updateReview = asyncHandler(async (req, res) => {
  const review = await reviewService.updateReview(req.params.id, req.body);
  res.json(review);
});

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await reviewService.deleteReview(req.params.id);
  res.json({ message: 'Review deleted', review });
});

export const getReviewBySubmission = asyncHandler(async (req, res) => {
  const review = await reviewService.getReviewBySubmission(req.params.submissionId);
  res.json(review);
});

export const listReviewsByReviewer = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const reviews = await reviewService.listReviewsByReviewer(
    req.params.reviewerId,
    limit,
    offset
  );
  res.json(reviews);
});

export const listReviewsByStatus = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const reviews = await reviewService.listReviewsByStatus(
    req.query.status,
    limit,
    offset
  );
  res.json(reviews);
});

export const getReviewWithComments = asyncHandler(async (req, res) => {
  const review = await reviewService.getReviewWithComments(req.params.id);
  res.json(review);
});

export const giveScore = asyncHandler(async (req, res) => {
  const { score } = req.body;
  if (score === undefined) {
    throw new Error('Score is required');
  }
  const review = await reviewService.giveScore(req.params.id, score);
  res.json({ message: 'Score given', review });
});
