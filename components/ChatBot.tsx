'use client';

import { MessageSquare, X, Send } from 'lucide-react';
import { useState } from 'react';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // 1. Lưu tin nhắn của User
    const userMsg = { id: Date.now().toString(), role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      // 2. Gọi API Backend
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      // 3. Phân tích dữ liệu JSON trả về
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Lỗi từ Server');
      }

      // 4. Hiển thị câu trả lời của AI
      setMessages((prev) => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: data.text 
      }]);

    } catch (error: any) {
      console.error("Lỗi Chatbot:", error);
      // HIỂN THỊ LỖI THẬT RA MÀN HÌNH ĐỂ BẮT BỆNH
      setMessages((prev) => [...prev, { 
        id: Date.now().toString(), 
        role: 'assistant', 
        content: `⚠️ Lỗi: ${error.message}` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-[#2B4CDB] text-white rounded-full shadow-2xl shadow-blue-500/30 hover:bg-[#1a36a8] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
        >
          <MessageSquare className="w-6 h-6 group-hover:animate-pulse" />
        </button>
      )}

      {isOpen && (
        <div className="bg-white w-80 h-[450px] rounded-2xl shadow-2xl flex flex-col border border-gray-100 overflow-hidden">
          
          <div className="bg-[#2B4CDB] p-4 text-white flex justify-between items-center">
            <h3 className="font-bold text-sm">Trợ lý ảo AI</h3>
            <button onClick={() => setIsOpen(false)}><X size={18} /></button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
            {messages.length === 0 && (
              <p className="text-center text-gray-400 text-xs mt-10">Hãy hỏi tôi bất cứ điều gì về việc thuê xe!</p>
            )}
            
            {messages.map((m: any) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                  m.role === 'user' ? 'bg-[#2B4CDB] text-white rounded-br-sm' : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            
            {isLoading && <div className="text-xs text-gray-400 text-center animate-pulse">AI đang suy nghĩ...</div>}
          </div>
          
          <form onSubmit={handleSend} className="p-3 border-t border-gray-100 flex gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#2B4CDB]"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()} 
              className="bg-[#2B4CDB] text-white p-2 rounded-xl disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}