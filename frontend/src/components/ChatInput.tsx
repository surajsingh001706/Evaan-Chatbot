import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled: boolean;
}

const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
    const [input, setInput] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || disabled) return;
        onSend(input);
        setInput('');
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [input]);

    const isActive = input.trim().length > 0;

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#0E1117] z-20">
            <div className="max-w-[720px] mx-auto">
                <form
                    onSubmit={handleSubmit}
                    className="relative flex items-end bg-[#1A2232] rounded-3xl shadow-lg shadow-black/20 border border-white/5 transition-all duration-300 focus-within:ring-1 focus-within:ring-[#7C83FD]/30"
                >
                    <textarea
                        ref={textareaRef}
                        rows={1}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={disabled}
                        placeholder="Talk to Evaan..."
                        className="w-full bg-transparent border-0 focus:ring-0 py-4 pl-6 pr-12 resize-none max-h-40 min-h-[56px] text-[#F1F5F9] placeholder-gray-500 text-[16px] leading-relaxed rounded-3xl"
                    />

                    <div className="absolute right-2 bottom-2">
                        <button
                            type="submit"
                            disabled={!isActive || disabled}
                            className={`p-2 rounded-full transition-all duration-200 ${isActive && !disabled
                                ? 'text-[#7C83FD] hover:bg-[#7C83FD]/10'
                                : 'text-gray-600 cursor-not-allowed'
                                }`}
                        >
                            <Send size={20} strokeWidth={2} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ChatInput;
