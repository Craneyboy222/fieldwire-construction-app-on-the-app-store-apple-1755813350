import { Notification } from '../models/notification';
import { ErrorHandler } from '../middlewares/errorHandler';
import { sendPushNotification } from '../utils/notificationUtils';

export class NotificationService {
  async createNotification(data: { userId: string; message: string; }) {
    try {
      const notification = new Notification(data);
      await notification.save();
      sendPushNotification(data.userId, data.message);
      return notification;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error creating notification');
    }
  }

  async getNotificationsForUser(userId: string) {
    try {
      const notifications = await Notification.find({ userId });
      return notifications;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error retrieving notifications');
    }
  }

  async markAsRead(notificationId: string) {
    try {
      const notification = await Notification.findByIdAndUpdate(notificationId, { read_status: true }, { new: true });
      if (!notification) throw new Error('Notification not found');
      return notification;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error marking notification as read');
    }
  }
}