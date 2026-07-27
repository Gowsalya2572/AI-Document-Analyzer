const { GoogleGenAI } = require('@google/genai');

let ai;
const initGemini = () => {
    if (!process.env.GEMINI_API_KEY) {
        console.warn('GEMINI_API_KEY is not defined in the environment variables.');
    }
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

const getAiInstance = () => {
    if (!ai) {
        initGemini();
    }
    return ai;
};

module.exports = { getAiInstance };
