const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI = null;
if (process.env.GEMINI_API_KEY) {
  try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  } catch (err) {
    console.warn('Failed to initialize GoogleGenerativeAI client:', err.message);
  }
}

/**
 * Knowledge-based fallback generator for chat queries when no API key is provided
 * or when external rate limits occur.
 */
function getFallbackChatResponse(message) {
  const text = message.toLowerCase();

  if (text.includes('1930') || text.includes('helpline') || text.includes('emergency')) {
    return `### Emergency Cybercrime Helpline 1930

If you are a victim of financial cyber fraud in India:
1. **Call 1930 Immediately:** The National Cybercrime Reporting Portal operates the 1930 Citizen Financial Cyber Fraud Reporting and Management System (CFCFRMS).
2. **Golden Hour Rule:** Reporting within the first 2-3 hours dramatically increases the chance of your bank freezing the defrauded funds before the suspect withdraws them.
3. **Official Portal:** You can also register your formal complaint at [cybercrime.gov.in](https://cybercrime.gov.in/).

*Notice: CyberShield is an educational and FIR drafting portal and does not replace official police reporting.*`;
  }

  if (text.includes('upi') || text.includes('gpay') || text.includes('phonepe') || text.includes('paytm') || text.includes('qr')) {
    return `### UPI & Payment App Fraud Guidance

**Crucial Rule:** You **NEVER** need to enter your UPI PIN or scan a QR code to *receive* money! Entering your PIN always *deducts* money from your account.

**Immediate Steps if Defrauded:**
1. **Block the UPI ID / Account:** Freeze payment access in your banking app immediately.
2. **Dial 1930:** Report the transaction UTR number, debit account, and timestamp.
3. **Notify Your Bank:** Contact your bank's fraud helpline within 24 hours to initiate a dispute (Chargeback / Freeze request).
4. **Preserve Evidence:**
   - Screenshot of the transaction history showing the 12-digit UTR/Transaction ID.
   - Screenshots of chat messages, QR codes sent, or call logs.
   - Bank SMS notification with timestamp.`;
  }

  if (text.includes('phishing') || text.includes('sms') || text.includes('link') || text.includes('apk')) {
    return `### Phishing & Malicious Link Protection

Phishing involves deceptive messages, emails, or fake websites designed to steal sensitive credentials (passwords, OTPs, card CVVs) or install remote access malware (AnyDesk, TeamViewer, malicious APKs).

**Key Safety Checklist:**
- **Never install remote desktop apps** requested by unknown callers posing as bank or utility executives.
- **Inspect URL domains:** Verify exact spelling (e.g., watch out for \`sbi-kyc-update.apk\` or \`incometax-refunds.top\`).
- **Never share OTPs:** No genuine bank officer or government authority will ever ask for your OTP.
- **If malware was installed:** Disconnect WiFi and mobile data immediately, put the phone in Airplane mode, and factory reset the device if compromised.`;
  }

  if (text.includes('evidence') || text.includes('proof') || text.includes('screenshot') || text.includes('documents')) {
    return `### Essential Evidence to Preserve for Cyber Complaints

Under Indian Cyber Law and police investigation standards, the following evidence is critical:

1. **Financial Fraud:**
   - Bank Account Statement highlighting the fraudulent debits.
   - 12-digit UPI Reference / UTR Number.
   - SMS alerts received from the bank.
2. **Social Media & Harassment:**
   - Unedited full screenshots showing perpetrator's handle, profile URL, date, and timestamp.
   - Chat logs, audio messages, and email headers (including Raw .EML or .MSG headers).
   - Do **not** delete or block the account until complete screenshots and URL links are saved.
3. **Job / Investment Scams:**
   - Telegram / WhatsApp chat exports.
   - Crypto wallet addresses or bank transfer slips where funds were deposited.`;
  }

  if (text.includes('draft') || text.includes('fir') || text.includes('complaint')) {
    return `### How to Prepare an Effective Cyber Police Complaint (FIR Assistance)

A well-structured cyber complaint should follow these sections:
1. **Addressing Officer:** To the Station House Officer (SHO) / Superintendent of Police (Cyber Crime Cell).
2. **Complainant Profile:** Full name, address, contact number, and Aadhaar/ID reference.
3. **Incident Chronology:** Exact date, time, platform used (WhatsApp, UPI, Email, Website).
4. **Financial Details:** Total amount lost, account numbers, UTR transaction numbers.
5. **Suspect Profile:** Known phone numbers, bank account numbers, UPI handles, or profile URLs.
6. **Prayer/Relief:** Request to register FIR under relevant sections of the Information Technology Act (e.g., Sec 66C, 66D) and IPC/BNS sections.

You can use our built-in **AI Complaint Draft Generator** from the navigation bar to generate an automated, formal draft!`;
  }

  return `### CyberShield AI Assistant Guidance

Thank you for reaching out to CyberShield AI. Here is what I can assist you with:

- **Immediate steps for cyber fraud or extortion victims**
- **Evidence preservation checklist** (bank statements, UTRs, headers, screenshots)
- **Understanding specific threats:** UPI fraud, phishing, identity theft, cyberstalking, social media impersonation
- **Drafting a formal complaint letter** for your local cyber cell or online portal
- **Reporting portals:** Emergency helpline **1930** and **cybercrime.gov.in**

How can I assist you with your situation today? Please describe what happened.`;
}

