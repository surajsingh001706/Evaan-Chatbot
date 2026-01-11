import { useState, useCallback, useEffect } from 'react';
import { sendMessage, clearChatHistory, getChatHistory } from '../services/api';

export interface Message {
    id: string;
    role: 'user' | 'model';
    content: string;
    tone?: string;
}

export const useChat = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const sendUserMessage = useCallback(async (content: string) => {
        if (!content.trim()) return;


        const userMsg: Message = { id: Date.now().toString(), role: 'user', content };
        setMessages(prev => [...prev, userMsg]);
        setIsLoading(true);
        setError(null);

        try {

            const startTime = Date.now();

            const data = await sendMessage(content);

            const endTime = Date.now();
            const minDelay = 1000;
            if (endTime - startTime < minDelay) {
                await new Promise(resolve => setTimeout(resolve, minDelay - (endTime - startTime)));
            }

            const modelMsg: Message = {
                id: Date.now().toString() + 'bot',
                role: 'model',
                content: data.response,
                tone: data.tone
            };

            setMessages(prev => [...prev, modelMsg]);
        } catch (err: any) {
            console.error(err);
            const errorMessage = err.response?.data?.message || 'Evaan is unreachable at the moment.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const clearChat = useCallback(async () => {
        try {
            await clearChatHistory();
            setMessages([{
                id: 'welcome',
                role: 'model',
                content: "Hey. I’m Evaan. I’m here with you."
            }]);
        } catch (err) {
            console.error('Failed to clear chat:', err);
        }
    }, []);

    useEffect(() => {
        const fetchHistory = async () => {
            setIsLoading(true);
            try {
                const history = await getChatHistory();
                if (history && history.length > 0) {
                    setMessages(history);
                } else {
                    setMessages([{
                        id: 'welcome',
                        role: 'model',
                        content: "Hey. I’m Evaan. I’m here with you."
                    }]);
                }
            } catch (err) {
                console.error('Failed to fetch history:', err);
                setMessages([{
                    id: 'welcome',
                    role: 'model',
                    content: "Hey. I’m Evaan. I’m here with you."
                }]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return { messages, isLoading, error, sendUserMessage, clearChat };
};
