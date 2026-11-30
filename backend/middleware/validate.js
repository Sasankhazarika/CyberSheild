// src/backend/middleware/validate.js
// Centralized input validation using express-validator.

const { body, validationResult } = require('express-validator');

// Helper to run validations and return errors
const validate = (validations = []) => async (req, res, next) => {
  if (!Array.isArray(validations) || validations.length === 0) {
    return next();
  }
  await Promise.all(validations.map((validation) => validation.run(req)));
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json({ success: false, errors: errors.array() });
};

// Validation chains
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Valid email required'),
  body('mobile').trim().notEmpty().withMessage('Mobile number required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords must match'),
];

const loginValidation = [
  body('email').trim().isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required'),
];

// Validation for scam analysis submissions
const scamAnalysisValidation = [
  body('type')
    .trim()
    .isIn(['url', 'sms', 'whatsapp', 'email', 'payment', 'phishing'])
    .withMessage('Invalid analysis type'),
  body('content').trim().notEmpty().withMessage('Content is required'),
];

// Validation for complaint submissions
const complaintCreateValidation = [
  body('incidentCategory').trim().notEmpty().withMessage('Incident category is required'),
  body('incidentDate').trim().notEmpty().withMessage('Incident date is required'),
  body('description').trim().notEmpty().withMessage('Incident description is required'),
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  scamAnalysisValidation,
  complaintCreateValidation,
};
