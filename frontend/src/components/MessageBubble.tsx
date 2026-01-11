import { motion } from 'framer-motion';
import { Message } from '../hooks/useChat';

interface MessageBubbleProps {
    message: Message;
}

import Avatar from './Avatar';
import { useAuth } from '../context/AuthContext';

interface MessageBubbleProps {
    message: Message;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
    const isEvaan = message.role === 'model';
    const { user } = useAuth();

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`flex w-full mb-6 gap-3 ${isEvaan ? 'flex-row' : 'flex-row-reverse'}`}
        >
            <Avatar isEvaan={isEvaan} name={isEvaan ? 'Evaan' : user?.name || user?.username || 'User'} />

            <div
                className={`max-w-[75%] px-5 py-3.5 text-[15px] leading-relaxed transition-all duration-200
          ${isEvaan
                        ? 'bg-[#1B2333] text-[#E5E7EB] rounded-2xl rounded-tl-sm shadow-md shadow-black/20 font-[family-name:var(--font-evaan)]'
                        : 'bg-[#232B3B] text-[#F1F5F9] rounded-2xl rounded-tr-sm shadow-md shadow-black/20 font-[family-name:var(--font-user)]'
                    }`}
            >
                <p className="whitespace-pre-wrap font-normal">{message.content}</p>
            </div>
        </motion.div>
    );
};

export default MessageBubble;
