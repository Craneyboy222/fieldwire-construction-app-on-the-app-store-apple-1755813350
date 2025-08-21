import React from 'react';
import { NavLink } from 'react-router-dom';

interface MenuItem {
  label: string;
  to: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main Menu">
      <ul className="flex space-x-4">
        {items.map((item) => (
          <li key={item.label}>
            <NavLink
              to={item.to}
              className="text-gray-600 hover:text-gray-800"
              activeClassName="text-indigo-600"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;