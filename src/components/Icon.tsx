import React from 'react';
import { IconType } from 'react-icons';
import 'tailwindcss/tailwind.css';

interface IconProps {
  icon: IconType;
  size?: number;
  ariaLabel: string;
}

const Icon: React.FC<IconProps> = ({ icon: IconComponent, size = 24, ariaLabel }) => {
  return <IconComponent size={size} aria-label={ariaLabel} />;
};

export default Icon;
