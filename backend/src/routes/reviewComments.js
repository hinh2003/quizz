import express from 'express';
import * as reviewCommentController from '../controllers/reviewCommentController.js';

const router = express.Router();

// Review Comment CRUD
router.post('/', reviewCommentController.createComment);
router.get('/:id/with-part', reviewCommentController.getCommentWithPart);
router.get('/:id', reviewCommentController.getComment);
router.get('/', reviewCommentController.listCommentsByReview);
router.put('/:id', reviewCommentController.updateComment);
router.delete('/:id', reviewCommentController.deleteComment);

export default router;
