import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Share2,
  Bookmark,
  ExternalLink,
  ShieldAlert,
  Languages,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  CATEGORY_META,
  RISK_BADGES,
  getLocalizedText,
} from '../utils/awarenessHelpers';
import { EmergencyAssistanceBanner } from '../components/EmergencyAssistanceBanner';

export const ArticleDetail = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [lang, setLang] = useState(() => localStorage.getItem('cybershield_lang') || 'en');
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [shareMsg, setShareMsg] = useState('');

  const isHi = lang === 'hi';

  const switchLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem('cybershield_lang', nextLang);
  };

  const fetchArticle = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get(`/api/awareness/${encodeURIComponent(slug)}`);
      if (res.data.success) {
        setArticle(res.data.article);
        setRelated(res.data.relatedArticles || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Article not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!isAuthenticated || !article?._id) return;
    api
      .get('/api/awareness/user/bookmarks')
      .then((res) => {
        if (res.data.success) {
          setIsBookmarked((res.data.bookmarkIds || []).includes(article._id));
        }
      })
      .catch(() => {});
  }, [isAuthenticated, article?._id]);

  const handleBookmark = async () => {
    if (!isAuthenticated || !article?._id) {
      setShareMsg(isHi ? 'बुकमार्क करने के लिए लॉगिन करें।' : 'Sign in to bookmark articles.');
      setTimeout(() => setShareMsg(''), 2500);
      return;
    }
    try {
      const res = await api.post(`/api/awareness/${article._id}/bookmark`);
      if (res.data.success) {
        setIsBookmarked(res.data.bookmarked);
      }
    } catch {
      // Ignore
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = getLocalizedText(article, 'title', lang);
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShareMsg(isHi ? 'लिंक कॉपी किया गया!' : 'Article link copied to clipboard!');
        setTimeout(() => setShareMsg(''), 2500);
      }
    } catch {
      // User canceled share
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-4 animate-pulse">
        <div className="h-8 w-40 bg-navy-800 rounded" />
        <div className="h-12 w-3/4 bg-navy-800 rounded" />
        <div className="h-64 bg-navy-800 rounded-2xl" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <Shield className="w-12 h-12 text-slate-600 mx-auto" />
        <h2 className="text-xl font-bold text-white">{error || 'Article not found'}</h2>
        <Link
          to="/awareness"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric-500 text-navy-900 font-bold text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Awareness Center
        </Link>
      </div>
    );
  }

  const meta = CATEGORY_META[article.category] || CATEGORY_META['Legal & Rights'];
  const IconComp = meta.icon || Shield;
  const riskStyle = RISK_BADGES[article.riskLevel] || RISK_BADGES.High;

  const title = getLocalizedText(article, 'title', lang);
  const description = getLocalizedText(article, 'description', lang);
  const content = getLocalizedText(article, 'content', lang);
  const scenario = getLocalizedText(article, 'scenario', lang);
  const warningSigns = getLocalizedText(article, 'warningSigns', lang) || [];
  const preventionMethods = getLocalizedText(article, 'preventionMethods', lang) || [];
  const immediateActions = getLocalizedText(article, 'immediateActions', lang) || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/awareness"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          {isHi ? 'जागरूकता केंद्र पर वापस जाएं' : 'Back to Awareness Center'}
        </Link>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-full bg-navy-800 border border-navy-700 p-0.5 text-xs">
            <Languages className="w-3.5 h-3.5 text-electric-400 ml-2 mr-1" />
            <button
              onClick={() => switchLang('en')}
              className={`px-2.5 py-1 rounded-full font-semibold ${
                lang === 'en' ? 'bg-electric-500 text-navy-900' : 'text-slate-300'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => switchLang('hi')}
              className={`px-2.5 py-1 rounded-full font-semibold ${
                lang === 'hi' ? 'bg-electric-500 text-navy-900' : 'text-slate-300'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            onClick={handleBookmark}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${
              isBookmarked
                ? 'bg-electric-500/20 border-electric-500 text-electric-400'
                : 'bg-navy-800 border-navy-700 text-slate-300 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {isBookmarked ? (isHi ? 'सहेजा गया' : 'Bookmarked') : isHi ? 'सहेजें' : 'Bookmark'}
          </button>

          <button
            onClick={handleShare}
            className="px-3 py-1.5 rounded-xl bg-navy-800 border border-navy-700 text-slate-300 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            {isHi ? 'साझा करें' : 'Share'}
          </button>
        </div>
      </div>

      {shareMsg && (
        <div className="p-2.5 rounded-xl bg-electric-500/15 border border-electric-500/30 text-electric-300 text-xs text-center">
          {shareMsg}
        </div>
      )}

      {/* Article Hero */}
      <article className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        <div className={`p-6 sm:p-8 bg-gradient-to-br ${meta.gradient} border-b border-navy-700/80 space-y-4`}>
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className={`px-2.5 py-1 rounded-full font-semibold border ${meta.badge} inline-flex items-center gap-1.5`}>
              <IconComp className="w-3.5 h-3.5" />
              {isHi ? meta.hiLabel : article.category}
            </span>
            <span className={`px-2.5 py-1 rounded-full font-bold border ${riskStyle}`}>
              {article.riskLevel || 'High'} Risk
            </span>
            <span className="text-slate-300 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-electric-400" /> {article.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">{title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed">{description}</p>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {isHi ? 'प्रकाशित:' : 'Published:'}{' '}
              {new Date(article.publishedAt || article.createdAt).toLocaleDateString('en-IN')}
            </span>
            <span>
              {isHi ? 'अंतिम समीक्षा:' : 'Last Reviewed:'}{' '}
              {new Date(article.lastReviewedAt || article.createdAt).toLocaleDateString('en-IN')}
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-8 text-sm">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">
              {isHi ? 'विस्तृत जानकारी' : 'Detailed Overview'}
            </h2>
            <p className="text-slate-300 whitespace-pre-line leading-relaxed">{content}</p>
          </section>

          {scenario && (
            <section className="p-5 rounded-2xl bg-navy-900/90 border border-electric-500/30 space-y-2">
              <h3 className="text-sm font-bold text-electric-400 uppercase tracking-wider">
                {isHi ? 'वास्तविक उदाहरण (उदाहरण परिदृश्य)' : 'Illustrative Real-World Scenario'}
              </h3>
              <p className="text-slate-200 leading-relaxed text-xs sm:text-sm">{scenario}</p>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {warningSigns.length > 0 && (
              <section className="p-5 rounded-2xl bg-amber-950/25 border border-amber-500/30 space-y-3">
                <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  {isHi ? 'खतरे के संकेत (चेतावनी)' : 'Warning Signs'}
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {warningSigns.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {preventionMethods.length > 0 && (
              <section className="p-5 rounded-2xl bg-emerald-950/25 border border-emerald-500/30 space-y-3">
                <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {isHi ? 'बचाव के उपाय' : 'Prevention Methods'}
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {preventionMethods.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {immediateActions.length > 0 && (
            <section className="p-5 rounded-2xl bg-red-950/25 border border-red-500/30 space-y-3">
              <h3 className="text-sm font-bold text-red-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                {isHi ? 'पीड़ित होने पर तुरंत करने वाले कदम' : 'Immediate Actions If Victimized'}
              </h3>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-200 list-decimal list-inside">
                {immediateActions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </section>
          )}

          {article.officialResources?.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                {isHi ? 'आधिकारिक रिपोर्टिंग और सहायता स्रोत' : 'Official Reporting & Reference Resources'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {article.officialResources.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-navy-900/80 border border-navy-700 hover:border-electric-500/50 flex items-start justify-between gap-2 transition-colors"
                  >
                    <div>
                      <p className="text-xs font-bold text-electric-400">{res.name}</p>
                      {res.description && (
                        <p className="text-[11px] text-slate-400 mt-0.5">{res.description}</p>
                      )}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Action CTA */}
          <div className="pt-4 border-t border-navy-700/80 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/awareness"
              className="px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              {isHi ? 'सभी लेख देखें' : 'Back to Awareness'}
            </Link>
            <Link
              to="/report-complaint"
              className="px-5 py-2.5 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 font-bold text-xs inline-flex items-center gap-1.5 shadow-glow-cyan"
            >
              <ShieldAlert className="w-4 h-4" />
              {isHi ? 'साइबर अपराध की शिकायत तैयार करें' : 'Report Cybercrime'}
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">
            {isHi ? 'संबंधित जागरूकता लेख' : 'Related Articles'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel._id}
                to={`/awareness/${rel.slug}`}
                className="glass-panel glass-panel-hover rounded-2xl p-4 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-electric-400">{rel.category}</span>
                  <h4 className="text-sm font-bold text-white line-clamp-2">
                    {getLocalizedText(rel, 'title', lang)}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {getLocalizedText(rel, 'description', lang)}
                  </p>
                </div>
                <span className="text-xs font-semibold text-electric-400 inline-flex items-center gap-1">
                  {isHi ? 'पढ़ें' : 'Read More'} <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <EmergencyAssistanceBanner lang={lang} />
    </div>
  );
};
