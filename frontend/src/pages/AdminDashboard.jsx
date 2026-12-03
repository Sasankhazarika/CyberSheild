import React, { useState, useEffect } from 'react';
import {
  Lock,
  Users,
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Eye,
  Edit,
  Trash2,
  Plus,
  RefreshCw,
  ExternalLink,
  BookOpen,
  Mail,
} from 'lucide-react';
import api from '../services/api';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('complaints'); // 'complaints' | 'users' | 'awareness' | 'contacts'
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [users, setUsers] = useState([]);
  const [awarenessArticles, setAwarenessArticles] = useState([]);
  const [contacts, setContacts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal states
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updateStatus, setUpdateStatus] = useState('');
  const [updateRemarks, setUpdateRemarks] = useState('');
  const [modalSuccess, setModalSuccess] = useState('');

  // Awareness & quiz management state
  const [showAddArticle, setShowAddArticle] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState(null);
  const [awarenessCategoryFilter, setAwarenessCategoryFilter] = useState('All');
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [showAddQuiz, setShowAddQuiz] = useState(false);
  const [quizForm, setQuizForm] = useState({
    question: '',
    optionsText: '',
    correctIndex: 0,
    explanation: '',
    category: 'General',
  });
  const [articleForm, setArticleForm] = useState({
    title: '',
    category: 'Financial Security',
    riskLevel: 'High',
    readTime: '4 min read',
    description: '',
    content: '',
    scenario: '',
    tips: '',
    featured: false,
    published: true,
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch stats
      const statsRes = await api.get('/api/admin/dashboard');
      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }

      // Fetch complaints
      const compRes = await api.get('/api/admin/complaints');
      if (compRes.data.success) {
        setComplaints(compRes.data.complaints);
      }

      // Fetch users
      const usersRes = await api.get('/api/admin/users');
      if (usersRes.data.success) {
        setUsers(usersRes.data.users);
      }

      // Fetch all awareness articles (including unpublished + engagement stats)
      const awRes = await api.get('/api/awareness/admin/all');
      if (awRes.data.success) {
        setAwarenessArticles(awRes.data.articles);
      }

      // Fetch quiz bank
      const qzRes = await api.get('/api/awareness/admin/quiz');
      if (qzRes.data.success) {
        setQuizQuestions(qzRes.data.questions);
      }

      // Fetch contact messages
      const ctRes = await api.get('/api/contact');
      if (ctRes.data.success) {
        setContacts(ctRes.data.contacts);
      }
    } catch (err) {
      console.error('Failed to load admin dashboard datasets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateComplaintStatus = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    try {
      const res = await api.put(`/api/complaints/${selectedComplaint._id}/status`, {
        status: updateStatus,
        remarks: updateRemarks,
      });

      if (res.data.success) {
        setModalSuccess('Complaint status updated successfully!');
        setSelectedComplaint(res.data.complaint);
        fetchData();
        setTimeout(() => setModalSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const resetArticleForm = () => {
    setEditingArticleId(null);
    setArticleForm({
      title: '',
      category: 'Financial Security',
      riskLevel: 'High',
      readTime: '4 min read',
      description: '',
      content: '',
      scenario: '',
      tips: '',
      featured: false,
      published: true,
    });
  };

  const openEditArticle = (article) => {
    setEditingArticleId(article._id);
    setArticleForm({
      title: article.title || '',
      category: article.category || 'Financial Security',
      riskLevel: article.riskLevel || 'High',
      readTime: article.readTime || '4 min read',
      description: article.description || '',
      content: article.content || '',
      scenario: article.scenario || '',
      tips: (article.tips || []).join('\n'),
      featured: Boolean(article.featured),
      published: article.published !== false,
    });
    setShowAddArticle(true);
  };

  const handleSaveArticle = async (e) => {
    e.preventDefault();
    try {
      const tipsArray = articleForm.tips
        .split('\n')
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        ...articleForm,
        tips: tipsArray,
      };

      const res = editingArticleId
        ? await api.put(`/api/awareness/${editingArticleId}`, payload)
        : await api.post('/api/awareness', payload);

      if (res.data.success) {
        setShowAddArticle(false);
        resetArticleForm();
        fetchData();
      }
    } catch (err) {
      console.error('Failed to save article:', err);
    }
  };

  const handleTogglePublish = async (article) => {
    try {
      await api.patch(`/api/awareness/${article._id}/publish`, {
        published: article.published === false,
      });
      fetchData();
    } catch (err) {
      console.error('Failed to toggle publish status:', err);
    }
  };

  const handleCreateQuizQuestion = async (e) => {
    e.preventDefault();
    try {
      const options = quizForm.optionsText
        .split('\n')
        .map((o) => o.trim())
        .filter(Boolean);
      const res = await api.post('/api/awareness/admin/quiz', {
        question: quizForm.question,
        options,
        correctIndex: Number(quizForm.correctIndex),
        explanation: quizForm.explanation,
        category: quizForm.category,
      });
      if (res.data.success) {
        setShowAddQuiz(false);
        setQuizForm({
          question: '',
          optionsText: '',
          correctIndex: 0,
          explanation: '',
          category: 'General',
        });
        fetchData();
      }
    } catch (err) {
      console.error('Failed to create quiz question:', err);
    }
  };

  const handleDeleteQuizQuestion = async (id) => {
    if (!window.confirm('Delete this quiz question?')) return;
    try {
      await api.delete(`/api/awareness/admin/quiz/${id}`);
      fetchData();
    } catch (err) {
      console.error('Failed to delete quiz question:', err);
    }
  };

  const handleDeleteArticle = async (id) => {
    if (!window.confirm('Are you sure you want to delete this awareness article?')) return;
    try {
      await api.delete(`/api/awareness/${id}`);
      fetchData();
    } catch (err) {
      console.error('Failed to delete article:', err);
    }
  };

  const filteredComplaints = complaints.filter((c) => {
    const matchesSearch =
      !searchTerm ||
      c.complaintId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.personalDetails?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.personalDetails?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.transactionId?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || c.incidentCategory === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Submitted':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            Submitted
          </span>
        );
      case 'Under Review':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30">
            Under Review
          </span>
        );
      case 'In Progress':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/30">
            In Progress
          </span>
        );
      case 'Resolved':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            Resolved
          </span>
        );
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-navy-700">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-purple-900/40 border border-purple-500/40 text-purple-300 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Administrator Cyber Command Desk
            </h1>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Manage complaint reviews, update police desk statuses, review evidence, and curate
            citizen safety resources.
          </p>
        </div>

        <button
          onClick={fetchData}
          className="self-start md:self-auto px-3.5 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 flex items-center gap-2 text-xs font-medium"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Datasets
        </button>
      </div>

      {/* Metrics Banner */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-electric-500">
            <p className="text-[11px] text-slate-400 uppercase font-semibold">Total Users</p>
            <p className="text-2xl font-bold text-white mt-1">{stats.totalUsers}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-slate-400">
            <p className="text-[11px] text-slate-400 uppercase font-semibold">Total Complaints</p>
            <p className="text-2xl font-bold text-white mt-1">{stats.totalComplaints}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-amber-500">
            <p className="text-[11px] text-slate-400 uppercase font-semibold">Submitted / Pending</p>
            <p className="text-2xl font-bold text-amber-400 mt-1">{stats.pendingComplaints}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-blue-500">
            <p className="text-[11px] text-slate-400 uppercase font-semibold">Under Review</p>
            <p className="text-2xl font-bold text-blue-400 mt-1">{stats.underReviewComplaints}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-emerald-500">
            <p className="text-[11px] text-slate-400 uppercase font-semibold">Resolved Cases</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">{stats.resolvedComplaints}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-purple-500">
            <p className="text-[11px] text-slate-400 uppercase font-semibold">Cumulative Loss</p>
            <p className="text-xl font-bold text-purple-300 mt-1">
              ₹{Number(stats.totalFinancialLoss || 0).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="flex border-b border-navy-700 gap-2 text-xs sm:text-sm font-semibold">
        <button
          onClick={() => setActiveTab('complaints')}
          className={`py-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'complaints'
              ? 'border-electric-400 text-electric-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldAlert className="w-4 h-4" /> Complaints Management ({complaints.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`py-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'users'
              ? 'border-electric-400 text-electric-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" /> Citizen Accounts ({users.length})
        </button>

        <button
          onClick={() => setActiveTab('awareness')}
          className={`py-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'awareness'
              ? 'border-electric-400 text-electric-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Awareness Articles ({awarenessArticles.length})
        </button>

        <button
          onClick={() => setActiveTab('contacts')}
          className={`py-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'contacts'
              ? 'border-electric-400 text-electric-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Mail className="w-4 h-4" /> Inquiries ({contacts.length})
        </button>
      </div>

      {/* Tab 1: Complaints Management */}
      {activeTab === 'complaints' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search reference, complainant name, email, or UTR..."
                className="w-full pl-9 pr-4 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-electric-500"
              >
                <option value="all">All Statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-electric-500"
              >
                <option value="all">All Categories</option>
                <option value="UPI Fraud">UPI Fraud</option>
                <option value="Online Financial Fraud">Online Financial Fraud</option>
                <option value="Phishing">Phishing</option>
                <option value="Social Media Fraud">Social Media Fraud</option>
                <option value="Identity Theft">Identity Theft</option>
              </select>
            </div>
          </div>

          {/* Complaints Table */}
          <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-800 text-slate-300 uppercase tracking-wider text-[11px] border-b border-navy-700">
                  <tr>
                    <th className="py-3 px-4">Ref ID</th>
                    <th className="py-3 px-4">Complainant</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Loss Amount</th>
                    <th className="py-3 px-4">Submitted Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Review Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-700/60 text-slate-300">
                  {filteredComplaints.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="py-8 text-center text-slate-400">
                        No complaints matching the specified filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredComplaints.map((c) => (
                      <tr key={c._id} className="hover:bg-navy-800/40 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-electric-400">
                          {c.complaintId}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-slate-200">
                            {c.personalDetails?.fullName}
                          </p>
                          <p className="text-[11px] text-slate-500">{c.personalDetails?.email}</p>
                        </td>
                        <td className="py-3 px-4 font-medium">{c.incidentCategory}</td>
                        <td className="py-3 px-4 font-semibold text-slate-200">
                          {c.financialLoss > 0
                            ? `₹${Number(c.financialLoss).toLocaleString('en-IN')}`
                            : '—'}
                        </td>
                        <td className="py-3 px-4 text-slate-400">
                          {new Date(c.createdAt).toLocaleDateString('en-IN')}
                        </td>
                        <td className="py-3 px-4">{getStatusBadge(c.status)}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => {
                              setSelectedComplaint(c);
                              setUpdateStatus(c.status);
                              setUpdateRemarks(c.adminRemarks || '');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-electric-400 border border-navy-700 font-semibold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" /> Inspect & Update
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Users Management */}
      {activeTab === 'users' && (
        <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-navy-700 flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Registered Citizen Accounts</h3>
            <span className="text-xs text-slate-400">{users.length} registered accounts</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-800 text-slate-300 uppercase tracking-wider text-[11px] border-b border-navy-700">
                <tr>
                  <th className="py-3 px-4">Full Name</th>
                  <th className="py-3 px-4">Email Address</th>
                  <th className="py-3 px-4">Mobile</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Registered Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-700/60 text-slate-300">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-navy-800/40">
                    <td className="py-3 px-4 font-semibold text-slate-200">{u.name}</td>
                    <td className="py-3 px-4">{u.email}</td>
                    <td className="py-3 px-4 text-slate-400">{u.mobile}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.role === 'admin'
                            ? 'bg-purple-900/50 text-purple-300 border border-purple-500/40'
                            : 'bg-navy-700 text-slate-300'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Awareness & Quiz Management */}
      {activeTab === 'awareness' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white">Cybercrime Awareness Guides</h3>
              <p className="text-xs text-slate-400">
                Create, edit, publish/unpublish guides and track views & bookmarks.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={awarenessCategoryFilter}
                onChange={(e) => setAwarenessCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-electric-500"
              >
                <option value="All">All Categories</option>
                <option value="Financial Security">Financial Security</option>
                <option value="Phishing & Scams">Phishing & Scams</option>
                <option value="Social Media Safety">Social Media Safety</option>
                <option value="Device & Password">Device & Password</option>
                <option value="Identity Protection">Identity Protection</option>
                <option value="Legal & Rights">Legal & Rights</option>
              </select>
              <button
                onClick={() => {
                  resetArticleForm();
                  setShowAddArticle(true);
                }}
                className="py-2 px-3.5 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 font-bold text-xs shadow-glow-cyan flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" /> Add New Guide
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {awarenessArticles
              .filter(
                (a) =>
                  awarenessCategoryFilter === 'All' || a.category === awarenessCategoryFilter
              )
              .map((article) => (
                <div
                  key={article._id}
                  className="glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-electric-400 uppercase tracking-wider">
                          {article.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            article.published !== false
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {article.published !== false ? 'Published' : 'Unpublished'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleTogglePublish(article)}
                          className="px-2 py-1 rounded-lg bg-navy-800 hover:bg-navy-700 text-[10px] font-semibold text-slate-200 border border-navy-700"
                        >
                          {article.published !== false ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          onClick={() => openEditArticle(article)}
                          className="p-1 text-slate-400 hover:text-electric-400 transition-colors"
                          title="Edit Article"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteArticle(article._id)}
                          className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete Article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{article.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2">{article.description}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-navy-700/60">
                    <span>Risk: {article.riskLevel || 'High'}</span>
                    <span>
                      Views: <strong className="text-slate-200">{article.views || 0}</strong> •
                      Bookmarks: <strong className="text-slate-200">{article.bookmarksCount || 0}</strong>
                    </span>
                  </div>
                </div>
              ))}
          </div>

          {/* Quiz Question Bank Management */}
          <div className="glass-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">
                  Quiz Question Bank ({quizQuestions.length})
                </h3>
                <p className="text-xs text-slate-400">
                  Manage interactive cybersecurity quiz questions.
                </p>
              </div>
              <button
                onClick={() => setShowAddQuiz(true)}
                className="py-2 px-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-electric-400 border border-electric-500/40 font-bold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Quiz Question
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {quizQuestions.map((q) => (
                <div
                  key={q._id}
                  className="p-3 rounded-xl bg-navy-900/70 border border-navy-700/70 flex items-start justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="text-[10px] font-bold text-electric-400">{q.category}</span>
                    <p className="text-slate-200 font-medium mt-0.5">{q.question}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteQuizQuestion(q._id)}
                    className="p-1 text-slate-400 hover:text-red-400 shrink-0"
                    title="Delete Question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add / Edit Article Modal */}
          {showAddArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm">
              <div className="bg-navy-800 border border-navy-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
                <h3 className="text-lg font-bold text-white">
                  {editingArticleId ? 'Edit Awareness Guide' : 'Publish New Awareness Guide'}
                </h3>
                <form onSubmit={handleSaveArticle} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Title *</label>
                    <input
                      type="text"
                      value={articleForm.title}
                      onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Category *</label>
                      <select
                        value={articleForm.category}
                        onChange={(e) =>
                          setArticleForm({ ...articleForm, category: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                      >
                        <option value="Financial Security">Financial Security</option>
                        <option value="Phishing & Scams">Phishing & Scams</option>
                        <option value="Social Media Safety">Social Media Safety</option>
                        <option value="Device & Password">Device & Password</option>
                        <option value="Identity Protection">Identity Protection</option>
                        <option value="Legal & Rights">Legal & Rights</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Risk Level</label>
                      <select
                        value={articleForm.riskLevel}
                        onChange={(e) =>
                          setArticleForm({ ...articleForm, riskLevel: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                      >
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Short Summary / Description *
                    </label>
                    <input
                      type="text"
                      value={articleForm.description}
                      onChange={(e) =>
                        setArticleForm({ ...articleForm, description: e.target.value })
                      }
                      required
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Full Content *</label>
                    <textarea
                      rows={4}
                      value={articleForm.content}
                      onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Illustrative Scenario
                    </label>
                    <textarea
                      rows={2}
                      value={articleForm.scenario}
                      onChange={(e) => setArticleForm({ ...articleForm, scenario: e.target.value })}
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Key Tips (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={articleForm.tips}
                      onChange={(e) => setArticleForm({ ...articleForm, tips: e.target.value })}
                      placeholder="Tip 1&#10;Tip 2"
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 focus:outline-none focus:border-electric-500"
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <label className="inline-flex items-center gap-1.5 text-slate-300">
                      <input
                        type="checkbox"
                        checked={articleForm.featured}
                        onChange={(e) =>
                          setArticleForm({ ...articleForm, featured: e.target.checked })
                        }
                      />
                      Featured Guide
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-slate-300">
                      <input
                        type="checkbox"
                        checked={articleForm.published}
                        onChange={(e) =>
                          setArticleForm({ ...articleForm, published: e.target.checked })
                        }
                      />
                      Published
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddArticle(false);
                        resetArticleForm();
                      }}
                      className="px-4 py-2 rounded-xl bg-navy-700 text-slate-300 hover:bg-navy-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-electric-500 text-navy-900 font-bold"
                    >
                      {editingArticleId ? 'Save Changes' : 'Publish Guide'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Add Quiz Question Modal */}
          {showAddQuiz && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm">
              <div className="bg-navy-800 border border-navy-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
                <h3 className="text-lg font-bold text-white">Add Quiz Question</h3>
                <form onSubmit={handleCreateQuizQuestion} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Question *</label>
                    <input
                      type="text"
                      value={quizForm.question}
                      onChange={(e) => setQuizForm({ ...quizForm, question: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Options (one per line, min 2) *
                    </label>
                    <textarea
                      rows={4}
                      value={quizForm.optionsText}
                      onChange={(e) => setQuizForm({ ...quizForm, optionsText: e.target.value })}
                      required
                      placeholder="Option A&#10;Option B&#10;Option C&#10;Option D"
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100"
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">
                        Correct Option Index (0-based)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={quizForm.correctIndex}
                        onChange={(e) => setQuizForm({ ...quizForm, correctIndex: e.target.value })}
                        className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Category</label>
                      <select
                        value={quizForm.category}
                        onChange={(e) => setQuizForm({ ...quizForm, category: e.target.value })}
                        className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100"
                      >
                        <option value="General">General</option>
                        <option value="Financial Security">Financial Security</option>
                        <option value="Phishing & Scams">Phishing & Scams</option>
                        <option value="Social Media Safety">Social Media Safety</option>
                        <option value="Device & Password">Device & Password</option>
                        <option value="Identity Protection">Identity Protection</option>
                        <option value="Legal & Rights">Legal & Rights</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Explanation *</label>
                    <textarea
                      rows={2}
                      value={quizForm.explanation}
                      onChange={(e) => setQuizForm({ ...quizForm, explanation: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-xl text-slate-100"
                    ></textarea>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddQuiz(false)}
                      className="px-4 py-2 rounded-xl bg-navy-700 text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-electric-500 text-navy-900 font-bold"
                    >
                      Save Question
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Inquiries */}
      {activeTab === 'contacts' && (
        <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-navy-700">
            <h3 className="text-base font-bold text-white">Citizen Inquiries</h3>
          </div>
          <div className="divide-y divide-navy-700 text-xs">
            {contacts.length === 0 ? (
              <p className="p-6 text-center text-slate-400">No contact messages received yet.</p>
            ) : (
              contacts.map((msg) => (
                <div key={msg._id} className="p-4 space-y-1 hover:bg-navy-800/40">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-200">
                      {msg.name} ({msg.email})
                    </p>
                    <span className="text-[10px] text-slate-400">
                      {new Date(msg.createdAt).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-electric-400 font-semibold">{msg.subject}</p>
                  <p className="text-slate-300 leading-relaxed">{msg.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Complaint Inspection & Status Update Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm">
          <div className="bg-navy-800 border border-navy-700 rounded-2xl max-w-2xl w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-navy-700">
              <div>
                <span className="text-xs text-slate-400">Complaint Inspection:</span>
                <h3 className="text-xl font-mono font-bold text-electric-400">
                  {selectedComplaint.complaintId}
                </h3>
              </div>
              <button
                onClick={() => setSelectedComplaint(null)}
                className="px-3 py-1.5 rounded-lg bg-navy-700 text-slate-300 hover:bg-navy-600 text-xs"
              >
                Close
              </button>
            </div>

            {modalSuccess && (
              <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{modalSuccess}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-slate-400">Complainant Name</p>
                <p className="font-bold text-slate-200">
                  {selectedComplaint.personalDetails?.fullName}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Complainant Contact</p>
                <p className="text-slate-200">
                  {selectedComplaint.personalDetails?.email} • {selectedComplaint.personalDetails?.mobile}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Incident Category</p>
                <p className="font-semibold text-slate-200">{selectedComplaint.incidentCategory}</p>
              </div>
              <div>
                <p className="text-slate-400">Financial Loss Claimed</p>
                <p className="font-semibold text-slate-200">
                  ₹{Number(selectedComplaint.financialLoss || 0).toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Transaction ID / UTR</p>
                <p className="font-mono text-slate-200">{selectedComplaint.transactionId || 'N/A'}</p>
              </div>
              <div>
                <p className="text-slate-400">Bank / Provider</p>
                <p className="text-slate-200">{selectedComplaint.bankName || 'N/A'}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-400 mb-1">Detailed Incident Description</p>
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-700 text-xs text-slate-300 max-h-32 overflow-y-auto">
                {selectedComplaint.description}
              </div>
            </div>

            {selectedComplaint.suspectDetails && (
              <div>
                <p className="text-xs text-slate-400 mb-1">Suspect Information Provided</p>
                <div className="p-2.5 rounded-xl bg-navy-900 border border-navy-700 text-xs text-slate-300 font-mono">
                  {selectedComplaint.suspectDetails}
                </div>
              </div>
            )}

            {/* Evidence Files */}
            {selectedComplaint.evidenceFiles && selectedComplaint.evidenceFiles.length > 0 && (
              <div>
                <p className="text-xs text-slate-400 mb-1.5">
                  Attached Evidence ({selectedComplaint.evidenceFiles.length})
                </p>
                <div className="space-y-1.5">
                  {selectedComplaint.evidenceFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-xl bg-navy-900 border border-navy-700 text-xs flex items-center justify-between"
                    >
                      <span className="truncate max-w-[280px] text-slate-300">
                        {file.originalName}
                      </span>
                      <a
                        href={file.path}
                        target="_blank"
                        rel="noreferrer"
                        className="text-electric-400 hover:underline flex items-center gap-1 text-[11px]"
                      >
                        Open Evidence <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status Update Form */}
            <form onSubmit={handleUpdateComplaintStatus} className="p-4 rounded-xl bg-navy-900/90 border border-navy-700 space-y-3 text-xs">
              <h4 className="font-bold text-white text-sm">Update Police Desk Status & Remarks</h4>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Workflow Status</label>
                <select
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-navy-800 border border-navy-700 rounded-xl text-slate-200 focus:outline-none focus:border-electric-500"
                >
                  <option value="Submitted">Submitted</option>
                  <option value="Under Review">Under Review</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Administrative / Investigation Remarks
                </label>
                <textarea
                  rows={3}
                  value={updateRemarks}
                  onChange={(e) => setUpdateRemarks(e.target.value)}
                  placeholder="e.g. Disputed UTR submitted to Nodal Bank officer; recipient wallet frozen under 1930 protocol."
                  className="w-full px-3 py-2 bg-navy-800 border border-navy-700 rounded-xl text-slate-200 focus:outline-none focus:border-electric-500"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="submit"
                  className="py-2 px-5 rounded-xl bg-electric-500 hover:bg-electric-400 text-navy-900 font-bold shadow-glow-cyan transition-all"
                >
                  Save Status & Remarks
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
