import schedule from 'node-schedule';
import { exec } from 'child_process';

export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  private scheduleBackup() {
    schedule.scheduleJob('0 3 * * *', () => {
      this.backupDatabase();
    });
  }

  private backupDatabase() {
    exec('pg_dump -U user -h localhost dbname > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error('Error during backup:', error);
        return;
      }
      console.log('Backup completed:', stdout);
    });
  }
}
