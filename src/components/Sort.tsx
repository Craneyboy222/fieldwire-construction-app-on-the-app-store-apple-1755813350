import React from 'react';

interface SortProps {
  options: string[];
  selectedOption: string;
  onSort: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selectedOption, onSort }) => {
  return (
    <div className="flex space-x-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSort(option)}
          className={`p-2 border ${selectedOption === option ? 'bg-blue-500 text-white' : 'bg-white text-black'}`}
          aria-pressed={selectedOption === option}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Sort;