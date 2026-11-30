# 🛡️ CyberShield – Cybercrime Complaint & FIR Assistance Portal

A modern, full-stack, professional MERN web application engineered to empower citizens against digital financial frauds, identity theft, phishing schemes, and cyber harassment. Equipped with Google Gemini AI integration, real-time investigation status tracking, secure evidence management, and automated police FIR complaint draft generation.

---

## 🌟 Key Features

1. **Cybercrime Complaint Registration:**
   - Multi-category classification (UPI Fraud, Online Financial Fraud, Phishing, Identity Theft, Social Media Extortion, etc.).
   - File uploads for evidence (Bank statements, screenshots, PDFs, transaction SMS) via Multer with validation.
   - Generates unique internal tracking reference numbers (`CS-YYYY-XXXXX`).

2. **Google Gemini AI Cyber Assistant:**
   - Interactive 24/7 AI chatbot trained on Indian IT Act 2000 provisions, evidence preservation standards, and golden-hour protocols.
   - Provides immediate guidance and emergency escalation to helpline **1930**.

3. **AI Complaint & FIR Draft Generator:**
   - Converts raw incident narrative and transaction details into structured legal complaints ready for Station House Officers (SHO) and Cyber Crime Police Stations.
   - Inline document editing, 1-click clipboard copy, and formatted PDF export via `jsPDF`.

4. **Complaint Tracking Engine:**
   - Live status workflow stepper: `Submitted` ➔ `Under Review` ➔ `In Progress` ➔ `Resolved`.
   - Comprehensive status update history and administrative investigation remarks.

5. **Citizen User Dashboard:**
   - Statistical overview of filed complaints, pending reviews, resolved cases, and cumulative financial losses reported.
   - Complete complaint history table and user profile management.

6. **Administrator Cyber Command Desk:**
   - Overview metrics: Total registered users, complaints count, category breakdown, cumulative loss.
   - Search, filter, and review submitted complaints with attached evidence preview.
   - Update complaint statuses with custom administrative/investigative remarks.
   - Publish, edit, and delete Cybercrime Awareness & Prevention articles.
   - Review citizen inquiries.

7. **Cybercrime Awareness & Citizen Education Center:**
   - In-depth interactive guides covering UPI frauds, phishing detection, SIM swap prevention, and victim golden hour actions.

---

## 🛠️ Technology Stack

- **Frontend:** React.js 18, Vite, Tailwind CSS, Lucide React, Axios, jsPDF, React Router DOM
- **Backend:** Node.js, Express.js, Mongoose, Multer, Helmet, CORS, Express-Rate-Limit
- **Database:** MongoDB (with built-in MongoMemoryServer fallback for zero-dependency instant execution)
- **Authentication:** JWT (JSON Web Tokens) & bcryptjs password hashing
- **AI Integration:** Google Gemini API (`@google/generative-ai` with cybersecurity knowledge fallback)

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18+)
- npm (v9+)

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```
The backend starts on `http://localhost:5000`.
*(Note: If no external MongoDB URI is specified in `.env`, the server automatically initializes an internal in-memory MongoDB database and seeds demo user & admin accounts!)*

#### Environment Variables (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=
JWT_SECRET=cybershield_super_secure_jwt_secret_2026
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
The frontend starts on `http://localhost:5173`.

---

## 🔑 Demo Login Credentials

For testing and evaluation, the portal includes pre-seeded accounts:

| Role | Email | Password | Access Level |
|---|---|---|---|
| **Administrator** | `admin@cybershield.org` | `Admin@12345` | Full Admin Dashboard & Status Management |
| **Citizen User** | `citizen.victim@example.com` | `User@12345` | Complaint Filing, Dashboard & AI Drafting |

*(Convenient 1-click credential filler buttons are provided on the Login page).*

### Sample Reference IDs for Status Tracking:
- `CS-2026-UPI9842` (Under Review)
- `CS-2026-PHISH1024` (Resolved)

---

## ⚖️ Official Notice & Disclaimer

CyberShield is an independent technological platform providing citizen assistance, AI legal drafting, and cybersecurity education. It is not an official government agency and does not replace official police reporting. 
To lodge an official FIR with law enforcement:
- Call National Cyber Crime Helpline: **1930**
- Visit National Cyber Crime Reporting Portal: [cybercrime.gov.in](https://cybercrime.gov.in/)
