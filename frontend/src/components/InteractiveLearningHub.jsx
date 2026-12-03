import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ShieldCheck,
  ListChecks,
  AlertTriangle,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  SCAM_OR_SAFE_SCENARIOS,
  PERSONAL_CHECKLIST_ITEMS,
} from '../utils/awarenessHelpers';

export const InteractiveLearningHub = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const { isAuthenticated } = useAuth();
  const [activeTool, setActiveTool] = useState('quiz'); // 'quiz' | 'scam' | 'checklist'

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [totalBank, setTotalBank] = useState(0);
  const [loadingQuiz, setLoadingQuiz] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [pastResults, setPastResults] = useState([]);

  // Scam or Safe state
  const [scamAnswers, setScamAnswers] = useState({});

  // Personal checklist state
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cybershield_checklist') || '{}');
    } catch {
      return {};
    }
  });

  const loadQuiz = async () => {
    try {
      setLoadingQuiz(true);
      setCurrentIdx(0);
      setSelectedOpt(null);
      setScore(0);
      setQuizFinished(false);
      setSavedNotice('');
      const res = await api.get('/api/awareness/quiz/questions?count=10');
      if (res.data.success) {
        setQuestions(res.data.questions || []);
        setTotalBank(res.data.totalBank || res.data.questions?.length || 0);
      }
    } catch (err) {
      console.error('Failed to load quiz:', err);
    } finally {
      setLoadingQuiz(false);
    }
  };

  const loadPastResults = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await api.get('/api/awareness/quiz/results');
      if (res.data.success) {
        setPastResults(res.data.results || []);
      }
    } catch {
      // Ignore silent history fetch failures
    }
  };

  useEffect(() => {
    loadQuiz();
  }, []);

  useEffect(() => {
    loadPastResults();
  }, [isAuthenticated]);

  const handleSelectAnswer = (optIndex) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIndex);
    if (optIndex === questions[currentIdx]?.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = async () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
    } else {
      setQuizFinished(true);
      if (isAuthenticated && questions.length > 0) {
        try {
          setSavingResult(true);
          const res = await api.post('/api/awareness/quiz/submit', {
            score,
            totalQuestions: questions.length,
          });
          if (res.data.success) {
            setSavedNotice(
              isHi
                ? 'आपका क्विज़ परिणाम आपके खाते में सहेजा गया है।'
                : 'Your quiz score has been saved to your account.'
            );
            loadPastResults();
          }
        } catch {
          // Non-blocking
        } finally {
          setSavingResult(false);
        }
      }
    }
  };

  const toggleChecklist = (id) => {
    const updated = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(updated);
    localStorage.setItem('cybershield_checklist', JSON.stringify(updated));
  };

  const checklistCompleted = PERSONAL_CHECKLIST_ITEMS.filter((i) => checkedItems[i.id]).length;
  const checklistPct = Math.round((checklistCompleted / PERSONAL_CHECKLIST_ITEMS.length) * 100);

  const percentage =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const awarenessLevel =
    percentage >= 85
      ? isHi
        ? 'साइबर गार्जियन (उत्कृष्ट)'
        : 'Cyber Guardian'
      : percentage >= 60
      ? isHi
        ? 'साइबर जागरूक (अच्छा)'
        : 'Cyber Aware'
      : isHi
      ? 'अभ्यास की आवश्यकता'
      : 'Needs Practice';

  const currentQ = questions[currentIdx];

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-navy-700/80 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            {isHi ? 'इंटरैक्टिव साइबर सुरक्षा अभ्यास केंद्र' : 'Interactive Cybersecurity Learning Lab'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {isHi
              ? 'क्विज़, स्कैम पहचान चुनौती और व्यक्तिगत सुरक्षा चेकलिस्ट के साथ अपनी तैयारी जांचें।'
              : `Test your readiness with randomized quizzes (${totalBank || 26}-question bank), Scam-or-Safe drills, and a personal security checklist.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTool('quiz')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTool === 'quiz'
                ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                : 'bg-navy-800 text-slate-300 border border-navy-700 hover:bg-navy-700'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {isHi ? 'साइबर क्विज़' : 'Cyber Quiz'}
          </button>
          <button
            onClick={() => setActiveTool('scam')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTool === 'scam'
                ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                : 'bg-navy-800 text-slate-300 border border-navy-700 hover:bg-navy-700'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            {isHi ? 'स्कैम या सुरक्षित?' : 'Scam or Safe?'}
          </button>
          <button
            onClick={() => setActiveTool('checklist')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTool === 'checklist'
                ? 'bg-electric-500 text-navy-900 shadow-glow-cyan'
                : 'bg-navy-800 text-slate-300 border border-navy-700 hover:bg-navy-700'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            {isHi ? 'सुरक्षा चेकलिस्ट' : 'Safety Checklist'}
          </button>
        </div>
      </div>

      {/* TAB 1: QUIZ */}
      {activeTool === 'quiz' && (
        <div className="space-y-5">
          {loadingQuiz ? (
            <div className="py-10 text-center text-xs text-slate-400">
              {isHi ? 'प्रश्न लोड हो रहे हैं...' : 'Loading randomized quiz questions...'}
            </div>
          ) : questions.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              {isHi ? 'कोई प्रश्न उपलब्ध नहीं है।' : 'No quiz questions available right now.'}
            </div>
          ) : quizFinished ? (
            <div className="p-6 rounded-2xl bg-navy-900/80 border border-electric-500/30 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-electric-500/15 text-electric-400 flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {isHi ? 'आपका जागरूकता स्तर' : 'Awareness Level'}
                </p>
                <h3 className="text-2xl font-extrabold text-white mt-1">{awarenessLevel}</h3>
                <p className="text-sm text-electric-400 font-bold mt-1">
                  {score} / {questions.length} ({percentage}%)
                </p>
              </div>

              {savingResult && (
                <p className="text-xs text-slate-400">Saving score...</p>
              )}
              {savedNotice && (
                <p className="text-xs text-emerald-400">{savedNotice}</p>
              )}

              <button
                onClick={loadQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 font-bold text-xs transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                {isHi ? 'नया क्विज़ शुरू करें' : 'Retry with New Questions'}
              </button>

              {pastResults.length > 0 && (
                <div className="pt-4 border-t border-navy-700/70 text-left max-w-md mx-auto">
                  <p className="text-xs font-bold text-slate-300 mb-2">
                    {isHi ? 'आपके पिछले सहेजे गए स्कोर' : 'Your Recent Saved Quiz Scores'}
                  </p>
                  <div className="space-y-1.5">
                    {pastResults.slice(0, 3).map((r) => (
                      <div
                        key={r._id}
                        className="flex items-center justify-between text-xs p-2 rounded-lg bg-navy-800/80 text-slate-300"
                      >
                        <span>{r.awarenessLevel}</span>
                        <span className="font-bold text-electric-400">
                          {r.score}/{r.totalQuestions} ({r.percentage}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  {isHi
                    ? `प्रश्न ${currentIdx + 1} / ${questions.length}`
                    : `Question ${currentIdx + 1} of ${questions.length}`}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-navy-800 border border-navy-700 text-electric-400 font-semibold">
                  {currentQ.category}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                {isHi && currentQ.questionHi ? currentQ.questionHi : currentQ.question}
              </h3>

              <div className="grid grid-cols-1 gap-2.5">
                {(isHi && currentQ.optionsHi?.length === currentQ.options.length
                  ? currentQ.optionsHi
                  : currentQ.options
                ).map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  let btnStyle =
                    'bg-navy-900/80 border-navy-700 text-slate-200 hover:border-electric-500/50';
                  if (selectedOpt !== null) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                    } else if (isSelected) {
                      btnStyle = 'bg-red-950/60 border-red-500 text-red-200';
                    } else {
                      btnStyle = 'bg-navy-900/40 border-navy-800 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(idx)}
                      disabled={selectedOpt !== null}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 transition-all ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {selectedOpt !== null && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {selectedOpt !== null && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="p-4 rounded-xl bg-navy-900/90 border border-electric-500/30 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-200">
                    <strong className="text-electric-400">
                      {isHi ? 'व्याख्या: ' : 'Explanation: '}
                    </strong>
                    {isHi && currentQ.explanationHi
                      ? currentQ.explanationHi
                      : currentQ.explanation}
                  </p>
                  <button
                    onClick={handleNextQuestion}
                    className="px-4 py-2 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 font-bold text-xs transition-colors"
                  >
                    {currentIdx + 1 < questions.length
                      ? isHi
                        ? 'अगला प्रश्न'
                        : 'Next Question'
                      : isHi
                      ? 'परिणाम देखें'
                      : 'View Final Score'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SCAM OR SAFE CHALLENGE */}
      {activeTool === 'scam' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCAM_OR_SAFE_SCENARIOS.map((item) => {
            const picked = scamAnswers[item.id];
            const isCorrect = picked !== undefined && picked === item.isScam;

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-navy-900/80 border border-navy-700 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-navy-800 text-electric-400 font-semibold border border-navy-700">
                      {item.channel}
                    </span>
                    <span className="text-slate-400 font-mono">{item.sender}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    "{isHi ? item.textHi : item.text}"
                  </p>
                </div>

                {picked === undefined ? (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => setScamAnswers((p) => ({ ...p, [item.id]: true }))}
                      className="py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 font-bold text-xs"
                    >
                      {isHi ? 'स्कैम (खतरा)' : 'Scam'}
                    </button>
                    <button
                      onClick={() => setScamAnswers((p) => ({ ...p, [item.id]: false }))}
                      className="py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 font-bold text-xs"
                    >
                      {isHi ? 'सुरक्षित' : 'Safe'}
                    </button>
                  </div>
                ) : (
                  <div
                    className={`p-3 rounded-xl border text-xs ${
                      isCorrect
                        ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-950/50 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    <p className="font-bold mb-1">
                      {isCorrect
                        ? isHi
                          ? 'सही पहचान!'
                          : 'Correct!'
                        : isHi
                        ? 'ध्यान दें:'
                        : 'Watch out:'}
                    </p>
                    <p>{isHi ? item.explanationHi : item.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: PERSONAL CYBERSECURITY CHECKLIST */}
      {activeTool === 'checklist' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-electric-400" />
              {isHi
                ? `सुरक्षा प्रगति: ${checklistCompleted} / ${PERSONAL_CHECKLIST_ITEMS.length}`
                : `Personal Readiness: ${checklistCompleted} of ${PERSONAL_CHECKLIST_ITEMS.length} completed`}
            </span>
            <span className="font-bold text-electric-400">{checklistPct}%</span>
          </div>

          <div className="w-full h-2 bg-navy-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-electric-500 transition-all duration-300"
              style={{ width: `${checklistPct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PERSONAL_CHECKLIST_ITEMS.map((item) => {
              const checked = Boolean(checkedItems[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className={`text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all ${
                    checked
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                      : 'bg-navy-900/70 border-navy-700 text-slate-300 hover:border-electric-500/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    readOnly
                    className="mt-0.5 accent-cyan-400"
                  />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-electric-400 block">
                      {item.category}
                    </span>
                    <span className="text-xs sm:text-sm">{isHi ? item.hi : item.en}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
