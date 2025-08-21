import { Pool } from 'pg';

export class ConnectionPoolService {
  private static pool: Pool;

  static getPool(): Pool {
    if (!ConnectionPoolService.pool) {
      ConnectionPoolService.pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
      });
    }
    return ConnectionPoolService.pool;
  }
}