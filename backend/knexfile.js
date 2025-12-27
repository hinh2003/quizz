import dotenv from 'dotenv';

dotenv.config();

const baseConfig = {
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'quuizzz',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
  },
  migrations: {
    extension: 'js',
    directory: './db/migrations',
  },
  seeds: {
    extension: 'js',
    directory: './db/seeds',
  },
};

export default {
  development: baseConfig,
  production: {
    ...baseConfig,
    pool: { min: 2, max: 10 },
  },
};
