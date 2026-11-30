import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  ShieldAlert,
  FileText,
  Search,
  Bot,
  CreditCard,
  MailWarning,
  UserX,
  Lock,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  FileDown,
} from 'lucide-react';

export const Home = () => {
  const cybercrimeTypes = [
    {
      title: 'UPI & Payment Gateway Fraud',
      desc: 'Fraudulent QR codes, fake refund requests, and unauthorized UPI debits.',
      icon: CreditCard,
      badge: 'High Frequency',
      color: 'from-amber-500/20 to-amber-900/10 border-amber-500/30 text-amber-400',
    },
    {
      title: 'Phishing & Malicious Links',
      desc: 'Forged bank websites, fake electricity bill SMS, and malicious APK attachments.',
      icon: MailWarning,
      badge: 'Critical Threat',
      color: 'from-red-500/20 to-red-900/10 border-red-500/30 text-red-400',
    },
    {
      title: 'Social Media Hijacking & Extortion',
      desc: 'Account takeovers, impersonation, profile cloning, and extortion attempts.',
      icon: UserX,
      badge: 'Identity Risk',
      color: 'from-purple-500/20 to-purple-900/10 border-purple-500/30 text-purple-400',
    },
    {
      title: 'Identity Theft & SIM Swap',
      desc: 'Unauthorized loan issuance, SIM cloning, and Aadhaar/PAN credential abuse.',
      icon: Lock,
      badge: 'High Impact',
      color: 'from-cyan-500/20 to-cyan-900/10 border-cyan-500/30 text-cyan-400',
    },
    {
      title: 'Online Shopping & Job Scams',
      desc: 'Fake e-commerce websites, counterfeit goods, and Telegram task/investment schemes.',
      icon: ShieldAlert,
      badge: 'Rising Scam',
      color: 'from-blue-500/20 to-blue-900/10 border-blue-500/30 text-blue-400',
    },
    {
      title: 'Cyberstalking & Online Harassment',
      desc: 'Persistent non-consensual tracking, defamatory campaigns, and online bullying.',
      icon: Shield,
      badge: 'Personal Safety',
      color: 'from-emerald-500/20 to-emerald-900/10 border-emerald-500/30 text-emerald-400',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Report Incident with Evidence',
      desc: 'Log details of fraudulent transactions, suspect contacts, and upload screenshot proofs through our secure complaint form.',
    },
    {
      number: '02',
      title: 'AI Cyber Assistance & Legal Drafting',
      desc: 'Leverage Google Gemini AI to analyze your case, receive instant evidence checklists, and generate formal FIR drafts.',
    },
    {
      number: '03',
      title: 'Live Portal Status Tracking',
      desc: 'Follow real-time status updates using your internal reference code with transparent investigation timelines.',
    },
    {
      number: '04',
      title: 'Official FIR Submission Guidance',
      desc: 'Download certified legal drafts and access direct escalation links to National Cybercrime Portal (1930).',
    },
  ];

  const safetyTips = [
    {
      rule: 'Never enter your UPI PIN to receive money or refunds.',
      type: 'do_not',
    },
    {
      rule: 'Verify official domain spellings before entering passwords or OTPs.',
      type: 'do',
    },
    {
      rule: 'Immediately call 1930 within the 2-hour Golden Window if defrauded.',
      type: 'do',
    },
    {
      rule: 'Never install remote screen-sharing tools (AnyDesk, TeamViewer) at callers’ requests.',
      type: 'do_not',
    },
    {
      rule: 'Enable Two-Factor Authentication (2FA) on all email and social accounts.',
      type: 'do',
    },
    {
      rule: 'Preserve original screenshots with dates and UTR numbers before blocking suspects.',
      type: 'do',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] cyber-radial pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-500/10 border border-electric-500/30 text-electric-400 text-xs sm:text-sm font-semibold tracking-wide shadow-glow-cyan">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Citizen Cybercrime & FIR Assistance Portal</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Your Digital Safety, <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-electric-400 via-sky-300 to-shield-blue bg-clip-text text-transparent">
              Our Highest Priority
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            CyberShield provides instant assistance to victims of cybercrime. Submit complaints,
            track investigation stages, converse with our intelligent AI Assistant, and generate
            formal FIR complaint drafts ready for police cell submission.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/report-complaint"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <ShieldAlert className="w-5 h-5" /> Report Cybercrime Now
            </Link>
            <Link
              to="/draft-generator"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold bg-navy-800 hover:bg-navy-700 text-slate-100 border border-navy-600 hover:border-electric-500/40 flex items-center justify-center gap-2 transition-all"
            >
              <FileDown className="w-5 h-5 text-electric-400" /> Generate FIR Draft
            </Link>
            <Link
              to="/track"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold bg-navy-800/80 hover:bg-navy-700 text-slate-300 border border-navy-700 hover:border-slate-500 flex items-center justify-center gap-2 transition-all"
            >
              <Search className="w-4 h-4 text-slate-400" /> Track Status
            </Link>
          </div>

          {/* Quick trust metrics */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 rounded-xl bg-navy-800/50 border border-navy-700/60">
              <p className="text-2xl font-bold text-electric-400">1930</p>
              <p className="text-xs text-slate-400 font-medium">Helpline Assistance</p>
            </div>
            <div className="p-3 rounded-xl bg-navy-800/50 border border-navy-700/60">
              <p className="text-2xl font-bold text-slate-100">100%</p>
              <p className="text-xs text-slate-400 font-medium">Confidential & Encrypted</p>
            </div>
            <div className="p-3 rounded-xl bg-navy-800/50 border border-navy-700/60">
              <p className="text-2xl font-bold text-electric-400">Gemini AI</p>
              <p className="text-xs text-slate-400 font-medium">Automated FIR Drafting</p>
            </div>
            <div className="p-3 rounded-xl bg-navy-800/50 border border-navy-700/60">
              <p className="text-2xl font-bold text-slate-100">24 / 7</p>
              <p className="text-xs text-slate-400 font-medium">Real-Time Assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Helpline Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-red-950/70 via-navy-800 to-navy-900 border border-red-500/30 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-red-600/10 to-transparent pointer-events-none"></div>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Immediate Emergency Response
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Defrauded Online? Act in the "Golden Hour"!
              </h3>
              <p className="text-slate-300 text-sm max-w-2xl">
                If money has been deducted from your bank account or UPI wallet without consent, dial{' '}
                <strong className="text-electric-400">1930</strong> immediately. Reporting within 2-3 hours enables law enforcement to freeze the stolen funds before cash-out.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <a
                href="tel:1930"
                className="px-6 py-3.5 rounded-xl font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg flex items-center gap-2 text-base transition-colors"
              >
                <PhoneCall className="w-5 h-5" /> Dial 1930 Now
              </a>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl font-semibold bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-600 flex items-center gap-2 text-sm transition-colors"
              >
                cybercrime.gov.in <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cybercrime Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-navy-800">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase font-bold text-electric-400 tracking-wider">
            Threat Taxonomy
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Major Cybercrime Categories Handled
          </h2>
          <p className="text-slate-400 text-sm">
            Our portal supports reporting, legal guidance, and evidence preservation for the most common digital crimes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cybercrimeTypes.map((crime, idx) => {
            const Icon = crime.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${crime.color} border flex items-center justify-center`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-navy-700/60 text-slate-300 border border-navy-600">
                      {crime.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-electric-400 transition-colors">
                    {crime.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{crime.desc}</p>
                </div>
                <Link
                  to={`/report-complaint?category=${encodeURIComponent(crime.title.split('&')[0].trim())}`}
                  className="text-xs font-semibold text-electric-400 hover:text-electric-300 flex items-center gap-1.5 transition-colors pt-2 border-t border-navy-700/50"
                >
                  Report this incident <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-navy-800/40 py-20 border-y border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase font-bold text-electric-400 tracking-wider">
              Step-by-Step Workflow
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              How CyberShield Protects You
            </h2>
            <p className="text-slate-400 text-sm">
              From the instant an incident occurs to drafting a formal complaint for law enforcement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-700/80 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-4xl font-extrabold text-electric-500/30 mb-4 block font-mono">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Spotlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-electric-500/10 text-electric-400 text-xs font-semibold border border-electric-500/30">
              <Bot className="w-4 h-4" /> Powered by Google Gemini
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Meet Your 24/7 AI Cyber Legal & Safety Assistant
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Confused about what evidence is needed to prove UPI fraud? Unsure which sections of the
              Information Technology Act 2000 apply to online harassment? Our specialized AI Cyber
              Assistant gives you verified guidance, forensic evidence checklists, and immediate instructions.
            </p>

            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                <span>Instant evidence preservation recommendations for banks and police cells</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                <span>Identification of fraud patterns and phishing link analysis</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                <span>Prepares structured FIR complaint drafts ready for police station filing</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/ai-assistant"
                className="px-6 py-3 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan flex items-center gap-2 transition-all"
              >
                <Bot className="w-4 h-4" /> Start AI Chat
              </Link>
              <Link
                to="/draft-generator"
                className="px-6 py-3 rounded-xl font-semibold bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 transition-all"
              >
                Draft Formal Complaint
              </Link>
            </div>
          </div>

          {/* Interactive AI Preview Card */}
          <div className="rounded-2xl bg-navy-800/80 border border-navy-700 p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-navy-700 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-electric-500/20 text-electric-400 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">CyberShield AI</p>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Active
                  </p>
                </div>
              </div>
              <span className="text-[10px] bg-navy-900 px-2 py-0.5 rounded text-slate-400 font-mono">
                IT ACT 2000 READY
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-navy-900/90 border border-navy-700/60 text-slate-300 max-w-[85%]">
                <p className="font-semibold text-slate-200 mb-1">User:</p>
                "I sent Rs. 25,000 on Google Pay to an OLX seller who blocked me immediately. How do I get my money back?"
              </div>

              <div className="p-3.5 rounded-xl bg-electric-950/40 border border-electric-500/30 text-slate-200 ml-auto max-w-[90%] space-y-2">
                <p className="font-semibold text-electric-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-electric-400" /> CyberShield AI Advice:
                </p>
                <p className="text-slate-300 leading-relaxed">
                  1. <strong>Golden Hour Action:</strong> Dial <strong>1930</strong> right now with the 12-digit UPI UTR number.<br />
                  2. <strong>Bank Freeze:</strong> Contact your bank's fraud desk to initiate a chargeback / lien on the recipient's VPA.<br />
                  3. <strong>Preserve Evidence:</strong> Do not delete the OLX listing URL, chat screenshots, or the transaction slip.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-navy-700/60 text-center">
              <Link
                to="/ai-assistant"
                className="text-xs font-semibold text-electric-400 hover:underline flex items-center justify-center gap-1"
              >
                Open interactive chat session <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cyber Safety Checklist Section */}
      <section className="bg-navy-800/30 py-16 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase font-bold text-electric-400 tracking-wider">
              Essential Protocols
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Cyber Safety Do's and Don'ts
            </h2>
            <p className="text-slate-400 text-sm">
              Fundamental digital defense principles to keep your financial assets and identity safeguarded.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {safetyTips.map((tip, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-navy-900 border border-navy-700/70 flex items-start gap-3"
              >
                {tip.type === 'do' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                )}
                <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">{tip.rule}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/awareness"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric-400 hover:text-electric-300 transition-colors"
            >
              Explore Full Awareness & Prevention Guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
