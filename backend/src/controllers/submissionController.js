import { submissionService } from '../services/submissionService.js';
import { asyncHandler } from '../utils/errors.js';

export const createSubmission = asyncHandler(async (req, res) => {
  const submission = await submissionService.createSubmission(req.body);
  res.status(201).json(submission);
});

export const getSubmission = asyncHandler(async (req, res) => {
  const submission = await submissionService.getSubmission(req.params.id);
  res.json(submission);
});

export const updateSubmission = asyncHandler(async (req, res) => {
  const submission = await submissionService.updateSubmission(req.params.id, req.body);
  res.json(submission);
});

export const deleteSubmission = asyncHandler(async (req, res) => {
  const submission = await submissionService.deleteSubmission(req.params.id);
  res.json({ message: 'Submission deleted', submission });
});

export const listSubmissionsByTask = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const submissions = await submissionService.listSubmissionsByTask(
    req.params.taskId,
    limit,
    offset
  );
  res.json(submissions);
});

export const listSubmissionsByUser = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const submissions = await submissionService.listSubmissionsByUser(
    req.params.userId,
    limit,
    offset
  );
  res.json(submissions);
});

export const listSubmissionsByStatus = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const submissions = await submissionService.listSubmissionsByStatus(
    req.query.status,
    limit,
    offset
  );
  res.json(submissions);
});

export const getSubmissionWithParts = asyncHandler(async (req, res) => {
  const submission = await submissionService.getSubmissionWithParts(req.params.id);
  res.json(submission);
});
