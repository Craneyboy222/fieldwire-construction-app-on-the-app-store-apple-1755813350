import React from 'react';

interface MetricProps {
  title: string;
  value: number;
  change: number;
  unit?: string;
}

const Metric: React.FC<MetricProps> = ({ title, value, change, unit = "" }) => {
  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="flex items-center">
        <h4 className="text-lg font-semibold text-gray-700">{title}</h4>
        <span className={`ml-2 text-sm ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>{change >= 0 ? "+" : ""}{change}%</span>
      </div>
      <p className="text-2xl font-bold text-blue-500">{value}{unit}</p>
    </div>
  );
};

export default Metric;
