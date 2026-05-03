const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    code: { type: String, required: true },
    language: { type: String, default: 'javascript' },
    feedback: { type: String, required: true },
    filename: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);