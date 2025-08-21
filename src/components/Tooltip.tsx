import React, { ReactNode } from 'react';

interface TooltipProps {
  text: string;
  children: ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div className="relative inline-block">
      {children}
      <div className="absolute bottom-full mb-1 bg-black text-white text-xs rounded py-1 px-2">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;