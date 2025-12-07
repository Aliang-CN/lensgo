import React, { useState, useRef } from 'react';
import { editImage, ensureApiKey } from '../services/geminiService';
import { Upload, Wand2, Loader2, Image as ImageIcon } from 'lucide-react';

const StyleTransfer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || !selectedImage) return;
    setLoading(true);
    setError(null);
    try {
      const hasKey = await ensureApiKey();
      if (!hasKey) {
        throw new Error("API Key is required.");
      }
      
      const base64Data = selectedImage.split(',')[1];
      // Simple mime type extraction, ideally generic
      const mimeType = selectedImage.split(';')[0].split(':')[1];

      const editedImageUrl = await editImage(prompt, base64Data, mimeType);
      setResult(editedImageUrl);

    } catch (err: any) {
      setError(err.message || "Style transfer failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full">
      <div className="w-1/3 border-r border-gray-800 p-6 flex flex-col gap-6 overflow-y-auto">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Style Transfer</h2>
          <p className="text-gray-400 text-sm">Upload an image and use a prompt to transform its style.</p>
        </div>

        {/* Upload Area */}
        <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-700 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-800/50 hover:border-gray-500 transition-all"
        >
             {selectedImage ? (
                 <img src={selectedImage} alt="Preview" className="max-h-40 rounded shadow-lg object-contain" />
             ) : (
                 <>
                    <Upload className="text-gray-500 mb-2" size={32} />
                    <p className="text-gray-400 text-sm">Click to upload source image</p>
                 </>
             )}
             <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">Style Prompt</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-32 bg-gray-900 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            placeholder="e.g. Turn this into a Van Gogh painting, or Make it look like claymation..."
          />
        </div>

        <button 
            onClick={handleGenerate}
            disabled={loading || !prompt || !selectedImage}
            className={`w-full py-3 rounded-xl font-bold text-black transition-all flex items-center justify-center gap-2 ${
                loading || !prompt || !selectedImage
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                : 'bg-primary-500 hover:bg-primary-400 shadow-lg shadow-primary-500/20'
            }`}
        >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
            {loading ? 'Processing...' : 'Transfer Style'}
        </button>

        {error && (
            <div className="bg-red-900/50 border border-red-800 text-red-200 p-4 rounded-lg text-sm">
                {error}
            </div>
        )}
      </div>

      <div className="flex-1 bg-black/20 p-8 flex items-center justify-center">
         {result ? (
             <div className="max-w-full max-h-full">
                 <img src={result} alt="Style Transfer Result" className="rounded-lg shadow-2xl max-h-[80vh] object-contain" />
             </div>
         ) : (
             <div className="flex flex-col items-center justify-center text-gray-600">
                 <div className="w-24 h-24 bg-gray-800/50 rounded-2xl flex items-center justify-center mb-4">
                     <ImageIcon size={48} className="opacity-50" />
                 </div>
                 <p>Transformed image will appear here</p>
             </div>
         )}
      </div>
    </div>
  );
};

export default StyleTransfer;