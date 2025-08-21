import React from 'react';

interface StatsProps {
  label: string;
  value: number | string;
  description?: string;
}

const Stats: React.FC<StatsProps> = ({ label, value, description }) => {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold text-gray-700">{label}</h3>
      <p className="text-2xl font-bold text-blue-500">{value}</p>
      {description && <p className="text-sm text-gray-500">{description}</p>}
    </div>
  );
};

export default Stats;
