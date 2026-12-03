// Strip unsafe HTML/script tags to prevent stored XSS in user/admin-submitted text.
const sanitizePlainText = (value = '') => {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
};

const sanitizeStringArray = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map((item) => sanitizePlainText(String(item))).filter(Boolean);
};

const slugify = (text = '') => {
  return sanitizePlainText(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
};

module.exports = {
  sanitizePlainText,
  sanitizeStringArray,
  slugify,
};
