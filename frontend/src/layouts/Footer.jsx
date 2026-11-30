import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  PhoneCall,
  Mail,
  AlertTriangle,
  ExternalLink,
  Lock,
  HeartHandshake,
  FileCheck2,
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-navy-900 border-t border-navy-700/80 text-slate-400 text-sm">
      {/* Important Advisory Banner */}
      <div className="bg-navy-800/80 border-b border-navy-700/60 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>
              <strong>Official Reporting Notice:</strong> CyberShield is an educational, complaint tracking, and FIR drafting platform. It does not replace official police reporting. In emergencies, immediately dial <strong className="text-electric-400">1930</strong> or register at <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="text-electric-400 underline">cybercrime.gov.in</a>.
            </span>
          </div>
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-electric-500/10 text-electric-400 border border-electric-500/30 hover:bg-electric-500/20 transition-colors"
          >
            Visit Official Portal <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-500 to-navy-900 p-0.5 shadow-glow-cyan flex items-center justify-center">
                <div className="w-full h-full bg-navy-900 rounded-[10px] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-electric-400" />
                </div>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">CyberShield Portal</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Empowering citizens against digital fraud, cyber harassment, and online exploitation through AI-assisted formal draft generation, incident tracking, and certified cyber safety guidance.
            </p>
            <div className="pt-2 flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <PhoneCall className="w-4 h-4 text-red-400" />
                <span>National Cyber Helpline: <strong>1930</strong> (24x7 CFCFRMS)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-electric-400" />
                <span>Citizen Assistance: assistance@cybershield.org</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Portal Services</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/report-complaint" className="hover:text-electric-400 transition-colors">
                  Report Incident
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-electric-400 transition-colors">
                  Track Complaint Status
                </Link>
              </li>
              <li>
                <Link to="/draft-generator" className="hover:text-electric-400 transition-colors">
                  AI Complaint / FIR Generator
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="hover:text-electric-400 transition-colors">
                  Cyber AI Chatbot
                </Link>
              </li>
              <li>
                <Link to="/awareness" className="hover:text-electric-400 transition-colors">
                  Awareness & Safety Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Cyber Categories */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Threat Categories</h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-slate-200">Online Financial Fraud</li>
              <li className="hover:text-slate-200">UPI & QR Code Scams</li>
              <li className="hover:text-slate-200">Phishing & Fake Portals</li>
              <li className="hover:text-slate-200">Identity Theft & SIM Swap</li>
              <li className="hover:text-slate-200">Cyberstalking & Extortion</li>
            </ul>
          </div>

          {/* Legal and Disclaimer */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Legal & Authority</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="hover:text-electric-400 flex items-center gap-1">
                  National Cyber Portal <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.cert-in.org.in" target="_blank" rel="noreferrer" className="hover:text-electric-400 flex items-center gap-1">
                  CERT-In Advisory <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-electric-400">
                  Citizen FAQ & Helpdesk
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-purple-400 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Admin Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 pt-6 border-t border-navy-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} CyberShield – Cybercrime Complaint & FIR Assistance Portal. Developed with MERN Stack & Google Gemini AI.</p>
          <p className="text-[11px] text-slate-500">
            For demonstration & assistance purposes. Fictional datasets used for demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
};
