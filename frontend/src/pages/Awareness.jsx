import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Shield,
  CreditCard,
  MailWarning,
  UserX,
  KeyRound,
  Fingerprint,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  X,
  Search,
} from 'lucide-react';
import api from '../services/api';

const categoryTabs = [
  'All',
  'Financial Security',
  'Phishing & Scams',
  'Social Media Safety',
  'Device & Password',
  'Identity Protection',
  'Legal & Rights',
];

export const Awareness = () => {
  const [articles, setArticles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState(null);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const url =
        selectedCategory === 'All'
          ? '/api/awareness'
          : `/api/awareness?category=${encodeURIComponent(selectedCategory)}`;
      const res = await api.get(url);
      if (res.data.success) {
        setArticles(res.data.articles);
      }
    } catch (err) {
      console.error('Failed to load awareness articles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, [selectedCategory]);

  const filteredArticles = articles.filter((a) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
  });

  const getIcon = (category) => {
    switch (category) {
      case 'Financial Security':
        return CreditCard;
      case 'Phishing & Scams':
        return MailWarning;
      case 'Social Media Safety':
        return UserX;
      case 'Device & Password':
        return KeyRound;
      case 'Identity Protection':
        return Fingerprint;
      default:
        return Shield;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 text-electric-400 text-xs font-semibold border border-electric-500/30">
          <BookOpen className="w-3.5 h-3.5" /> Cybercrime Knowledge Base
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Cybercrime Awareness & Citizen Safety Center
        </h1>
        <p className="text-slate-400 text-sm">
          Master proactive defense measures against phishing scams, payment frauds, identity
          impersonation, and understand legal remedies under the Information Technology Act.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search awareness guides by keyword..."
            className="w-full pl-10 pr-4 py-2.5 bg-navy-800 border border-navy-700 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {categoryTabs.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                  : 'bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 border border-navy-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {loading ? (
        <div className="py-16 text-center text-slate-400 text-sm">
          <div className="w-8 h-8 border-2 border-electric-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          Loading safety guides...
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="py-16 text-center text-slate-400 space-y-2">
          <Shield className="w-10 h-10 text-slate-600 mx-auto" />
          <p className="text-base font-semibold text-slate-300">No Articles Found</p>
          <p className="text-xs text-slate-500">Try choosing a different category or clearing search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => {
            const Icon = getIcon(article.category);
            return (
              <div
                key={article._id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-electric-500/10 text-electric-400 border border-electric-500/20 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-navy-700 text-slate-300">
                      {article.readTime || '3 min read'}
                    </span>
                  </div>

                  <span className="text-[11px] font-semibold text-electric-400 uppercase tracking-wider block mb-1">
                    {article.category}
                  </span>
                  <h3 className="text-base font-bold text-white mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 mb-4">
                    {article.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal(article)}
                  className="w-full py-2.5 px-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-electric-400 hover:text-electric-300 text-xs font-semibold border border-navy-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Read Full Safety Guide</span> <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Guide Modal View */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm">
          <div className="bg-navy-800 border border-navy-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-navy-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-bold text-electric-400 uppercase tracking-wider">
                {activeModal.category}
              </span>
              <h2 className="text-2xl font-extrabold text-white mt-1">{activeModal.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{activeModal.readTime || '4 min read'}</p>
            </div>

            <div className="p-4 rounded-xl bg-navy-900 border border-navy-700 text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
              {activeModal.content}
            </div>

            {/* Dos and Don'ts */}
            {(activeModal.dos?.length > 0 || activeModal.donts?.length > 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {activeModal.dos?.length > 0 && (
                  <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
                    <p className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Crucial Best Practices
                    </p>
                    <ul className="space-y-1.5 text-slate-300">
                      {activeModal.dos.map((d, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeModal.donts?.length > 0 && (
                  <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/30 space-y-2">
                    <p className="font-bold text-red-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> Pitfalls to Avoid
                    </p>
                    <ul className="space-y-1.5 text-slate-300">
                      {activeModal.donts.map((d, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-red-400 font-bold">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Key tips */}
            {activeModal.tips && activeModal.tips.length > 0 && (
              <div className="space-y-2 text-xs">
                <p className="font-bold text-slate-200">Actionable Security Tips:</p>
                <div className="space-y-1.5">
                  {activeModal.tips.map((tip, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-navy-900 border border-navy-700/60 text-slate-300 flex items-start gap-2"
                    >
                      <span className="text-electric-400 font-bold">✓</span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-navy-700 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-electric-500 text-navy-900 font-bold text-xs shadow-glow-cyan"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
