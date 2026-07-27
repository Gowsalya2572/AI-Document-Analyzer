const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    originalName: {
        type: String,
        required: true,
    },
    mimeType: {
        type: String,
        required: true,
    },
    size: {
        type: Number,
        required: true,
    },
    content: {
        type: String, // Extracted text
        required: true,
    },
    summary: {
        type: String, // AI Generated summary
        default: null,
    },
    filePath: {
        type: String, // Path on disk (temporary or permanent)
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);
