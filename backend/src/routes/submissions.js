import express from 'express';
import * as submissionController from '../controllers/submissionController.js';

const router = express.Router();

// Submission CRUD
router.post('/', submissionController.createSubmission);
router.get('/task/:taskId', submissionController.listSubmissionsByTask);
router.get('/user/:userId', submissionController.listSubmissionsByUser);
router.get('/status/:status', submissionController.listSubmissionsByStatus);
router.get('/:id', submissionController.getSubmission);
router.get('/:id/with-parts', submissionController.getSubmissionWithParts);
router.put('/:id', submissionController.updateSubmission);
router.delete('/:id', submissionController.deleteSubmission);

export default router;
