
import React, { useState, useEffect, useCallback } from 'react';
import { PlusIcon, TrashIcon } from './icons';

interface KnowledgeModalProps {
  initialKnowledge: string[];
  initialUseWebSearch: boolean;
  onUpdate: (newKnowledge: string[], newUseWebSearch:boolean) => void;
  onClose: () => void;
}

const KnowledgeModal: React.FC<KnowledgeModalProps> = ({ initialKnowledge, initialUseWebSearch, onUpdate, onClose }) => {
    const [knowledge, setKnowledge] = useState<string[]>([...initialKnowledge]);
    const [useWebSearch, setUseWebSearch] = useState<boolean>(initialUseWebSearch);
    const [newKnowledgeItem, setNewKnowledgeItem] = useState('');

    const handleAddItem = () => {
        if (newKnowledgeItem.trim()) {
            setKnowledge(prev => [...prev, newKnowledgeItem.trim()]);
            setNewKnowledgeItem('');
        }
    };
    
    const handleRemoveItem = (indexToRemove: number) => {
        setKnowledge(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const handleSubmit = () => {
        onUpdate(knowledge, useWebSearch);
    };

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    }, [onClose]);
  
    useEffect(() => {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [handleKeyDown]);

    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[80vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
                dir="rtl"
            >
                <header className="p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-center text-cyan-400">مدیریت منابع استاد</h2>
                </header>

                <div className="p-6 space-y-6 overflow-y-auto">
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-300">افزودن منبع جدید (بخشی از کتاب، مقاله و ...)</label>
                        <div className="flex gap-2">
                             <textarea
                                rows={3}
                                className="flex-grow p-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
                                placeholder="متن منبع مورد نظر را اینجا وارد کنید..."
                                value={newKnowledgeItem}
                                onChange={(e) => setNewKnowledgeItem(e.target.value)}
                             />
                             <button onClick={handleAddItem} className="p-3 bg-cyan-600 rounded-lg hover:bg-cyan-700 transition-colors self-start"><PlusIcon /></button>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-3 text-sm font-medium text-gray-300">منابع فعلی</h3>
                        <div className="space-y-2 max-h-48 overflow-y-auto bg-gray-900/50 p-3 rounded-lg">
                            {knowledge.length > 0 ? knowledge.map((item, index) => (
                                <div key={index} className="flex items-center justify-between bg-gray-700 p-2 rounded-lg">
                                    <p className="text-gray-200 text-sm truncate pr-2">{item}</p>
                                    <button onClick={() => handleRemoveItem(index)} className="p-1 text-red-400 hover:bg-red-500/20 rounded-full transition-colors">
                                        <TrashIcon />
                                    </button>
                                </div>
                            )) : <p className="text-gray-500 text-center text-sm">هیچ منبعی اضافه نشده است.</p>}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-2 text-sm font-medium text-gray-300">منابع خارجی</h3>
                         <label htmlFor="web-search-toggle" className="flex items-center cursor-pointer">
                            <div className="relative">
                                <input type="checkbox" id="web-search-toggle" className="sr-only" checked={useWebSearch} onChange={() => setUseWebSearch(!useWebSearch)} />
                                <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${useWebSearch ? 'translate-x-6 bg-cyan-400' : ''}`}></div>
                            </div>
                            <div className="ml-3 text-gray-200" style={{ marginRight: '0.75rem' }}>
                                فعال کردن جستجوی وب (Google)
                            </div>
                        </label>
                    </div>
                </div>

                <footer className="p-4 border-t border-gray-700 bg-gray-900/50 space-y-3">
                     <p className="text-xs text-gray-500 text-center">توجه: به‌روزرسانی منابع، جلسه گفتگو را با حفظ تاریخچه مجدداً راه‌اندازی می‌کند.</p>
                     <div className="flex justify-end gap-3">
                        <button onClick={onClose} className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg transition-colors">انصراف</button>
                        <button onClick={handleSubmit} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors">به‌روزرسانی منابع</button>
                     </div>
                </footer>
            </div>
        </div>
    );
};

export default KnowledgeModal;
