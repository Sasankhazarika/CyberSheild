const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true, trim: true },
  questionHi: { type: String, default: '', trim: true },
  options: {
    type: [String],
    validate: [(val) => Array.isArray(val) && val.length >= 2, 'At least 2 options are required'],
    required: true,
  },
  optionsHi: [{ type: String }],
  correctIndex: { type: Number, required: true, min: 0 },
  explanation: { type: String, required: true, trim: true },
  explanationHi: { type: String, default: '', trim: true },
  category: {
    type: String,
    default: 'General',
    enum: [
      'Financial Security',
      'Phishing & Scams',
      'Social Media Safety',
      'Device & Password',
      'Identity Protection',
      'Legal & Rights',
      'General',
    ],
  },
  published: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('QuizQuestion', quizQuestionSchema);
