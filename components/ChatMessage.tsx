
import React from 'react';
import type { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  
  const containerClasses = `flex ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `max-w-xs md:max-w-md lg:max-w-2xl p-3 rounded-2xl shadow-md ${
    isUser
      ? 'bg-cyan-700 text-white rounded-br-lg'
      : 'bg-gray-700 text-gray-200 rounded-bl-lg'
  }`;

  return (
    <div className={containerClasses}>
      <div className={bubbleClasses} style={{ direction: 'rtl', textAlign: 'right' }}>
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
