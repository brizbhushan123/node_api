import cron from 'node-cron';
import { NotificationModel } from '../models/notification.model';
import { logger } from '../config/logger';

export function startCleanupJobs(): void {
  // Delete read notifications older than 30 days — runs at midnight daily
  cron.schedule('0 0 * * *', async () => {
    try {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 30);
      const result = await NotificationModel.deleteMany({ isRead: true, createdAt: { $lt: cutoff } });
      logger.info('Old notifications cleaned up', { deleted: result.deletedCount });
    } catch (err) {
      logger.error('Cleanup job failed', { err });
    }
  });

  logger.info('Cleanup cron jobs started');
}
