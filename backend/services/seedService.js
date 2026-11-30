const User = require('../models/User');
const Complaint = require('../models/Complaint');
const Awareness = require('../models/Awareness');
const Contact = require('../models/Contact');

const initialAwarenessArticles = [
  {
    title: 'Recognizing UPI & Payment Gateway Frauds: The Golden Rules',
    category: 'Financial Security',
    description: 'Learn how fraudsters trick victims into scanning QR codes or entering UPI PINs to deduct funds.',
    content: `Unified Payments Interface (UPI) has revolutionized transactions, but fraudsters exploit common misconceptions.
The single most critical principle of UPI is that you NEVER need to enter your UPI PIN or scan a QR code to RECEIVE funds.

Common Fraud Scenarios:
1. 'Payment Request' sent instead of sending money on OLX / Quikr.
2. Fake customer support numbers on search engines claiming to process refunds.
3. Demanding installation of screen sharing applications (AnyDesk, TeamViewer) to 'resolve bank KYC'.`,
    tips: [
      'Never enter your UPI PIN to receive money or cashback.',
      'Check the beneficiary name displayed by your app before authorizing any debit.',
      'Do not download screen-sharing or remote desktop tools at the behest of callers.',
      'Set daily UPI transaction limits within your banking app.',
    ],
    dos: [
      'Call 1930 immediately within the golden hour if you fall victim.',
      'Report and block the fraudulent VPA (Virtual Payment Address).',
      'Download payment apps only from Google Play Store or Apple App Store.',
    ],
    donts: [
      'Never share 6-digit or 4-digit UPI PIN with anyone, including bank staff.',
      'Never scan QR codes sent via WhatsApp or SMS to collect refunds.',
      'Never click shortened bit.ly or tinyurl links regarding electricity bill or lottery.',
    ],
    readTime: '3 min read',
    icon: 'CreditCard',
  },
  {
    title: 'How to Detect Phishing Emails, SMS Smishing & Malicious APKs',
    category: 'Phishing & Scams',
    description: 'Practical guide to identifying forged communications, spoofed URLs, and trojan APK files.',
    content: `Phishing remains the number one entry vector for cyberattacks worldwide. Attackers forge visual identities of banks, income tax departments, customs authorities, and utility providers to induce panic or greed.

Indicators of Phishing:
- Urgent language ('Electricity will be disconnected tonight at 9:30 PM').
- Inconsistent sender domains (e.g., support@sbi-updates-india.com instead of official bank domains).
- Attachment containing .apk or macro-enabled documents asking you to update PAN or Aadhaar.`,
    tips: [
      'Look closely at the domain name in the address bar.',
      'Banks will never ask for your password, CVV, or OTP via email or SMS.',
      'Verify updates directly through the official website or banking application.',
    ],
    dos: [
      'Check SSL certificate details on websites asking for sensitive credentials.',
      'Forward phishing SMS numbers to 1909 (Do Not Disturb registry).',
      'Use multi-factor authentication (MFA) via authenticator apps.',
    ],
    donts: [
      'Do not install APK files sent through WhatsApp or Telegram.',
      'Do not trust callers claiming your parcel has illegal substances from FedEx or Customs.',
    ],
    readTime: '4 min read',
    icon: 'MailWarning',
  },
  {
    title: 'Social Media Impersonation, Cyberstalking & Harassment',
    category: 'Social Media Safety',
    description: 'Steps to protect your digital presence and report unauthorized profile duplication or cyberstalking.',
    content: `Social engineering perpetrators scrape publicly available photos and friend lists to create cloned accounts. They contact your relatives and colleagues soliciting urgent monetary help or sharing defamatory morphed content.

Legal Protections:
Sections 66C and 66E of the Information Technology Act penalize identity theft and violation of bodily privacy. You have the right to have defamatory or non-consensual imagery removed within specified timelines under IT Rules 2021.`,
    tips: [
      'Lock your profile on platforms that support it.',
      'Periodically audit connected apps and third-party login permissions.',
      'Never share your live travel itinerary or boarding passes publicly.',
    ],
    dos: [
      'Take full uncropped screenshots including profile links and timestamps before blocking.',
      'File an immediate complaint on CyberShield and report to platform abuse teams.',
      'Enable Two-Step Verification on WhatsApp, Instagram, and Google accounts.',
    ],
    donts: [
      'Do not pay ransom or extortion money to blackmailers.',
      'Do not delete threatening messages before preserving forensic copies.',
    ],
    readTime: '4 min read',
    icon: 'UserX',
  },
  {
    title: 'Securing Digital Accounts: Strong Passwords & Two-Factor Authentication',
    category: 'Device & Password',
    description: 'Modern password hygiene and defense against credential stuffing and brute-force intrusions.',
    content: `Reusing the same password across multiple services means a single breach at an obscure service compromises your primary email and banking credentials.
A secure password is a passphrase: 14+ characters combining random words, uppercase, numbers, and symbols.`,
    tips: [
      'Use passphrases rather than single complex words.',
      'Employ an open-source or reputable password manager.',
      'Switch from SMS-based 2FA to TOTP authenticator apps or security keys.',
    ],
    dos: [
      'Regularly check HaveIBeenPwned to monitor credential leaks.',
      'Keep operating system and browser auto-updates enabled.',
    ],
    donts: [
      'Never save passwords in plain text on desktop or sticky notes.',
      'Do not log into sensitive portals over unsecured public Wi-Fi without VPN.',
    ],
    readTime: '3 min read',
    icon: 'KeyRound',
  },
  {
    title: 'Identity Theft & Aadhaar/PAN Misuse Defense',
    category: 'Identity Protection',
    description: 'How to lock your Aadhaar biometrics and prevent unauthorized SIM card issuance in your name.',
    content: `Identity theft occurs when an unauthorized entity utilizes your Aadhaar, PAN, or Passport credentials to obtain fraudulent SIM cards, take instant loans, or open mule accounts.
The Department of Telecommunications (DoT) operates the TAFCOP portal (tafcop.sancharsaathi.gov.in) allowing citizens to check SIM cards registered in their name.`,
    tips: [
      'Lock Aadhaar biometrics via the mAadhaar application when not in use.',
      'Use Masked Aadhaar (which hides the first 8 digits) for identity verification.',
      'Regularly check your CIBIL/Experian credit reports for unexpected inquiries.',
    ],
    dos: [
      'Visit Sanchar Saathi TAFCOP portal to check all active mobile connections in your name.',
      'Cross out physical photocopies of IDs with purpose and date.',
    ],
    donts: [
      'Never hand over identity documents to unverified door-to-door loan agents.',
    ],
    readTime: '5 min read',
    icon: 'Fingerprint',
  },
  {
    title: 'Victim Emergency Protocol: What to Do in the First 2 Hours',
    category: 'Legal & Rights',
    description: 'Critical timeline actions that maximize fund recovery and forensic preservation.',
    content: `The first 2 to 3 hours following a financial cybercrime are known as the "Golden Hours". In this window, defrauded funds are typically transitioning between mule accounts before cash withdrawal.

Immediate Action Checklist:
1. Dial 1930 immediately (National Cyber Crime Reporting Helpline).
2. Report the 12-digit UTR/transaction reference, debit account number, and debit timestamp.
3. Call your bank fraud cell to freeze outgoing net-banking and debit card access.
4. Export statement in PDF and take screenshots of messages.
5. Generate a formal FIR assistance draft using CyberShield.`,
    tips: [
      'Keep your bank account passbook/statement handy when dialing 1930.',
      'Record the complaint acknowledgment number provided by the 1930 operator.',
    ],
    dos: [
      'File an official report on cybercrime.gov.in within 24 hours.',
      'Cooperate with your local police station cyber desk.',
    ],
    donts: [
      'Do not reset your phone or delete chat logs before law enforcement inspection.',
    ],
    readTime: '4 min read',
    icon: 'Clock',
  },
];

