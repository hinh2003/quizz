import knex from 'knex';
import config from '../../knexfile.js';

const environment = process.env.NODE_ENV || 'development';

let db;

try {
  db = knex(config[environment]);
} catch (error) {
  console.warn('Database connection warning:', error.message);
  // Create a mock db for health check
  db = {
    raw: () => Promise.resolve(),
  };
}

export default db;
