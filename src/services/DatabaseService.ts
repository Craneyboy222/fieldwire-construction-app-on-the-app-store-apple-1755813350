import { Pool } from 'pg';
import { validateData, ValidationError } from '../lib/validation';

export class DatabaseService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async query(text: string, params: any[]) {
    const client = await this.pool.connect();
    try {
      return await client.query(text, params);
    } catch (err) {
      console.error('Database query error:', err);
      throw new Error('Database query failed');
    } finally {
      client.release();
    }
  }

  async insert(tableName: string, data: object) {
    try {
      validateData(tableName, data);
      const keys = Object.keys(data);
      const values = Object.values(data);
      const query = `INSERT INTO ${tableName} (${keys.join(', ')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING *`;
      const result = await this.query(query, values);
      return result.rows[0];
    } catch (err) {
      if (err instanceof ValidationError) {
        throw new Error(`Validation error: ${err.message}`);
      }
      throw err;
    }
  }

  async update(tableName: string, id: number, data: object) {
    try {
      validateData(tableName, data);
      const keys = Object.keys(data);
      const values = Object.values(data);
      const query = `UPDATE ${tableName} SET ${keys.map((key, i) => `${key} = $${i + 1}`).join(', ')} WHERE id = $${keys.length + 1} RETURNING *`;
      const result = await this.query(query, [...values, id]);
      return result.rows[0];
    } catch (err) {
      if (err instanceof ValidationError) {
        throw new Error(`Validation error: ${err.message}`);
      }
      throw err;
    }
  }

  async delete(tableName: string, id: number) {
    try {
      const query = `DELETE FROM ${tableName} WHERE id = $1`;
      await this.query(query, [id]);
    } catch (err) {
      console.error('Delete operation failed:', err);
      throw new Error('Delete operation failed');
    }
  }
}