import { Pool } from 'pg';
import { IAuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<IAuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async findByUserId(userId: number): Promise<IAuditLog[]> {
    const query = 'SELECT * FROM audit_logs WHERE user_id = $1';
    const result = await this.pool.query(query, [userId]);
    return result.rows;
  }

  async create(log: IAuditLog): Promise<IAuditLog> {
    const query = 'INSERT INTO audit_logs (user_id, action, timestamp, details) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [log.user_id, log.action, log.timestamp, log.details];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}