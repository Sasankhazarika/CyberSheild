import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ExternalLink, ShieldAlert, FileText, AlertTriangle } from 'lucide-react';

export const EmergencyAssistanceBanner = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <div className="glass-panel rounded-2xl p-6 border border-red-500/30 bg-gradient-to-br from-red-950/30 via-navy-900 to-navy-900 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-300 border border-red-500/30 text-[11px] font-bold uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5" />
            {isHi ? 'आपातकालीन साइबर सहायता' : 'Emergency Cybercrime Assistance'}
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-white">
            {isHi
              ? 'वित्तीय धोखाधड़ी के तुरंत बाद हेल्पलाइन 1930 पर कॉल करें'
              : 'Experienced Financial Cyber Fraud? Act Within the Golden Hour'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
            {isHi
              ? 'तुरंत राष्ट्रीय हेल्पलाइन 1930 पर कॉल करें, अपने बैंक/भुगतान प्रदाता को कार्ड या यूपीआई ब्लॉक करने के लिए सूचित करें, और स्क्रीनशॉट व यूटीआर (UTR) नंबर सुरक्षित रखें।'
              : 'Call National Helpline 1930 immediately to request a fund-freeze, contact your bank or payment provider to block compromised cards/UPI, and preserve all screenshots, URLs, and UTR numbers.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="tel:1930"
            className="px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            {isHi ? 'हेल्पलाइन 1930' : 'Call 1930 (24x7)'}
          </a>
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-electric-400 border border-electric-500/40 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            cybercrime.gov.in
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
        <div className="p-3 rounded-xl bg-navy-900/70 border border-navy-700/80 text-slate-300">
          <span className="font-bold text-white block mb-0.5">
            {isHi ? '1. बैंक को सूचित करें' : '1. Alert Your Bank / App'}
          </span>
          {isHi
            ? 'कार्ड, यूपीआई और नेटबैंकिंग तुरंत फ्रीज कराएं और विवाद (Dispute) दर्ज करें।'
            : 'Freeze compromised cards, UPI, or NetBanking and log an unauthorized-debit dispute immediately.'}
        </div>
        <div className="p-3 rounded-xl bg-navy-900/70 border border-navy-700/80 text-slate-300">
          <span className="font-bold text-white block mb-0.5">
            {isHi ? '2. डिजिटल साक्ष्य सहेजें' : '2. Preserve Digital Evidence'}
          </span>
          {isHi
            ? 'चैट, यूआरएल, कॉल लॉग और यूटीआर नंबर सहित बैंक स्टेटमेंट बिना काटे सुरक्षित रखें।'
            : 'Save uncropped screenshots of chats, URLs, call logs, and bank PDF statements with UTR IDs.'}
        </div>
        <div className="p-3 rounded-xl bg-navy-900/70 border border-navy-700/80 flex flex-col justify-between gap-2">
          <span className="font-bold text-white block">
            {isHi ? '3. CyberShield ड्राफ्ट सहायता' : '3. Prepare Your Complaint'}
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/report-complaint"
              className="px-2.5 py-1.5 rounded-lg bg-electric-500/15 text-electric-300 border border-electric-500/30 font-semibold inline-flex items-center gap-1 hover:bg-electric-500/25"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              {isHi ? 'शिकायत सहायता' : 'Complaint Assistant'}
            </Link>
            <Link
              to="/draft-generator"
              className="px-2.5 py-1.5 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/30 font-semibold inline-flex items-center gap-1 hover:bg-purple-500/25"
            >
              <FileText className="w-3.5 h-3.5" />
              {isHi ? 'एफआईआर ड्राफ्ट' : 'FIR Draft Generator'}
            </Link>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 border-t border-navy-700/70 pt-3">
        <strong className="text-slate-300">
          {isHi ? 'महत्वपूर्ण सूचना:' : 'Disclaimer:'}
        </strong>{' '}
        {isHi
          ? 'CyberShield एक स्वतंत्र नागरिक सहायता मंच है, कोई सरकारी शिकायत पोर्टल नहीं। CyberShield द्वारा तैयार किया गया एफआईआर ड्राफ्ट आधिकारिक रूप से पंजीकृत पुलिस एफआईआर नहीं है—आधिकारिक रिपोर्ट हमेशा https://cybercrime.gov.in या पुलिस थाने में दर्ज करें।'
          : 'CyberShield is an independent assistance platform and not an official government complaint filing service. An FIR draft generated by CyberShield is not an officially registered FIR—always submit official complaints at https://cybercrime.gov.in or your nearest police station.'}
      </p>
    </div>
  );
};
