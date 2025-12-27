import express from 'express';
import * as questionOptionController from '../controllers/questionOptionController.js';

const router = express.Router();

// Question Option CRUD
router.post('/', questionOptionController.createOption);
router.get('/:id', questionOptionController.getOption);
router.get('/', questionOptionController.listOptionsByQuestion);
router.put('/:id', questionOptionController.updateOption);
router.delete('/:id', questionOptionController.deleteOption);

export default router;
