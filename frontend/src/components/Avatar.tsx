import React, { useMemo } from 'react';

interface AvatarProps {
    name?: string;
    isEvaan?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({ name = 'User', isEvaan = false }) => {

    const color = useMemo(() => {
        if (isEvaan) return '#7C83FD';

        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }

        const h = Math.abs(hash) % 360;
        return `hsl(${h}, 70%, 65%)`;
    }, [name, isEvaan]);

    return (
        <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium shadow-lg shadow-black/20 shrink-0 select-none ${isEvaan ? 'bg-[#1B2333] border border-[#7C83FD]/30' : ''}`}
            style={{
                backgroundColor: isEvaan ? undefined : color,
                color: isEvaan ? '#7C83FD' : '#121826'
            }}
        >
            {isEvaan ? 'E' : name.charAt(0).toUpperCase()}
        </div>
    );
};

export default Avatar;
