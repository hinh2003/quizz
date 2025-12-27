import express from 'express';
import * as taskQuestionController from '../controllers/taskQuestionController.js';

const router = express.Router();

// Task Question CRUD
router.post('/', taskQuestionController.createQuestion);
router.get('/:id/with-options', taskQuestionController.getQuestionWithOptions);
router.get('/:id', taskQuestionController.getQuestion);
router.get('/', taskQuestionController.listQuestionsByTask);
router.put('/:id', taskQuestionController.updateQuestion);
router.delete('/:id', taskQuestionController.deleteQuestion);

export default router;
