import {
  CreditCard,
  MailWarning,
  UserX,
  KeyRound,
  Fingerprint,
  Shield,
} from 'lucide-react';

export const CATEGORY_TABS = [
  'All',
  'Financial Security',
  'Phishing & Scams',
  'Social Media Safety',
  'Device & Password',
  'Identity Protection',
  'Legal & Rights',
];

export const CATEGORY_META = {
  'Financial Security': {
    icon: CreditCard,
    gradient: 'from-emerald-500/25 via-cyan-500/15 to-navy-900',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    accent: 'text-emerald-400',
    hiLabel: 'वित्तीय सुरक्षा',
  },
  'Phishing & Scams': {
    icon: MailWarning,
    gradient: 'from-amber-500/25 via-orange-500/15 to-navy-900',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    accent: 'text-amber-400',
    hiLabel: 'फ़िशिंग और घोटाले',
  },
  'Social Media Safety': {
    icon: UserX,
    gradient: 'from-pink-500/25 via-purple-500/15 to-navy-900',
    badge: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    accent: 'text-pink-400',
    hiLabel: 'सोशल मीडिया सुरक्षा',
  },
  'Device & Password': {
    icon: KeyRound,
    gradient: 'from-electric-500/25 via-blue-500/15 to-navy-900',
    badge: 'bg-electric-500/15 text-electric-300 border-electric-500/30',
    accent: 'text-electric-400',
    hiLabel: 'डिवाइस और पासवर्ड',
  },
  'Identity Protection': {
    icon: Fingerprint,
    gradient: 'from-indigo-500/25 via-cyan-500/15 to-navy-900',
    badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    accent: 'text-indigo-400',
    hiLabel: 'पहचान सुरक्षा',
  },
  'Legal & Rights': {
    icon: Shield,
    gradient: 'from-purple-500/25 via-blue-500/15 to-navy-900',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    accent: 'text-purple-400',
    hiLabel: 'कानून और अधिकार',
  },
};

export const RISK_BADGES = {
  Critical: 'bg-red-500/15 text-red-300 border-red-500/40',
  High: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Medium: 'bg-blue-500/15 text-blue-300 border-blue-500/40',
  Low: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
};

export const getLocalizedText = (article, field, lang = 'en') => {
  if (!article) return '';
  if (lang === 'hi' && article.hi && article.hi[field]) {
    if (Array.isArray(article.hi[field]) && article.hi[field].length > 0) {
      return article.hi[field];
    }
    if (typeof article.hi[field] === 'string' && article.hi[field].trim()) {
      return article.hi[field];
    }
  }
  return article[field];
};

