import React from 'react';

interface TimelineItem {
  date: string;
  content: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div key={index} className="relative mb-8">
          <span className="absolute left-0 flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full -mt-1.5">
            <span className="text-white">{index + 1}</span>
          </span>
          <div className="ml-12">
            <time className="text-sm font-bold text-gray-500">{item.date}</time>
            <div className="mt-2 text-gray-700">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
