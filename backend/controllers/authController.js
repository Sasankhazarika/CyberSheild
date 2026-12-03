const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validatePasswordStrength } = require('../utils/passwordPolicy');
const { isEmailConfigured, sendPasswordResetEmail } = require('../utils/emailService');

const getJwtSecret = () => {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET must be set in production');
  }
  return 'cybershield_super_secure_jwt_secret_2026';
};

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, tv: user.tokenVersion ?? 0 },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

const getClientIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
};

const getUserAgent = (req) => {
  return (req.headers['user-agent'] || '').slice(0, 180);
};

const pushBounded = (arr, item, maxLen) => {
  const next = [item, ...(Array.isArray(arr) ? arr : [])];
  return next.slice(0, maxLen);
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  mobile: user.mobile,
  role: user.role,
  lastLoginAt: user.lastLoginAt,
  createdAt: user.createdAt,
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, mobile, password, confirmPassword } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields',
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match',
      });
    }

    const strength = validatePasswordStrength(password);
    if (!strength.valid) {
      return res.status(400).json({
        success: false,
        message: strength.errors[0],
        errors: strength.errors,
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists',
      });
    }

    const ip = getClientIp(req);
    const userAgent = getUserAgent(req);
    const now = new Date();

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      mobile: mobile.trim(),
      password,
      role: 'user', // Never allow self-assigned admin privileges
      lastLoginAt: now,
      lastLoginIp: ip,
      loginHistory: [{ timestamp: now, ip, userAgent, status: 'success' }],
      securityNotifications: [
        {
          message: 'CyberShield account created with strong password protection.',
          type: 'success',
          createdAt: now,
        },
      ],
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token,
      user: formatUser(user),
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const now = new Date();
    if (user.loginThrottleUntil && user.loginThrottleUntil > now) {
      const waitSeconds = Math.ceil((user.loginThrottleUntil.getTime() - now.getTime()) / 1000);
      return res.status(429).json({
        success: false,
        message: `Too many failed login attempts. Please wait ${waitSeconds} seconds before trying again.`,
      });
    }

    const ip = getClientIp(req);
    const userAgent = getUserAgent(req);
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      const attempts = (user.failedLoginAttempts || 0) + 1;
      user.failedLoginAttempts = attempts;

      // Progressive temporary cooldown (no permanent lockout abuse)
      if (attempts >= 8) {
        user.loginThrottleUntil = new Date(Date.now() + 5 * 60 * 1000);
      } else if (attempts >= 5) {
        user.loginThrottleUntil = new Date(Date.now() + 2 * 60 * 1000);
      }

      user.loginHistory = pushBounded(
        user.loginHistory,
        { timestamp: now, ip, userAgent, status: 'failed' },
        10
      );

      if (attempts >= 3) {
        user.securityNotifications = pushBounded(
          user.securityNotifications,
          {
            message: `Failed login attempt detected from IP ${ip}.`,
            type: 'warning',
            createdAt: now,
          },
          15
        );
      }

      await user.save({ validateBeforeSave: false });

      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    user.failedLoginAttempts = 0;
    user.loginThrottleUntil = null;
    user.lastLoginAt = now;
    user.lastLoginIp = ip;
    user.loginHistory = pushBounded(
      user.loginHistory,
      { timestamp: now, ip, userAgent, status: 'success' },
      10
    );
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: formatUser(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
    });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found',
      });
    }

    res.status(200).json({
      success: true,
      user: formatUser(user),
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving profile',
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, mobile } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name.trim();
    if (mobile) user.mobile = mobile.trim();

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: formatUser(user),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Change password for authenticated user & invalidate previous sessions
// @route   POST /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password, new password, and confirmation are required',
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New passwords do not match',
      });
    }

    const strength = validatePasswordStrength(newPassword);
    if (!strength.valid) {
      return res.status(400).json({
        success: false,
        message: strength.errors[0],
        errors: strength.errors,
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const isCurrentValid = await user.comparePassword(currentPassword);
    if (!isCurrentValid) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password must be different from your current password',
      });
    }

    user.password = newPassword;
    user.tokenVersion = (user.tokenVersion ?? 0) + 1; // Invalidate all existing sessions
    user.securityNotifications = pushBounded(
      user.securityNotifications,
      {
        message: 'Password changed successfully. All other active sessions were signed out.',
        type: 'success',
        createdAt: new Date(),
      },
      15
    );

    await user.save();

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'Password updated successfully. Other active sessions have been signed out.',
      token,
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while changing password',
    });
  }
};

// @desc    Get recent login activity and security notifications
// @route   GET /api/auth/security
// @access  Private
exports.getSecurityOverview = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      'lastLoginAt lastLoginIp loginHistory securityNotifications'
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      security: {
        lastLoginAt: user.lastLoginAt,
        lastLoginIp: user.lastLoginIp,
        loginHistory: user.loginHistory || [],
        securityNotifications: user.securityNotifications || [],
      },
    });
  } catch (error) {
    console.error('Get security overview error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving security overview',
    });
  }
};

// @desc    Request password reset link via email
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res) => {
  try {
    if (!isEmailConfigured()) {
      return res.status(503).json({
        success: false,
        emailConfigured: false,
        message:
          'Password recovery email service is not configured on this server. Please contact the system administrator.',
      });
    }

    const { email } = req.body;
    const normalizedEmail = (email || '').toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (user) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

      user.resetPasswordToken = hashedToken;
      user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
      user.securityNotifications = pushBounded(
        user.securityNotifications,
        {
          message: 'A password reset link was requested for your account.',
          type: 'info',
          createdAt: new Date(),
        },
        15
      );
      await user.save({ validateBeforeSave: false });

      const frontendOrigin =
        (process.env.FRONTEND_URL || process.env.CORS_ORIGIN || 'http://localhost:5173')
          .split(',')[0]
          .trim()
          .replace(/\/+$/, '');
      const resetUrl = `${frontendOrigin}/reset-password/${rawToken}`;

      try {
        await sendPasswordResetEmail({
          to: user.email,
          name: user.name,
          resetUrl,
        });
      } catch (mailError) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save({ validateBeforeSave: false });
        console.error('Password reset email error:', mailError.message);
        return res.status(500).json({
          success: false,
          message: 'Failed to send password reset email. Please try again later.',
        });
      }
    }

    // Generic response prevents account enumeration
    res.status(200).json({
      success: true,
      message: 'If an account with that email exists, a password reset link has been sent.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing password reset request',
    });
  }
};

// @desc    Reset password using single-use cryptographic token
// @route   POST /api/auth/reset-password/:token
// @access  Public
exports.resetPassword = async (req, res) => {
  try {
    const rawToken = req.params.token;
    const { password, confirmPassword } = req.body;

    if (!rawToken) {
      return res.status(400).json({ success: false, message: 'Reset token is required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match' });
    }

    const strength = validatePasswordStrength(password);
    if (!strength.valid) {
      return res.status(400).json({
        success: false,
        message: strength.errors[0],
        errors: strength.errors,
      });
    }

    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpires');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Password reset link is invalid or has expired',
      });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    user.failedLoginAttempts = 0;
    user.loginThrottleUntil = null;
    user.tokenVersion = (user.tokenVersion ?? 0) + 1; // Invalidate all existing sessions
    user.securityNotifications = pushBounded(
      user.securityNotifications,
      {
        message: 'Password was reset using a recovery link. All previous sessions were signed out.',
        type: 'success',
        createdAt: new Date(),
      },
      15
    );

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password has been reset successfully. You can now sign in with your new password.',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error resetting password',
    });
  }
};
