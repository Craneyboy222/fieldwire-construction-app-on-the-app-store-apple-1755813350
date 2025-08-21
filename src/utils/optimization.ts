/* Optimization utilities */
import { Pool } from 'pg';

export const dbPool = new Pool({
  max: 20, // Optimize connection pooling
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

export const optimizeQueries = async () => {
  // Example: Create necessary indexes for optimization
  const client = await dbPool.connect();
  try {
    await client.query('CREATE INDEX IF NOT EXISTS idx_project_status ON Projects(status);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_task_priority ON Tasks(priority);');
  } finally {
    client.release();
  }
};

// Call this function during application startup
dbPool.on('connect', () => optimizeQueries());