const Session = require('../models/session.model');
const User = require('../models/user.model');
const { v4: uuidv4 } = require('uuid');
const logger = require('../utils/logger');

class SessionService {
    async getOrCreateSession(userId) {

        if (!userId) {

            let user = await User.findOne({ username: 'Guest' });
            if (!user) {
                user = await User.create({ username: 'Guest' });
            }
            userId = user._id;
        }


        let session = await Session.findOne({ userId, status: 'active' }).sort({ updatedAt: -1 });

        if (!session) {
            session = await Session.create({
                sessionId: uuidv4(),
                userId: userId,
                status: 'active'
            });
            logger.info(`Created new session: ${session.sessionId}`);
        } else {

            session.updatedAt = new Date();
            await session.save();
        }

        return { sessionId: session.sessionId, userId: session.userId };
    }
}

module.exports = new SessionService();
