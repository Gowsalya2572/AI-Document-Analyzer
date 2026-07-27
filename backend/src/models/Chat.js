const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    document: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document',
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    history: [
        {
            role: {
                type: String,
                enum: ['user', 'model'],
                required: true,
            },
            parts: [
                {
                    text: {
                        type: String,
                        required: true,
                    }
                }
            ],
            timestamp: {
                type: Date,
                default: Date.now
            }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Chat', chatSchema);
