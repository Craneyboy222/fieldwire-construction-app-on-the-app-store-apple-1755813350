import React from 'react';

interface FilterProps {
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selectedOption, onSelect }) => {
  return (
    <div className="flex space-x-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`p-2 border ${selectedOption === option ? 'bg-blue-500 text-white' : 'bg-white text-black'}`}
          aria-pressed={selectedOption === option}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;