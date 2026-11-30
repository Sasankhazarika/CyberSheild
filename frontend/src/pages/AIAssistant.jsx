import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  User,
  Shield,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  FileDown,
  Info,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import api from '../services/api';

export const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: `Hello! I am your **CyberShield AI Assistant**, powered by Google Gemini.

I can guide you through:
- **Emergency protocols** if you have been defrauded online (e.g. UPI, credit card, net banking)
- **Evidence preservation checklist** (UTRs, certified statements, headers, chat exports)
- **Understanding cyber threats** (Phishing, SIM swap, impersonation, cyberstalking)
- **Step-by-step reporting guidance** for local cyber cells and official portals (1930)

*Please describe the incident or ask any cybersecurity question.*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (messageText) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Build conversation history for context
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await api.post('/api/ai/chat', {
        message: userMsg.content,
        history,
      });

      if (res.data.success) {
        const aiMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          content: res.data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (err) {
      console.error('AI chat failed:', err);
      const errorMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content:
          'I apologize, but I encountered a communication error with the AI engine. If this is an urgent financial emergency, please dial **1930** immediately.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        content:
          'Chat history reset. How can I assist you with your cybersecurity or complaint guidance today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const samplePrompts = [
    'I was scammed in a UPI payment. What should I do right now?',
    'What evidence do I need to file a police complaint for financial fraud?',
    'How do I identify a phishing link or fake bank SMS?',
    'Someone cloned my Instagram profile and is asking friends for money.',
    'What is the 1930 Cyber Fraud Helpline and the Golden Hour?',
  ];

  // Simple Markdown renderer for chat responses
  const renderFormattedText = (text) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-base font-bold text-electric-300 mt-2 mb-1">
            {line.replace('### ', '')}
          </h4>
        );
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <li key={idx} className="ml-4 list-disc text-slate-300 my-0.5">
            {formatBold(line.substring(2))}
          </li>
        );
      }
      if (/^\d+\.\s/.test(line)) {
        return (
          <li key={idx} className="ml-4 list-decimal text-slate-300 my-0.5">
            {formatBold(line.replace(/^\d+\.\s/, ''))}
          </li>
        );
      }
      if (!line.trim()) {
        return <div key={idx} className="h-2"></div>;
      }
      return (
        <p key={idx} className="my-1 leading-relaxed">
          {formatBold(line)}
        </p>
      );
    });
  };

  const formatBold = (str) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-navy-700">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-electric-500 to-navy-900 p-0.5 shadow-glow-cyan flex items-center justify-center">
            <div className="w-full h-full bg-navy-900 rounded-[10px] flex items-center justify-center">
              <Bot className="w-6 h-6 text-electric-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">CyberShield AI Assistant</h1>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Gemini Powered
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive cybercrime guidance, legal provisions, and evidence protocols
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-medium bg-navy-800 hover:bg-navy-700 text-slate-300 border border-navy-700 flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Clear Session
        </button>
      </div>

      {/* Legal disclaimer */}
      <div className="p-3 rounded-xl bg-navy-800/80 border border-navy-700/80 text-[11px] text-slate-400 flex items-start gap-2">
        <Info className="w-4 h-4 text-electric-400 shrink-0 mt-0.5" />
        <span>
          <strong>Advisory:</strong> The AI Assistant provides informational guidance on cybercrime
          procedures, evidence preservation, and IT Act sections. It does not replace official legal
          counsel or police investigations. For emergencies, dial <strong className="text-electric-400">1930</strong>.
        </span>
      </div>

      {/* Chat Messages Container */}
      <div className="glass-panel rounded-2xl h-[520px] flex flex-col overflow-hidden shadow-2xl">
        {/* Messages scroll area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((m) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[88%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1 text-xs ${
                    isUser
                      ? 'bg-electric-500 text-navy-900 font-bold'
                      : 'bg-navy-800 border border-electric-500/30 text-electric-400'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`rounded-2xl p-4 text-xs sm:text-sm shadow-md ${
                    isUser
                      ? 'bg-electric-600 text-navy-950 font-medium rounded-tr-none'
                      : m.isError
                      ? 'bg-red-950/60 border border-red-500/40 text-red-200 rounded-tl-none'
                      : 'bg-navy-800/95 border border-navy-700 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <div className="prose prose-invert max-w-none">
                    {renderFormattedText(m.content)}
                  </div>
                  <span
                    className={`block text-[10px] mt-2 text-right ${
                      isUser ? 'text-navy-900/70' : 'text-slate-500'
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="w-8 h-8 rounded-lg bg-navy-800 border border-electric-500/30 text-electric-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="rounded-2xl rounded-tl-none p-4 bg-navy-800/90 border border-navy-700 text-xs text-slate-300 flex items-center gap-2">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2 h-2 rounded-full bg-electric-400 animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-electric-400 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 rounded-full bg-electric-400 animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="text-slate-400 text-xs">AI Assistant is analyzing case laws & evidence...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompt Chips */}
        <div className="p-3 bg-navy-900/90 border-t border-navy-700/80 overflow-x-auto flex gap-2 no-scrollbar">
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(prompt)}
              className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-navy-800 hover:bg-navy-700 text-slate-300 hover:text-electric-400 border border-navy-700 hover:border-electric-500/40 whitespace-nowrap transition-colors shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-navy-900 border-t border-navy-700 flex gap-2 items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your cyber query or describe the fraud incident..."
            disabled={loading}
            className="flex-1 px-4 py-3 bg-navy-800 border border-navy-700 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-3 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan transition-all disabled:opacity-40"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
