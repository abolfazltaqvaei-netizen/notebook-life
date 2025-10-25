import React, { useState, useCallback, useEffect } from 'react';
import type { Message } from './types';
import { initializeChat, sendMessageToGemini } from './services/geminiService';
import ChatInterface from './components/ChatInterface';

// --- ADMIN CONTROLS ---
// You can change the persona, add knowledge sources, and enable web search here.
const FIXED_PERSONA = "شما یک استاد حوزه علمیه هستید که به طلاب در فهم متون فقهی و اصولی یاری می‌رسانید. پاسخ‌های شما باید مستند به منابعی باشد که در اختیارتان قرار می‌گیرد و با لحنی آرام و پدرانه صحبت می‌کنید.";
const INITIAL_KNOWLEDGE: string[] = [
  // Example: 'آیه اول سوره حمد به معنای ستایش مخصوص خداوند، پروردگار جهانیان است.'
];
const USE_WEB_SEARCH = false;
// --- END ADMIN CONTROLS ---


const App: React.FC = () => {
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      initializeChat(FIXED_PERSONA, INITIAL_KNOWLEDGE, USE_WEB_SEARCH);
      setError(null);
    } catch (e) {
      setError('خطا در شروع گفتگو. لطفا صفحه را مجددا بارگذاری کنید.');
      console.error(e);
    }
  }, []);

  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const newUserMessage: Message = { role: 'user', text: messageText };
    setChatHistory(prev => [...prev, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const modelResponse = await sendMessageToGemini(messageText);
      const newModelMessage: Message = { role: 'model', text: modelResponse };
      setChatHistory(prev => [...prev, newModelMessage]);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'یک خطای ناشناخته رخ داد.';
      setError(`خطا در ارتباط با ربات: ${errorMessage}`);
      setChatHistory(prev => prev.slice(0, -1)); // Remove user message on error
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleReset = useCallback(() => {
    setIsLoading(true);
    setChatHistory([]);
    setError(null);
    try {
        initializeChat(FIXED_PERSONA, INITIAL_KNOWLEDGE, USE_WEB_SEARCH);
    } catch (e) {
        setError('خطا در شروع گفتگوی جدید. لطفا صفحه را مجددا بارگذاری کنید.');
        console.error(e);
    } finally {
        setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 font-['Inter']">
      <div className="w-full max-w-4xl h-full flex flex-col">
        <ChatInterface
          chatHistory={chatHistory}
          isLoading={isLoading}
          error={error}
          onSendMessage={handleSendMessage}
          onReset={handleReset}
        />
      </div>
    </div>
  );
};

export default App;