/**
 * Handle AI Chat messages using Gemini API or fallback
 */
async function generateChatResponse(userMessage, conversationHistory = []) {
  // If API key is available, attempt real Gemini call
  if (process.env.GEMINI_API_KEY && genAI) {
    try {
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        systemInstruction: `You are CyberShield AI Assistant, a specialized cybersecurity and cybercrime assistance AI.
Your purpose is to provide clear, reliable, compassionate, and actionable guidance to cybercrime victims and users seeking cybersecurity safety advice.
Always include practical steps, recommend preserving evidence (UTRs, screenshots, bank statements), and advise calling the 1930 cyber fraud helpline and visiting cybercrime.gov.in.
Explicitly remind users that you provide assistance and educational draft guidance, not official legal counsel, and that official FIRs must be lodged with authorized police authorities.
Format your responses using clear Markdown headings, bullet points, and bold text for readability.`,
      });

      const promptParts = [
        ...conversationHistory.map((msg) => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`),
        `User: ${userMessage}`,
      ].join('\n\n');

      const result = await model.generateContent(promptParts);
      const response = await result.response;
      return response.text();
    } catch (err) {
      console.warn('Gemini API call failed, using intelligent cybersecurity knowledge base:', err.message);
      return getFallbackChatResponse(userMessage);
    }
  }

  return getFallbackChatResponse(userMessage);
}

/**
 * Generate a formal cybercrime complaint draft
 */
async function generateComplaintDraft(data) {
  const {
    victimName,
    victimEmail,
    victimMobile,
    victimAddress,
    incidentCategory,
    incidentDate,
    incidentTime,
    incidentLocation,
    description,
    financialLoss,
    transactionId,
    bankName,
    suspectDetails,
    evidenceDetails,
  } = data;

  const prompt = `Please generate a formal, highly professional Cybercrime Police Complaint / FIR Assistance Draft based on the following verified incident parameters:

- Complainant Full Name: ${victimName || '[Complainant Name]'}
- Email: ${victimEmail || '[Complainant Email]'}
- Mobile: ${victimMobile || '[Complainant Mobile]'}
- Address: ${victimAddress || 'As per records'}
- Crime Category: ${incidentCategory}
- Date & Time: ${incidentDate} ${incidentTime || ''}
- Incident Location / Jurisdiction: ${incidentLocation || 'Online'}
- Detailed Description: ${description}
- Financial Loss: INR ${financialLoss || '0.00'}
- Transaction ID / UTR Number: ${transactionId || 'N/A'}
- Bank / Payment Gateway: ${bankName || 'N/A'}
- Suspect Information: ${suspectDetails || 'Unknown online perpetrator'}
- Available Evidence: ${evidenceDetails || 'Screenshots, bank transaction records, and communication logs'}

Format the output as a formal legal complaint letter to the Cyber Crime Police Cell / Station House Officer.
Include:
1. Formal Heading and Recipient (Cyber Crime Investigation Cell)
2. Subject Line (e.g. Complaint regarding cyber fraud under IT Act & BNS/IPC)
3. Complainant Identification details
4. Chronological Incident Narrative
5. Financial Loss & Transaction Details (if applicable)
6. Available Digital Evidence listing
7. Specific Legal Sections invocation (e.g. Sections 66C, 66D of Information Technology Act 2000, Section 318/319 of Bharatiya Nyaya Sanhita / 420 IPC)
8. Prayer / Request for FIR Registration, account freezing, and tracing of perpetrator
9. Verification declaration and signature placeholder.

Ensure professional police drafting standards.`;

  if (process.env.GEMINI_API_KEY && genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (err) {
      console.warn('Gemini API draft generation failed, using structured template generator:', err.message);
    }
  }

  // Fallback high-quality legal draft generator
  return `FORMAL COMPLAINT TO THE CYBER CRIME CELL / STATION HOUSE OFFICER

To,
The Station House Officer / Cyber Crime Police Station,
Cyber Crime Investigation Cell.

SUBJECT: Formal Complaint regarding ${incidentCategory.toUpperCase()}${financialLoss > 0 ? ` involving financial loss of Rs. ${Number(financialLoss).toLocaleString('en-IN')}` : ''} - Request for FIR Registration and Investigation under IT Act 2000 & BNS/IPC.

Respected Sir/Madam,

I, ${victimName || 'the undersigned complainant'}, residing at ${victimAddress || '[Residential Address]'}, Mobile: ${victimMobile || '[Mobile Number]'}, Email: ${victimEmail || '[Email Address]'}, wish to bring to your urgent notice a serious cybercrime committed against me.

1. DETAILS OF THE INCIDENT:
- Category of Crime: ${incidentCategory}
- Date and Time of Incident: ${incidentDate} ${incidentTime || ''}
- Jurisdiction / Place of Occurrence: ${incidentLocation || 'Online / Digital Communication Channels'}

2. CHRONOLOGICAL DESCRIPTION OF THE CRIME:
${description}

3. FINANCIAL TRANSACTION DETAILS (IF APPLICABLE):
- Total Defrauded Amount: Rs. ${financialLoss ? Number(financialLoss).toLocaleString('en-IN') : '0.00'}
- Transaction Reference / UTR Number: ${transactionId || 'N/A'}
- Affected Bank / Payment App: ${bankName || 'N/A'}

4. DETAILS OF THE SUSPECT / OFFENDER:
${suspectDetails || 'The identity of the perpetrator is currently concealed behind electronic means, digital phone numbers, or fraudulent virtual accounts. Tracing of IP address, IMEI, CDR, and destination bank account is requested.'}

5. EVIDENCE SUBMITTED ALONG WITH THIS COMPLAINT:
- ${evidenceDetails || 'Certified Bank Account Statement showing fraudulent debit entry.'}
- Unaltered digital screenshots of chat conversations, SMS messages, and call logs.
- UPI / Transaction slips containing UTR numbers.

6. APPLICABLE PROVISIONS OF LAW:
The above acts constitute cognizable offenses liable for prosecution under:
- Section 66C of the Information Technology Act, 2000 (Identity theft)
- Section 66D of the Information Technology Act, 2000 (Cheating by personation using computer resource)
- Sections 318(4) and 319 of Bharatiya Nyaya Sanhita, 2023 (Cheating and dishonestly inducing delivery of property)

7. PRAYER / RELIEF SOUGHT:
In light of the facts stated above, it is respectfully prayed that:
a) An FIR may kindly be registered under the relevant sections of the IT Act and Bharatiya Nyaya Sanhita / Indian Penal Code.
b) Immediate directives be issued to the destination bank/nodal officer to freeze the disputed funds under 1930 / CFCFRMS protocol.
c) Necessary technical investigation be conducted to trace the IP address, CDR, and beneficiary bank accounts of the accused.

VERIFICATION:
I hereby verify that the facts stated above are true and correct to the best of my personal knowledge and belief, and nothing material has been concealed therein.

Date: ${new Date().toLocaleDateString('en-IN')}
Place: ${incidentLocation || 'India'}

Yours sincerely,

___________________________
${victimName || 'Complainant Signature'}
Mobile: ${victimMobile || ''}
Email: ${victimEmail || ''}

[DISCLAIMER: This document is an AI-assisted formal draft prepared for police filing assistance. Please review all details for factual accuracy before physically signing and submitting to the designated police authorities or uploading to cybercrime.gov.in.]`;
}

module.exports = {
  generateChatResponse,
  generateComplaintDraft,
};
