// Type definitions for core entities

/**
 * @typedef {Object} Org
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} slug
 * @property {Date} created_at
 * @property {Date} updated_at
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} name
 * @property {string} password_hash
 * @property {'user' | 'reviewer' | 'admin'} role
 * @property {boolean} is_active
 * @property {Date} created_at
 * @property {Date} updated_at
 */

/**
 * @typedef {Object} OrgMember
 * @property {string} id
 * @property {string} org_id
 * @property {string} user_id
 * @property {'member' | 'reviewer' | 'admin'} role
 * @property {Date} created_at
 * @property {Date} updated_at
 */

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} collection_id
 * @property {string} title
 * @property {string} description
 * @property {'easy' | 'medium' | 'hard'} difficulty
 * @property {number} order_index
 * @property {boolean} is_published
 * @property {Date} created_at
 * @property {Date} updated_at
 */

/**
 * @typedef {Object} Submission
 * @property {string} id
 * @property {string} task_id
 * @property {string} user_id
 * @property {'draft' | 'pending_review' | 'changes_requested' | 'approved'} status
 * @property {number} version
 * @property {Date} created_at
 * @property {Date} updated_at
 */

/**
 * @typedef {Object} Review
 * @property {string} id
 * @property {string} submission_id
 * @property {string} reviewer_id
 * @property {'in_progress' | 'approved' | 'changes_requested'} status
 * @property {string} summary
 * @property {Date} created_at
 * @property {Date} updated_at
 */

export {};
