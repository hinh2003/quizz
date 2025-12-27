import { tagService } from '../services/tagService.js';
import { asyncHandler } from '../utils/errors.js';

export const createTag = asyncHandler(async (req, res) => {
  const tag = await tagService.createTag(req.body);
  res.status(201).json(tag);
});

export const getTag = asyncHandler(async (req, res) => {
  const tag = await tagService.getTag(req.params.id);
  res.json(tag);
});

export const updateTag = asyncHandler(async (req, res) => {
  const tag = await tagService.updateTag(req.params.id, req.body);
  res.json(tag);
});

export const deleteTag = asyncHandler(async (req, res) => {
  const tag = await tagService.deleteTag(req.params.id);
  res.json({ message: 'Tag deleted', tag });
});

export const listTagsByOrg = asyncHandler(async (req, res) => {
  const { org_id } = req.query;
  if (!org_id) {
    throw new Error('org_id query parameter is required');
  }
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const tags = await tagService.listTagsByOrg(org_id, limit, offset);
  res.json(tags);
});

export const getTagWithTasks = asyncHandler(async (req, res) => {
  const tag = await tagService.getTagWithTasks(req.params.id);
  res.json(tag);
});
