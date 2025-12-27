import express from 'express';
import * as orgController from '../controllers/orgController.js';

const router = express.Router();

// Organization CRUD
router.post('/', orgController.createOrg);
router.get('/', orgController.listOrgs);
router.get('/:id', orgController.getOrg);
router.get('/slug/:slug', orgController.getOrgBySlug);
router.put('/:id', orgController.updateOrg);
router.delete('/:id', orgController.deleteOrg);

export default router;
