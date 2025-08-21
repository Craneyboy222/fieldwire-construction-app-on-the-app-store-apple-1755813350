import { Pool } from 'pg';
import { IUser } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<IUser> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await this.pool.query(query, [email]);
    if (result.rows.length > 0) {
      return result.rows[0];
    }
    return null;
  }

  async create(user: IUser): Promise<IUser> {
    const query = 'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [user.name, user.email, user.password_hash, user.role];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}