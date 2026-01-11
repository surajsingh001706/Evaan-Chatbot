const mongoose = require('mongoose');

const memorySchema = new mongoose.Schema({
    sessionId: {
        type: String,
        required: true,
        ref: 'Session'
    },
    role: {
        type: String,
        enum: ['user', 'model', 'system'],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    tone: {
        type: String,
        default: null
    },
    timestamp: { type: Date, default: Date.now }
});


memorySchema.index({ sessionId: 1, timestamp: -1 });

module.exports = mongoose.model('Memory', memorySchema);
