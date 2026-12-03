const jwt = require('jsonwebtoken');
const User = require('../models/User');

// In‑memory JWT blacklist – cleared on server restart
const tokenBlacklist = new Set();

/**
 * Middleware to protect routes – verifies JWT and checks blacklist.
 */
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      // Reject blacklisted tokens (e.g., after logout)
      if (tokenBlacklist.has(token)) {
        return res.status(401).json({
          success: false,
          message: 'Token has been revoked – please login again',
        });
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User no longer exists or invalid token',
        });
      }

      // Reject tokens issued before password change / reset
      if ((decoded.tv ?? 0) !== (req.user.tokenVersion ?? 0)) {
        return res.status(401).json({
          success: false,
          message: 'Session expired due to security update – please login again',
        });
      }

      // Attach token for possible revocation later
      req.token = token;
      return next();
    } catch (err) {
      console.error('Auth protect error:', err.message);
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token invalid or expired',
      });
    }
  }

  return res.status(401).json({
    success: false,
    message: 'Not authorized, no token provided',
  });
};

/**
 * Admin‑only middleware
 */
const authorizeAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({
    success: false,
    message: 'Access denied: Administrator privileges required',
  });
};

/**
 * Helper to add a JWT to the blacklist (used by logout endpoint).
 */
const revokeToken = (token) => {
  if (token) tokenBlacklist.add(token);
};

module.exports = { protect, authorizeAdmin, revokeToken };