async function seedDatabase() {
  try {
    // 1. Seed Admin User
    let admin = await User.findOne({ email: 'admin@cybershield.org' });
    if (!admin) {
      admin = await User.create({
        name: 'CyberShield Officer Admin',
        email: 'admin@cybershield.org',
        mobile: '+91 98765 43210',
        password: 'Admin@12345',
        role: 'admin',
      });
      console.log('Seeded Admin account: admin@cybershield.org / Admin@12345');
    }

    // 2. Seed Demo Citizen User
    let demoUser = await User.findOne({ email: 'citizen.victim@example.com' });
    if (!demoUser) {
      demoUser = await User.create({
        name: 'Vikramaditya Sharma',
        email: 'citizen.victim@example.com',
        mobile: '+91 98111 22334',
        password: 'User@12345',
        role: 'user',
      });
      console.log('Seeded Demo User: citizen.victim@example.com / User@12345');
    }

    // 3. Seed Awareness Articles
    const awarenessCount = await Awareness.countDocuments();
    if (awarenessCount === 0) {
      await Awareness.insertMany(initialAwarenessArticles);
      console.log(`Seeded ${initialAwarenessArticles.length} Cyber Awareness Articles.`);
    }

    // 4. Seed Demo Complaints
    const complaintCount = await Complaint.countDocuments();
    if (complaintCount === 0 && demoUser) {
      const demoComplaints = [
        {
          userId: demoUser._id,
          complaintId: 'CS-2026-UPI9842',
          personalDetails: {
            fullName: demoUser.name,
            email: demoUser.email,
            mobile: demoUser.mobile,
          },
          incidentCategory: 'UPI Fraud',
          incidentDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          incidentTime: '14:35',
          location: 'New Delhi, India',
          description:
            'Received a phone call claiming to be an executive from electricity board regarding pending electricity bill. The caller sent a QR code to pay a nominal penalty of Rs. 10. Upon scanning, Rs. 48,500 was unauthorizedly debited in two consecutive transactions.',
          financialLoss: 48500,
          transactionId: 'UTR419284719201',
          bankName: 'HDFC Bank',
          suspectDetails: 'Phone Number: +91 99887 76655, UPI VPA: billdesk.utility@okaxis',
          evidenceFiles: [],
          status: 'Under Review',
          statusHistory: [
            {
              status: 'Submitted',
              remarks: 'Complaint registered by citizen on CyberShield portal.',
              updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
              updatedBy: 'System',
            },
            {
              status: 'Under Review',
              remarks: 'Assigned to Cyber Desk Officer. Transaction UTR verified with bank nodal cell.',
              updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
              updatedBy: 'CyberShield Officer Admin',
            },
          ],
          adminRemarks: 'Nodal officer contacted. Destination mule wallet frozen under 1930 protocol.',
        },
        {
          userId: demoUser._id,
          complaintId: 'CS-2026-PHISH1024',
          personalDetails: {
            fullName: demoUser.name,
            email: demoUser.email,
            mobile: demoUser.mobile,
          },
          incidentCategory: 'Phishing',
          incidentDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          incidentTime: '18:10',
          location: 'Bengaluru, India',
          description:
            'Received an SMS stating Income Tax refund of Rs. 15,400 approved, click link incometax-gov-in.top to update account details. Page mimicked official portal and requested Net Banking credentials.',
          financialLoss: 0,
          transactionId: 'N/A',
          bankName: 'State Bank of India',
          suspectDetails: 'SMS Header: VK-ITDEPT, Phishing domain: http://incometax-gov-in.top',
          evidenceFiles: [],
          status: 'Resolved',
          statusHistory: [
            {
              status: 'Submitted',
              remarks: 'Complaint lodged with screenshot proof.',
              updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
              updatedBy: 'System',
            },
            {
              status: 'In Progress',
              remarks: 'Phishing domain escalated to CERT-In and registrar for emergency takedown.',
              updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
              updatedBy: 'CyberShield Officer Admin',
            },
            {
              status: 'Resolved',
              remarks: 'Malicious domain blacklisted globally. Credentials changed by victim safely.',
              updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
              updatedBy: 'CyberShield Officer Admin',
            },
          ],
          adminRemarks: 'Domain suspended by registry. Citizen advised to activate two-factor authentication.',
        },
      ];

      await Complaint.insertMany(demoComplaints);
      console.log(`Seeded ${demoComplaints.length} demo complaints.`);
    }
  } catch (err) {
    console.warn('Seed database warning:', err.message);
  }
}

module.exports = { seedDatabase };
