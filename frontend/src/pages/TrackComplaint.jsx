import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Shield,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Info,
  ExternalLink,
  FileDown,
} from 'lucide-react';
import api from '../services/api';

export const TrackComplaint = () => {
  const [searchParams] = useSearchParams();
  const initialRef = searchParams.get('ref') || '';

  const [reference, setReference] = useState(initialRef);
  const [loading, setLoading] = useState(false);
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (refCode) => {
    const code = refCode || reference;
    if (!code.trim()) {
      setError('Please enter a valid complaint reference number (e.g., CS-2026-UPI9842)');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setComplaint(null);
      const res = await api.get(`/api/complaints/track/${encodeURIComponent(code.trim())}`);
      if (res.data.success) {
        setComplaint(res.data.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `No complaint found matching reference ID "${code}". Please verify the code.`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialRef) {
      handleTrack(initialRef);
    }
  }, [initialRef]);

  const stepsList = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];

  const getStepIndex = (status) => {
    return stepsList.indexOf(status);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-500/10 text-electric-400 text-xs font-semibold border border-electric-500/30">
          <Search className="w-3.5 h-3.5" /> Portal Tracking Engine
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Track Complaint Investigation Status
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Enter your unique internal reference number (format: CS-YYYY-XXXXX) to view live review
          updates and officer remarks.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-6 shadow-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleTrack();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value.toUpperCase())}
              placeholder="e.g. CS-2026-UPI9842"
              className="w-full pl-11 pr-4 py-3 bg-navy-900 border border-navy-700 rounded-xl text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="py-3 px-6 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin"></div>
                <span>Checking...</span>
              </>
            ) : (
              <span>Track Status</span>
            )}
          </button>
        </form>

        {/* Quick sample buttons for reviewers */}
        <div className="mt-4 pt-3 border-t border-navy-700/60 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>Demo References:</span>
          <button
            type="button"
            onClick={() => {
              setReference('CS-2026-UPI9842');
              handleTrack('CS-2026-UPI9842');
            }}
            className="px-2.5 py-1 rounded bg-navy-800 text-electric-400 font-mono hover:bg-navy-700 border border-navy-700"
          >
            CS-2026-UPI9842 (Under Review)
          </button>
          <button
            type="button"
            onClick={() => {
              setReference('CS-2026-PHISH1024');
              handleTrack('CS-2026-PHISH1024');
            }}
            className="px-2.5 py-1 rounded bg-navy-800 text-emerald-400 font-mono hover:bg-navy-700 border border-navy-700"
          >
            CS-2026-PHISH1024 (Resolved)
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/70 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Results View */}
      {complaint && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-8 shadow-2xl">
          {/* Card Top */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-navy-700">
            <div>
              <span className="text-xs text-slate-400">Complaint Reference:</span>
              <h2 className="text-2xl font-mono font-extrabold text-electric-400">
                {complaint.complaintId}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Category: <strong className="text-slate-200">{complaint.category}</strong> • Submitted: {new Date(complaint.createdAt).toLocaleDateString('en-IN')}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-slate-400 block mb-1">Current Portal Status</span>
              <span
                className={`inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  complaint.status === 'Resolved'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : complaint.status === 'In Progress'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : complaint.status === 'Under Review'
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                {complaint.status}
              </span>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="py-4">
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {stepsList.map((step, idx) => {
                const isPassed = getStepIndex(complaint.status) >= idx;
                const isCurrent = complaint.status === step;
                return (
                  <div key={step} className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors mb-2 ${
                        isPassed
                          ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                          : 'bg-navy-800 text-slate-500 border border-navy-700'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <span
                      className={`font-semibold ${
                        isCurrent
                          ? 'text-electric-400'
                          : isPassed
                          ? 'text-slate-200'
                          : 'text-slate-500'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-navy-900 border border-navy-700 text-xs">
            <div>
              <p className="text-slate-400">Complainant</p>
              <p className="font-semibold text-slate-200 mt-0.5">{complaint.victimName}</p>
            </div>
            <div>
              <p className="text-slate-400">Financial Loss Claimed</p>
              <p className="font-semibold text-slate-200 mt-0.5">
                {complaint.financialLoss > 0
                  ? `₹${Number(complaint.financialLoss).toLocaleString('en-IN')}`
                  : 'Zero / Non-financial'}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Attached Evidence</p>
              <p className="font-semibold text-slate-200 mt-0.5">
                {complaint.evidenceCount > 0
                  ? `${complaint.evidenceCount} File(s) Securely Stored`
                  : 'No Evidence Uploaded'}
              </p>
            </div>
          </div>

          {/* Administrative Remarks */}
          {complaint.adminRemarks && (
            <div className="p-4 rounded-xl bg-electric-950/40 border border-electric-500/30 text-xs text-electric-200 space-y-1">
              <p className="font-bold text-electric-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-electric-400" /> Administrative & Investigating Remarks
              </p>
              <p className="text-slate-300 leading-relaxed">{complaint.adminRemarks}</p>
            </div>
          )}

          {/* Status Update History Timeline */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">
              Status Update History
            </h4>
            <div className="relative pl-6 border-l border-navy-700 space-y-6 text-xs">
              {complaint.statusHistory?.map((hist, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-electric-400 ring-4 ring-navy-900"></span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-100 text-sm">{hist.status}</span>
                    <span className="text-slate-400 text-[11px]">
                      • {new Date(hist.updatedAt).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-slate-300 mt-1 leading-relaxed">{hist.remarks}</p>
                  <p className="text-[10px] text-slate-500 mt-1">Updated By: {hist.updatedBy}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer callout */}
          <div className="p-4 rounded-xl bg-navy-800/80 border border-navy-700 text-xs text-slate-400 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Demonstration Portal Notice:</strong> These statuses reflect internal processing,
              drafting review, and escalation simulations inside CyberShield. Official FIR registration
              is carried out by designated Police and Cyber Crime Station House Officers via{' '}
              <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="text-electric-400 underline">
                cybercrime.gov.in
              </a>{' '}
              or your district cyber cell.
            </span>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-navy-700">
            <Link
              to={`/draft-generator?category=${encodeURIComponent(complaint.category)}`}
              className="text-xs font-semibold text-electric-400 hover:underline flex items-center gap-1.5"
            >
              <FileDown className="w-4 h-4" /> Generate Formal FIR Draft from this case
            </Link>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-300 hover:text-white flex items-center gap-1"
            >
              Lodge on cybercrime.gov.in <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
