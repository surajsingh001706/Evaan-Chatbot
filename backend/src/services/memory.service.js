const Memory = require('../models/memory.model');
const User = require('../models/user.model');
const logger = require('../utils/logger');

class MemoryService {

    async getRecentContext(sessionId, limit = 10) {
        try {
            const messages = await Memory.find({ sessionId })
                .sort({ timestamp: -1 })
                .limit(limit)
                .lean();


            return messages.reverse();
        } catch (error) {
            logger.error('Error fetching context:', error);
            return [];
        }
    }


    async addMessage(sessionId, role, content, tone = null) {
        try {
            await Memory.create({ sessionId, role, content, tone });
        } catch (error) {
            logger.error('Error adding message:', error);
        }
    }


    async clearContext(sessionId) {
        try {
            await Memory.deleteMany({ sessionId });
            logger.info(`Context cleared for session: ${sessionId}`);
        } catch (error) {
            logger.error('Error clearing context:', error);
            throw new Error('Failed to clear context');
        }
    }


    async getUserFacts(userId) {
        try {
            const user = await User.findById(userId);
            if (!user || !user.facts) return '';

            return user.facts.map(f => `- ${f.content}`).join('\n');
        } catch (error) {
            logger.error('Error fetching user facts:', error);
            return '';
        }
    }
}

module.exports = new MemoryService();
