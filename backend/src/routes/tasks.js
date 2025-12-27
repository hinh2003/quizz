import express from 'express';
import * as taskController from '../controllers/taskController.js';

const router = express.Router();

// Task CRUD
router.post('/', taskController.createTask);
router.get('/collection/:collectionId', taskController.listTasksByCollection);
router.get('/:id', taskController.getTask);
router.get('/:id/with-details', taskController.getTaskWithDetails);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
