const express = require('express');
const router = express.Router();
const { getResponse, uploadAndReview } = require('../controllers/ai.controller');
const auth = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

router.post('/get-response', auth, getResponse);
router.post('/upload-review', auth, upload.single('file'), uploadAndReview);

module.exports = router;