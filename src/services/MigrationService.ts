import { Pool } from 'pg';
import { runMigrations } from '../lib/migrations';

export class MigrationService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async migrate() {
    try {
      await runMigrations(this.pool);
      console.log('Migrations completed successfully');
    } catch (err) {
      console.error('Migration error:', err);
      throw new Error('Migration failed');
    }
  }
}