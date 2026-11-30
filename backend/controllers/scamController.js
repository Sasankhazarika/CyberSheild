// src/backend/controllers/scamController.js
// Handles AI‑powered scam analysis using the Gemini API.

const ScamAnalysis = require('../models/ScamAnalysis');
// const { gemini } = require('gemini-api'); // Loaded lazily inside the handler

// Helper: map Gemini response to our risk levels and warnings
function parseGeminiResponse(response) {
  // The real Gemini response format may vary; this is a simplified example.
  const { risk, warnings, explanation, recommendations } = response;
  const riskMap = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
  };
  return {
    riskLevel: riskMap[risk?.toLowerCase()] || 'Low',
    warnings: warnings || [],
    explanation: explanation || '',
    recommendedActions: recommendations || '',
  };
}

// POST /api/scam/analyze
// Body: { type: 'url'|'sms'|'whatsapp'|'email'|'payment'|'phishing', content: string }
exports.analyzeScam = async (req, res, next) => {
  try {
    const { type, content } = req.body;
    const userId = req.user._id;

    // Call Gemini API – the exact invocation depends on the plugin's SDK.
    // Here we use a generic `gemini.generate` placeholder.
    const geminiPrompt = `Analyze the following ${type} for potential scam characteristics. Provide:
- Risk level (Low, Medium, High, Critical)
- List of warning signs
- Brief explanation why it may be dangerous
- Recommended safety actions`
    + "\n\nContent: " + content;

    const geminiResponse = await gemini.generate({
      model: 'gemini-1.5-flash',
      prompt: geminiPrompt,
    });

    const { riskLevel, warnings, explanation, recommendedActions } = parseGeminiResponse(geminiResponse);

    // Persist the analysis
    const analysis = await ScamAnalysis.create({
      user: userId,
      type,
      content,
      riskLevel,
      warnings,
      explanation,
      recommendedActions,
    });

    res.status(201).json({
      success: true,
      data: analysis,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/scam/history – returns analyses for the logged‑in user
exports.getHistory = async (req, res, next) => {
  try {
    const analyses = await ScamAnalysis.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select('-__v');
    res.json({ success: true, data: analyses });
  } catch (err) {
    next(err);
  }
};