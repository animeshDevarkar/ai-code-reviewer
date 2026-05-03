const Review = require('../models/review.model');

exports.getHistory = async (req, res) => {
    try {
        const reviews = await Review.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .select('-code');
        res.json({ reviews });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getReview = async (req, res) => {
    try {
        const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
        if (!review) return res.status(404).json({ error: 'Review not found' });
        res.json({ review });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        await Review.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        res.json({ message: 'Deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};