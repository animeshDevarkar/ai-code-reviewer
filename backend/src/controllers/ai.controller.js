const generateContent = require('../services/ai.service');
const Review = require('../models/review.model');

const EXTENSION_TO_LANGUAGE = {
    js: 'javascript', jsx: 'javascript',
    ts: 'typescript', tsx: 'typescript',
    py: 'python', java: 'java',
    cpp: 'cpp', c: 'c',
    go: 'go', rs: 'rust',
    php: 'php', rb: 'ruby',
    cs: 'csharp', swift: 'swift',
    kt: 'kotlin', html: 'html',
    css: 'css', json: 'json', sql: 'sql'
};

module.exports.getResponse = async (req, res) => {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code is required' });

    try {
        const prompt = `Review this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        const feedback = await generateContent(prompt);
        const review = await Review.create({ user: req.user._id, code, language, feedback });
        res.json({ feedback, reviewId: review._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports.uploadAndReview = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

        const code = req.file.buffer.toString('utf-8');
        const ext = req.file.originalname.split('.').pop().toLowerCase();
        const language = EXTENSION_TO_LANGUAGE[ext] || 'plaintext';
        const filename = req.file.originalname;

        if (!code.trim()) return res.status(400).json({ error: 'File is empty' });

        const prompt = `Review this ${language} code from file "${filename}":\n\`\`\`${language}\n${code}\n\`\`\``;
        const feedback = await generateContent(prompt);

        const review = await Review.create({
            user: req.user._id,
            code,
            language,
            feedback,
            filename
        });

        res.json({ feedback, reviewId: review._id, filename, language });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};