import { OrgRepository } from '../repositories/index.js';
import { generateId, slugify } from '../utils/helpers.js';
import { AppError } from '../utils/errors.js';

const orgRepo = new OrgRepository();

export class OrgService {
  async createOrg(data) {
    const { name, description } = data;

    if (!name) {
      throw new AppError('Organization name is required', 400);
    }

    const slug = slugify(name);
    const existingOrg = await orgRepo.findBySlug(slug);

    if (existingOrg) {
      throw new AppError('Organization with this name already exists', 409);
    }

    return orgRepo.create({
      id: generateId(),
      name,
      description: description || null,
      slug,
    });
  }

  async getOrg(id) {
    const org = await orgRepo.findById(id);

    if (!org) {
      throw new AppError('Organization not found', 404);
    }

    return org;
  }

  async getOrgBySlug(slug) {
    const org = await orgRepo.findBySlug(slug);

    if (!org) {
      throw new AppError('Organization not found', 404);
    }

    return org;
  }

  async updateOrg(id, data) {
    const org = await this.getOrg(id);

    const updateData = {};
    if (data.name) {
      updateData.name = data.name;
      updateData.slug = slugify(data.name);
    }
    if (data.description !== undefined) {
      updateData.description = data.description;
    }

    return orgRepo.update(id, updateData);
  }

  async deleteOrg(id) {
    const org = await this.getOrg(id);
    // CASCADE will handle related data
    await orgRepo.delete(id);
    return org;
  }

  async listOrgs(limit = 10, offset = 0) {
    return orgRepo.list(limit, offset);
  }
}

export const orgService = new OrgService();
