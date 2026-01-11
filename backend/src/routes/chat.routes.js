const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chat.controller');
const { validateRequest } = require('../middlewares/validate.middleware');

router.post('/', validateRequest(chatController.chatSchema), chatController.sendMessage);
router.get('/history', chatController.getHistory);
router.delete('/history', chatController.clearHistory);

module.exports = router;
