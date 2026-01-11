import { motion } from 'framer-motion';

const Header = () => {
    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="px-6 py-4 fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-gray-100/50 supports-[backdrop-filter]:bg-white/60"
        >
            <div className="max-w-3xl mx-auto flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    </div>
                    <h1 className="text-xl font-semibold tracking-tight text-gray-900 font-display">
                        Evaan
                    </h1>
                </div>

                <div className="flex items-center space-x-4">
                    <button className="text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-wider">
                        Clear Chat
                    </button>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;
