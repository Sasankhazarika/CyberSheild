// src/backend/routes/scamRoutes.js
// Routes for AI scam detection centre

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { validate, scamAnalysisValidation } = require('../middleware/validate');
const { analyzeScam, getHistory } = require('../controllers/scamController');

// Analyse new content – protected
router.post('/analyze', protect, validate(scamAnalysisValidation), analyzeScam);

// Get user's analysis history – protected
router.get('/history', protect, getHistory);

module.exports = router;
