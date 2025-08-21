/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in the pool
  min: 5, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // Time in ms before an idle connection is closed
  connectionTimeoutMillis: 2000, // Time in ms to wait for a connection to be established
  ssl: true // Use SSL for connections
};