const mongoose = require('mongoose');

const awarenessSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Financial Security',
      'Phishing & Scams',
      'Social Media Safety',
      'Device & Password',
      'Identity Protection',
      'Legal & Rights',
    ],
  },
  content: {
    type: String,
    required: true,
  },
  tips: [
    {
      type: String,
    },
  ],
  dos: [{ type: String }],
  donts: [{ type: String }],
  readTime: {
    type: String,
    default: '3 min read',
  },
  icon: {
    type: String,
    default: 'ShieldAlert',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Awareness', awarenessSchema);
