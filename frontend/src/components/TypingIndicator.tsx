import { motion } from 'framer-motion';

const TypingIndicator = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex w-full justify-start mb-4"
        >
            <div className="flex items-center space-x-3 pl-2">
                <span className="text-xs text-gray-400 font-medium tracking-wide font-[family-name:var(--font-evaan)]">Evaan is typing...</span>
                <div className="bg-[#1B2333] px-4 py-2.5 rounded-2xl rounded-tl-sm flex items-center space-x-1 shadow-md shadow-black/20">
                    <div className="flex space-x-1.5">
                        {[0, 1, 2].map((dot) => (
                            <motion.div
                                key={dot}
                                className="w-1.5 h-1.5 bg-gray-300 rounded-full"
                                animate={{ y: [0, -4, 0] }}
                                transition={{
                                    duration: 0.6,
                                    repeat: Infinity,
                                    delay: dot * 0.2
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TypingIndicator;
