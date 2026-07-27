const geminiService = require('../services/gemini.service');
const documentService = require('../services/document.service');
const { sendResponse } = require('../utils/response');

// Helper to get document text securely
const getDocumentText = async (req) => {
    const { documentId } = req.body;
    if (!documentId) throw new Error('Document ID is required');
    const document = await documentService.getDocumentById(documentId, req.user.id);
    return document.content;
};

const summarize = async (req, res, next) => {
    try {
        const { type } = req.body; // 'executive' or 'bullet'
        const text = await getDocumentText(req);
        const summary = await geminiService.summarizeDocument(text, type);
        sendResponse(res, 200, true, 'Summary generated', { summary });
    } catch (error) {
        next(error);
    }
};

const keywords = async (req, res, next) => {
    try {
        const text = await getDocumentText(req);
        const keywordsList = await geminiService.extractKeywords(text);
        sendResponse(res, 200, true, 'Keywords extracted', { keywords: keywordsList });
    } catch (error) {
        next(error);
    }
};

const quiz = async (req, res, next) => {
    try {
        const text = await getDocumentText(req);
        const quizContent = await geminiService.generateQuiz(text);
        sendResponse(res, 200, true, 'Quiz generated', { quiz: quizContent });
    } catch (error) {
        next(error);
    }
};

const flashcards = async (req, res, next) => {
    try {
        const text = await getDocumentText(req);
        const flashcardsContent = await geminiService.generateFlashcards(text);
        sendResponse(res, 200, true, 'Flashcards generated', { flashcards: flashcardsContent });
    } catch (error) {
        next(error);
    }
};

const questions = async (req, res, next) => {
    try {
        const text = await getDocumentText(req);
        const content = await geminiService.generateQuestionsAndSentiment(text);
        sendResponse(res, 200, true, 'Questions and sentiment generated', { analysis: content });
    } catch (error) {
        next(error);
    }
};

const chat = async (req, res, next) => {
    try {
        const { documentId, message } = req.body;
        if (!documentId || !message) {
            return res.status(400).json({ success: false, message: 'Document ID and message are required' });
        }
        
        const document = await documentService.getDocumentById(documentId, req.user.id);
        const result = await geminiService.chatWithDocument(documentId, req.user.id, message, document.content);
        
        sendResponse(res, 200, true, 'Chat response generated', result);
    } catch (error) {
        next(error);
    }
};

const getHistory = async (req, res, next) => {
    try {
        const { documentId } = req.params;
        const history = await geminiService.getChatHistory(documentId, req.user.id);
        sendResponse(res, 200, true, 'Chat history retrieved', { history });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    summarize,
    keywords,
    quiz,
    flashcards,
    questions,
    chat,
    getHistory
};
