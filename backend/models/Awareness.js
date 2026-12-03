const mongoose = require('mongoose');

const officialResourceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const hindiTranslationSchema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    content: { type: String, default: '' },
    scenario: { type: String, default: '' },
    warningSigns: [{ type: String }],
    preventionMethods: [{ type: String }],
    immediateActions: [{ type: String }],
    tips: [{ type: String }],
    dos: [{ type: String }],
    donts: [{ type: String }],
  },
  { _id: false }
);

const awarenessSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true,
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
  scenario: {
    type: String,
    default: '',
  },
  warningSigns: [{ type: String }],
  preventionMethods: [{ type: String }],
  immediateActions: [{ type: String }],
  tips: [{ type: String }],
  dos: [{ type: String }],
  donts: [{ type: String }],
  officialResources: [officialResourceSchema],
  readTime: {
    type: String,
    default: '4 min read',
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'High',
  },
  icon: {
    type: String,
    default: 'ShieldAlert',
  },
  thumbnail: {
    type: String,
    default: 'cyber-shield',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  published: {
    type: Boolean,
    default: true,
  },
  adminEdited: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
  bookmarksCount: {
    type: Number,
    default: 0,
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
  lastReviewedAt: {
    type: Date,
    default: Date.now,
  },
  hi: hindiTranslationSchema,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

awarenessSchema.index({ category: 1, published: 1 });
awarenessSchema.index({ featured: -1, createdAt: -1 });

module.exports = mongoose.model('Awareness', awarenessSchema);
