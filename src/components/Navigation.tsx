import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-200 p-2 mb-4 rounded shadow-inner">
      <ul className="flex space-x-4">
        <li>
          <NavLink to="/projects" className="hover:underline" activeClassName="font-bold">
            Projects
          </NavLink>
        </li>
        <li>
          <NavLink to="/tasks" className="hover:underline" activeClassName="font-bold">
            Tasks
          </NavLink>
        </li>
        <li>
          <NavLink to="/blueprints" className="hover:underline" activeClassName="font-bold">
            Blueprints
          </NavLink>
        </li>
        <li>
          <NavLink to="/issues" className="hover:underline" activeClassName="font-bold">
            Issues
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};