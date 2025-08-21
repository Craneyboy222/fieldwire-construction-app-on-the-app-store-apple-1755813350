import React from 'react';

interface AvatarProps {
  src: string;
  alt: string;
  size?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = '8' }) => {
  return (
    <img
      className={`inline-block h-${size} w-${size} rounded-full`}
      src={src}
      alt={alt}
    />
  );
};

export default Avatar;