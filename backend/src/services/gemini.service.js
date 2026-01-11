const model = require('../config/gemini');
const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

class GeminiService {
    constructor() {
        this.systemPrompt = fs.readFileSync(path.join(__dirname, '../prompts/system.prompt.txt'), 'utf-8');
    }


    async generateResponse(userMessage, history, userFacts, currentTone, userName) {
        try {

            let instruction = this.systemPrompt.replace('{{USER_FACTS}}', userFacts || 'No known facts yet.');

            if (userName) {
                instruction += `\n[User Name: ${userName}. Use it naturally in conversation, but don't overuse it.]`;
            } else {
                instruction += `\n[Context: You do NOT know the user's name yet. If this is an appropriate moment (like the start of a chat), politely ask for their name.]`;
            }

            if (currentTone && currentTone !== 'neutral') {
                instruction += `\n[Context: The user sounds ${currentTone}. Adapt your response accordingly.]`;
            }


            const formattedHistory = history.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }]
            }));

            const chat = model.startChat({
                history: formattedHistory,
                systemInstruction: { role: 'system', parts: [{ text: instruction }] }
            });


            const result = await chat.sendMessage(userMessage);
            const response = await result.response;
            return response.text();

        } catch (error) {
            logger.error('Gemini generation failed:', error);
            throw error;
        }
    }


    async extractName(message) {
        try {
            const prompt = `Extract the user's name from this message: "${message}". 
            If the message contains a name introduction (e.g., "I'm Suraj", "My name is Eva", "Call me John", or just "Suraj"), return ONLY the name.
            If no name is found, return "null".`;

            const result = await model.generateContent(prompt);
            const response = result.response.text().trim();

            if (response.toLowerCase() === 'null' || response.length > 20) return null;
            return response.replace(/[".]/g, ''); // Clean quotes/periods
        } catch (error) {
            logger.error('Name extraction failed:', error);
            return null;
        }
    }
}

module.exports = new GeminiService();
