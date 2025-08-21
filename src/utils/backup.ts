import { exec } from 'child_process';
import { logError } from './logger';

export function backupDatabase() {
  const command = `pg_dump ${process.env.DB_NAME} -h ${process.env.DB_HOST} -U ${process.env.DB_USER} > backup.sql`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Error during database backup', error);
      throw error;
    }
    console.log('Database backup completed successfully');
  });
}

export function restoreDatabase() {
  const command = `psql ${process.env.DB_NAME} -h ${process.env.DB_HOST} -U ${process.env.DB_USER} < backup.sql`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Error during database restore', error);
      throw error;
    }
    console.log('Database restore completed successfully');
  });
}