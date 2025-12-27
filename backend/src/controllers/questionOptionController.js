import { questionOptionService } from '../services/questionOptionService.js';
import { asyncHandler } from '../utils/errors.js';

export const createOption = asyncHandler(async (req, res) => {
  const option = await questionOptionService.createOption(req.body);
  res.status(201).json(option);
});

export const getOption = asyncHandler(async (req, res) => {
  const option = await questionOptionService.getOption(req.params.id);
  res.json(option);
});

export const updateOption = asyncHandler(async (req, res) => {
  const option = await questionOptionService.updateOption(req.params.id, req.body);
  res.json(option);
});

export const deleteOption = asyncHandler(async (req, res) => {
  const option = await questionOptionService.deleteOption(req.params.id);
  res.json({ message: 'Question option deleted', option });
});

export const listOptionsByQuestion = asyncHandler(async (req, res) => {
  const { question_id } = req.query;
  if (!question_id) {
    throw new Error('question_id query parameter is required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const options = await questionOptionService.listOptionsByQuestion(
    question_id,
    limit,
    offset
  );
  res.json(options);
});

export const getCorrectOptions = asyncHandler(async (req, res) => {
  const options = await questionOptionService.getCorrectOptions(req.params.questionId);
  res.json(options);
});
