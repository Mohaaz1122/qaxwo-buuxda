import React, { useState, useRef, useEffect } from 'react';
import { SVGS } from '../constants';
import { getAIBaristaResponse } from '../services/geminiService';
import { Message } from '../types';

const AIBarista: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Soo dhawaaw! Aniga ayaa ah Baristaha Qaxwa Casri. Maxaan kugu caawin karaa maanta? Ma cabitaan kulul mise mid qabow ayaad xiiseyneysaa?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const aiResponse = await getAIBaristaResponse(userMsg);
    
    setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <section id="ai-barista" className="py-24 bg-coffee-100 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-50 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-coffee-200 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-coffee-200 flex flex-col md:flex-row h-[600px]">
          
          {/* Info Side */}
          <div className="md:w-2/5 bg-coffee-900 text-white p-8 flex flex-col justify-center relative overflow-hidden hidden md:flex">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10">
              <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                {SVGS.Bot}
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Weydii Baristaha Casriga ah</h3>
              <p className="text-coffee-100 leading-relaxed mb-6">
                Ma garaneysid waxaad cabi laheyd? AI Baristaheena ayaa ku siin doona talo ku saleysan jawigaaga ama cimilada.
              </p>
              <ul className="space-y-3 text-sm text-coffee-200">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Talo bixin dhakhso ah
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Ku hadla Af-Soomaali
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Fahan dhaqanka qaxwada
                </li>
              </ul>
            </div>
          </div>

          {/* Chat Side */}
          <div className="md:w-3/5 w-full flex flex-col bg-coffee-50 h-full">
            {/* Chat Header for Mobile */}
            <div className="md:hidden bg-coffee-900 p-4 flex items-center gap-3 text-white">
               <div className="bg-white/20 p-2 rounded-lg">
                {SVGS.Bot}
               </div>
               <span className="font-serif font-bold">AI Barista</span>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                      msg.role === 'user' 
                        ? 'bg-coffee-800 text-white rounded-br-none' 
                        : 'bg-white text-coffee-900 shadow-sm border border-coffee-100 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white text-coffee-900 shadow-sm border border-coffee-100 rounded-2xl rounded-bl-none px-5 py-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-coffee-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-coffee-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-coffee-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-coffee-200">
              <form onSubmit={handleSubmit} className="flex gap-2 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Qor farriintaada halkan..."
                  className="flex-1 bg-coffee-50 border border-coffee-200 rounded-full pl-6 pr-12 py-3 text-sm focus:outline-none focus:border-coffee-500 focus:ring-1 focus:ring-coffee-500 text-coffee-900 placeholder-coffee-400"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="absolute right-1 top-1 bottom-1 aspect-square bg-coffee-800 hover:bg-coffee-900 disabled:bg-coffee-300 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  {SVGS.Send}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AIBarista;