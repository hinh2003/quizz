import express from 'express';
import * as tagController from '../controllers/tagController.js';

const router = express.Router();

// Tag CRUD
router.post('/', tagController.createTag);
router.get('/', tagController.listTagsByOrg);
router.get('/:id/with-tasks', tagController.getTagWithTasks);
router.get('/:id', tagController.getTag);
router.put('/:id', tagController.updateTag);
router.delete('/:id', tagController.deleteTag);

export default router;
