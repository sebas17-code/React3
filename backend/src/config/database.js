require('dotenv').config({
  path: require('path').resolve(__dirname, '../../.env')
});

const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL no está configurada.');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  enableChannelBinding: true
});

pool.on('error', (error) => {
  console.error('Error inesperado en PostgreSQL:', error.message);
});

module.exports = pool;