import { useState } from 'react';

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = () => {
    if (permission === 'default') {
      Notification.requestPermission().then(permission => {
        setPermission(permission);
      });
    }
  };

  const sendNotification = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { permission, requestPermission, sendNotification };
};