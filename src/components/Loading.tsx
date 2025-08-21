import React from 'react';

interface LoadingProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ size = 'medium', message = 'Loading...' }) => {
  return (
    <div role="status" aria-live="polite" className={`flex justify-center items-center my-4 ${size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : 'text-base'}`}> 
      <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a12 12 0 00-12 12h4z"></path>
      </svg>
      {message}
    </div>
  );
};

export default Loading;
