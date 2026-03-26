const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const connection = process.env.DATABASE_URL;

if (!connection) {
  throw new Error('DATABASE_URL is required to run Knex commands.');
}

const sharedConfig = {
  client: 'pg',
  connection,
  migrations: {
    directory: path.resolve(__dirname, 'src/db/migrations'),
    extension: 'js',
  },
  seeds: {
    directory: path.resolve(__dirname, 'src/db/seeds'),
  },
  pool: {
    min: 2,
    max: 10,
  },
};

module.exports = {
  development: sharedConfig,
  production: {
    ...sharedConfig,
    pool: {
      min: 2,
      max: 20,
    },
  },
};
