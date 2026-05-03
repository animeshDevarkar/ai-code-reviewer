const multer = require('multer');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedExtensions = [
        '.js', '.jsx', '.ts', '.tsx',
        '.py', '.java', '.cpp', '.c',
        '.go', '.rs', '.php', '.rb',
        '.cs', '.swift', '.kt', '.html',
        '.css', '.json', '.sql'
    ];

    const ext = '.' + file.originalname.split('.').pop().toLowerCase();

    if (allowedExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('File type not supported'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 1 * 1024 * 1024 } // 1MB max
});

module.exports = upload;