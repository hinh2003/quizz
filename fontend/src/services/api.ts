/**
 * API Configuration
 * Centralized API endpoints and utilities for the frontend
 */

import { getCookie } from '../utils/cookies';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

/**
 * API error types
 */
export interface ApiError {
  error: string;
}

/**
 * Auth API responses
 */
export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface CurrentUserResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

/**
 * Helper function to make API calls with error handling
 */
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getCookie('token');

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // Add token if available
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Merge with options headers if they exist
  const mergedHeaders = new Headers(headers);
  if (options.headers) {
    const optionHeaders = new Headers(options.headers);
    optionHeaders.forEach((value, key) => {
      mergedHeaders.set(key, value);
    });
  }

  const response = await fetch(url, {
    ...options,
    headers: mergedHeaders,
  });

  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.error || `API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Auth API endpoints
 */
export const authApi = {
  /**
   * Register new user
   */
  register: (data: { email: string; password: string; name: string }) =>
    apiCall<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Login user
   */
  login: (data: { email: string; password: string }) =>
    apiCall<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Logout user
   */
  logout: () =>
    apiCall<{ message: string }>('/auth/logout', {
      method: 'POST',
    }),

  /**
   * Get current authenticated user
   */
  getCurrentUser: () =>
    apiCall<CurrentUserResponse>('/auth/me', {
      method: 'GET',
    }),
};

/**
 * Collections API endpoints
 */
export const collectionsApi = {
  /**
   * Get all collections for user's organization
   */
  getAll: (orgId: string) =>
    apiCall(`/orgs/${orgId}/collections`, {
      method: 'GET',
    }),

  /**
   * Get single collection
   */
  getById: (collectionId: string) =>
    apiCall(`/collections/${collectionId}`, {
      method: 'GET',
    }),

  /**
   * Create new collection
   */
  create: (data: any) =>
    apiCall('/collections', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Update collection
   */
  update: (id: string, data: any) =>
    apiCall(`/collections/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  /**
   * Delete collection
   */
  delete: (id: string) =>
    apiCall(`/collections/${id}`, {
      method: 'DELETE',
    }),
};

/**
 * Tasks API endpoints
 */
export const tasksApi = {
  /**
   * Get all tasks in collection
   */
  getByCollection: (collectionId: string) =>
    apiCall(`/collections/${collectionId}/tasks`, {
      method: 'GET',
    }),

  /**
   * Get single task
   */
  getById: (taskId: string) =>
    apiCall(`/tasks/${taskId}`, {
      method: 'GET',
    }),

  /**
   * Create new task
   */
  create: (data: any) =>
    apiCall('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Update task
   */
  update: (id: string, data: any) =>
    apiCall(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  /**
   * Delete task
   */
  delete: (id: string) =>
    apiCall(`/tasks/${id}`, {
      method: 'DELETE',
    }),
};

/**
 * Submissions API endpoints
 */
export const submissionsApi = {
  /**
   * Get all submissions for user
   */
  getAll: () =>
    apiCall('/submissions', {
      method: 'GET',
    }),

  /**
   * Get single submission
   */
  getById: (submissionId: string) =>
    apiCall(`/submissions/${submissionId}`, {
      method: 'GET',
    }),

  /**
   * Create new submission
   */
  create: (data: any) =>
    apiCall('/submissions', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Update submission
   */
  update: (id: string, data: any) =>
    apiCall(`/submissions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

/**
 * Reviews API endpoints
 */
export const reviewsApi = {
  /**
   * Get all reviews for submission
   */
  getForSubmission: (submissionId: string) =>
    apiCall(`/submissions/${submissionId}/reviews`, {
      method: 'GET',
    }),

  /**
   * Get single review
   */
  getById: (reviewId: string) =>
    apiCall(`/reviews/${reviewId}`, {
      method: 'GET',
    }),

  /**
   * Create review
   */
  create: (data: any) =>
    apiCall('/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Add comment to review
   */
  addComment: (reviewId: string, comment: string) =>
    apiCall(`/reviews/${reviewId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ comment }),
    }),
};

/**
 * Organizations API endpoints
 */
export const orgsApi = {
  /**
   * Get user's organizations
   */
  getAll: () =>
    apiCall('/orgs', {
      method: 'GET',
    }),

  /**
   * Get single organization
   */
  getById: (orgId: string) =>
    apiCall(`/orgs/${orgId}`, {
      method: 'GET',
    }),

  /**
   * Create organization
   */
  create: (data: any) =>
    apiCall('/orgs', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Update organization
   */
  update: (id: string, data: any) =>
    apiCall(`/orgs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  /**
   * Get organization members
   */
  getMembers: (orgId: string) =>
    apiCall(`/orgs/${orgId}/members`, {
      method: 'GET',
    }),

  /**
   * Add member to organization
   */
  addMember: (orgId: string, userId: string) =>
    apiCall(`/orgs/${orgId}/members`, {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    }),
};

/**
 * Tags API endpoints
 */
export const tagsApi = {
  /**
   * Get all tags for organization
   */
  getAll: (orgId: string) =>
    apiCall(`/orgs/${orgId}/tags`, {
      method: 'GET',
    }),

  /**
   * Create tag
   */
  create: (data: any) =>
    apiCall('/tags', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /**
   * Delete tag
   */
  delete: (tagId: string) =>
    apiCall(`/tags/${tagId}`, {
      method: 'DELETE',
    }),
};

export default {
  authApi,
  collectionsApi,
  tasksApi,
  submissionsApi,
  reviewsApi,
  orgsApi,
  tagsApi,
};
