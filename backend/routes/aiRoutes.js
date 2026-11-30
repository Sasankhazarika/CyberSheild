const express = require('express');
const router = express.Router();
const { chatWithAI, generateDraft } = require('../controllers/aiController');

router.post('/chat', chatWithAI);
router.post('/generate-complaint', generateDraft);

module.exports = router;
