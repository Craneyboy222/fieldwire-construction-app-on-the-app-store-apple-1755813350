import React, { useEffect } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import 'tailwindcss/tailwind.css';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-4 right-4 p-3 bg-gray-800 text-white rounded shadow-lg">
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <button onClick={onClose} aria-label="Close toast">
          <AiOutlineClose />
        </button>
      </div>
    </div>
  );
};

export default Toast;
