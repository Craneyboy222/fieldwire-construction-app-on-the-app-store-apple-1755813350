import React from 'react';
import 'tailwindcss/tailwind.css';

interface ReviewProps {
  title: string;
  description: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ title, description, rating }) => {
  return (
    <div className="border p-4 rounded-md">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-700">{description}</p>
      <div className="flex items-center mt-2">
        <span className="text-yellow-500">{'★'.repeat(rating)}</span>
        <span className="text-gray-300">{'★'.repeat(5 - rating)}</span>
      </div>
    </div>
  );
};

export default Review;
