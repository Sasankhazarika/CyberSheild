const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const preHashPassword = (plainPassword) => {
  return crypto.createHash('sha256').update(plainPassword, 'utf8').digest('hex');
};

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your full name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email address'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
  },
  mobile: {
    type: String,
    required: [true, 'Please provide your mobile number'],
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false,
  },
  // Version 1: legacy direct bcrypt (existing users). Version 2: SHA-256 pre-hash + bcrypt(12) for unlimited length.
  passwordHashVersion: {
    type: Number,
    default: 1,
  },
  tokenVersion: {
    type: Number,
    default: 0,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  resetPasswordToken: {
    type: String,
    select: false,
  },
  resetPasswordExpires: {
    type: Date,
    select: false,
  },
  failedLoginAttempts: {
    type: Number,
    default: 0,
  },
  loginThrottleUntil: {
    type: Date,
    default: null,
  },
  lastLoginAt: {
    type: Date,
    default: null,
  },
  lastLoginIp: {
    type: String,
    default: '',
  },
  loginHistory: [
    {
      timestamp: { type: Date, default: Date.now },
      ip: { type: String, default: '' },
      userAgent: { type: String, default: '' },
      status: { type: String, enum: ['success', 'failed'], default: 'success' },
    },
  ],
  securityNotifications: [
    {
      message: { type: String, required: true },
      type: { type: String, enum: ['info', 'warning', 'success'], default: 'info' },
      createdAt: { type: Date, default: Date.now },
    },
  ],
  bookmarkedArticles: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Awareness',
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving - Modern Mongoose async hook
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }
  // Pre-hash with SHA-256 so long/password-manager passwords are never silently truncated by bcrypt's 72-byte limit
  const digest = preHashPassword(this.password);
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(digest, salt);
  this.passwordHashVersion = 2;
});

// Compare entered password with hashed password (backwards-compatible with existing v1 hashes)
userSchema.methods.comparePassword = async function (enteredPassword) {
  if (this.passwordHashVersion === 2) {
    const digest = preHashPassword(enteredPassword);
    return await bcrypt.compare(digest, this.password);
  }
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
