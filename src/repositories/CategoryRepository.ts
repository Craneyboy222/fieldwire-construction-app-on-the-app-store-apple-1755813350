import { Pool } from 'pg';
import { IBlueprint } from '../models/Blueprint';
import { BaseRepository } from './BaseRepository';

export class BlueprintRepository extends BaseRepository<IBlueprint> {
  constructor(pool: Pool) {
    super(pool, 'blueprints');
  }

  async findByProjectId(projectId: number): Promise<IBlueprint[]> {
    const query = 'SELECT * FROM blueprints WHERE project_id = $1';
    const result = await this.pool.query(query, [projectId]);
    return result.rows;
  }

  async create(blueprint: IBlueprint): Promise<IBlueprint> {
    const query = 'INSERT INTO blueprints (project_id, file_path, version) VALUES ($1, $2, $3) RETURNING *';
    const values = [blueprint.project_id, blueprint.file_path, blueprint.version];
    const result = await this.pool.query(query, values);
    return result.rows[0];
  }
}