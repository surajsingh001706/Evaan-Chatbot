const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const logger = require('../utils/logger');

class AuthController {

    async register(req, res, next) {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({ error: 'Username and password are required' });
            }

            const existingUser = await User.findOne({ username });
            if (existingUser) {
                return res.status(400).json({ error: 'Username already exists' });
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await User.create({
                username,
                password: hashedPassword
            });

            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });

            logger.info(`New user registered: ${username}`);

            res.status(201).json({
                message: 'User registered successfully',
                token,
                user: { id: user._id, username: user.username, name: user.name }
            });

        } catch (error) {
            next(error);
        }
    }


    async login(req, res, next) {
        try {
            const { username, password } = req.body;

            const user = await User.findOne({ username });
            if (!user) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });

            logger.info(`User logged in: ${username}`);

            res.json({
                message: 'Login successful',
                token,
                user: { id: user._id, username: user.username, name: user.name }
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
