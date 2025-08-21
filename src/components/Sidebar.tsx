import React from 'react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4 shadow-md">
      <ul>
        <li><a href="#" className="block py-2 px-4 hover:bg-gray-200">Dashboard</a></li>
        <li><a href="#" className="block py-2 px-4 hover:bg-gray-200">Notifications</a></li>
        <li><a href="#" className="block py-2 px-4 hover:bg-gray-200">Settings</a></li>
      </ul>
    </aside>
  );
};