import React from 'react';
import { Home, Image, Video, Wand2, Box, History, MessageSquare } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'create-images', label: 'Create Images', icon: Image },
    { id: 'text-to-video', label: 'Text to Video', icon: Video },
    { id: 'style-transfer', label: 'Style Transfer', icon: Wand2 },
    { id: 'chat', label: 'AI Chat', icon: MessageSquare },
  ];

  return (
    <div className="w-64 h-screen bg-[#0f1014] border-r border-gray-800 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2 italic">
          <span>LensGo</span>
          <span className="text-primary-500 not-italic">AI</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
          AI Generation
        </div>
        {menuItems.map((item) => {
           const Icon = item.icon;
           const isActive = currentView === item.id;
           return (
             <button
               key={item.id}
               onClick={() => setView(item.id as ViewState)}
               className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                 isActive 
                   ? 'bg-gray-800 text-white shadow-lg shadow-black/20' 
                   : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-100'
               }`}
             >
               <Icon size={20} className={isActive ? 'text-primary-500' : 'text-gray-500 group-hover:text-gray-300'} />
               <span className="font-medium">{item.label}</span>
             </button>
           );
        })}

        <div className="mt-8 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
          My Assets
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800/50 hover:text-gray-100 transition-all">
          <Box size={20} />
          <span className="font-medium">Training & Models</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800/50 hover:text-gray-100 transition-all">
          <History size={20} />
          <span className="font-medium">Generation History</span>
        </button>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gradient-to-r from-primary-600 to-primary-400 rounded-xl p-4 text-center">
            <p className="text-black font-bold text-sm mb-1">Go Pro</p>
            <p className="text-black/70 text-xs">Unlock all features</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;