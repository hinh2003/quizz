import express from 'express';
import * as submissionPartController from '../controllers/submissionPartController.js';

const router = express.Router();

// Submission Part CRUD
router.post('/', submissionPartController.createPart);
router.get('/:id/with-question', submissionPartController.getPartWithQuestion);
router.get('/:id', submissionPartController.getPart);
router.get('/', submissionPartController.listPartsBySubmission);
router.put('/:id', submissionPartController.updatePart);
router.delete('/:id', submissionPartController.deletePart);

export default router;
