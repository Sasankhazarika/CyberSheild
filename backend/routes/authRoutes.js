const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const { protect, revokeToken } = require('../middleware/auth');
const { validate, registerValidation, loginValidation } = require('../middleware/validate');

router.post('/register', validate(registerValidation), register);
router.post('/login', validate(loginValidation), login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
// Logout endpoint – revokes JWT
router.post('/logout', protect, (req, res) => {
  revokeToken(req.token);
  res.status(200).json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;
