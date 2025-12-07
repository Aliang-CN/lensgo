import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { chatWithGemini } from '../services/geminiService';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
      { role: 'model', text: "Hello! I'm your AI creative assistant. I can help you brainstorm prompts, discuss ideas, or answer questions. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Convert internal message format to Gemini history format
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await chatWithGemini(history, userMsg.text);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please try again.", isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto p-4 md:p-8">
       <div className="flex-1 bg-[#1a1b20] rounded-2xl border border-gray-800 overflow-hidden flex flex-col shadow-2xl">
          <div className="p-4 border-b border-gray-800 bg-[#15161a] flex items-center gap-3">
             <div className="p-2 bg-primary-500 rounded-lg text-black">
                <Bot size={20} />
             </div>
             <div>
                 <h3 className="font-bold text-white">Gemini Assistant</h3>
                 <p className="text-xs text-gray-400">Powered by gemini-3-pro-preview</p>
             </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
             {messages.map((msg, idx) => (
                 <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                     {msg.role === 'model' && (
                         <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-500 flex-shrink-0 mt-1">
                             <Bot size={16} />
                         </div>
                     )}
                     <div className={`max-w-[80%] p-4 rounded-2xl ${
                         msg.role === 'user' 
                         ? 'bg-primary-500 text-black rounded-tr-none' 
                         : 'bg-gray-800 text-gray-200 rounded-tl-none'
                     }`}>
                         {msg.isError ? (
                             <span className="text-red-400">{msg.text}</span>
                         ) : (
                             <div className="prose prose-invert prose-sm">
                                <ReactMarkdown>{msg.text}</ReactMarkdown>
                             </div>
                         )}
                     </div>
                     {msg.role === 'user' && (
                         <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white flex-shrink-0 mt-1">
                             <User size={16} />
                         </div>
                     )}
                 </div>
             ))}
             {loading && (
                 <div className="flex gap-4 justify-start">
                     <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-500 flex-shrink-0">
                             <Bot size={16} />
                     </div>
                     <div className="bg-gray-800 p-4 rounded-2xl rounded-tl-none">
                         <Loader2 className="animate-spin text-gray-400" size={20} />
                     </div>
                 </div>
             )}
          </div>

          <div className="p-4 bg-[#15161a] border-t border-gray-800">
             <div className="relative">
                 <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="w-full bg-gray-900 text-white rounded-xl pl-4 pr-12 py-4 border border-gray-700 focus:outline-none focus:border-primary-500"
                 />
                 <button 
                    onClick={handleSend}
                    disabled={!input.trim() || loading}
                    className="absolute right-2 top-2 p-2 bg-primary-500 hover:bg-primary-400 text-black rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                 >
                    <Send size={20} />
                 </button>
             </div>
          </div>
       </div>
    </div>
  );
};

export default ChatBot;