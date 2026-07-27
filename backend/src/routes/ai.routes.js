const express = require('express');
const { summarize, keywords, quiz, flashcards, questions, chat, getHistory } = require('../controllers/ai.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/summarize', protect, summarize);
router.post('/keywords', protect, keywords);
router.post('/quiz', protect, quiz);
router.post('/flashcards', protect, flashcards);
router.post('/questions', protect, questions);
router.post('/chat', protect, chat);
router.get('/chat/:documentId', protect, getHistory);

module.exports = router;
