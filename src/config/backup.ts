/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'daily', 'weekly', 'monthly'
  time: '03:00', // Backup time in 24-hour format
  retentionPeriod: 30, // Number of days to retain backups
  storageLocation: 's3://enterprise-app-backups',
  encryption: true // Enable encryption for backups
};