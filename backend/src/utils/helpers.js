import { v4 as uuid } from 'uuid';

export const generateId = () => uuid();

export const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

export const formatTimestamp = (date) => {
  return date.toISOString();
};
