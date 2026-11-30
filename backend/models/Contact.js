const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide your email address'],
    trim: true,
    lowercase: true,
  },
  subject: {
    type: String,
    required: [true, 'Please specify the subject'],
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'Please enter your message'],
  },
  status: {
    type: String,
    enum: ['New', 'In Progress', 'Responded', 'Closed'],
    default: 'New',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Contact', contactSchema);
