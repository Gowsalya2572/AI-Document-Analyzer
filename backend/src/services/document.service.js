const fs = require('fs').promises;
const Document = require('../models/Document');
const extractPdf = require('../utils/extractPdf');
const extractDocx = require('../utils/extractDocx');
const extractTxt = require('../utils/extractTxt');

const processAndStoreDocument = async (file, userId) => {
    let extractedText = '';

    // Extract text based on file type
    if (file.mimetype === 'application/pdf') {
        extractedText = await extractPdf(file.path);
    } else if (file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        extractedText = await extractDocx(file.path);
    } else if (file.mimetype === 'text/plain') {
        extractedText = await extractTxt(file.path);
    }

    if (!extractedText || extractedText.trim() === '') {
        throw new Error('Failed to extract text or document is empty');
    }

    // Save to database
    const document = await Document.create({
        user: userId,
        title: file.originalname.split('.')[0],
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        content: extractedText,
        filePath: file.path,
    });

    return document;
};

const getUserDocuments = async (userId) => {
    return await Document.find({ user: userId }).select('-content').sort({ createdAt: -1 });
};

const getDocumentById = async (id, userId) => {
    const document = await Document.findOne({ _id: id, user: userId });
    if (!document) {
        const error = new Error('Document not found or unauthorized');
        error.statusCode = 404;
        throw error;
    }
    return document;
};

const deleteDocument = async (id, userId) => {
    const document = await Document.findOne({ _id: id, user: userId });
    if (!document) {
        const error = new Error('Document not found or unauthorized');
        error.statusCode = 404;
        throw error;
    }
    
    // Delete file from disk
    try {
        await fs.unlink(document.filePath);
    } catch (err) {
        console.error('Error deleting file from disk:', err);
    }

    await document.deleteOne();
    return document;
};

module.exports = {
    processAndStoreDocument,
    getUserDocuments,
    getDocumentById,
    deleteDocument,
};
