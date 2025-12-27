import { orgService } from '../services/orgService.js';
import { asyncHandler, AppError } from '../utils/errors.js';

export const createOrg = asyncHandler(async (req, res) => {
  const org = await orgService.createOrg(req.body);
  res.status(201).json(org);
});

export const getOrg = asyncHandler(async (req, res) => {
  const org = await orgService.getOrg(req.params.id);
  res.json(org);
});

export const getOrgBySlug = asyncHandler(async (req, res) => {
  const org = await orgService.getOrgBySlug(req.params.slug);
  res.json(org);
});

export const updateOrg = asyncHandler(async (req, res) => {
  const org = await orgService.updateOrg(req.params.id, req.body);
  res.json(org);
});

export const deleteOrg = asyncHandler(async (req, res) => {
  const org = await orgService.deleteOrg(req.params.id);
  res.json({ message: 'Organization deleted', org });
});

export const listOrgs = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const offset = parseInt(req.query.offset) || 0;
  const orgs = await orgService.listOrgs(limit, offset);
  res.json(orgs);
});
