import React, { useState } from "react";

const TabComponent = () => {
  const [activeTab, setActiveTab] = useState(null);

  const tabItems = [
    { id: 1, content: "TAB 1" },
    { id: 2, content: "TAB 2" },
    { id: 3, content: "TAB 3" },
  ];

  const handleTabClick = (id) => {
    setActiveTab(prev => (prev === id ? null : id));
  };

  return (
    <div>
      <div className="flex justify-items-center-safe gap-3">
        {tabItems.map(tab => (
          <button
            key={tab.id}
            className={`tabs ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => handleTabClick(tab.id)}
          >
            Tab {tab.id}
          </button>
        ))}
      </div>

      <div className="flex">
        {tabItems.map(
          tab =>
            activeTab === tab.id && (
              <p key={tab.id}>{tab.content}</p>
            )
        )}
      </div>
    </div>
  );
};

export default TabComponent;
