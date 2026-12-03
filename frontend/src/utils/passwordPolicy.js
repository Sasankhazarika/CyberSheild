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

export const evaluatePassword = (password = '') => {
  const normalized = password.toLowerCase().trim();
  const stripped = normalized.replace(/[^a-z0-9]/g, '');

  const isCommon =
    password.length > 0 &&
    (COMMON_PASSWORDS.has(normalized) ||
      COMMON_PASSWORDS.has(stripped) ||
      COMMON_BASE_WORDS.some(
        (word) => normalized === word || (stripped.startsWith(word) && stripped.length <= word.length + 4)
      ));

  const checks = {
    minLength: password.length >= 12,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
    notCommon: !isCommon,
  };

  const passedCount = Object.values(checks).filter(Boolean).length;
  const allPassed = passedCount === 6 && password.length >= 12;

  let strength = 'Weak';
  let percent = Math.round((passedCount / 6) * 100);

  if (!password) {
    strength = 'Weak';
    percent = 0;
  } else if (allPassed && password.length >= 14) {
    strength = 'Strong';
    percent = 100;
  } else if (allPassed) {
    strength = 'Strong';
    percent = 90;
  } else if (passedCount >= 4 && password.length >= 8) {
    strength = 'Medium';
  } else {
    strength = 'Weak';
  }

  return {
    checks,
    passedCount,
    allPassed,
    isCommon,
    strength,
    percent,
  };
};
