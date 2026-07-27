import { api } from './api';

export const generateSummary = async (documentId, type = 'executive') => {
    const response = await api.post('/ai/summarize', { documentId, type });
    return response.data.data.summary;
};

export const generateKeywords = async (documentId) => {
    const response = await api.post('/ai/keywords', { documentId });
    return response.data.data.keywords;
};

export const generateQuiz = async (documentId) => {
    const response = await api.post('/ai/quiz', { documentId });
    return response.data.data.quiz;
};

export const generateFlashcards = async (documentId) => {
    const response = await api.post('/ai/flashcards', { documentId });
    return response.data.data.flashcards;
};

export const generateQuestions = async (documentId) => {
    const response = await api.post('/ai/questions', { documentId });
    return response.data.data.analysis;
};

export const sendChatMessage = async (documentId, message) => {
    const response = await api.post('/ai/chat', { documentId, message });
    return response.data.data;
};

export const getChatHistory = async (documentId) => {
    const response = await api.get(`/ai/chat/${documentId}`);
    return response.data.data.history;
};
