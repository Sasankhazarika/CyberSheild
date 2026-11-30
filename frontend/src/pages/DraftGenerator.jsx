import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  Download,
  RefreshCw,
  AlertTriangle,
  Info,
  Calendar,
  CreditCard,
  User,
  ShieldAlert,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const categories = [
  'Online Financial Fraud',
  'UPI Fraud',
  'Phishing',
  'Social Media Fraud',
  'Identity Theft',
  'Online Shopping Fraud',
  'Credit/Debit Card Fraud',
  'Email Hacking',
  'Cyberstalking',
  'Online Harassment',
  'Other Cybercrime',
];

export const DraftGenerator = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    victimName: user?.name || searchParams.get('name') || '',
    victimEmail: user?.email || searchParams.get('email') || '',
    victimMobile: user?.mobile || searchParams.get('mobile') || '',
    victimAddress: '',
    incidentCategory: searchParams.get('category') || 'UPI Fraud',
    incidentDate: searchParams.get('date') || new Date().toISOString().split('T')[0],
    incidentTime: '14:30',
    incidentLocation: 'New Delhi, India',
    description: searchParams.get('desc') || '',
    financialLoss: searchParams.get('loss') || '',
    transactionId: searchParams.get('utr') || '',
    bankName: '',
    suspectDetails: '',
    evidenceDetails: 'Bank statement in PDF, WhatsApp chat screenshots, transaction SMS alerts',
  });

  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setError('');

    if (!formData.incidentCategory || !formData.incidentDate || !formData.description) {
      setError('Please provide incident category, incident date, and incident description.');
      return;
    }

    try {
      setLoading(true);
      const res = await api.post('/api/ai/generate-complaint', formData);
      if (res.data.success) {
        setDraft(res.data.draft);
      }
    } catch (err) {
      console.error('Failed to generate draft:', err);
      setError(err.response?.data?.message || err.message || 'Error generating complaint draft');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!draft) return;
    navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadPDF = () => {
    if (!draft) return;

    const doc = new jsPDF();
    const margin = 15;
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxLineWidth = pageWidth - margin * 2;

    // Header title
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('FORMAL CYBERCRIME COMPLAINT & FIR ASSISTANCE DRAFT', margin, 20);

    doc.setFontSize(9);
    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(100);
    doc.text(
      'Generated via CyberShield Portal (AI-Assisted Legal Drafting Engine) - IT Act 2000 & BNS/IPC',
      margin,
      27
    );
    doc.line(margin, 30, pageWidth - margin, 30);

    // Body text
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(20);

    const splitText = doc.splitTextToSize(draft, maxLineWidth);
    let cursorY = 38;
    const pageHeight = doc.internal.pageSize.getHeight();

    splitText.forEach((line) => {
      if (cursorY > pageHeight - 20) {
        doc.addPage();
        cursorY = 20;
      }
      doc.text(line, margin, cursorY);
      cursorY += 5.5;
    });

    const fileName = `Cyber_Complaint_${formData.victimName.replace(/\s+/g, '_') || 'FIR'}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-2 border-b border-navy-700 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 text-electric-400 text-xs font-semibold border border-electric-500/30">
          <Sparkles className="w-3.5 h-3.5" /> AI Legal Assistant
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          AI Complaint & FIR Draft Generator
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Convert raw incident information into an authoritative, structured complaint letter ready
          for submission to your local Cyber Cell, Station House Officer (SHO), or national portals.
        </p>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white">Important Verification Warning:</strong> This draft is an
          AI-generated legal aid document based on user input. Review all dates, amounts, and facts
          prior to signing. CyberShield does not automatically file this as an official FIR with
          police authorities.
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-950/70 border border-red-500/40 text-red-300 text-xs">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs (Left Column) */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-electric-400 flex items-center gap-2">
            <FileText className="w-4 h-4" /> Incident Parameters
          </h3>

          <form onSubmit={handleGenerate} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Complainant Full Name *
              </label>
              <input
                type="text"
                name="victimName"
                value={formData.victimName}
                onChange={handleChange}
                placeholder="Full Legal Name"
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Email *</label>
                <input
                  type="email"
                  name="victimEmail"
                  value={formData.victimEmail}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Mobile *</label>
                <input
                  type="tel"
                  name="victimMobile"
                  value={formData.victimMobile}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Residential Address</label>
              <input
                type="text"
                name="victimAddress"
                value={formData.victimAddress}
                onChange={handleChange}
                placeholder="House / Street, City, State, PIN"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Crime Category *</label>
                <select
                  name="incidentCategory"
                  value={formData.incidentCategory}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Incident Date *</label>
                <input
                  type="date"
                  name="incidentDate"
                  value={formData.incidentDate}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Detailed Incident Narrative *
              </label>
              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe what occurred, telephone calls received, phishing links clicked, threats made, or amounts deducted."
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Financial Loss (INR)
                </label>
                <input
                  type="number"
                  name="financialLoss"
                  value={formData.financialLoss}
                  onChange={handleChange}
                  placeholder="e.g. 50000"
                  className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  UTR / Transaction ID
                </label>
                <input
                  type="text"
                  name="transactionId"
                  value={formData.transactionId}
                  onChange={handleChange}
                  placeholder="e.g. 419284719201"
                  className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-electric-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Bank / Payment Gateway
              </label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                placeholder="e.g. HDFC Bank, Google Pay, SBI"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Suspect Information</label>
              <input
                type="text"
                name="suspectDetails"
                value={formData.suspectDetails}
                onChange={handleChange}
                placeholder="Mobile number, UPI VPA handle, website URL, or username"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan text-xs sm:text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin"></div>
                  <span>Drafting Legal Complaint with Gemini...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Generate Formal Complaint Draft
                </>
              )}
            </button>
          </form>
        </div>

        {/* Generated Output Preview (Right Column) */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-navy-700">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-electric-400">
                Generated Complaint Document
              </h3>
              <p className="text-[11px] text-slate-400">
                Review, edit directly in the text area below, or export to PDF
              </p>
            </div>

            {draft && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-600 flex items-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Text
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </button>
              </div>
            )}
          </div>

          {draft ? (
            <div className="space-y-4">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={22}
                className="w-full p-4 bg-navy-900/90 border border-navy-700 rounded-xl font-mono text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-electric-500 resize-y"
              ></textarea>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-navy-700/80">
                <span>Directly editable in the box above.</span>
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="text-electric-400 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Regenerate Draft
                </button>
              </div>
            </div>
          ) : (
            <div className="py-24 text-center text-slate-400 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-navy-800 text-slate-500 flex items-center justify-center mx-auto border border-navy-700">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-semibold text-slate-300">No Draft Generated Yet</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Fill in the incident parameters on the left and click "Generate Formal Complaint
                Draft" to produce a ready-to-print legal complaint.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
