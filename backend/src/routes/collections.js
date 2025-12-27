import express from 'express';
import * as collectionController from '../controllers/collectionController.js';

const router = express.Router();

// Collection CRUD
router.post('/', collectionController.createCollection);
router.get('/org/:orgId', collectionController.listCollectionsByOrg);
router.get('/:id', collectionController.getCollection);
router.get('/:id/with-tasks', collectionController.getCollectionWithTasks);
router.put('/:id', collectionController.updateCollection);
router.delete('/:id', collectionController.deleteCollection);

export default router;
