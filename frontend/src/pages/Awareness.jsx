import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  ChevronRight,
  Search,
  Bookmark,
  Star,
  RefreshCw,
  AlertCircle,
  Languages,
  Shield,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  CATEGORY_TABS,
  CATEGORY_META,
  RISK_BADGES,
  getLocalizedText,
} from '../utils/awarenessHelpers';
import { EmergencyAssistanceBanner } from '../components/EmergencyAssistanceBanner';
import { InteractiveLearningHub } from '../components/InteractiveLearningHub';

export const Awareness = () => {
  const { isAuthenticated } = useAuth();
  const [lang, setLang] = useState(() => localStorage.getItem('cybershield_lang') || 'en');
  const [articles, setArticles] = useState([]);
  const [bookmarkIds, setBookmarkIds] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isHi = lang === 'hi';

  const switchLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem('cybershield_lang', nextLang);
  };

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError('');
      const url =
        selectedCategory === 'All' || selectedCategory === 'Bookmarked'
          ? '/api/awareness'
          : `/api/awareness?category=${encodeURIComponent(selectedCategory)}`;
      const res = await api.get(url);
      if (res.data.success) {
        setArticles(res.data.articles || []);
      } else {
        setError('Unable to load awareness articles right now.');
      }
    } catch (err) {
      console.error('Failed to load awareness articles:', err);
      setError(err.response?.data?.message || 'Unable to connect to the awareness knowledge base.');
    } finally {
      setLoading(false);
    }
  };

  const fetchBookmarks = async () => {
    if (!isAuthenticated) {
      setBookmarkIds([]);
      return;
    }
    try {
      const res = await api.get('/api/awareness/user/bookmarks');
      if (res.data.success) {
        setBookmarkIds(res.data.bookmarkIds || []);
      }
    } catch {
      // Non-blocking
    }
  };

  useEffect(() => {
    fetchArticles();
  }, [selectedCategory]);

  useEffect(() => {
    fetchBookmarks();
  }, [isAuthenticated]);

  const handleToggleBookmark = async (e, articleId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) return;
    try {
      const res = await api.post(`/api/awareness/${articleId}/bookmark`);
      if (res.data.success) {
        setBookmarkIds(res.data.bookmarkIds || []);
      }
    } catch (err) {
      console.error('Bookmark toggle failed:', err);
    }
  };

  const filteredArticles = articles.filter((a) => {
    if (selectedCategory === 'Bookmarked' && !bookmarkIds.includes(a._id)) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const title = String(getLocalizedText(a, 'title', lang) || '').toLowerCase();
    const desc = String(getLocalizedText(a, 'description', lang) || '').toLowerCase();
    const content = String(getLocalizedText(a, 'content', lang) || '').toLowerCase();
    return (
      title.includes(q) ||
      desc.includes(q) ||
      content.includes(q) ||
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  });

  const featuredArticles = articles.filter((a) => a.featured).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header + Language Switcher */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 text-electric-400 text-xs font-semibold border border-electric-500/30">
            <BookOpen className="w-3.5 h-3.5" />
            {isHi ? 'साइबर सुरक्षा ज्ञान केंद्र' : 'Cybercrime Knowledge Base'}
          </div>

          <div className="inline-flex items-center rounded-full bg-navy-800 border border-navy-700 p-0.5 text-xs">
            <Languages className="w-3.5 h-3.5 text-electric-400 ml-2 mr-1" />
            <button
              type="button"
              onClick={() => switchLang('en')}
              className={`px-2.5 py-1 rounded-full font-semibold transition-colors ${
                lang === 'en' ? 'bg-electric-500 text-navy-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => switchLang('hi')}
              className={`px-2.5 py-1 rounded-full font-semibold transition-colors ${
                lang === 'hi' ? 'bg-electric-500 text-navy-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {isHi
            ? 'साइबर अपराध जागरूकता एवं नागरिक सुरक्षा केंद्र'
            : 'Cybercrime Awareness & Citizen Safety Center'}
        </h1>
        <p className="text-slate-400 text-sm">
          {isHi
            ? 'फ़िशिंग घोटालों, यूपीआई धोखाधड़ी, पहचान की चोरी और सूचना प्रौद्योगिकी अधिनियम के तहत कानूनी अधिकारों की संपूर्ण जानकारी प्राप्त करें।'
            : 'Master proactive defense measures against phishing scams, payment frauds, identity impersonation, and understand legal remedies under the Information Technology Act.'}
        </p>
      </div>

      {/* Emergency Cybercrime Assistance */}
      <EmergencyAssistanceBanner lang={lang} />

      {/* Featured Articles (when viewing All without search) */}
      {!loading && !error && selectedCategory === 'All' && !searchQuery.trim() && featuredArticles.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Star className="w-4 h-4 text-amber-400" />
            <span>{isHi ? 'प्रमुख सुरक्षा मार्गदर्शिकाएं' : 'Featured Citizen Safety Guides'}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredArticles.map((article) => {
              const meta = CATEGORY_META[article.category] || CATEGORY_META['Legal & Rights'];
              const IconComp = meta.icon || Shield;
              return (
                <Link
                  key={article._id}
                  to={`/awareness/${article.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-5 border-electric-500/30 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.badge}`}>
                        {isHi ? meta.hiLabel : article.category}
                      </span>
                      <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1">
                        <IconComp className="w-3.5 h-3.5" /> Featured
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white line-clamp-2">
                      {getLocalizedText(article, 'title', lang)}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {getLocalizedText(article, 'description', lang)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-electric-400 font-semibold pt-2 border-t border-navy-700/60">
                    <span>{article.readTime}</span>
                    <span className="inline-flex items-center gap-1">
                      {isHi ? 'पूरा लेख पढ़ें' : 'Read Full Article'} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isHi ? 'कीवर्ड से जागरूकता लेख खोजें...' : 'Search awareness guides by keyword...'
            }
            className="w-full pl-10 pr-4 py-2.5 bg-navy-800 border border-navy-700 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                  : 'bg-navy-800 text-slate-300 border border-navy-700 hover:bg-navy-700'
              }`}
            >
              {isHi && CATEGORY_META[cat]?.hiLabel ? CATEGORY_META[cat].hiLabel : cat}
            </button>
          ))}
          {isAuthenticated && (
            <button
              onClick={() => setSelectedCategory('Bookmarked')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition-all ${
                selectedCategory === 'Bookmarked'
                  ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                  : 'bg-navy-800 text-slate-300 border border-navy-700 hover:bg-navy-700'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isHi ? `सहेजे गए (${bookmarkIds.length})` : `Bookmarked (${bookmarkIds.length})`}
            </button>
          )}
        </div>
      </div>

      {/* Loading Skeletons */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass-panel rounded-2xl p-6 space-y-4 animate-pulse">
              <div className="h-24 rounded-xl bg-navy-800" />
              <div className="h-4 w-3/4 bg-navy-800 rounded" />
              <div className="h-3 w-full bg-navy-800 rounded" />
              <div className="h-3 w-2/3 bg-navy-800 rounded" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border-red-500/30">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
          <p className="text-sm font-semibold text-red-200">{error}</p>
          <button
            onClick={fetchArticles}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-electric-500 text-navy-900 font-bold text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" /> {isHi ? 'पुनः प्रयास करें' : 'Retry'}
          </button>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-slate-400 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
          <p className="text-base font-semibold text-slate-200">
            {isHi ? 'कोई मेल खाने वाला लेख नहीं मिला' : 'No Matching Articles Found'}
          </p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {searchQuery
              ? isHi
                ? `"${searchQuery}" के लिए कोई परिणाम नहीं मिला। कृपया खोज शब्द बदलें या सभी श्रेणियां देखें।`
                : `No guides matched "${searchQuery}". Try clearing your search filter or browsing all categories.`
              : isHi
              ? 'इस श्रेणी में अभी कोई लेख नहीं है।'
              : 'No articles available in this selection yet.'}
          </p>
          {(searchQuery || selectedCategory !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl bg-electric-500 text-navy-900 font-bold text-xs"
            >
              {isHi ? 'सभी लेख दिखाएं' : 'Show All Guides'}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => {
            const meta = CATEGORY_META[article.category] || CATEGORY_META['Legal & Rights'];
            const IconComp = meta.icon || Shield;
            const riskStyle = RISK_BADGES[article.riskLevel] || RISK_BADGES.High;
            const isBookmarked = bookmarkIds.includes(article._id);

            return (
              <div
                key={article._id}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Category Illustration Thumbnail */}
                  <div
                    className={`h-24 px-5 py-4 bg-gradient-to-br ${meta.gradient} border-b border-navy-700/70 flex items-center justify-between`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-navy-900/80 border border-navy-700 flex items-center justify-center shadow-lg">
                      <IconComp className={`w-6 h-6 ${meta.accent}`} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${riskStyle}`}>
                        {article.riskLevel || 'High'} Risk
                      </span>
                      {isAuthenticated && (
                        <button
                          type="button"
                          onClick={(e) => handleToggleBookmark(e, article._id)}
                          aria-label="Bookmark article"
                          className={`p-1.5 rounded-lg border transition-colors ${
                            isBookmarked
                              ? 'bg-electric-500/20 border-electric-500 text-electric-400'
                              : 'bg-navy-900/70 border-navy-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full font-semibold border ${meta.badge}`}>
                        {isHi ? meta.hiLabel : article.category}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" /> {article.readTime || '4 min read'}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-electric-400 transition-colors leading-snug">
                      {getLocalizedText(article, 'title', lang)}
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {getLocalizedText(article, 'description', lang)}
                    </p>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="px-5 pb-5 pt-3 border-t border-navy-700/60 flex items-center justify-between">
                  <Link
                    to={`/awareness/${article.slug}`}
                    className="w-full py-2 px-3 rounded-xl bg-navy-800 hover:bg-electric-500 text-electric-400 hover:text-navy-900 border border-navy-700 hover:border-electric-500 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>{isHi ? 'पूरा लेख पढ़ें' : 'Read Full Article'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Cybersecurity Learning Hub */}
      <InteractiveLearningHub lang={lang} />
    </div>
  );
};
