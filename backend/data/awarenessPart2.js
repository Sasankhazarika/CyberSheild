const OFFICIAL_CYBERCRIME = {
  name: 'National Cybercrime Reporting Portal (I4C / MHA)',
  url: 'https://cybercrime.gov.in',
  description: 'Official Government of India portal to report cybercrimes and financial frauds.',
};

const OFFICIAL_RBI = {
  name: 'RBI Sachet & Digital Payment Safety',
  url: 'https://sachet.rbi.org.in',
  description: 'Reserve Bank of India portal for reporting unauthorized financial schemes and banking guidance.',
};

const OFFICIAL_CERT_IN = {
  name: 'CERT-In (Indian Computer Emergency Response Team)',
  url: 'https://www.cert-in.org.in',
  description: 'National nodal agency for cybersecurity advisories and incident response.',
};

const OFFICIAL_UIDAI = {
  name: 'UIDAI Aadhaar Services (Lock/Unlock Biometrics)',
  url: 'https://myaadhaar.uidai.gov.in',
  description: 'Official Aadhaar portal to lock biometrics and view authentication history.',
};

const OFFICIAL_SANCHAR = {
  name: 'Sanchar Saathi / TAFCOP (DoT)',
  url: 'https://sancharsaathi.gov.in',
  description: 'Check mobile connections issued in your name and block lost/stolen phones (CEIR).',
};

const OFFICIAL_MEITY = {
  name: 'Ministry of Electronics & IT (IT Act 2000)',
  url: 'https://www.meity.gov.in',
  description: 'Information Technology Act, 2000 and rules governing cyber offenses in India.',
};

