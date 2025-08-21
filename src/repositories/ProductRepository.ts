import { Pool } from 'pg';
import { IProject } from '../models/Project';
import { BaseRepository } from './BaseRepository';

export class ProjectRepository extends BaseRepository<IProject> {
  constructor(pool: Pool) {
    super(pool, 'projects');
  }

  async findByStatus(status: string): Promise<IProject[]> {
    const query = 'SELECT * FROM projects WHERE status = $1';
    const result = await this.pool.query(query, [status]);
    return result.rows;
  }

  async create(project: IProject): Promise<IProject> {
    const query = 'INSERT INTO projects (name, description, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *';
    const values = [project.name, project.description, project.start_date, project.end_date, project.status];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}