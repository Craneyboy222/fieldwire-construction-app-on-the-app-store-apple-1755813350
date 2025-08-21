import { Pool } from 'pg';

export class SeedingService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async seed() {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      // Add seeding logic here
      await client.query('COMMIT');
      console.log('Seeding completed successfully');
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('Seeding error:', err);
      throw new Error('Seeding failed');
    } finally {
      client.release();
    }
  }
}