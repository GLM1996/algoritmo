
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
// Fix: Added missing GlassCard import to resolve 'Cannot find name GlassCard' error at lines 143 and 193
import { GlassCard } from './GlassCard';
// Fix: Added GoogleGenAI and Type imports for integration with Gemini API
import { GoogleGenAI, Type } from "@google/genai";

interface Widget {
  type: 'metric' | 'chart' | 'actions' | 'info';
  data: any;
}

const chartData = [
  { name: 'W1', value: 4000 },
  { name: 'W2', value: 3000 },
  { name: 'W3', value: 5000 },
  { name: 'W4', value: 4500 },
  { name: 'W5', value: 6500 },
];

export const AICommander: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [isListening, setIsListening] = useState(false);
  // Fix: Added isLoading state to provide feedback during AI content generation
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await processQuery(query);
  };

  // Fix: Implemented asynchronous Gemini AI processing to handle natural language financial queries
  const processQuery = async (q: string) => {
    if (!q.trim()) return;
    setIsLoading(true);
    
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      if (!apiKey) {
        throw new Error('API key not configured');
      }

      const ai = new GoogleGenAI(apiKey);
      const model = ai.getGenerativeModel({ 
        model: 'gemini-1.5-flash',
        systemInstruction: `You are the AI Commander, a financial orchestration assistant for Algoritmo. 
          Your goal is to help users understand their business finances, access federal financing, and optimize credit.
          You must respond with a JSON object containing a 'widgets' array.
          Each widget can be of type: 'metric', 'chart', 'actions', or 'info'.
          - 'metric': data { title, value, trend, color (e.g., 'text-primary', 'text-accent', 'text-white') }
          - 'chart': data { title, value } (Note: chart values are for visualization only)
          - 'actions': data (an array of strings representing quick actions)
          - 'info': data { title, items (array of { label, detail }) }`
      });

      const result = await model.generateContent({
        contents: q,
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              widgets: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    data: { 
                      type: Type.OBJECT, 
                      properties: {
                        title: { type: Type.STRING },
                        value: { type: Type.STRING },
                        trend: { type: Type.STRING },
                        color: { type: Type.STRING }
                      } 
                    }
                  },
                  required: ['type', 'data']
                }
              }
            },
            required: ['widgets']
          }
        }
      });

      const response = result.response;
      const text = response.text();
      if (text) {
        const parsed = JSON.parse(text);
        setWidgets(parsed.widgets || []);
      }
    } catch (error) {
      console.error("AI Commander Generation Error:", error);
      // Fallback widget for user experience safety
      setWidgets([{
        type: 'metric',
        data: { 
          title: 'AI Assistant', 
          value: 'System Busy', 
          trend: 'Please try your request again or check API configuration.', 
          color: 'text-accent' 
        }
      }]);
    } finally {
      setIsLoading(false);
      setQuery('');
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-background-dark/70 backdrop-blur-xl z-[9998] transition-all duration-400"
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[800px] z-[9999]">
        <motion.div
          animate={{ height: isOpen ? 'auto' : 64 }}
          className="liquid-glass rounded-[24px] border border-primary/30 shadow-[0_-8px_32px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col relative"
        >
          {/* Fix: Added a loading progress bar to indicate active AI generation */}
          {isLoading && (
            <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 overflow-hidden z-20">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="w-1/2 h-full bg-primary"
              />
            </div>
          )}

          {/* Active Widgets Area */}
          <AnimatePresence>
            {isOpen && widgets.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 perspective-1000"
              >
                {widgets.map((widget, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -5 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 100, delay: i * 0.1 }}
                    whileHover={{ rotateY: 5, rotateX: 2, translateZ: 20 }}
                    className="preserve-3d"
                  >
                    {/* Fix: Resolved line 143/193 errors by providing the imported GlassCard component */}
                    <GlassCard className="p-6 bg-white/5 border-white/10 shadow-2xl h-full flex flex-col justify-between">
                      {widget.type === 'metric' && (
                        <div className="space-y-4">
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{widget.data.title}</p>
                          <h4 className={`text-4xl font-black ${widget.data.color}`}>{widget.data.value}</h4>
                          <p className="text-xs font-bold text-slate-400">{widget.data.trend}</p>
                        </div>
                      )}
                      
                      {widget.type === 'chart' && (
                        <div className="space-y-4 h-full">
                          <div className="flex justify-between items-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{widget.data.title}</p>
                            <span className="text-xs font-black text-primary">{widget.data.value}</span>
                          </div>
                          <div className="h-32 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={chartData}>
                                <Area type="monotone" dataKey="value" stroke="#00D9A3" fill="rgba(0, 217, 163, 0.2)" />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )}

                      {widget.type === 'actions' && (
                        <div className="space-y-3">
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Quick Actions</p>
                          {(Array.isArray(widget.data) ? widget.data : (widget.data.actions || [])).map((act: string, idx: number) => (
                            <button key={idx} className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-white hover:bg-primary hover:text-slate-900 transition-all text-left flex justify-between items-center group">
                              {act}
                              <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {widget.type === 'info' && (
                        <div className="space-y-4">
                           <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{widget.data.title}</p>
                           <div className="space-y-3">
                              {widget.data.items?.map((item: any, idx: number) => (
                                <div key={idx} className="flex flex-col gap-0.5">
                                   <p className="text-xs font-black text-white">{item.label}</p>
                                   <p className="text-[10px] text-slate-500">{item.detail}</p>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input Bar */}
          <form onSubmit={handleSearch} className="h-16 flex items-center px-6 gap-4 border-t border-white/5 relative bg-white/5">
             <motion.div 
               animate={{ scale: isOpen ? 1.1 : 1 }}
               className="text-primary"
             >
                <span className="material-symbols-outlined text-[28px] text-glow">smart_toy</span>
             </motion.div>
             
             <input
               ref={inputRef}
               type="text"
               value={query}
               onChange={(e) => setQuery(e.target.value)}
               placeholder={isLoading ? "Thinking..." : "Ask AI Commander anything... (Press '/' to activate)"}
               disabled={isLoading}
               className="flex-1 bg-transparent border-none outline-none text-sm font-medium placeholder-slate-500 text-white"
               onFocus={() => setIsOpen(true)}
             />

             {/* Voice Visualizer */}
             {isListening && (
               <div className="flex items-center gap-1 h-4">
                 {[...Array(5)].map((_, i) => (
                   <div key={i} className={`w-0.5 bg-primary animate-wave`} style={{ animationDelay: `${i * 0.1}s` }} />
                 ))}
               </div>
             )}

             <button 
               type="button"
               onClick={() => setIsListening(!isListening)}
               className={`size-10 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-red-500 text-white' : 'hover:bg-white/10 text-slate-400'}`}
             >
               <span className="material-symbols-outlined">{isListening ? 'mic' : 'mic_none'}</span>
             </button>

             <div className="hidden sm:flex items-center gap-2 px-3 py-1 liquid-glass rounded-lg border border-white/10 opacity-40">
                <span className="text-[10px] font-black">⌘</span>
                <span className="text-[10px] font-black">K</span>
             </div>
          </form>
        </motion.div>
      </div>
    </>
  );
};
