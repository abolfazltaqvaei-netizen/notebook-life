
import React from 'react';

interface PersonaSetupProps {
  persona: string;
  setPersona: (persona: string) => void;
  onStartChat: () => void;
}

const PersonaSetup: React.FC<PersonaSetupProps> = ({ persona, setPersona, onStartChat }) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center h-full p-6 animate-fade-in">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full">
        <h1 className="text-3xl font-bold text-center mb-2 text-cyan-400">شخصیت استاد حوزوی</h1>
        <p className="text-center text-gray-400 mb-6">
          شخصیت استاد را تعریف کنید. او با استفاده از منابعی که در اختیارش قرار می‌دهید، به رهروان راه حقیقت یاری می‌رساند.
        </p>
        <textarea
          className="w-full h-64 p-4 bg-gray-900 border-2 border-gray-700 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 resize-none"
          placeholder="مثال: شما یک استاد حوزه علمیه هستید که به طلاب در فهم متون فقهی و اصولی یاری می‌رسانید. پاسخ‌های شما باید مستند به منابعی باشد که در اختیارتان قرار می‌گیرد..."
          value={persona}
          onChange={(e) => setPersona(e.target.value)}
        />
        <button
          onClick={onStartChat}
          disabled={!persona.trim()}
          className="w-full mt-6 py-3 px-6 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105"
        >
          شروع گفتگو
        </button>
      </div>
    </div>
  );
};

export default PersonaSetup;
