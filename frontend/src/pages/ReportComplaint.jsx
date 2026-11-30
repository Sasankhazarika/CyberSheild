import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldAlert,
  Upload,
  FileCheck,
  AlertCircle,
  CheckCircle2,
  Paperclip,
  Trash2,
  FileText,
  Calendar,
  DollarSign,
  Info,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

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

export const ReportComplaint = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    victimName: user?.name || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    incidentCategory: searchParams.get('category') || 'UPI Fraud',
    incidentDate: new Date().toISOString().split('T')[0],
    incidentTime: '12:00',
    location: '',
    description: '',
    financialLoss: '',
    transactionId: '',
    bankName: '',
    suspectDetails: '',
  });

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submissionSuccess, setSubmissionSuccess] = useState(null);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        victimName: user.name || prev.victimName,
        email: user.email || prev.email,
        mobile: user.mobile || prev.mobile,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (files.length + selected.length > 5) {
      setError('You can attach a maximum of 5 evidence files (10MB limit each).');
      return;
    }
    setFiles((prev) => [...prev, ...selected]);
    setError('');
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.incidentCategory || !formData.incidentDate || !formData.description) {
      setError('Category, incident date, and detailed description are required fields.');
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      files.forEach((file) => {
        data.append('evidence', file);
      });

      const res = await api.post('/api/complaints', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setSubmissionSuccess(res.data);
      }
    } catch (err) {
      console.error('Submission failed:', err);
      setError(err.response?.data?.message || err.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  if (submissionSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h2 className="text-3xl font-extrabold text-white">Complaint Lodged Successfully!</h2>
        <p className="text-slate-300 text-sm max-w-lg mx-auto">
          Your complaint has been registered in the CyberShield system and assigned an internal
          reference code.
        </p>

        <div className="p-6 rounded-2xl bg-navy-800 border border-electric-500/40 inline-block shadow-glow-cyan">
          <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
            Your Reference ID
          </p>
          <p className="text-3xl font-mono font-extrabold text-electric-400 mt-1 select-all">
            {submissionSuccess.complaintId}
          </p>
          <p className="text-[11px] text-slate-400 mt-2">
            Save this reference ID to track status updates or attach in official police drafts.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => navigate(`/track?ref=${submissionSuccess.complaintId}`)}
            className="px-6 py-3 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 font-bold text-sm shadow-glow-cyan"
          >
            Track Status Now
          </button>
          <button
            onClick={() =>
              navigate(
                `/draft-generator?category=${encodeURIComponent(
                  formData.incidentCategory
                )}&date=${formData.incidentDate}&desc=${encodeURIComponent(
                  formData.description
                )}&loss=${formData.financialLoss}&utr=${encodeURIComponent(formData.transactionId)}`
              )
            }
            className="px-6 py-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-100 border border-navy-600 font-semibold text-sm"
          >
            Generate AI FIR Draft
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 rounded-xl bg-navy-800 text-slate-300 font-medium text-sm hover:bg-navy-700"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-2 border-b border-navy-700 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-semibold border border-red-500/30">
          <ShieldAlert className="w-3.5 h-3.5" /> Cyber Incident Registration Form
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Register Cybercrime Complaint
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Provide accurate incident details and evidence to facilitate automated legal drafting and
          portal tracking.
        </p>
      </div>

      {/* Advisory Alert */}
      <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 flex items-start gap-3">
        <Info className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white">Notice for Victims:</strong> If you suffered a financial loss
          within the last 2 hours, please call <strong className="text-electric-400">1930</strong> (National Cyber
          Crime Helpline) immediately to initiate funds freeze before completing this form.
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-950/70 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Complainant Information */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-electric-400 flex items-center gap-2">
            <span>1.</span> Complainant Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="victimName"
                value={formData.victimName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Incident Classification */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-electric-400 flex items-center gap-2">
            <span>2.</span> Incident Specifics
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Cybercrime Category *
              </label>
              <select
                name="incidentCategory"
                value={formData.incidentCategory}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Incident Date *
              </label>
              <input
                type="date"
                name="incidentDate"
                value={formData.incidentDate}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Incident Approximate Time
              </label>
              <input
                type="time"
                name="incidentTime"
                value={formData.incidentTime}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Incident Location / Jurisdiction (City, State)
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. New Delhi, India"
              className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Detailed Narrative Description *
            </label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Explain chronologically what happened, how the fraudster contacted you, links clicked, requests made, etc."
              className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
            ></textarea>
          </div>
        </div>

        {/* Section 3: Financial Loss & Suspect Parameters */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-electric-400 flex items-center gap-2">
            <span>3.</span> Financial Loss & Suspect Details (If Applicable)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Financial Loss (INR)
              </label>
              <input
                type="number"
                name="financialLoss"
                value={formData.financialLoss}
                onChange={handleChange}
                placeholder="e.g. 25000"
                min="0"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Transaction ID / 12-digit UTR
              </label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                placeholder="e.g. 419284719201"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Bank or Payment App Name
              </label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                placeholder="e.g. SBI / Google Pay / PhonePe"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Suspect Details (Phone, VPA, Profile URL, Email)
            </label>
            <input
              type="text"
              name="suspectDetails"
              value={formData.suspectDetails}
              onChange={handleChange}
              placeholder="e.g. Phone +91 9988776655, UPI billdesk@okaxis, Telegram @invest_guru"
              className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-electric-500"
            />
          </div>
        </div>

        {/* Section 4: Evidence Upload */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-electric-400 flex items-center gap-2">
              <span>4.</span> Evidence Attachments
            </h3>
            <span className="text-xs text-slate-400">Max 5 files (JPG, PNG, PDF, WEBP - 10MB each)</span>
          </div>

          <div className="border-2 border-dashed border-navy-600 hover:border-electric-500/60 rounded-2xl p-6 text-center transition-colors">
            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-xs sm:text-sm text-slate-300">
              Drag & drop evidence files or{' '}
              <label className="text-electric-400 font-semibold cursor-pointer hover:underline">
                Browse Files
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  accept=".jpg,.jpeg,.png,.webp,.pdf,.txt"
                  className="hidden"
                />
              </label>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Upload bank statements, UPI transaction slips, chat screenshots, or suspicious email headers
            </p>
          </div>

          {files.length > 0 && (
            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-slate-300">Selected Files ({files.length}):</p>
              {files.map((file, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 truncate">
                    <Paperclip className="w-3.5 h-3.5 text-electric-400 shrink-0" />
                    <span className="text-slate-200 truncate">{file.name}</span>
                    <span className="text-slate-500 text-[10px]">
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 text-base shadow-glow-cyan transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-navy-900 border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting Complaint & Storing Evidence...</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-5 h-5" /> Submit Complaint to CyberShield Portal
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
