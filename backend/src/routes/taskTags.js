import express from 'express';
import * as taskTagController from '../controllers/taskTagController.js';

const router = express.Router();

// Task-Tag relationship management
router.post('/', taskTagController.addTagToTask);
router.get('/', taskTagController.getTaskTags);
router.post('/bulk-add', taskTagController.bulkAddTags);
router.post('/bulk-remove', taskTagController.bulkRemoveTags);
router.delete('/:taskId/:tagId', taskTagController.removeTagFromTask);

export default router;
