import express from 'express';
import * as userController from '../controllers/userController.js';

const router = express.Router();

// User CRUD
router.post('/', userController.createUser);
router.get('/', userController.listUsers);
router.get('/email', userController.getUserByEmail);
router.get('/:id', userController.getUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;
