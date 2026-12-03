// src/backend/middleware/validate.js
// Centralized input validation using express-validator.

const { body, validationResult } = require('express-validator');
const { validatePasswordStrength } = require('../utils/passwordPolicy');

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
  const errorList = errors.array();
  return res.status(400).json({
    success: false,
    message: errorList[0]?.msg || 'Validation failed',
    errors: errorList,
  });
};

const strongPasswordValidator = (fieldName = 'password') =>
  body(fieldName).custom((value) => {
    const result = validatePasswordStrength(value);
    if (!result.valid) {
      throw new Error(result.errors[0]);
    }
    return true;
  });

// Validation chains
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Valid email required'),
  body('mobile').trim().notEmpty().withMessage('Mobile number required'),
  strongPasswordValidator('password'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords must match'),
];

const loginValidation = [
  body('email').trim().isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const changePasswordValidation = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  strongPasswordValidator('newPassword'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.newPassword)
    .withMessage('New passwords must match'),
];

const forgotPasswordValidation = [
  body('email').trim().isEmail().withMessage('Valid email required'),
];

const resetPasswordValidation = [
  strongPasswordValidator('password'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords must match'),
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
  changePasswordValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  scamAnalysisValidation,
  complaintCreateValidation,
};
