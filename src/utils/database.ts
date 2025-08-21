import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT)
});

export async function query(text: string, params: any[] = []) {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res;
  } catch (err) {
    logError('Database query error', err);
    throw err;
  } finally {
    client.release();
  }
}

export async function transaction(queries: { text: string, params: any[] }[]) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (let query of queries) {
      await client.query(query.text, query.params);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    logError('Database transaction error', err);
    throw err;
  } finally {
    client.release();
  }
}