const { getAiInstance } = require('../config/gemini');
const Chat = require('../models/Chat');

const summarizeDocument = async (text, type = 'executive') => {
    const ai = getAiInstance();
    const prompt = type === 'executive' 
        ? `Provide a concise executive summary of the following document. Highlight the main purpose, key findings, and conclusions.\n\nDocument:\n${text}`
        : `Provide a detailed bulleted summary of the following document. Break it down into key sections and list important points under each.\n\nDocument:\n${text}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
    });
    return response.text;
};

const extractKeywords = async (text) => {
    const ai = getAiInstance();
    const prompt = `Extract the top 10 most important keywords or key phrases from the following document. Return them as a comma-separated list.\n\nDocument:\n${text}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
    });
    return response.text.split(',').map(k => k.trim());
};

const generateQuiz = async (text) => {
    const ai = getAiInstance();
    const prompt = `Based on the following document, generate a short 5-question multiple choice quiz to test understanding. Format the output clearly with questions, options (A, B, C, D), and the correct answer at the end.\n\nDocument:\n${text}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
    });
    return response.text;
};

const generateFlashcards = async (text) => {
    const ai = getAiInstance();
    const prompt = `Create a set of 5-7 flashcards based on the key concepts in this document. Format as "Term: Definition".\n\nDocument:\n${text}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
    });
    return response.text;
};

const generateQuestionsAndSentiment = async (text) => {
    const ai = getAiInstance();
    const prompt = `Analyze the sentiment of this document (e.g., positive, neutral, negative, objective, persuasive) and provide a brief explanation. Then, generate 3 thoughtful interview or discussion questions based on the content.\n\nDocument:\n${text}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
    });
    return response.text;
};

const chatWithDocument = async (documentId, userId, message, documentText) => {
    const ai = getAiInstance();
    
    // Find or create chat history
    let chat = await Chat.findOne({ document: documentId, user: userId });
    
    if (!chat) {
        // System instruction for the first time
        chat = new Chat({
            document: documentId,
            user: userId,
            history: []
        });
    }

    // Format history for Gemini API
    const formattedHistory = chat.history.map(msg => ({
        role: msg.role,
        parts: [...msg.parts]
    }));

    // Start a chat session
    const chatSession = ai.chats.create({
        model: 'gemini-3.6-flash',
        systemInstruction: `You are an AI Document Assistant. You are answering questions about the following document. Do not answer questions outside the scope of this document.\n\nDOCUMENT CONTENT:\n${documentText}`,
        history: formattedHistory,
    });

    const response = await chatSession.sendMessage({ message });

    // Save to DB
    chat.history.push({ role: 'user', parts: [{ text: message }] });
    chat.history.push({ role: 'model', parts: [{ text: response.text }] });
    await chat.save();

    return { response: response.text, history: chat.history };
};

const getChatHistory = async (documentId, userId) => {
    const chat = await Chat.findOne({ document: documentId, user: userId });
    return chat ? chat.history : [];
};

module.exports = {
    summarizeDocument,
    extractKeywords,
    generateQuiz,
    generateFlashcards,
    generateQuestionsAndSentiment,
    chatWithDocument,
    getChatHistory
};
