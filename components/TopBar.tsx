import React from 'react';
import { Bell, User } from 'lucide-react';

const TopBar: React.FC = () => {
  const handleKeySelect = async () => {
      if (window.aistudio?.openSelectKey) {
          await window.aistudio.openSelectKey();
      } else {
          alert("API Key selection is managed by the hosting environment.");
      }
  };

  return (
    <div className="h-16 border-b border-gray-800 bg-[#0f1014] flex items-center justify-between px-8 fixed top-0 left-64 right-0 z-40">
      <div className="flex items-center gap-4">
        {/* Breadcrumbs or Title could go here */}
      </div>
      <div className="flex items-center gap-4">
        <button 
            onClick={handleKeySelect}
            className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg border border-gray-700 transition-colors"
        >
            API Key Config
        </button>
        <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
        </button>
        <button className="flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-black px-4 py-2 rounded-lg font-medium transition-colors">
           <User size={18} />
           <span>Log In</span>
        </button>
      </div>
    </div>
  );
};

export default TopBar;