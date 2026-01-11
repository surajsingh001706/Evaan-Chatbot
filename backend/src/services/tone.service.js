const model = require('../config/gemini');
const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

class ToneService {
    constructor() {
        this.promptTemplate = fs.readFileSync(path.join(__dirname, '../prompts/tone.prompt.txt'), 'utf-8');
    }

    async analyzeTone(message) {
        try {
            const prompt = this.promptTemplate.replace('{{MESSAGE}}', message);
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text().trim().toLowerCase();

            const validTones = ['neutral', 'happy', 'sad', 'frustrated', 'excited', 'curious', 'angry'];
            return validTones.includes(text) ? text : 'neutral';
        } catch (error) {
            logger.error('Tone analysis failed:', error);
            return 'neutral';
        }
    }
}

module.exports = new ToneService();
