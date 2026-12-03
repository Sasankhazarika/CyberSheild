const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  getSecurityOverview,
  forgotPassword,
  resetPassword,
} = require('../controllers/authController');
const { protect, revokeToken } = require('../middleware/auth');
const {
  validate,
  registerValidation,
  loginValidation,
  changePasswordValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
} = require('../middleware/validate');

const createAuthLimiter = (max, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message },
  });

const loginLimiter = createAuthLimiter(
  20,
  'Too many login attempts from this IP. Please try again after 15 minutes.'
);
const registerLimiter = createAuthLimiter(
  10,
  'Too many registration attempts from this IP. Please try again after 15 minutes.'
);
const recoveryLimiter = createAuthLimiter(
  10,
  'Too many password recovery attempts from this IP. Please try again after 15 minutes.'
);

router.post('/register', registerLimiter, validate(registerValidation), register);
router.post('/login', loginLimiter, validate(loginValidation), login);
router.post('/forgot-password', recoveryLimiter, validate(forgotPasswordValidation), forgotPassword);
router.post('/reset-password/:token', recoveryLimiter, validate(resetPasswordValidation), resetPassword);

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/change-password', protect, validate(changePasswordValidation), changePassword);
router.get('/security', protect, getSecurityOverview);

// Logout endpoint – revokes JWT
router.post('/logout', protect, (req, res) => {
  revokeToken(req.token);
  res.status(200).json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;
