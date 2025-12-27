import { collectionService } from '../services/collectionService.js';
import { asyncHandler } from '../utils/errors.js';

export const createCollection = asyncHandler(async (req, res) => {
  const collection = await collectionService.createCollection(req.body);
  res.status(201).json(collection);
});

export const getCollection = asyncHandler(async (req, res) => {
  const collection = await collectionService.getCollection(req.params.id);
  res.json(collection);
});

export const updateCollection = asyncHandler(async (req, res) => {
  const collection = await collectionService.updateCollection(req.params.id, req.body);
  res.json(collection);
});

export const deleteCollection = asyncHandler(async (req, res) => {
  const collection = await collectionService.deleteCollection(req.params.id);
  res.json({ message: 'Collection deleted', collection });
});

export const listCollectionsByOrg = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const collections = await collectionService.listCollectionsByOrg(
    req.params.orgId,
    limit,
    offset
  );
  res.json(collections);
});

export const getCollectionWithTasks = asyncHandler(async (req, res) => {
  const collection = await collectionService.getCollectionWithTasks(req.params.id);
  res.json(collection);
});
