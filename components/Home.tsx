import React from 'react';
import { ViewState } from '../types';
import { Wand2, Image, Video, Box, ArrowRight } from 'lucide-react';

interface HomeProps {
  setView: (view: ViewState) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  const tools = [
    {
      id: 'style-transfer',
      title: 'Style Transfer',
      description: 'Change the style of an image with text prompts.',
      icon: Wand2,
      image: 'https://picsum.photos/400/250?random=1',
      action: 'Try it now'
    },
    {
      id: 'create-images',
      title: 'Create Images',
      description: 'Generate high quality images using text prompts and Gemini 3 Pro.',
      icon: Image,
      image: 'https://picsum.photos/400/250?random=2',
      action: 'Generate'
    },
    {
      id: 'text-to-video',
      title: 'Text to Video',
      description: 'Create amazing videos from text using Veo 3.1.',
      icon: Video,
      image: 'https://picsum.photos/400/250?random=3',
      action: 'Create Video'
    },
    {
      id: 'chat',
      title: 'AI Chat Assistant',
      description: 'Ask questions and brainstorm ideas with Gemini.',
      icon: Box,
      image: 'https://picsum.photos/400/250?random=4',
      action: 'Start Chat'
    }
  ];

  return (
    <div className="p-8 space-y-12 pb-20">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden h-[400px] group">
        <img 
          src="https://picsum.photos/1200/600?random=10" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center px-12">
          <h2 className="text-5xl font-bold text-white mb-4">Claymation Style</h2>
          <p className="text-xl text-gray-200 max-w-lg mb-8">
            Explore your Clay World in Style Transfer! Create stunning claymation-style visuals instantly.
          </p>
          <button 
            onClick={() => setView('create-images')}
            className="w-fit bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-primary-400 transition-colors flex items-center gap-2"
          >
            Try it now <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Tools Grid */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">All Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => {
             const Icon = tool.icon;
             return (
              <div 
                key={tool.id}
                onClick={() => setView(tool.id as ViewState)}
                className="bg-[#1a1b20] rounded-2xl overflow-hidden group cursor-pointer border border-transparent hover:border-gray-700 transition-all hover:-translate-y-1"
              >
                <div className="h-40 overflow-hidden relative">
                  <img src={tool.image} alt={tool.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  <div className="absolute bottom-3 right-3 bg-primary-500 text-black p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowRight size={20} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-gray-800 rounded-lg text-primary-500">
                        <Icon size={20} />
                    </div>
                    <h4 className="font-bold text-lg text-gray-100">{tool.title}</h4>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{tool.description}</p>
                </div>
              </div>
             );
          })}
        </div>
      </div>

      {/* Feature Works - Horizontal Scroll */}
      <div>
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Feature Works</h3>
            <div className="flex gap-2">
                <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white"><ArrowRight className="rotate-180" size={20}/></button>
                <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white"><ArrowRight size={20}/></button>
            </div>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
             {[1,2,3,4,5].map(i => (
                 <div key={i} className="min-w-[300px] h-[200px] rounded-2xl overflow-hidden relative group cursor-pointer">
                     <img src={`https://picsum.photos/300/200?random=${i+20}`} className="w-full h-full object-cover" alt="Work" />
                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <p className="text-white opacity-0 group-hover:opacity-100 font-medium translate-y-4 group-hover:translate-y-0 transition-all">View</p>
                     </div>
                 </div>
             ))}
        </div>
      </div>
    </div>
  );
};

export default Home;