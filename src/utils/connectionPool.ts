import { Pool } from 'pg';
import { logger } from './logger';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 2000,
  idleTimeoutMillis: 30000
});

export async function query(text: string, params?: any[]): Promise<any> {
  const start = Date.now();
  return pool.query(text, params)
    .then(res => {
      const duration = Date.now() - start;
      logger.info('Executed query', { text, duration, rows: res.rowCount });
      return res;
    })
    .catch(err => {
      logger.error('Query error', { text, err });
      throw err;
    });
}