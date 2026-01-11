import { useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import ChatInput from './ChatInput';
import { RefreshCw } from 'lucide-react';

const ChatWindow = () => {
    const { messages, isLoading, error, sendUserMessage, clearChat } = useChat();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading, error]);

    return (
        <div className="flex flex-col h-[100dvh] w-full bg-[#0E1117]">

            <div className="flex-none pt-6 pb-2 px-6 flex items-center justify-between z-10 relative">
                <div className="w-8" />
                <h1 className="text-sm font-medium tracking-wide text-gray-500 font-display uppercase opacity-60">
                    Evaan
                </h1>
                <button
                    onClick={clearChat}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-[#7C83FD] transition-colors rounded-full hover:bg-white/5 active:scale-95"
                    title="Start Over"
                >
                    <RefreshCw size={14} />
                </button>
            </div>


            <div className="flex-1 overflow-y-auto w-full mx-auto px-4 sm:px-6 scroll-smooth custom-scrollbar" style={{ maxWidth: '720px' }}>
                <div className="space-y-8 py-4 bg-[#121826]/30 rounded-[18px] min-h-full px-4 shadow-[inset_0_0_40px_rgba(0,0,0,0.2)] pb-32">
                    {messages.map((msg) => (
                        <MessageBubble key={msg.id} message={msg} />
                    ))}


                    {error && (
                        <div className="flex justify-center my-6">
                            <span className="bg-red-50 text-red-400 text-xs px-4 py-2 rounded-xl border border-red-50">
                                {error}
                            </span>
                        </div>
                    )}


                    {isLoading && <TypingIndicator />}

                    <div ref={messagesEndRef} className="h-4" />
                </div>
            </div>


            <ChatInput onSend={sendUserMessage} disabled={isLoading} />
        </div>
    );
};

export default ChatWindow;
