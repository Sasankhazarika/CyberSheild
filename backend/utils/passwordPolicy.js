// Shared strong password policy for registration, password change, and password reset.

const COMMON_PASSWORDS = new Set([
  'password1234',
  'password12345',
  'password@123',
  'password!123',
  'qwerty123456',
  'qwertyuiop12',
  '123456789012',
  'admin1234567',
  'admin@123456',
  'welcome12345',
  'letmein12345',
  'iloveyou1234',
  'cybershield1',
  'cybershield@1',
  'changeme1234',
  'passw0rd1234',
  'abcd12345678',
  'testuser1234',
]);

const COMMON_BASE_WORDS = [
  'password',
  'qwerty',
  'admin123',
  'letmein',
  'welcome',
  'iloveyou',
  '12345678',
  'cybershield',
];

const validatePasswordStrength = (password) => {
  if (typeof password !== 'string') {
    return { valid: false, errors: ['Password must be a valid string'] };
  }

  const errors = [];

  if (password.length < 12) {
    errors.push('Password must be at least 12 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must include at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must include at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must include at least one number');
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push('Password must include at least one special character');
  }

  const normalized = password.toLowerCase().trim();
  const stripped = normalized.replace(/[^a-z0-9]/g, '');
  if (
    COMMON_PASSWORDS.has(normalized) ||
    COMMON_PASSWORDS.has(stripped) ||
    COMMON_BASE_WORDS.some((word) => normalized === word || stripped.startsWith(word) && stripped.length <= word.length + 4)
  ) {
    errors.push('This password is too common or easily guessed. Please choose a stronger password');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

module.exports = {
  validatePasswordStrength,
};
