import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  totalStars?: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRate = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {Array.from({ length: totalStars }, (_, index) => (
        <FaStar
          key={index}
          size={24}
          className={index < rating ? 'text-yellow-500' : 'text-gray-300'}
          onClick={() => handleRate(index + 1)}
          aria-label={`Rate ${index + 1} out of ${totalStars}`}
        />
      ))}
    </div>
  );
};

export default Rating;