export const SCAM_OR_SAFE_SCENARIOS = [
  {
    id: 'sms-kyc',
    channel: 'SMS',
    sender: '+91-98XXX-41209',
    text: 'Dear Customer, your Bank PAN KYC is expired. Your account will be blocked in 2 hours. Update immediately at http://bit.ly/sbi-kyc-fast9',
    textHi: 'प्रिय ग्राहक, आपका बैंक पैन केवाईसी समाप्त हो गया है। 2 घंटे में खाता बंद हो जाएगा। तुरंत http://bit.ly/sbi-kyc-fast9 पर अपडेट करें।',
    isScam: true,
    explanation: 'SCAM: Banks never send shortened bit.ly links from personal mobile numbers threatening 2-hour account closure.',
    explanationHi: 'धोखाधड़ी: बैंक कभी व्यक्तिगत मोबाइल नंबर से bit.ly लिंक भेजकर 2 घंटे में खाता बंद करने की धमकी नहीं देते।',
  },
  {
    id: 'upi-collect',
    channel: 'Payment Request',
    sender: 'Buyer_OLX_99@okaxis',
    text: 'I am sending Rs. 4,500 advance for your bicycle. Please accept this UPI Collect Request and enter your UPI PIN to receive the money.',
    textHi: 'मैं आपकी साइकिल के लिए 4,500 रुपये एडवांस भेज रहा हूं। पैसे पाने के लिए कृपया यह यूपीआई कलेक्ट रिक्वेस्ट स्वीकार कर अपना पिन डालें।',
    isScam: true,
    explanation: 'SCAM: Accepting a UPI Collect Request and entering your PIN DEBITS money from your account—you never enter a PIN to receive funds.',
    explanationHi: 'धोखाधड़ी: यूपीआई पिन डालने से आपके खाते से पैसे कटते हैं, पैसे प्राप्त करने के लिए पिन की जरूरत नहीं होती।',
  },
  {
    id: 'email-2fa',
    channel: 'Email',
    sender: 'security@accounts.google.com',
    text: 'New sign-in detected on Chrome (Windows). If this was you, no action is needed. If not, open your Google Account Security settings directly.',
    textHi: 'Chrome (Windows) पर नया साइन-इन हुआ है। यदि यह आप थे तो कुछ करने की आवश्यकता नहीं है। अन्यथा सीधे अपने Google Account की सुरक्षा सेटिंग्स खोलें।',
    isScam: false,
    explanation: 'SAFE ALERT: Legitimate security alert from the official domain advising you to open account settings directly without demanding passwords or urgent payments.',
    explanationHi: 'सुरक्षित अलर्ट: आधिकारिक डोमेन से आया सामान्य सुरक्षा अलर्ट जो पासवर्ड या पैसे नहीं मांगता।',
  },
  {
    id: 'job-offer',
    channel: 'WhatsApp Job Offer',
    sender: 'HR_Talent_Desk (WhatsApp)',
    text: 'Earn Rs. 3,500/day liking YouTube videos! Pay Rs. 1,000 refundable registration fee to unlock VIP merchant tasks.',
    textHi: 'YouTube वीडियो लाइक कर रोज 3,500 रुपये कमाएं! वीआईपी टास्क खोलने के लिए 1,000 रुपये रिफंडेबल रजिस्ट्रेशन फीस जमा करें।',
    isScam: true,
    explanation: 'SCAM: Prepaid "like videos" tasks asking for upfront registration fees are classic task-scam traps.',
    explanationHi: 'धोखाधड़ी: वीडियो लाइक करने के बदले मोटी कमाई और पहले रजिस्ट्रेशन फीस मांगना क्लासिक टास्क स्कैम है।',
  },
  {
    id: 'bank-app-alert',
    channel: 'Official App Notice',
    sender: 'Official Banking App Notification',
    text: 'Reminder: Never share your OTP, CVV, or UPI PIN with anyone—including bank staff. Manage card limits inside Card Controls.',
    textHi: 'अनुस्मारक: अपना ओटीपी, सीवीवी या यूपीआई पिन किसी के साथ साझा न करें—बैंक कर्मचारियों के साथ भी नहीं।',
    isScam: false,
    explanation: 'SAFE: Standard educational security reminder inside an official banking channel with no suspicious links or credential requests.',
    explanationHi: 'सुरक्षित: आधिकारिक बैंकिंग ऐप का सामान्य सुरक्षा संदेश जिसमें कोई संदिग्ध लिंक नहीं है।',
  },
];

export const PERSONAL_CHECKLIST_ITEMS = [
  {
    id: 'pw-unique',
    category: 'Passwords',
    en: 'Use unique 12+ character passwords for email, banking, and social accounts',
    hi: 'ईमेल, बैंकिंग और सोशल मीडिया के लिए अलग-अलग 12+ अक्षरों के पासवर्ड रखें',
  },
  {
    id: '2fa-totp',
    category: 'Two-Factor Auth',
    en: 'Enable Two-Factor Authentication (preferably Authenticator App) on primary accounts',
    hi: 'मुख्य खातों पर टू-फैक्टर ऑथेंटिकेशन (ऑथेंटिकेटर ऐप) चालू करें',
  },
  {
    id: 'os-updates',
    category: 'Device Updates',
    en: 'Keep smartphone/computer OS, browsers, and apps updated with latest security patches',
    hi: 'फोन, कंप्यूटर ओएस और ब्राउज़र को नवीनतम सुरक्षा पैच के साथ अपडेट रखें',
  },
  {
    id: 'app-perms',
    category: 'Privacy Settings',
    en: 'Lock social profiles, disable Unknown App Installs, and audit SMS/Contacts permissions',
    hi: 'सोशल प्रोफाइल लॉक रखें, Unknown Apps इंस्टॉल बंद रखें और ऐप अनुमतियां जांचें',
  },
  {
    id: 'upi-limits',
    category: 'Financial Security',
    en: 'Set daily UPI/card limits, disable unused international card channels, and save 1930',
    hi: 'दैनिक यूपीआई/कार्ड सीमा तय करें, अनावश्यक अंतरराष्ट्रीय चैनल बंद करें और 1930 सेव रखें',
  },
  {
    id: 'aadhaar-sim',
    category: 'Identity',
    en: 'Lock Aadhaar biometrics (myAadhaar) and verify SIMs in your name on Sanchar Saathi',
    hi: 'myAadhaar पर बायोमेट्रिक लॉक रखें और संचार साथी (TAFCOP) पर अपने सिम जांचें',
  },
];
