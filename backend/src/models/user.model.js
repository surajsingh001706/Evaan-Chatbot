const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        default: null
    },
    facts: [{
        content: String,
        category: {
            type: String,
            enum: ['preference', 'biography', 'emotional_pattern', 'other'],
            default: 'other'
        },
        createdAt: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
