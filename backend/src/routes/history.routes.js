const express = require('express');
const router = express.Router();
const { getHistory, getReview, deleteReview } = require('../controllers/history.controller');
const auth = require('../middleware/auth.middleware');

router.get('/', auth, getHistory);
router.get('/:id', auth, getReview);
router.delete('/:id', auth, deleteReview);

module.exports = router;