import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import 'tailwindcss/tailwind.css';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  const alertColors = {
    success: 'bg-green-100 border-green-500 text-green-700',
    error: 'bg-red-100 border-red-500 text-red-700',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700',
  };

  return (
    <div
      role="alert"
      className={`border-l-4 p-4 ${alertColors[type]}`}
    >
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <button onClick={onClose} aria-label="Close alert">
          <AiOutlineClose />
        </button>
      </div>
    </div>
  );
};

export default Alert;
