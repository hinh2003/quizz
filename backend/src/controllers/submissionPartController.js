import { submissionPartService } from '../services/submissionPartService.js';
import { asyncHandler } from '../utils/errors.js';

export const createPart = asyncHandler(async (req, res) => {
  const part = await submissionPartService.createPart(req.body);
  res.status(201).json(part);
});

export const getPart = asyncHandler(async (req, res) => {
  const part = await submissionPartService.getPart(req.params.id);
  res.json(part);
});

export const updatePart = asyncHandler(async (req, res) => {
  const part = await submissionPartService.updatePart(req.params.id, req.body);
  res.json(part);
});

export const deletePart = asyncHandler(async (req, res) => {
  const part = await submissionPartService.deletePart(req.params.id);
  res.json({ message: 'Submission part deleted', part });
});

export const listPartsBySubmission = asyncHandler(async (req, res) => {
  const { submission_id } = req.query;
  if (!submission_id) {
    throw new Error('submission_id query parameter is required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const parts = await submissionPartService.listPartsBySubmission(
    submission_id,
    limit,
    offset
  );
  res.json(parts);
});

export const listPartsByQuestion = asyncHandler(async (req, res) => {
  const { submission_id, question_id } = req.query;
  if (!submission_id || !question_id) {
    throw new Error('submission_id and question_id query parameters are required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const parts = await submissionPartService.listPartsByQuestion(
    question_id,
    submission_id,
    limit,
    offset
  );
  res.json(parts);
});

export const getPartWithQuestion = asyncHandler(async (req, res) => {
  const part = await submissionPartService.getPartWithQuestion(req.params.id);
  res.json(part);
});
