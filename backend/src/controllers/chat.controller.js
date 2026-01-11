const memoryService = require('../services/memory.service');
const sessionService = require('../services/session.service');
const geminiService = require('../services/gemini.service');
const toneService = require('../services/tone.service');
const logger = require('../utils/logger');
const { z } = require('zod');


const chatSchema = z.object({
    message: z.string().min(1),
    userId: z.string().optional()
});

class ChatController {
    async clearHistory(req, res, next) {
        try {
            const { userId } = req.body;

            const { sessionId } = await sessionService.getOrCreateSession(userId);
            await memoryService.clearContext(sessionId);

            res.json({ message: 'Chat history cleared' });
        } catch (error) {
            next(error);
        }
    }

    async getHistory(req, res, next) {
        try {
            const { userId } = req.query;
            const limit = parseInt(req.query.limit) || 50;

            const { sessionId } = await sessionService.getOrCreateSession(userId);
            const history = await memoryService.getRecentContext(sessionId, limit);

            // Format for frontend
            const formattedHistory = history.map(msg => ({
                id: msg._id,
                role: msg.role === 'model' ? 'model' : 'user',
                content: msg.content,
                tone: msg.tone,
                timestamp: msg.timestamp
            }));

            res.json(formattedHistory);
        } catch (error) {
            next(error);
        }
    }

    async sendMessage(req, res, next) {
        try {
            const { message, userId } = req.body;


            const { sessionId, userId: finalUserId } = await sessionService.getOrCreateSession(userId);


            const User = require('../models/user.model');
            let user = await User.findById(finalUserId);


            const [tone, history, userFacts] = await Promise.all([
                toneService.analyzeTone(message),
                memoryService.getRecentContext(sessionId),
                memoryService.getUserFacts(finalUserId)
            ]);


            if (user && !user.name) {
                const extractedName = await geminiService.extractName(message);
                if (extractedName) {
                    user.name = extractedName;
                    await user.save();
                    logger.info(`Extracted Name: ${extractedName} for user ${user._id}`);
                }
            }

            logger.info(`Session: ${sessionId} | Tone: ${tone} | User: ${user?.name || 'Unknown'}`);


            const responseText = await geminiService.generateResponse(message, history, userFacts, tone, user?.name || user?.username);


            await Promise.all([
                memoryService.addMessage(sessionId, 'user', message, tone),
                memoryService.addMessage(sessionId, 'model', responseText)
            ]);


            res.json({
                response: responseText,
                sessionId,
                tone,
                userName: user?.name
            });

        } catch (error) {
            if (error.message.includes('429') || error.message.includes('Quota exceeded')) {
                res.status(429);
                error.message = 'Evaan is temporarily unavailable due to high traffic (Quota Limit). Please try again in a moment.';
            } else if (error.message.includes('503')) {
                res.status(503);
                error.message = 'Evaan is currently overloaded. Please try again later.';
            }
            next(error);
        }
    }
}

module.exports = new ChatController();
module.exports.chatSchema = chatSchema;
