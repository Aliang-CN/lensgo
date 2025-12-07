import React, { useState } from 'react';
import { AspectRatio, ImageSize } from '../types';
import { generateImage, ensureApiKey } from '../services/geminiService';
import { Image as ImageIcon, Download, Share2, Loader2, RefreshCw } from 'lucide-react';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [size, setSize] = useState<ImageSize>('1K');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setError(null);
    setLoading(true);

    try {
      const hasKey = await ensureApiKey();
      if (!hasKey) {
        throw new Error("API Key is required to use this premium feature.");
      }

      const imageUrl = await generateImage(prompt, aspectRatio, size);
      setResult(imageUrl);
    } catch (err: any) {
      setError(err.message || "Failed to generate image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full">
      {/* Controls Panel */}
      <div className="w-1/3 border-r border-gray-800 p-6 flex flex-col gap-6 overflow-y-auto">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Create Images</h2>
          <p className="text-gray-400 text-sm">Turn text into stunning visuals with Gemini 3 Pro.</p>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">Prompt</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-32 bg-gray-900 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            placeholder="Describe the image you want to create... e.g. A futuristic city made of crystal at sunset"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Aspect Ratio</label>
            <select 
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
                <option value="1:1">1:1 (Square)</option>
                <option value="3:4">3:4 (Portrait)</option>
                <option value="4:3">4:3 (Landscape)</option>
                <option value="9:16">9:16 (Story)</option>
                <option value="16:9">16:9 (Cinema)</option>
            </select>
            </div>

            <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Image Size</label>
            <select 
                value={size}
                onChange={(e) => setSize(e.target.value as ImageSize)}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
                <option value="1K">1K (Standard)</option>
                <option value="2K">2K (High Res)</option>
                <option value="4K">4K (Ultra HD)</option>
            </select>
            </div>
        </div>

        <button 
            onClick={handleGenerate}
            disabled={loading || !prompt}
            className={`w-full py-3 rounded-xl font-bold text-black transition-all flex items-center justify-center gap-2 ${
                loading || !prompt 
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                : 'bg-primary-500 hover:bg-primary-400 shadow-lg shadow-primary-500/20'
            }`}
        >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <ImageIcon size={20} />}
            {loading ? 'Generating...' : 'Generate Image'}
        </button>

        {error && (
            <div className="bg-red-900/50 border border-red-800 text-red-200 p-4 rounded-lg text-sm">
                {error}
            </div>
        )}
      </div>

      {/* Preview Panel */}
      <div className="flex-1 bg-black/20 p-8 flex items-center justify-center relative overflow-hidden">
         {result ? (
             <div className="relative group max-h-full max-w-full">
                 <img src={result} alt="Generated" className="max-h-[80vh] rounded-lg shadow-2xl object-contain" />
                 <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button className="p-2 bg-black/50 hover:bg-black/70 text-white rounded-lg backdrop-blur-sm transition-colors">
                        <Download size={20} />
                     </button>
                     <button className="p-2 bg-black/50 hover:bg-black/70 text-white rounded-lg backdrop-blur-sm transition-colors">
                        <Share2 size={20} />
                     </button>
                 </div>
             </div>
         ) : (
             <div className="flex flex-col items-center justify-center text-gray-600">
                 <div className="w-24 h-24 bg-gray-800/50 rounded-2xl flex items-center justify-center mb-4">
                     <ImageIcon size={48} className="opacity-50" />
                 </div>
                 <p>Your generated artwork will appear here</p>
             </div>
         )}
      </div>
    </div>
  );
};

export default ImageGenerator;