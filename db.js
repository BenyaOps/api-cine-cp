const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_5MpucoayHAF8@ep-spring-hat-ajpgkw66-pooler.c-3.us-east-2.aws.neon.tech/neondb?sslmode=require";

const pool = new Pool({ connectionString });

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client', err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
