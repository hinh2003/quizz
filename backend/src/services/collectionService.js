import db from '../utils/database.js';
import { generateId, slugify } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class CollectionService {
  async createCollection(data) {
    const { org_id, title, description, is_published } = data;

    if (!org_id || !title) {
      throw new AppError('Organization ID and title are required', 400);
    }

    const slug = slugify(title);

    // Check org exists
    const org = await db('orgs').where('id', org_id).first();
    if (!org) {
      throw new AppError('Organization not found', 404);
    }

    // Check slug uniqueness within org
    const existing = await db('collections')
      .where({ org_id, slug })
      .first();
    if (existing) {
      throw new AppError('Collection with this title already exists in this org', 409);
    }

    const collection = {
      id: generateId(),
      org_id,
      title,
      description: description || null,
      slug,
      is_published: is_published || false,
    };

    await db('collections').insert(collection);
    return collection;
  }

  async getCollection(id) {
    const collection = await db('collections').where('id', id).first();

    if (!collection) {
      throw new AppError('Collection not found', 404);
    }

    return collection;
  }

  async updateCollection(id, data) {
    await this.getCollection(id);

    const updateData = {};
    if (data.title) {
      updateData.title = data.title;
      updateData.slug = slugify(data.title);
    }
    if (data.description !== undefined) updateData.description = data.description;
    if (data.is_published !== undefined) updateData.is_published = data.is_published;

    const [collection] = await db('collections')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return collection;
  }

  async deleteCollection(id) {
    const collection = await this.getCollection(id);
    await db('collections').where('id', id).delete();
    return collection;
  }

  async listCollectionsByOrg(orgId, limit = 20, offset = 0) {
    return db('collections')
      .where('org_id', orgId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async getCollectionWithTasks(id) {
    const collection = await this.getCollection(id);

    const tasks = await db('tasks')
      .where('collection_id', id)
      .orderBy('order_index');

    return {
      ...collection,
      tasks,
    };
  }
}

export const collectionService = new CollectionService();
