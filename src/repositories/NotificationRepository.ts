import { Pool } from 'pg';
import { INotification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<INotification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async findByUserId(userId: number): Promise<INotification[]> {
    const query = 'SELECT * FROM notifications WHERE user_id = $1';
    const result = await this.pool.query(query, [userId]);
    return result.rows;
  }

  async create(notification: INotification): Promise<INotification> {
    const query = 'INSERT INTO notifications (user_id, message, read_status, timestamp) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [notification.user_id, notification.message, notification.read_status, notification.timestamp];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}