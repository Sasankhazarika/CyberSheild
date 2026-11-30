/**
 * Generates a unique CyberShield complaint reference number
 * Format: CS-YYYY-XXXXX (e.g., CS-2026-89421)
 */
function generateReferenceNumber() {
  const year = new Date().getFullYear();
  const randomChars = Math.random().toString(36).substring(2, 7).toUpperCase();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CS-${year}-${randomChars}${randomDigits}`;
}

module.exports = { generateReferenceNumber };
