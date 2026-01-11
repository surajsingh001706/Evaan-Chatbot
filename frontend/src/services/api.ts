import axios from 'axios';


const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const sendMessage = async (message: string, userId?: string) => {
    const response = await api.post('/chat', { message, userId });
    return response.data;
};

export const getChatHistory = async (userId?: string) => {
    const response = await api.get('/chat/history', { params: { userId } });
    return response.data;
};

export const clearChatHistory = async (userId?: string) => {
    const response = await api.delete('/chat/history', { data: { userId } });
    return response.data;
};
