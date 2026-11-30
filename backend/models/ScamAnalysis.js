// src/backend/models/ScamAnalysis.js
// Stores AI‑generated scam analysis results for each logged‑in user.

const mongoose = require('mongoose');

const ScamAnalysisSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['url', 'sms', 'whatsapp', 'email', 'payment', 'phishing'],
      required: true,
    },
    content: { type: String, required: true }, // raw text or URL submitted
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], required: true },
    warnings: [{ type: String }], // detected warning signs
    explanation: { type: String }, // AI explanation
    recommendedActions: { type: String }, // safety suggestions
  },
  { timestamps: true }
);

module.exports = mongoose.model('ScamAnalysis', ScamAnalysisSchema);
