import React, { useState } from 'react';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="border-b">
        <nav className="-mb-px flex">
          {tabs.map((tab, index) => (
            <button
              key={tab.label}
              className={`mr-4 py-2 text-sm font-medium ${
                index === activeTab ? 'border-b-2 border-indigo-500 text-indigo-500' : 'text-gray-500'
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;