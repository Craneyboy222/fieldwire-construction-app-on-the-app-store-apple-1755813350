import { Pool } from 'pg';
import { ITask } from '../models/Task';
import { BaseRepository } from './BaseRepository';

export class TaskRepository extends BaseRepository<ITask> {
  constructor(pool: Pool) {
    super(pool, 'tasks');
  }

  async findByProjectId(projectId: number): Promise<ITask[]> {
    const query = 'SELECT * FROM tasks WHERE project_id = $1';
    const result = await this.pool.query(query, [projectId]);
    return result.rows;
  }

  async create(task: ITask): Promise<ITask> {
    const query = 'INSERT INTO tasks (project_id, assigned_to, title, description, status, priority, due_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *';
    const values = [task.project_id, task.assigned_to, task.title, task.description, task.status, task.priority, task.due_date];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}