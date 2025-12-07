import React, { useState } from 'react';
import { generateVideo, ensureApiKey } from '../services/geminiService';
import { Video, Loader2, Play } from 'lucide-react';

const VideoGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setError(null);
    setLoading(true);
    setVideoUrl(null);
    setStatusMessage('Initializing...');

    try {
      const hasKey = await ensureApiKey();
      if (!hasKey) {
        throw new Error("API Key is required for Veo video generation.");
      }

      const url = await generateVideo(prompt, (msg) => setStatusMessage(msg));
      setVideoUrl(url);
    } catch (err: any) {
      setError(err.message || "Video generation failed.");
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  return (
    <div className="flex h-full">
      <div className="w-1/3 border-r border-gray-800 p-6 flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              Text to Video <span className="text-xs bg-primary-500/20 text-primary-500 px-2 py-0.5 rounded border border-primary-500/30">Veo</span>
          </h2>
          <p className="text-gray-400 text-sm">Create cinema-quality videos from text descriptions.</p>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">Prompt</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-40 bg-gray-900 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            placeholder="A cinematic drone shot of a futuristic cyberpunk city in rain, neon lights reflecting..."
          />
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
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Video size={20} />}
            {loading ? 'Generating...' : 'Generate Video'}
        </button>

        {loading && (
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 flex flex-col items-center text-center">
                <Loader2 className="animate-spin text-primary-500 mb-2" size={24}/>
                <p className="text-sm text-gray-300 animate-pulse">{statusMessage}</p>
                <p className="text-xs text-gray-500 mt-2">This usually takes 1-2 minutes.</p>
            </div>
        )}

        {error && (
            <div className="bg-red-900/50 border border-red-800 text-red-200 p-4 rounded-lg text-sm">
                {error}
            </div>
        )}
      </div>

      <div className="flex-1 bg-black/20 p-8 flex items-center justify-center">
         {videoUrl ? (
             <div className="w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl relative">
                 <video 
                    src={videoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="w-full h-full object-contain"
                 />
             </div>
         ) : (
             <div className="flex flex-col items-center justify-center text-gray-600">
                 <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
                     <Play size={32} className="opacity-50 ml-2" />
                 </div>
                 <p>Generated video will appear here</p>
             </div>
         )}
      </div>
    </div>
  );
};

export default VideoGenerator;