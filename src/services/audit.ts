import { AuditLog } from '../models/AuditLog';

export const logSecurityEvent = async (userId: string, event: string) => {
    await AuditLog.create({ userId, event, timestamp: new Date() });
};