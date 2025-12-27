import db from '../utils/database.js';

export class OrgRepository {
  async findById(id) {
    return db('orgs').where('id', id).first();
  }

  async findBySlug(slug) {
    return db('orgs').where('slug', slug).first();
  }

  async create(data) {
    const [result] = await db('orgs').insert(data).returning('*');
    return result;
  }

  async update(id, data) {
    const [result] = await db('orgs').where('id', id).update(data).returning('*');
    return result;
  }

  async delete(id) {
    return db('orgs').where('id', id).delete();
  }

  async list(limit = 10, offset = 0) {
    return db('orgs').limit(limit).offset(offset);
  }
}

export class UserRepository {
  async findById(id) {
    return db('users').where('id', id).select('-password_hash').first();
  }

  async findByEmail(email) {
    return db('users').where('email', email).first();
  }

  async create(data) {
    const [result] = await db('users').insert(data).returning('*');
    return result;
  }

  async update(id, data) {
    const [result] = await db('users').where('id', id).update(data).returning('*');
    return result;
  }

  async delete(id) {
    return db('users').where('id', id).delete();
  }

  async list(limit = 10, offset = 0) {
    return db('users').limit(limit).offset(offset);
  }
}

export class TaskRepository {
  async findById(id) {
    return db('tasks').where('id', id).first();
  }

  async findByCollection(collectionId, filters = {}) {
    let query = db('tasks').where('collection_id', collectionId);

    if (filters.isPublished !== undefined) {
      query = query.where('is_published', filters.isPublished);
    }

    if (filters.difficulty) {
      query = query.where('difficulty', filters.difficulty);
    }

    return query.orderBy('order_index');
  }

  async create(data) {
    const [result] = await db('tasks').insert(data).returning('*');
    return result;
  }

  async update(id, data) {
    const [result] = await db('tasks').where('id', id).update(data).returning('*');
    return result;
  }
}

export class SubmissionRepository {
  async findById(id) {
    return db('submissions').where('id', id).first();
  }

  async findByTaskAndUser(taskId, userId) {
    return db('submissions').where({ task_id: taskId, user_id: userId }).first();
  }

  async findByStatus(status, limit = 20, offset = 0) {
    return db('submissions')
      .where('status', status)
      .limit(limit)
      .offset(offset);
  }

  async create(data) {
    const [result] = await db('submissions').insert(data).returning('*');
    return result;
  }

  async update(id, data) {
    const [result] = await db('submissions').where('id', id).update(data).returning('*');
    return result;
  }
}

export class ReviewRepository {
  async findById(id) {
    return db('reviews').where('id', id).first();
  }

  async findBySubmission(submissionId) {
    return db('reviews').where('submission_id', submissionId).first();
  }

  async create(data) {
    const [result] = await db('reviews').insert(data).returning('*');
    return result;
  }

  async update(id, data) {
    const [result] = await db('reviews').where('id', id).update(data).returning('*');
    return result;
  }
}
