const nodemailer = require('nodemailer');

const isEmailConfigured = () => {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
};

const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  if (!isEmailConfigured()) {
    throw new Error('SMTP email service is not configured');
  }

  const port = Number(process.env.SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;

  await transporter.sendMail({
    from: `"CyberShield Security" <${fromAddress}>`,
    to,
    subject: 'CyberShield Password Reset Request (Expires in 15 Minutes)',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #0a1120; color: #e2e8f0; padding: 24px; border-radius: 12px; border: 1px solid #1e293b;">
        <h2 style="color: #06b6d4; margin-top: 0;">CyberShield Security</h2>
        <p>Hello ${name || 'Citizen'},</p>
        <p>We received a request to reset your CyberShield account password. Click the button below to choose a new strong password. This link is single-use and expires in <strong>15 minutes</strong>.</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="background: #06b6d4; color: #0a1120; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
            Reset Password
          </a>
        </p>
        <p style="font-size: 12px; color: #94a3b8;">If you did not request this reset, you can safely ignore this email. Your existing password will remain unchanged.</p>
      </div>
    `,
  });
};

module.exports = {
  isEmailConfigured,
  sendPasswordResetEmail,
};
