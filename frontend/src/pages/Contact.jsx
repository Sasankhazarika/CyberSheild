import React, { useState } from 'react';
import {
  Mail,
  PhoneCall,
  MapPin,
  Send,
  HelpCircle,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react';
import api from '../services/api';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'Is CyberShield an official police website?',
      a: 'No. CyberShield is an educational, technological assistance and FIR drafting portal created to empower citizens. It does not replace the official National Cyber Crime Reporting Portal (cybercrime.gov.in) or formal police investigations. It assists you in generating structured legal drafts and learning safety protocols.',
    },
    {
      q: 'What is the National Cybercrime Helpline 1930?',
      a: '1930 is the dedicated national toll-free helpline operated by the Ministry of Home Affairs (MHA) under the Citizen Financial Cyber Fraud Reporting and Management System (CFCFRMS). Dialing 1930 immediately after a financial scam allows banks to freeze stolen funds in transit.',
    },
    {
      q: 'How does the AI FIR Complaint Generator work?',
      a: 'The FIR Draft Generator uses Google Gemini to translate raw incident facts, dates, amounts, and suspect handles into a professional legal complaint adhering to the Information Technology Act, 2000 and the Bharatiya Nyaya Sanhita (BNS) / IPC. You can inspect, edit, and download it as a PDF for submission.',
    },
    {
      q: 'Can I track my complaint using the reference ID?',
      a: 'Yes. Every complaint submitted through this portal receives a unique reference number (format: CS-YYYY-XXXXX) that you can enter on our Track Status page to follow review milestones and administrative remarks.',
    },
    {
      q: 'Is my data and evidence secure on CyberShield?',
      a: 'Yes. File attachments and passwords are encrypted and processed through authenticated channels. Only you and authorized portal administrators have access to your submitted complaints.',
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all inquiry fields.');
      return;
    }

    try {
      setLoading(true);
      const res = await api.post('/api/contact', formData);
      if (res.data.success) {
        setSuccess('Thank you! Your message has been received. Our helpdesk will review it.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setError(err.response?.data?.message || 'Error transmitting your message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Contact & Citizen Support</h1>
        <p className="text-slate-400 text-sm">
          Have queries regarding complaint drafting, cyber awareness, or need help navigating
          reporting procedures? Get in touch with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form (Left) */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="text-lg font-bold text-white">Send Us a Message</h3>

          {success && (
            <div className="p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-red-950/70 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Vikram Sharma"
                  required
                  className="w-full px-3 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  required
                  className="w-full px-3 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Subject *</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Brief reason for your inquiry"
                required
                className="w-full px-3 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Message *</label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your inquiry or feedback..."
                required
                className="w-full px-3 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="py-3 px-6 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan text-xs sm:text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin"></div>
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Submit Inquiry
                </>
              )}
            </button>
          </form>
        </div>

        {/* Official Resources & Helplines (Right) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Emergency Helplines</h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/30 flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm">National Cyber Fraud Helpline 1930</p>
                  <p className="text-slate-300 mt-0.5">
                    Toll-free 24x7 reporting for UPI, card, and banking scams in India.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-800 border border-navy-700 flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm">Women Safety Helpline 1091 / 112</p>
                  <p className="text-slate-300 mt-0.5">
                    For online harassment, stalking, and non-consensual image abuse.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-800 border border-navy-700 flex items-start gap-3">
                <Mail className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm">CERT-In Incident Response</p>
                  <p className="text-slate-300 mt-0.5">incident@cert-in.org.in</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-navy-800 hover:bg-navy-700 text-electric-400 text-xs font-semibold border border-navy-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                Official Reporting: cybercrime.gov.in <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="max-w-4xl mx-auto space-y-6 pt-6 border-t border-navy-800">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Common questions regarding complaints, FIR drafting, and cybersecurity assistance
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl bg-navy-800/80 border border-navy-700/80 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-200 hover:text-white"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-electric-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-navy-700/50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
