import React from 'react';
import 'tailwindcss/tailwind.css';

interface NotificationProps {
  message: string;
  timestamp: string;
  readStatus: boolean;
}

const Notification: React.FC<NotificationProps> = ({ message, timestamp, readStatus }) => {
  return (
    <div className={`p-4 ${readStatus ? 'bg-gray-100' : 'bg-blue-100'}`}>
      <div className="text-sm">
        <span>{message}</span>
        <br />
        <span className="text-xs text-gray-500">{timestamp}</span>
      </div>
    </div>
  );
};

export default Notification;
