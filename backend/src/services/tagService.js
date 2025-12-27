import db from '../utils/database.js';
import { generateId, slugify } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

export class TagService {
  async createTag(data) {
    const { org_id, name, color } = data;

    if (!org_id || !name) {
      throw new AppError('Organization ID and name are required', 400);
    }

    // Check org exists
    const org = await db('orgs').where('id', org_id).first();
    if (!org) {
      throw new AppError('Organization not found', 404);
    }

    const slug = slugify(name);

    // Check slug uniqueness within org
    const existing = await db('tags')
      .where({ org_id, slug })
      .first();
    if (existing) {
      throw new AppError('Tag with this name already exists in this org', 409);
    }

    const tag = {
      id: generateId(),
      org_id,
      name,
      slug,
      color: color || null,
    };

    await db('tags').insert(tag);
    return tag;
  }

  async getTag(id) {
    const tag = await db('tags').where('id', id).first();

    if (!tag) {
      throw new AppError('Tag not found', 404);
    }

    return tag;
  }

  async updateTag(id, data) {
    await this.getTag(id);

    const updateData = {};
    if (data.name) {
      updateData.name = data.name;
      updateData.slug = slugify(data.name);
    }
    if (data.color !== undefined) updateData.color = data.color;

    const [tag] = await db('tags')
      .where('id', id)
      .update(updateData)
      .returning('*');

    return tag;
  }

  async deleteTag(id) {
    const tag = await this.getTag(id);
    await db('tags').where('id', id).delete();
    return tag;
  }

  async listTagsByOrg(orgId, limit = 20, offset = 0) {
    return db('tags')
      .where('org_id', orgId)
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');
  }

  async getTagWithTasks(id) {
    const tag = await this.getTag(id);

    const tasks = await db('tasks')
      .join('task_tags', 'tasks.id', '=', 'task_tags.task_id')
      .where('task_tags.tag_id', id)
      .select('tasks.*');

    return {
      ...tag,
      tasks,
    };
  }
}

export const tagService = new TagService();
