import React, { useState } from 'react';

interface DropdownProps {
  label: string;
  options: string[];
  onSelect: (option: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ label, options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white shadow-md rounded p-2"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {label}
      </button>
      {isOpen && (
        <ul
          className="absolute mt-1 bg-white shadow-lg rounded w-full z-10"
          role="listbox"
          aria-labelledby="dropdown"
        >
          {options.map((option) => (
            <li
              key={option}
              onClick={() => {
                onSelect(option);
                setIsOpen(false);
              }}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              role="option"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;