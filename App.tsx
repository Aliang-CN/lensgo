import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Home from './components/Home';
import ImageGenerator from './components/ImageGenerator';
import VideoGenerator from './components/VideoGenerator';
import ChatBot from './components/ChatBot';
import StyleTransfer from './components/StyleTransfer';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home setView={setCurrentView} />;
      case 'create-images':
        return <ImageGenerator />;
      case 'text-to-video':
        return <VideoGenerator />;
      case 'chat':
        return <ChatBot />;
      case 'style-transfer':
        return <StyleTransfer />;
      default:
        return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f1014] text-gray-100 font-sans">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <div className="flex-1 flex flex-col ml-64">
        <TopBar />
        <main className="flex-1 pt-16 overflow-y-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;