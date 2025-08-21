import { Pool } from 'pg';
import { IIssue } from '../models/Issue';
import { BaseRepository } from './BaseRepository';

export class IssueRepository extends BaseRepository<IIssue> {
  constructor(pool: Pool) {
    super(pool, 'issues');
  }

  async findByProjectId(projectId: number): Promise<IIssue[]> {
    const query = 'SELECT * FROM issues WHERE project_id = $1';
    const result = await this.pool.query(query, [projectId]);
    return result.rows;
  }

  async create(issue: IIssue): Promise<IIssue> {
    const query = 'INSERT INTO issues (project_id, reported_by, description, status, created_at) VALUES ($1, $2, $3, $4, $5) RETURNING *';
    const values = [issue.project_id, issue.reported_by, issue.description, issue.status, issue.created_at];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}