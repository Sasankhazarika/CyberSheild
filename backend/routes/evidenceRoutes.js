const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

// POST /api/evidence/upload
router.post('/upload', protect, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded or file rejected by security filter',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Evidence file uploaded successfully',
      file: {
        originalName: req.file.originalname,
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
        mimeType: req.file.mimetype,
        size: req.file.size,
      },
    });
  } catch (error) {
    console.error('Evidence upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing evidence file',
    });
  }
});

module.exports = router;
