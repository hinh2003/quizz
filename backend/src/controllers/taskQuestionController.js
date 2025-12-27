import { taskQuestionService } from '../services/taskQuestionService.js';
import { asyncHandler } from '../utils/errors.js';

export const createQuestion = asyncHandler(async (req, res) => {
  const question = await taskQuestionService.createQuestion(req.body);
  res.status(201).json(question);
});

export const getQuestion = asyncHandler(async (req, res) => {
  const question = await taskQuestionService.getQuestion(req.params.id);
  res.json(question);
});

export const updateQuestion = asyncHandler(async (req, res) => {
  const question = await taskQuestionService.updateQuestion(req.params.id, req.body);
  res.json(question);
});

export const deleteQuestion = asyncHandler(async (req, res) => {
  const question = await taskQuestionService.deleteQuestion(req.params.id);
  res.json({ message: 'Question deleted', question });
});

export const listQuestionsByTask = asyncHandler(async (req, res) => {
  const { task_id } = req.query;
  if (!task_id) {
    throw new Error('task_id query parameter is required');
  }
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const questions = await taskQuestionService.listQuestionsByTask(
    task_id,
    limit,
    offset
  );
  res.json(questions);
});

export const getQuestionWithOptions = asyncHandler(async (req, res) => {
  const question = await taskQuestionService.getQuestionWithOptions(req.params.id);
  res.json(question);
});
