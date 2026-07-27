const documentService = require('../services/document.service');
const { sendResponse } = require('../utils/response');

const uploadDocument = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        const document = await documentService.processAndStoreDocument(req.file, req.user.id);
        
        // Don't send full content back to save bandwidth, just metadata
        const responseData = document.toObject();
        delete responseData.content;
        
        sendResponse(res, 201, true, 'Document uploaded and processed successfully', { document: responseData });
    } catch (error) {
        next(error);
    }
};

const getAllDocuments = async (req, res, next) => {
    try {
        const documents = await documentService.getUserDocuments(req.user.id);
        sendResponse(res, 200, true, 'Documents retrieved successfully', { documents });
    } catch (error) {
        next(error);
    }
};

const getDocument = async (req, res, next) => {
    try {
        const document = await documentService.getDocumentById(req.params.id, req.user.id);
        sendResponse(res, 200, true, 'Document retrieved successfully', { document });
    } catch (error) {
        next(error);
    }
};

const deleteDocument = async (req, res, next) => {
    try {
        await documentService.deleteDocument(req.params.id, req.user.id);
        sendResponse(res, 200, true, 'Document deleted successfully');
    } catch (error) {
        next(error);
    }
};

module.exports = {
    uploadDocument,
    getAllDocuments,
    getDocument,
    deleteDocument,
};
