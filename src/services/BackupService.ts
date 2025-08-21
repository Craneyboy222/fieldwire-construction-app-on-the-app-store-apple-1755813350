import { exec } from 'child_process';

export class BackupService {
  private dbName: string;
  private backupPath: string;

  constructor(dbName: string, backupPath: string) {
    this.dbName = dbName;
    this.backupPath = backupPath;
  }

  backup() {
    const command = `pg_dump ${this.dbName} > ${this.backupPath}`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw new Error('Backup failed');
      }
      console.log('Backup completed successfully');
    });
  }
}