import express from 'express';
import * as reviewController from '../controllers/reviewController.js';

const router = express.Router();

// Review CRUD
router.post('/', reviewController.createReview);
router.post('/:id/score', reviewController.giveScore);
router.get('/:id/with-comments', reviewController.getReviewWithComments);
router.get('/:id', reviewController.getReview);
router.get('/', reviewController.listReviewsByStatus);
router.put('/:id', reviewController.updateReview);
router.delete('/:id', reviewController.deleteReview);

export default router;
