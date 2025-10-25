import React, { useState, useRef, useEffect } from 'react';
import type { Message } from '../types';
import ChatMessage from './ChatMessage';
import LoadingSpinner from './LoadingSpinner';
import { SendIcon, ResetIcon } from './icons';

interface ChatInterfaceProps {
  chatHistory: Message[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (message: string) => void;
  onReset: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ chatHistory, isLoading, error, onSendMessage, onReset }) => {
  const [currentMessage, setCurrentMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentMessage.trim()) {
      onSendMessage(currentMessage);
      setCurrentMessage('');
    }
  };

  return (
    <div className="w-full h-[calc(100vh-2rem)] max-h-[90vh] flex flex-col bg-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
      <header className="flex items-center justify-between p-4 bg-gray-900/50 border-b border-gray-700 gap-2">
        <h2 className="text-xl font-bold text-cyan-400">حجره استاد</h2>
        <div className="flex items-center gap-2">
            <button onClick={onReset} className="flex items-center gap-2 px-3 py-2 text-sm bg-red-600/80 hover:bg-red-700 rounded-lg transition-colors duration-300">
                <ResetIcon />
                گفتگوی جدید
            </button>
        </div>
      </header>

      <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto">
        {chatHistory.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 bg-gray-700 p-3 rounded-lg mr-auto">
                <LoadingSpinner />
                <span className="text-gray-300">در حال فکر کردن...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {error && (
        <div className="p-4 border-t border-gray-700">
          <p className="text-red-400 text-center">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-4 sm:p-6 border-t border-gray-700 bg-gray-900/50">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            placeholder="پیام خود را اینجا بنویسید..."
            className="flex-1 p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !currentMessage.trim()}
            className="p-3 bg-cyan-600 rounded-lg disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-cyan-700 transition-colors duration-300"
          >
            <SendIcon />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;