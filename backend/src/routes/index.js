import express from 'express';
import authRouter from './auth.js';
import orgsRouter from './orgs.js';
import usersRouter from './users.js';
import collectionsRouter from './collections.js';
import tasksRouter from './tasks.js';
import submissionsRouter from './submissions.js';
import reviewsRouter from './reviews.js';
import tagsRouter from './tags.js';
import taskQuestionsRouter from './taskQuestions.js';
import questionOptionsRouter from './questionOptions.js';
import taskTagsRouter from './taskTags.js';
import submissionPartsRouter from './submissionParts.js';
import reviewCommentsRouter from './reviewComments.js';

const router = express.Router();

// Auth routes (no authentication required)
router.use('/auth', authRouter);

// Mount routers
router.use('/orgs', orgsRouter);
router.use('/users', usersRouter);
router.use('/collections', collectionsRouter);
router.use('/tasks', tasksRouter);
router.use('/submissions', submissionsRouter);
router.use('/reviews', reviewsRouter);
router.use('/tags', tagsRouter);
router.use('/task-questions', taskQuestionsRouter);
router.use('/question-options', questionOptionsRouter);
router.use('/task-tags', taskTagsRouter);
router.use('/submission-parts', submissionPartsRouter);
router.use('/review-comments', reviewCommentsRouter);

export default router;
