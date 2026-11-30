const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  complaintId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  personalDetails: {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
  },
  incidentCategory: {
    type: String,
    required: [true, 'Cybercrime category is required'],
    enum: [
      'Online Financial Fraud',
      'UPI Fraud',
      'Phishing',
      'Social Media Fraud',
      'Identity Theft',
      'Online Shopping Fraud',
      'Credit/Debit Card Fraud',
      'Email Hacking',
      'Cyberstalking',
      'Online Harassment',
      'Other Cybercrime',
    ],
  },
  incidentDate: {
    type: Date,
    required: [true, 'Incident date is required'],
  },
  incidentTime: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    required: [true, 'Detailed incident description is required'],
  },
  financialLoss: {
    type: Number,
    default: 0,
  },
  transactionId: {
    type: String,
    default: '',
  },
  bankName: {
    type: String,
    default: '',
  },
  suspectDetails: {
    type: String,
    default: '',
  },
  evidenceFiles: [
    {
      originalName: String,
      filename: String,
      path: String,
      mimeType: String,
      size: Number,
      uploadedAt: { type: Date, default: Date.now },
    },
  ],
  status: {
    type: String,
    enum: ['Submitted', 'Under Review', 'In Progress', 'Resolved'],
    default: 'Submitted',
  },
  statusHistory: [
    {
      status: { type: String, required: true },
      remarks: { type: String, default: '' },
      updatedAt: { type: Date, default: Date.now },
      updatedBy: { type: String, default: 'System' },
    },
  ],
  adminRemarks: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

complaintSchema.pre('save', function () {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Complaint', complaintSchema);