const part2Articles = [
  // ===================== 4. DEVICE & PASSWORD (5) =====================
  {
    title: 'Strong Passwords and Password Managers: Stopping Credential Stuffing',
    slug: 'strong-passwords-and-password-managers',
    category: 'Device & Password',
    description: 'Why reusing passwords across sites causes account takeovers and how passphrases + managers protect you.',
    content: `Credential stuffing happens when attackers take email-and-password pairs leaked from one breached website and automatically test them across banking, email, and social media portals.

Using a unique, 12+ character password (or a 4-word random passphrase with symbols and numbers) for every single account ensures one breach cannot cascade across your digital life. A reputable password manager generates and autofills unique passwords—and refuses to autofill on spoofed phishing domains.`,
    scenario: 'A user reuses the same 8-character password on a shopping forum and their primary email. When the forum suffers a data breach, attackers log into their email and reset banking and social media passwords.',
    warningSigns: [
      'Using the same password on more than one website.',
      'Passwords containing your name, birth year, phone number, or common words.',
    ],
    preventionMethods: [
      'Use at least 12–16 characters mixing uppercase, lowercase, numbers, and special characters.',
      'Use a reputable password manager so every account has a unique password.',
      'Never store passwords in plain text notes or unencrypted spreadsheets.',
    ],
    immediateActions: [
      'Change reused passwords immediately starting with your primary email and banking accounts.',
      'Enable Two-Factor Authentication everywhere.',
    ],
    tips: ['Long passphrases like `Mango!River#Cloud92` are both strong and memorable.'],
    dos: ['Use unique passwords per account.', 'Use a password manager with a strong master password.'],
    donts: ['Never reuse your email or bank password anywhere else.'],
    officialResources: [OFFICIAL_CERT_IN],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'KeyRound',
    thumbnail: 'device-passwords',
    featured: false,
    hi: {
      title: 'मजबूत पासवर्ड और पासवर्ड मैनेजर: क्रेडेंशियल स्टफिंग से बचाव',
      description: 'एक ही पासवर्ड को कई वेबसाइटों पर उपयोग करने के खतरे और पासवर्ड मैनेजर के फायदे।',
      content: `यदि किसी एक वेबसाइट से आपका ईमेल और पासवर्ड लीक हो जाता है, तो हमलावर उसी पासवर्ड से आपके ईमेल, बैंक और सोशल मीडिया खातों में लॉगिन करने की कोशिश करते हैं। हर खाते के लिए कम से कम 12 अक्षरों का अलग और मजबूत पासवर्ड रखें।`,
      scenario: 'एक उपयोगकर्ता ने शॉपिंग साइट और ईमेल पर एक ही पासवर्ड रखा था। शॉपिंग साइट का डेटा लीक होते ही ईमेल खाता हैक हो गया।',
      warningSigns: ['कई खातों में एक ही पासवर्ड का उपयोग करना।', 'नाम या जन्मतिथि आधारित पासवर्ड।'],
      preventionMethods: ['कम से कम 12-16 अक्षरों का जटिल पासवर्ड या पासवर्ड मैनेजर उपयोग करें।'],
      immediateActions: ['मुख्य ईमेल और बैंकिंग पासवर्ड तुरंत बदलें और 2FA चालू करें।'],
    },
  },
  {
    title: 'Two-Factor Authentication (2FA): Authenticator Apps vs SMS OTPs',
    slug: 'two-factor-authentication-2fa-guide',
    category: 'Device & Password',
    description: 'Why 2FA blocks over 99% of automated password attacks and how to choose the safest second factor.',
    content: `Two-Factor Authentication (2FA) adds a second verification step beyond your password. Even if an attacker steals or guesses your password, they cannot sign in without your second factor.

Authenticator apps (TOTP) or hardware security keys are stronger than SMS OTPs because SMS can be intercepted via SIM swapping or call-forwarding tricks.`,
    scenario: 'An attacker obtains a user password through a phishing page, but login fails because the account requires a 6-digit rotating code from the user authenticator app.',
    warningSigns: [
      'Receiving unexpected 2FA approval prompts or OTPs you did not request.',
      'Relying only on passwords for email, banking, or cloud storage.',
    ],
    preventionMethods: [
      'Enable 2FA on your primary email, banking, social media, and cloud accounts.',
      'Prefer TOTP authenticator apps over SMS OTP where supported.',
      'Store backup recovery codes offline in a secure location.',
    ],
    immediateActions: [
      'If you receive an unrequested 2FA prompt, deny it and change your password immediately.',
    ],
    tips: ['Securing your primary email with 2FA protects password resets for all other accounts.'],
    dos: ['Use TOTP authenticator apps.', 'Save backup codes safely offline.'],
    donts: ['Never approve an unexpected 2FA prompt or share an OTP.'],
    officialResources: [OFFICIAL_CERT_IN],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'KeyRound',
    thumbnail: 'device-2fa',
    featured: false,
    hi: {
      title: 'टू-फैक्टर ऑथेंटिकेशन (2FA): ऑथेंटिकेटर ऐप बनाम एसएमएस ओटीपी',
      description: 'कैसे 2FA पासवर्ड चोरी होने के बाद भी आपके खातों को हैक होने से बचाता है।',
      content: `टू-फैक्टर ऑथेंटिकेशन (2FA) पासवर्ड के अलावा एक अतिरिक्त सुरक्षा परत जोड़ता है। सिम स्वैपिंग के खतरे को देखते हुए एसएमएस ओटीपी की तुलना में ऑथेंटिकेटर ऐप (TOTP) अधिक सुरक्षित होता है।`,
      scenario: 'फ़िशिंग से पासवर्ड चोरी होने के बाद भी हैकर लॉगिन नहीं कर सका क्योंकि खाते पर ऑथेंटिकेटर ऐप 2FA चालू था।',
      warningSigns: ['बिना लॉगिन किए अचानक ओटीपी या 2FA अप्रूवल नोटिफिकेशन आना।'],
      preventionMethods: ['ईमेल, बैंकिंग और सोशल मीडिया पर TOTP ऑथेंटिकेटर ऐप आधारित 2FA चालू करें।'],
      immediateActions: ['अनजान 2FA अनुरोध को अस्वीकार करें और तुरंत पासवर्ड बदलें।'],
    },
  },
  {
    title: 'Public Wi-Fi Safety: Risks of Open Hotspots at Cafes, Airports & Stations',
    slug: 'public-wi-fi-safety-guide',
    category: 'Device & Password',
    description: 'Understand Man-in-the-Middle attacks on free public Wi-Fi and how to browse safely on the move.',
    content: `Free open Wi-Fi networks at cafes, hotels, and railway stations often lack encryption, allowing attackers on the same network to intercept unencrypted traffic or set up "Evil Twin" hotspots with names like "Free_Airport_WiFi" to capture credentials.`,
    scenario: 'A traveler connects to an open "Free_Station_WiFi" hotspot and opens NetBanking. An attacker operating the rogue hotspot intercepts session cookies and redirects traffic.',
    warningSigns: [
      'Open Wi-Fi networks requiring no password, or duplicate hotspot names.',
      'Browser warnings about invalid SSL/HTTPS certificates.',
    ],
    preventionMethods: [
      'Use mobile data (4G/5G) for banking, UPI, and sensitive logins instead of public Wi-Fi.',
      'Disable "Auto-Connect to Open Networks" on your phone and laptop.',
      'Verify HTTPS padlock and use a trusted VPN if you must use public Wi-Fi.',
    ],
    immediateActions: [
      'Disconnect immediately if you see an SSL certificate warning on public Wi-Fi.',
      'Change passwords if you logged into sensitive accounts over an untrusted open hotspot.',
    ],
    tips: ['Turn off Wi-Fi and Bluetooth when not actively using them in public places.'],
    dos: ['Use mobile data for financial transactions.', 'Keep device firewall enabled.'],
    donts: ['Never bypass browser HTTPS certificate warnings on public Wi-Fi.'],
    officialResources: [OFFICIAL_CERT_IN],
    readTime: '3 min read',
    riskLevel: 'Medium',
    icon: 'KeyRound',
    thumbnail: 'device-wifi',
    featured: false,
    hi: {
      title: 'पब्लिक वाई-फाई सुरक्षा: एयरपोर्ट, कैफे और स्टेशन पर सुरक्षित इंटरनेट उपयोग',
      description: 'फ्री पब्लिक वाई-फाई पर डेटा चोरी (MITM) के जोखिम और उनसे बचने के तरीके।',
      content: `सार्वजनिक स्थानों पर बिना पासवर्ड वाले वाई-फाई नेटवर्क अक्सर सुरक्षित नहीं होते। हमलावर नकली वाई-फाई हॉटस्पॉट बनाकर आपका डेटा और लॉगिन जानकारी चुरा सकते हैं।`,
      scenario: 'यात्री ने खुले पब्लिक वाई-फाई से जुड़कर बैंकिंग ऐप खोला, जिससे संदिग्ध नेटवर्क पर सत्र डेटा खतरे में पड़ गया।',
      warningSigns: ['एक ही नाम के दो फ्री वाई-फाई दिखना या ब्राउज़र में HTTPS/SSL चेतावनी आना।'],
      preventionMethods: ['बैंकिंग और यूपीआई के लिए हमेशा अपने मोबाइल डेटा (4G/5G) का उपयोग करें।', 'ऑटो-कनेक्ट वाई-फाई बंद रखें।'],
      immediateActions: ['संदिग्ध नेटवर्क से तुरंत डिस्कनेक्ट हों और पासवर्ड बदलें।'],
    },
  },
  {
    title: 'Malware and Ransomware Prevention: Protecting Files and Devices',
    slug: 'malware-and-ransomware-prevention',
    category: 'Device & Password',
    description: 'Stop trojan APKs, pirated software malware, and file-encrypting ransomware before infection.',
    content: `Malware and ransomware commonly infect devices through pirated software cracks, malicious email attachments, fake browser update popups, and .apk files shared on WhatsApp (such as fake wedding cards, traffic challans, or bank KYC apps).

Ransomware encrypts your personal or business files and demands payment for a decryption key—with no guarantee of recovery.`,
    scenario: 'A user receives a WhatsApp file named `RTO_eChallan.apk` and installs it by enabling "Install from Unknown Sources." The malware silently reads incoming bank OTP SMS messages.',
    warningSigns: [
      'WhatsApp messages sending `.apk` files disguised as wedding invites, challans, or KYC forms.',
      'Unexpected antivirus disabling, high battery drain, or files renamed with strange extensions.',
    ],
    preventionMethods: [
      'Install apps ONLY from Google Play Store or Apple App Store; keep "Install Unknown Apps" disabled.',
      'Maintain offline or cloud-versioned backups (3-2-1 backup rule) of important files.',
      'Never download cracked software or click fake "Update Chrome/Flash" popups.',
    ],
    immediateActions: [
      'Disconnect the infected device from Wi-Fi/mobile data immediately to stop spread or data exfiltration.',
      'Uninstall suspicious apps (or boot into Safe Mode) and run a full security scan.',
      'Report ransomware incidents to CERT-In (https://www.cert-in.org.in) and https://cybercrime.gov.in.',
    ],
    tips: ['Keep Google Play Protect enabled on Android devices.'],
    dos: ['Keep regular offline backups.', 'Update OS and browser patches promptly.'],
    donts: ['Never install `.apk` files received via WhatsApp or Telegram.', 'Do not pay ransomware demands without consulting specialists.'],
    officialResources: [OFFICIAL_CERT_IN, OFFICIAL_CYBERCRIME],
    readTime: '5 min read',
    riskLevel: 'Critical',
    icon: 'KeyRound',
    thumbnail: 'device-malware',
    featured: true,
    hi: {
      title: 'मैलवेयर और रैनसमवेयर से बचाव: अपने डिवाइस और फाइलों को सुरक्षित रखें',
      description: 'व्हाट्सएप एपीके फाइलों, पायरेटेड सॉफ्टवेयर और रैनसमवेयर हमलों से सुरक्षा।',
      content: `व्हाट्सएप पर शादी के कार्ड, ई-चालान या केवाईसी के नाम पर भेजी जाने वाली .apk फाइलें अक्सर मैलवेयर होती हैं जो आपके एसएमएस और ओटीपी पढ़ लेती हैं। रैनसमवेयर आपकी फाइलों को लॉक कर फिरौती मांगता है।`,
      scenario: 'ई-चालान के नाम पर आई .apk फाइल इंस्टॉल करते ही मैलवेयर ने बैंक के ओटीपी एसएमएस हैकर को भेज दिए।',
      warningSigns: ['व्हाट्सएप पर .apk फाइल आना।', 'बैटरी तेजी से खत्म होना या फाइलों का एक्सटेंशन बदल जाना।'],
      preventionMethods: ['केवल Play Store / App Store से ही ऐप डाउनलोड करें।', 'महत्वपूर्ण फाइलों का ऑफलाइन बैकअप रखें।'],
      immediateActions: ['तुरंत डिवाइस का इंटरनेट बंद करें और संदिग्ध ऐप हटाएं।', 'CERT-In और https://cybercrime.gov.in पर रिपोर्ट करें।'],
    },
  },
  {
    title: 'Smartphone and Computer Security: Essential Daily Hygiene',
    slug: 'smartphone-and-computer-security-hygiene',
    category: 'Device & Password',
    description: 'Practical checklist for OS updates, app permissions, screen locks, and lost-device protection.',
    content: `Most successful cyberattacks exploit outdated software or excessive app permissions rather than zero-day flaws. Enabling automatic security updates, reviewing app access to SMS/Camera/Accessibility services, and turning on Find My Device protects both your privacy and finances.`,
    scenario: 'A stolen unlocked phone allows thieves to read bank OTPs and reset UPI apps within minutes because no SIM PIN or strong screen lock was set.',
    warningSigns: [
      'Apps requesting Accessibility, SMS, or Device Admin permissions without a valid reason.',
      'Pending OS and browser security updates ignored for months.',
    ],
    preventionMethods: [
      'Enable biometric + strong PIN/passcode screen lock and SIM card PIN.',
      'Install OS and browser security updates as soon as they are released.',
      'Review app permissions and revoke SMS/Accessibility access from non-essential apps.',
    ],
    immediateActions: [
      'If a phone is lost or stolen, remotely lock/wipe it and block its IMEI via Sanchar Saathi CEIR (https://sancharsaathi.gov.in).',
      'Inform your mobile operator to block the SIM immediately.',
    ],
    tips: ['Set a SIM lock PIN so thieves cannot use your SIM in another phone to get OTPs.'],
    dos: ['Enable Find My Device / Find My iPhone.', 'Audit installed apps monthly.'],
    donts: ['Never grant Accessibility permission to untrusted apps.'],
    officialResources: [OFFICIAL_SANCHAR, OFFICIAL_CERT_IN],
    readTime: '4 min read',
    riskLevel: 'Medium',
    icon: 'KeyRound',
    thumbnail: 'device-hygiene',
    featured: false,
    hi: {
      title: 'स्मार्टफोन और कंप्यूटर सुरक्षा: रोजमर्रा की जरूरी डिजिटल सावधानियां',
      description: 'ओएस अपडेट, ऐप अनुमतियां, स्क्रीन लॉक और फोन खो जाने पर सुरक्षा के उपाय।',
      content: `समय पर सॉफ्टवेयर अपडेट न करने और अनजान ऐप्स को एसएमएस या एक्सेसिबिलिटी की अनुमति देने से डिवाइस असुरक्षित हो जाता है। फोन में मजबूत स्क्रीन लॉक के साथ सिम पिन (SIM PIN) भी लगाएं।`,
      scenario: 'बिना लॉक या सिम पिन वाले चोरी हुए फोन से ओटीपी पढ़कर यूपीआई खातों का दुरुपयोग किया गया।',
      warningSigns: ['अनावश्यक ऐप्स द्वारा SMS या Accessibility अनुमति मांगना।'],
      preventionMethods: ['डिवाइस और ब्राउज़र हमेशा अपडेट रखें।', 'Find My Device और SIM PIN चालू रखें।'],
      immediateActions: ['फोन खोने पर सिम ब्लॉक कराएं और संचार साथी (CEIR) पर IMEI ब्लॉक करें।'],
    },
  },

  // ===================== 5. IDENTITY PROTECTION (5) =====================
  {
    title: 'Aadhaar and PAN Card Misuse: Biometric Locking and Masked Aadhaar',
    slug: 'aadhaar-and-pan-card-misuse-protection',
    category: 'Identity Protection',
    description: 'How to lock your Aadhaar biometrics, use Masked Aadhaar, and monitor unauthorized KYC use.',
    content: `Leaked copies of Aadhaar and PAN cards can be misused to open fraudulent bank accounts, obtain unauthorized SIM cards, or apply for instant loans in your name. UIDAI allows citizens to lock their Aadhaar biometrics online via mAadhaar or myaadhaar.uidai.gov.in and generate a Masked Aadhaar (which hides the first 8 digits) for routine verification.`,
    scenario: 'A citizen submits an unmasked Aadhaar photocopy at an unverified agency; months later, credit checks reveal an unauthorized instant loan inquiry.',
    warningSigns: [
      'Unexpected Aadhaar authentication SMS/email alerts you did not initiate.',
      'Unknown loan or credit card inquiries on your CIBIL/credit report.',
    ],
    preventionMethods: [
      'Lock your Aadhaar biometrics via https://myaadhaar.uidai.gov.in when not actively needed.',
      'Share Masked Aadhaar or Virtual ID (VID) instead of full Aadhaar numbers wherever accepted.',
      'Check your credit report periodically for unknown loans or PAN misuse.',
    ],
    immediateActions: [
      'Check Aadhaar Authentication History on myAadhaar and lock biometrics immediately.',
      'Report unauthorized loans/KYC misuse to the concerned lender, credit bureau, and https://cybercrime.gov.in.',
    ],
    tips: ['Write the date and specific purpose across any physical photocopy of your ID.'],
    dos: ['Use Masked Aadhaar when permitted.', 'Check Aadhaar authentication history regularly.'],
    donts: ['Never upload full Aadhaar or PAN photos to public social media or untrusted websites.'],
    officialResources: [OFFICIAL_UIDAI, OFFICIAL_CYBERCRIME],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'Fingerprint',
    thumbnail: 'identity-aadhaar',
    featured: true,
    hi: {
      title: 'आधार और पैन कार्ड का दुरुपयोग: बायोमेट्रिक लॉक और मास्क्ड आधार',
      description: 'अपने आधार बायोमेट्रिक्स को लॉक करना और अनधिकृत केवाईसी या लोन से बचाव सीखें।',
      content: `आधार और पैन कार्ड की प्रतियां लीक होने पर आपके नाम पर फर्जी सिम या लोन लिए जा सकते हैं। आप UIDAI के पोर्टल या mAadhaar ऐप से अपने बायोमेट्रिक्स लॉक कर सकते हैं और मास्क्ड आधार का उपयोग कर सकते हैं।`,
      scenario: 'असुरक्षित जगह आधार कॉपी देने के बाद क्रेडिट रिपोर्ट में एक अनजान लोन की पूछताछ दिखाई दी।',
      warningSigns: ['बिना उपयोग किए आधार ऑथेंटिकेशन का अलर्ट आना।', 'क्रेडिट रिपोर्ट में अनजान लोन।'],
      preventionMethods: ['myaadhaar.uidai.gov.in पर बायोमेट्रिक लॉक रखें।', 'जहां संभव हो मास्क्ड आधार या VID का उपयोग करें।'],
      immediateActions: ['आधार ऑथेंटिकेशन हिस्ट्री जांचें और बायोमेट्रिक लॉक कर https://cybercrime.gov.in पर रिपोर्ट करें।'],
    },
  },
  {
    title: 'Identity Theft Prevention: Stopping Unauthorized Loans & Accounts',
    slug: 'identity-theft-prevention-guide',
    category: 'Identity Protection',
    description: 'Protect personal identifiers and detect unauthorized financial accounts opened using your details.',
    content: `Identity theft occurs when someone uses your personal identifiers—name, DOB, PAN, Aadhaar, passport, or bank statements—without consent to commit fraud. Under Section 66C of the IT Act, 2000, fraudulent use of another person's electronic signature, password, or unique identification feature is a punishable offense.`,
    scenario: 'Scammers posing as loan agents collect PAN, Aadhaar, and a selfie on WhatsApp, then use them to register shell wallets and instant credit lines.',
    warningSigns: [
      'Collection calls for loans you never applied for.',
      'Tax notices or bank alerts for unfamiliar accounts.',
    ],
    preventionMethods: [
      'Never share KYC documents over WhatsApp with unverified loan or job agents.',
      'Monitor your CIBIL/Experian/Equifax credit reports quarterly.',
      'Shred physical bank statements and utility bills before discarding them.',
    ],
    immediateActions: [
      'Place a dispute with the credit bureau and notify the issuing lender in writing.',
      'File a complaint on https://cybercrime.gov.in and obtain a police acknowledgment.',
    ],
    tips: ['Always verify NBFC/lender registration on the RBI website before submitting KYC.'],
    dos: ['Monitor credit reports regularly.', 'Verify lenders before sharing KYC.'],
    donts: ['Never share selfies holding your ID card with unverified WhatsApp contacts.'],
    officialResources: [OFFICIAL_CYBERCRIME, OFFICIAL_RBI],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'Fingerprint',
    thumbnail: 'identity-theft',
    featured: false,
    hi: {
      title: 'पहचान की चोरी (आइडेंटिटी थेफ्ट) से बचाव: अनधिकृत लोन और खातों को रोकें',
      description: 'अपनी व्यक्तिगत पहचान की रक्षा करें और अपने नाम पर खुले फर्जी खातों की पहचान करें।',
      content: `जब कोई आपकी अनुमति के बिना आपके पैन, आधार या पासवर्ड का उपयोग कर धोखाधड़ी करता है, तो इसे आइडेंटिटी थेफ्ट कहते हैं। आईटी अधिनियम की धारा 66C के तहत यह दंडनीय अपराध है।`,
      scenario: 'नकली लोन एजेंट ने व्हाट्सएप पर पैन, आधार और सेल्फी लेकर पीड़ित के नाम पर इंस्टेंट लोन ले लिया।',
      warningSigns: ['ऐसे लोन की रिकवरी कॉल आना जिनके लिए आपने आवेदन नहीं किया।'],
      preventionMethods: ['अनजान एजेंटों को व्हाट्सएप पर केवाईसी दस्तावेज न भेजें।', 'समय-समय पर अपना क्रेडिट स्कोर/रिपोर्ट जांचें।'],
      immediateActions: ['क्रेडिट ब्यूरो और ऋणदाता को सूचित करें और https://cybercrime.gov.in पर शिकायत दर्ज करें।'],
    },
  },
  {
    title: 'SIM Swapping Fraud: How Attackers Hijack Your Mobile Number & OTPs',
    slug: 'sim-swapping-fraud-protection',
    category: 'Identity Protection',
    description: 'Recognize sudden loss of mobile signal and prevent attackers from porting or duplicating your SIM.',
    content: `In a SIM swap attack, criminals gather your personal information via phishing or breaches and convince your telecom provider (or use forged IDs) to issue a replacement SIM on their device. Once activated, your phone loses signal completely ("No Service") while all banking OTPs and calls route to the attacker's SIM.`,
    scenario: 'A user phone suddenly shows "No Service" for 2 hours in a strong coverage area while missed-call and bank-debit emails arrive on their laptop.',
    warningSigns: [
      'Sudden, unexplained "No Service" or "Emergency Calls Only" on your phone when others have signal.',
      'Unexpected SMS from your telecom operator about a SIM upgrade, eSIM transfer, or port request.',
    ],
    preventionMethods: [
      'Enable a telecom account PIN/eSIM lock with your mobile carrier.',
      'Use app-based 2FA (TOTP) instead of SMS OTP wherever available.',
      'Check SIMs issued in your name via Sanchar Saathi TAFCOP (https://sancharsaathi.gov.in).',
    ],
    immediateActions: [
      'Contact your telecom provider immediately from another phone to suspend the swapped SIM.',
      'Call your bank to freeze NetBanking/UPI and call 1930 if any unauthorized debit occurred.',
    ],
    tips: ['Never share SIM swap/eSIM QR codes or porting codes (UPC) with callers claiming to offer 5G upgrades.'],
    dos: ['Verify any sudden loss of network with your carrier immediately.', 'Check TAFCOP periodically.'],
    donts: ['Never share 1900 porting codes or eSIM activation QR codes.'],
    officialResources: [OFFICIAL_SANCHAR, OFFICIAL_CYBERCRIME],
    readTime: '4 min read',
    riskLevel: 'Critical',
    icon: 'Fingerprint',
    thumbnail: 'identity-sim',
    featured: false,
    hi: {
      title: 'सिम स्वैपिंग धोखाधड़ी: मोबाइल नंबर और ओटीपी हाईजैक से कैसे बचें',
      description: 'अचानक नेटवर्क गायब होने के संकेत को पहचानें और सिम क्लोनिंग/पोर्टिंग से बचें।',
      content: `सिम स्वैप अटैक में ठग आपकी जानकारी से टेलीकॉम कंपनी से आपके नंबर का नया सिम जारी करवा लेते हैं। इसके बाद आपके फोन का नेटवर्क बंद हो जाता है और सारे बैंक ओटीपी ठग के पास जाने लगते हैं।`,
      scenario: 'अच्छे नेटवर्क वाले क्षेत्र में अचानक फोन "No Service" दिखाने लगा और ईमेल पर बैंक से पैसे कटने का अलर्ट आया।',
      warningSigns: ['अचानक फोन में नेटवर्क पूरी तरह गायब हो जाना।', 'सिम अपग्रेड या पोर्टिंग का अनपेक्षित एसएमएस आना।'],
      preventionMethods: ['Sanchar Saathi TAFCOP पर अपने नाम के सिम जांचते रहें।', 'एसएमएस के बजाय ऑथेंटिकेटर ऐप 2FA अपनाएं।'],
      immediateActions: ['तुरंत दूसरे फोन से टेलीकॉम कंपनी को कॉल कर सिम बंद कराएं और बैंक व 1930 को सूचित करें।'],
    },
  },
  {
    title: 'Personal Data Protection: Minimizing Exposure Across Apps and Websites',
    slug: 'personal-data-protection-practices',
    category: 'Identity Protection',
    description: 'Control what data apps collect, spot shady loan/utility apps, and reduce breach exposure.',
    content: `Predatory apps—especially unauthorized instant loan apps—demand access to your Contacts, Gallery, Call Logs, and Location during installation, then use that harvested data to harass contacts later. Reviewing permissions and deleting unused accounts limits your exposure when third-party services suffer breaches.`,
    scenario: 'Installing an unverified instant-loan app grants contact-list and gallery access; when the user refuses inflated interest charges, the app messages their contacts.',
    warningSigns: [
      'Apps requesting Contacts, Gallery, or Call Log permissions unrelated to their core function.',
      'Signing up for countless websites with your primary email and phone number.',
    ],
    preventionMethods: [
      'Deny unnecessary permissions (especially Contacts and Storage) when installing apps.',
      'Delete old unused accounts and avoid "Sign in with..." on untrusted sites.',
      'Use only RBI-regulated banks and NBFCs for financial apps.',
    ],
    immediateActions: [
      'Revoke suspicious permissions in Phone Settings and uninstall untrusted apps.',
      'Report predatory loan app harassment on https://cybercrime.gov.in and https://sachet.rbi.org.in.',
    ],
    tips: ['Periodically audit Settings -> Privacy -> Permission Manager on your smartphone.'],
    dos: ['Read permission prompts carefully before tapping Allow.'],
    donts: ['Never install unverified instant-loan apps from ads or APK links.'],
    officialResources: [OFFICIAL_RBI, OFFICIAL_CYBERCRIME],
    readTime: '3 min read',
    riskLevel: 'Medium',
    icon: 'Fingerprint',
    thumbnail: 'identity-data',
    featured: false,
    hi: {
      title: 'व्यक्तिगत डेटा सुरक्षा: ऐप्स और वेबसाइटों पर निजी जानकारी की रक्षा',
      description: 'ऐप्स द्वारा कॉन्टैक्ट्स और गैलरी डेटा संग्रह को रोकें और डेटा लीक जोखिम कम करें।',
      content: `फर्जी लोन ऐप्स इंस्टॉल होते समय कॉन्टैक्ट लिस्ट, गैलरी और कॉल लॉग की अनुमति मांगते हैं और बाद में ब्लैकमेल करने के लिए उसका उपयोग करते हैं। अनावश्यक ऐप अनुमतियां हमेशा बंद रखें।`,
      scenario: 'एक अनजान लोन ऐप ने कॉन्टैक्ट्स की अनुमति लेकर उपयोगकर्ता के परिचितों को परेशान करना शुरू कर दिया।',
      warningSigns: ['किसी ऐप द्वारा अपने काम से अलग (Contacts/Gallery) अनुमतियां मांगना।'],
      preventionMethods: ['ऐप अनुमतियों की नियमित जांच करें और केवल आरबीआई-पंजीकृत वित्तीय ऐप उपयोग करें।'],
      immediateActions: ['संदिग्ध ऐप अनइंस्टॉल करें और https://cybercrime.gov.in व RBI Sachet पर रिपोर्ट करें।'],
    },
  },
  {
    title: 'Identity Impersonation Detection: Checking SIMs, Credit & Digital Footprints',
    slug: 'identity-impersonation-detection-guide',
    category: 'Identity Protection',
    description: 'Use official portals like Sanchar Saathi TAFCOP and credit checks to catch impersonation early.',
    content: `Early detection limits damage when your identity is misused. Using the Department of Telecommunications Sanchar Saathi portal (TAFCOP), citizens can view all mobile numbers registered against their Aadhaar/ID and report unknown numbers for disconnection. Combined with periodic credit report and email login checks, you can spot impersonation before major losses occur.`,
    scenario: 'While checking Sanchar Saathi TAFCOP, a citizen discovers two unknown mobile numbers registered in their name and immediately flags them as "Not My Number."',
    warningSigns: [
      'Unknown mobile numbers listed under your ID on Sanchar Saathi.',
      'Unfamiliar login locations in your email or social account security logs.',
    ],
    preventionMethods: [
      'Check https://sancharsaathi.gov.in (TAFCOP) every few months.',
      'Enable login alert notifications on your email and financial accounts.',
    ],
    immediateActions: [
      'Flag any unrecognized mobile numbers directly on TAFCOP ("Not Required" / "Not My Number").',
      'File a report on https://cybercrime.gov.in if an impersonated number or ID was used in fraud.',
    ],
    tips: ['Bookmark sancharsaathi.gov.in as a routine digital-hygiene check.'],
    dos: ['Audit registered SIMs and credit inquiries periodically.'],
    donts: ['Ignore unfamiliar account alerts or unknown SIMs under your name.'],
    officialResources: [OFFICIAL_SANCHAR, OFFICIAL_UIDAI, OFFICIAL_CYBERCRIME],
    readTime: '3 min read',
    riskLevel: 'Medium',
    icon: 'Fingerprint',
    thumbnail: 'identity-detection',
    featured: false,
    hi: {
      title: 'पहचान प्रतिरूपण की जांच: संचार साथी (TAFCOP) और क्रेडिट निगरानी',
      description: 'अपने नाम पर चल रहे अनजान सिम कार्ड और अनधिकृत गतिविधि का समय रहते पता लगाएं।',
      content: `दूरसंचार विभाग के संचार साथी (TAFCOP) पोर्टल पर आप देख सकते हैं कि आपके नाम पर कितने मोबाइल नंबर चल रहे हैं। किसी भी अनजान नंबर को आप वहीं से रिपोर्ट कर बंद करा सकते हैं।`,
      scenario: 'TAFCOP जांच में एक नागरिक को अपने नाम पर दो अनजान नंबर दिखे, जिन्हें उन्होंने तुरंत "Not My Number" के रूप में रिपोर्ट किया।',
      warningSigns: ['TAFCOP में आपके नाम से अनजान मोबाइल नंबर दिखना।'],
      preventionMethods: ['हर कुछ महीनों में https://sancharsaathi.gov.in पर अपने सिम और ईमेल लॉगिन अलर्ट जांचें।'],
      immediateActions: ['अनजान नंबर को पोर्टल पर रिपोर्ट करें और धोखाधड़ी होने पर https://cybercrime.gov.in पर शिकायत दर्ज करें।'],
    },
  },

  // ===================== 6. LEGAL & RIGHTS (5) =====================
  {
    title: 'Information Technology Act, 2000: Key Cybercrime Sections Explained',
    slug: 'information-technology-act-2000-key-sections',
    category: 'Legal & Rights',
    description: 'Overview of IT Act sections covering hacking, identity theft, impersonation, and privacy violations.',
    content: `The Information Technology Act, 2000 (amended in 2008) provides India's primary legal framework against cyber offenses, alongside applicable criminal statutes:

- Section 43 & Section 66: Unauthorized access to a computer system, data theft, or introducing malware.
- Section 66C: Identity theft—fraudulent use of another person's password, electronic signature, or unique identification feature.
- Section 66D: Cheating by personation using a computer resource (phishing, fake profiles, impersonation scams).
- Section 66E: Violation of privacy—capturing, publishing, or transmitting images of private areas without consent.
- Section 67 / 67A: Publishing or transmitting obscene or sexually explicit material electronically.`,
    scenario: 'When filing a police complaint for a fake social media profile soliciting money (Section 66D) and password theft (Section 66C), citing accurate facts helps investigators classify the offense properly.',
    warningSigns: [
      'Any unauthorized account access, identity misuse, financial cheating online, or privacy breach.',
    ],
    preventionMethods: [
      'Understand which actions constitute punishable cyber offenses so you report promptly with clear facts.',
    ],
    immediateActions: [
      'Preserve electronic evidence (URLs, timestamps, transaction IDs) and file a report at https://cybercrime.gov.in or your local cyber police station.',
    ],
    tips: ['You do not need to cite exact legal sections yourself—police determine applicable sections—but knowing your rights helps you document facts clearly.'],
    dos: ['Provide complete factual timelines and evidence to law enforcement.'],
    donts: ['Do not rely on unofficial legal templates as a substitute for an official police FIR.'],
    officialResources: [OFFICIAL_MEITY, OFFICIAL_CYBERCRIME],
    readTime: '5 min read',
    riskLevel: 'Medium',
    icon: 'Shield',
    thumbnail: 'legal-it-act',
    featured: false,
    hi: {
      title: 'सूचना प्रौद्योगिकी अधिनियम, 2000: प्रमुख साइबर अपराध धाराएं',
      description: 'हैकिंग, पहचान की चोरी, प्रतिरूपण और निजता उल्लंघन से संबंधित आईटी एक्ट धाराओं की जानकारी।',
      content: `सूचना प्रौद्योगिकी अधिनियम, 2000 भारत में साइबर अपराधों के विरुद्ध मुख्य कानून है:
- धारा 43 व 66: कंप्यूटर सिस्टम में अनधिकृत प्रवेश या डेटा चोरी।
- धारा 66C: पहचान की चोरी (पासवर्ड या डिजिटल पहचान का दुरुपयोग)।
- धारा 66D: कंप्यूटर संसाधन द्वारा प्रतिरूपण कर धोखाधड़ी (फ़िशिंग, नकली प्रोफाइल)।
- धारा 66E: निजता का उल्लंघन (बिना सहमति निजी तस्वीरें साझा करना)।`,
      scenario: 'नकली सोशल मीडिया प्रोफाइल से ठगी (धारा 66D) की शिकायत में सटीक तथ्य देने से पुलिस को जांच में सहायता मिलती है।',
      warningSigns: ['अनधिकृत अकाउंट एक्सेस, ऑनलाइन ठगी या निजता का उल्लंघन।'],
      preventionMethods: ['अपने कानूनी अधिकारों की जानकारी रखें और समय पर रिपोर्ट करें।'],
      immediateActions: ['डिजिटल सबूत सहेजें और https://cybercrime.gov.in या नजदीकी साइबर थाने में रिपोर्ट करें।'],
    },
  },
  {
    title: 'How to Report Cybercrime in India: Online Portal, 1930 & Cyber Cells',
    slug: 'how-to-report-cybercrime-in-india',
    category: 'Legal & Rights',
    description: 'Complete walkthrough of reporting financial and non-financial cybercrimes through official channels.',
    content: `In India, cybercrimes can be reported through multiple official channels operated by the Ministry of Home Affairs (MHA) and State Police:

1. Financial Cyber Fraud (Immediate): Call 1930 (24x7) immediately so I4C's CFCFRS system can alert banks to hold disputed funds.
2. Online Reporting: Submit complaints with evidence on the National Cybercrime Reporting Portal (https://cybercrime.gov.in). Women and children-related complaints can also be filed anonymously.
3. Local Police / Cyber Crime Cell: Visit your nearest police station or District Cyber Crime Cell with your portal acknowledgment number and printed evidence.`,
    scenario: 'A victim of an online shopping scam calls 1930 within 20 minutes, receives a complaint acknowledgment on cybercrime.gov.in, and submits bank statements to the local cyber cell.',
    warningSigns: [
      'Fake "cybercrime recovery" websites or agents charging fees to file complaints.',
    ],
    preventionMethods: [
      'Always use official `.gov.in` portals (`cybercrime.gov.in`)—official reporting is completely free.',
    ],
    immediateActions: [
      'Gather transaction IDs, account numbers, screenshots, URLs, and phone numbers.',
      'Call 1930 for financial fraud and submit your full complaint on https://cybercrime.gov.in.',
    ],
    tips: ['Note down your Complaint Acknowledgment Number for all follow-ups.'],
    dos: ['Report only on official government portals or police stations.', 'Keep copies of your acknowledgment receipt.'],
    donts: ['Never pay third-party agents or fake websites to file a cybercrime report.'],
    officialResources: [OFFICIAL_CYBERCRIME],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'Shield',
    thumbnail: 'legal-reporting',
    featured: true,
    hi: {
      title: 'भारत में साइबर अपराध की रिपोर्ट कैसे करें: 1930 और cybercrime.gov.in',
      description: 'आधिकारिक सरकारी पोर्टल, हेल्पलाइन 1930 और साइबर पुलिस स्टेशन में शिकायत दर्ज करने की प्रक्रिया।',
      content: `भारत में साइबर अपराध की रिपोर्ट करने के आधिकारिक माध्यम:
1. वित्तीय धोखाधड़ी के लिए तुरंत 24x7 हेल्पलाइन 1930 पर कॉल करें।
2. https://cybercrime.gov.in पर साक्ष्य अपलोड कर ऑनलाइन शिकायत दर्ज करें (यह सेवा पूरी तरह निःशुल्क है)।
3. पावती संख्या (Acknowledgment Number) लेकर नजदीकी पुलिस स्टेशन या साइबर सेल में संपर्क करें।`,
      scenario: 'ऑनलाइन शॉपिंग ठगी के 20 मिनट के भीतर 1930 पर कॉल और पोर्टल पर शिकायत से बैंक खाता होल्ड करने की कार्रवाई शुरू हुई।',
      warningSigns: ['शिकायत दर्ज करने के लिए पैसे मांगने वाले नकली वेबसाइट या एजेंट।'],
      preventionMethods: ['केवल आधिकारिक .gov.in वेबसाइट का ही उपयोग करें।'],
      immediateActions: ['स्क्रीनशॉट और ट्रांजेक्शन आईडी तैयार रखें और 1930 व cybercrime.gov.in पर रिपोर्ट करें।'],
    },
  },
  {
    title: 'Cybercrime Victims Rights: Zero-Error Reporting, Privacy & Bank Liability',
    slug: 'cybercrime-victims-rights-india',
    category: 'Legal & Rights',
    description: 'Know your rights regarding FIR registration, RBI unauthorized transaction liability, and victim privacy.',
    content: `Cybercrime victims have important protections under Indian law and regulatory guidelines:

- Right to Report Anywhere: You can report cybercrimes online at https://cybercrime.gov.in regardless of where the perpetrator is located, or file at a police station (Zero FIR principles apply for cognizable offenses).
- RBI Customer Liability Protection: For unauthorized electronic banking transactions caused by third-party breaches where the customer is not at fault, reporting promptly (within 3 working days) limits or eliminates customer liability under RBI guidelines.
- Dignity & Privacy: Victims of online harassment or non-consensual imagery have the right to confidential handling and takedown support.`,
    scenario: 'After unauthorized NetBanking debits occur without sharing any OTP, a customer notifies their bank the same day and files on cybercrime.gov.in to invoke RBI protection.',
    warningSigns: [
      'Delays in reporting unauthorized transactions to your bank.',
    ],
    preventionMethods: [
      'Report unauthorized bank debits immediately—within hours, not weeks.',
    ],
    immediateActions: [
      'Notify your bank in writing/email with transaction references and obtain a complaint ticket.',
      'File on https://cybercrime.gov.in and retain all acknowledgments.',
    ],
    tips: ['Always get a written complaint reference number from your bank when disputing fraud.'],
    dos: ['Notify your bank promptly.', 'Keep written/email records of every complaint.'],
    donts: ['Do not delay reporting unauthorized bank debits.'],
    officialResources: [OFFICIAL_RBI, OFFICIAL_CYBERCRIME],
    readTime: '4 min read',
    riskLevel: 'Medium',
    icon: 'Shield',
    thumbnail: 'legal-rights',
    featured: false,
    hi: {
      title: 'साइबर अपराध पीड़ितों के अधिकार: बैंक देयता, जीरो एफआईआर और निजता',
      description: 'अनधिकृत बैंक लेनदेन पर आरबीआई नियम और पीड़ितों की निजता व शिकायत अधिकार जानें।',
      content: `साइबर अपराध पीड़ितों के प्रमुख अधिकार:
- किसी भी स्थान से https://cybercrime.gov.in पर ऑनलाइन शिकायत दर्ज करने का अधिकार।
- आरबीआई के दिशा-निर्देशों के अनुसार, यदि ग्राहक की गलती के बिना अनधिकृत बैंकिंग लेनदेन हुआ है और 3 कार्यदिवसों के भीतर रिपोर्ट किया जाता है, तो ग्राहक की देयता शून्य/सीमित होती है।`,
      scenario: 'ओटीपी साझा किए बिना खाते से पैसे कटने पर ग्राहक ने उसी दिन बैंक और पोर्टल पर शिकायत दर्ज कर आरबीआई सुरक्षा का लाभ उठाया।',
      warningSigns: ['अनधिकृत लेनदेन की सूचना बैंक को देने में देरी करना।'],
      preventionMethods: ['किसी भी संदिग्ध कटौती की सूचना तुरंत बैंक को दें।'],
      immediateActions: ['बैंक से लिखित शिकायत संख्या प्राप्त करें और cybercrime.gov.in पर रिपोर्ट करें।'],
    },
  },
  {
    title: 'Digital Evidence Preservation: How to Capture Admissible Proof for Police',
    slug: 'digital-evidence-preservation-guide',
    category: 'Legal & Rights',
    description: 'Best practices for preserving chats, URLs, bank statements, and headers without altering originals.',
    content: `Digital evidence is fragile—chats can be deleted by perpetrators, websites taken down, and logs overwritten. Properly preserved evidence significantly speeds up police and bank investigations.

Keep original devices intact, save full uncropped screenshots showing timestamps, URLs, and phone numbers/user IDs, download PDF bank statements showing UTR numbers, and save original .eml email headers for phishing cases.`,
    scenario: 'A victim saves full-screen screenshots of WhatsApp chats showing the fraudster phone number, downloads the bank PDF statement with UTR numbers, and copies the exact phishing URL before the site goes offline.',
    warningSigns: [
      'Cropped screenshots that hide dates, sender IDs, or URLs.',
      'Deleting chat threads or formatting a compromised phone before investigation.',
    ],
    preventionMethods: [
      'Back up screenshots and bank PDFs into a secure read-only folder as soon as an incident occurs.',
    ],
    immediateActions: [
      'Capture: (1) Full URLs/profiles, (2) Uncropped chat/SMS screenshots, (3) Bank statement with UTR/Reference IDs, (4) Call logs.',
      'Never edit, crop, or tamper with original evidence files.',
    ],
    tips: ['CyberShield helps organize your complaint draft and timeline, which you can attach when filing officially.'],
    dos: ['Save original files and full-screen screenshots.', 'Record exact UTR numbers and timestamps.'],
    donts: ['Do not delete chats or factory-reset a device before consulting cyber police.'],
    officialResources: [OFFICIAL_CYBERCRIME, OFFICIAL_CERT_IN],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'Shield',
    thumbnail: 'legal-evidence',
    featured: false,
    hi: {
      title: 'डिजिटल साक्ष्य संरक्षण: पुलिस जांच के लिए सही प्रमाण कैसे सुरक्षित करें',
      description: 'चैट, यूआरएल, बैंक स्टेटमेंट और कॉल लॉग को बिना बदलाव किए सुरक्षित रखने के नियम।',
      content: `डिजिटल सबूत आसानी से नष्ट हो सकते हैं। शिकायत दर्ज करते समय बिना काटे (uncropped) पूरे स्क्रीनशॉट लें जिनमें तारीख, समय, मोबाइल नंबर/यूजरनेम और यूआरएल साफ दिखें, साथ ही यूटीआर (UTR) नंबर सहित बैंक स्टेटमेंट पीडीएफ डाउनलोड करें।`,
      scenario: 'पीड़ित ने व्हाट्सएप नंबर सहित पूरे स्क्रीनशॉट और यूटीआर नंबर वाला बैंक स्टेटमेंट सुरक्षित रखकर साइबर थाने में जमा किया।',
      warningSigns: ['तारीख या नंबर काटकर लिए गए अधूरे स्क्रीनशॉट।', 'जांच से पहले चैट डिलीट या फोन रीसेट करना।'],
      preventionMethods: ['घटना होते ही सभी प्रमाण एक सुरक्षित फोल्डर में सहेज लें।'],
      immediateActions: ['मूल फाइलें, पूरे स्क्रीनशॉट, यूआरएल और बैंक स्टेटमेंट सुरक्षित रखें।'],
    },
  },
  {
    title: 'National Cybercrime Reporting Portal & Helpline 1930: How They Work',
    slug: 'national-cybercrime-portal-and-helpline-1930',
    category: 'Legal & Rights',
    description: 'Understand I4C, helpline 1930, cybercrime.gov.in, and how independent platforms like CyberShield assist you.',
    content: `The Indian Cyber Crime Coordination Centre (I4C), under the Ministry of Home Affairs, operates the National Cybercrime Reporting Portal (https://cybercrime.gov.in) and the 24x7 National Helpline **1930** for financial cyber fraud. When you report on 1930, a ticket is routed across banks and payment intermediaries to trace and freeze stolen funds.

Important clarification: Independent assistance portals like CyberShield help you learn cyber safety, organize incident timelines, and draft structured complaint letters—CyberShield is NOT a government portal, and an FIR draft generated here is a preparation aid, not an officially registered FIR.`,
    scenario: 'A citizen uses CyberShield to organize their incident details and generate a clear complaint draft, then calls 1930 and submits the official complaint on cybercrime.gov.in.',
    warningSigns: [
      'Websites pretending to be official government cyber portals using `.com` or `.org` domains instead of `.gov.in`.',
    ],
    preventionMethods: [
      'Always verify the `.gov.in` domain (`https://cybercrime.gov.in`) before submitting official police complaints.',
    ],
    immediateActions: [
      'For active financial fraud: call 1930 immediately.',
      'Submit your official complaint at https://cybercrime.gov.in and follow up with your local cyber cell.',
    ],
    tips: ['Keep 1930 saved on speed dial for emergencies.'],
    dos: ['Use https://cybercrime.gov.in for official filing.', 'Use CyberShield to prepare clear, structured complaint drafts.'],
    donts: ['Never confuse an AI-generated FIR draft with an official police-registered FIR.'],
    officialResources: [OFFICIAL_CYBERCRIME],
    readTime: '4 min read',
    riskLevel: 'High',
    icon: 'Shield',
    thumbnail: 'legal-1930',
    featured: true,
    hi: {
      title: 'राष्ट्रीय साइबर अपराध पोर्टल और हेल्पलाइन 1930: कार्यप्रणाली और उपयोग',
      description: 'I4C, हेल्पलाइन 1930 और cybercrime.gov.in कैसे काम करते हैं और CyberShield कैसे सहायता करता है।',
      content: `गृह मंत्रालय के अधीन I4C द्वारा संचालित राष्ट्रीय हेल्पलाइन 1930 और https://cybercrime.gov.in भारत में साइबर अपराध रिपोर्टिंग के आधिकारिक माध्यम हैं। 1930 पर कॉल करने से बैंकों के बीच अलर्ट जारी होकर ठगी की रकम को होल्ड करने में मदद मिलती है।

महत्वपूर्ण स्पष्टीकरण: CyberShield एक स्वतंत्र सहायता मंच है, सरकारी पोर्टल नहीं। यहां बनाया गया एफआईआर ड्राफ्ट केवल आपकी तैयारी के लिए है, आधिकारिक पंजीकृत एफआईआर नहीं।`,
      scenario: 'एक नागरिक ने CyberShield से घटना का विवरण व्यवस्थित किया और फिर 1930 व cybercrime.gov.in पर आधिकारिक शिकायत दर्ज की।',
      warningSigns: ['.gov.in के बजाय नकली .com डोमेन वाली सरकारी दिखने वाली वेबसाइटें।'],
      preventionMethods: ['आधिकारिक शिकायत के लिए हमेशा https://cybercrime.gov.in ही खोलें।'],
      immediateActions: ['वित्तीय ठगी पर तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट दर्ज करें।'],
    },
  },
];

module.exports = part2Articles;
