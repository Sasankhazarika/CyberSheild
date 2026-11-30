import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Shield,
  ShieldAlert,
  FileText,
  Search,
  Bot,
  BookOpen,
  PhoneCall,
  User,
  LogOut,
  Menu,
  X,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Report Crime', path: '/report-complaint' },
    { name: 'Track Status', path: '/track' },
    { name: 'AI Assistant', path: '/ai-assistant' },
    { name: 'FIR Draft Generator', path: '/draft-generator' },
    { name: 'Awareness', path: '/awareness' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 bg-navy-900/90 backdrop-blur-md border-b border-navy-700/80">
      {/* Top emergency announcement bar */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 border-b border-navy-700/50 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="font-medium text-slate-200">National Cyber Fraud Helpline:</span>
            <a
              href="tel:1930"
              className="text-electric-400 font-bold hover:underline flex items-center gap-1"
            >
              <PhoneCall className="w-3 h-3 text-red-400" /> Dial 1930 (Toll Free 24x7)
            </a>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <span className="hidden sm:inline">Official Government Reporting:</span>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-electric-400 transition-colors flex items-center gap-1 text-xs"
            >
              cybercrime.gov.in <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation container */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-electric-600 via-shield-blue to-navy-900 p-0.5 shadow-glow-cyan">
              <div className="w-full h-full bg-navy-900 rounded-[10px] flex items-center justify-center">
                <Shield className="w-6 h-6 text-electric-400 group-hover:scale-110 transition-transform duration-200" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-electric-400 bg-clip-text text-transparent">
                  CyberShield
                </span>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-electric-500/10 text-electric-400 border border-electric-500/20">
                  Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                Cybercrime Complaint & FIR Assistance
              </p>
            </div>
          </Link>

          {/* Desktop navigation links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive(link.path)
                    ? 'text-electric-400 bg-electric-500/10 border border-electric-500/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-navy-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* User & auth section */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                {isAdmin ? (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider bg-purple-900/30 text-purple-300 border border-purple-500/40 hover:bg-purple-900/50 transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5 text-purple-400" /> Admin Desk
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-navy-800 text-slate-200 hover:text-white border border-navy-700 hover:border-electric-500/40 transition-colors"
                  >
                    <User className="w-4 h-4 text-electric-400" /> Dashboard
                  </Link>
                )}

                <div className="flex items-center gap-2 pl-2 border-l border-navy-700">
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-200 leading-tight">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-slate-400 capitalize">{user.role}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    title="Sign Out"
                    className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-navy-800 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-white hover:bg-navy-800 rounded-lg transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan transition-all duration-200"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-navy-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-navy-900 border-b border-navy-700 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-base font-medium ${
                isActive(link.path)
                  ? 'text-electric-400 bg-electric-500/10'
                  : 'text-slate-300 hover:bg-navy-800'
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-4 border-t border-navy-700/60 space-y-2">
            {user ? (
              <>
                <div className="px-3 py-1">
                  <p className="text-sm font-medium text-slate-200">{user.name}</p>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
                {isAdmin ? (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-medium bg-purple-900/30 text-purple-300"
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-medium bg-navy-800 text-slate-200"
                  >
                    User Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-navy-800 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 text-sm font-medium text-slate-200 bg-navy-800 rounded-lg"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 text-sm font-semibold text-navy-900 bg-electric-500 rounded-lg"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
