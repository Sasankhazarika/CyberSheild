import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  Shield,
  FileText,
  Search,
  Bot,
  User,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileDown,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  RefreshCw,
  Eye,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { AccountSecurityPanel } from '../components/AccountSecurityPanel';

export const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileMobile, setProfileMobile] = useState(user?.mobile || '');
  const [profileSuccess, setProfileSuccess] = useState('');

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/complaints');
      if (res.data.success) {
        setComplaints(res.data.complaints);
      }
    } catch (err) {
      console.error('Failed to load user complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const totalSubmitted = complaints.length;
  const pendingCount = complaints.filter((c) => c.status === 'Submitted').length;
  const underReviewCount = complaints.filter((c) => c.status === 'Under Review').length;
  const inProgressCount = complaints.filter((c) => c.status === 'In Progress').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  const totalFinancialLoss = complaints.reduce(
    (sum, c) => sum + (Number(c.financialLoss) || 0),
    0
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Submitted':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            Submitted
          </span>
        );
      case 'Under Review':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30">
            Under Review
          </span>
        );
      case 'In Progress':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/30">
            In Progress
          </span>
        );
      case 'Resolved':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            Resolved
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-700 text-slate-300">
            {status}
          </span>
        );
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/api/auth/profile', {
        name: profileName,
        mobile: profileMobile,
      });
      if (res.data.success) {
        updateUser(res.data.user);
        setProfileSuccess('Profile updated successfully!');
        setTimeout(() => setProfileSuccess(''), 3000);
        setEditProfileOpen(false);
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-navy-700">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome, {user?.name}
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-electric-500/20 text-electric-400 border border-electric-500/30">
              Verified Citizen
            </span>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Manage your submitted incident reports, follow case progress, and access AI assistance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/report-complaint"
            className="px-4 py-2.5 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 shadow-glow-cyan text-xs sm:text-sm flex items-center gap-1.5 transition-all"
          >
            <ShieldAlert className="w-4 h-4" /> Submit New Complaint
          </Link>
          <button
            onClick={() => setEditProfileOpen(!editProfileOpen)}
            className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 flex items-center gap-1.5"
          >
            <User className="w-4 h-4 text-electric-400" /> Manage Profile
          </button>
        </div>
      </div>

      {profileSuccess && (
        <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{profileSuccess}</span>
        </div>
      )}

      {/* Edit Profile Modal / Drawer */}
      {editProfileOpen && (
        <div className="glass-panel rounded-2xl p-6 border-electric-500/30">
          <h3 className="text-base font-bold text-white mb-3">Update Personal Details</h3>
          <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-electric-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Mobile Number
              </label>
              <input
                type="text"
                value={profileMobile}
                onChange={(e) => setProfileMobile(e.target.value)}
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-electric-500"
                required
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="py-2 px-4 rounded-lg bg-electric-500 text-navy-900 font-bold text-xs hover:bg-electric-400 transition-colors"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditProfileOpen(false)}
                className="py-2 px-3 rounded-lg bg-navy-700 text-slate-300 text-xs hover:bg-navy-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-electric-500">
          <p className="text-xs text-slate-400 font-medium">Total Complaints</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{totalSubmitted}</p>
          <p className="text-[10px] text-slate-500 mt-1">Submitted in portal</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-amber-500">
          <p className="text-xs text-slate-400 font-medium">Pending Review</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 mt-1">{pendingCount}</p>
          <p className="text-[10px] text-slate-500 mt-1">Awaiting review</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-blue-500">
          <p className="text-xs text-slate-400 font-medium">Under Review</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-blue-400 mt-1">
            {underReviewCount + inProgressCount}
          </p>
          <p className="text-[10px] text-slate-500 mt-1">Active analysis</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-emerald-500">
          <p className="text-xs text-slate-400 font-medium">Resolved Cases</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">{resolvedCount}</p>
          <p className="text-[10px] text-slate-500 mt-1">Action completed</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-purple-500 col-span-2 sm:col-span-1">
          <p className="text-xs text-slate-400 font-medium">Reported Losses</p>
          <p className="text-xl sm:text-2xl font-extrabold text-purple-300 mt-1">
            ₹{totalFinancialLoss.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-slate-500 mt-1">Cumulative fraud loss</p>
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/report-complaint"
          className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-electric-500/10 text-electric-400 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">File Complaint</h4>
            <p className="text-xs text-slate-400">Report unauthorized transactions or threats</p>
          </div>
        </Link>

        <Link
          to="/track"
          className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Track by Reference ID</h4>
            <p className="text-xs text-slate-400">Check current police desk timeline</p>
          </div>
        </Link>

        <Link
          to="/draft-generator"
          className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
            <FileDown className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">AI FIR Draft Generator</h4>
            <p className="text-xs text-slate-400">Create legal letters for police cells</p>
          </div>
        </Link>
      </div>

      {/* Complaint History Table */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-navy-700/80 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Your Submitted Complaints</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click on any row to view its timeline, administrative remarks, and evidence attachments.
            </p>
          </div>
          <button
            onClick={fetchComplaints}
            className="p-2 rounded-lg bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 transition-colors"
            title="Refresh Complaints"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-400 text-sm">
            <div className="w-8 h-8 border-2 border-electric-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            Loading case files...
          </div>
        ) : complaints.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <Shield className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="text-base font-semibold text-slate-300">No Complaints Submitted Yet</p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              If you have experienced online financial fraud, identity misuse, or cyber harassment,
              submit your complaint now to get automated drafting assistance.
            </p>
            <Link
              to="/report-complaint"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric-500 text-navy-900 font-bold text-xs mt-2"
            >
              <ShieldAlert className="w-4 h-4" /> Submit First Complaint
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-800/80 text-slate-300 uppercase tracking-wider text-[11px] border-b border-navy-700">
                <tr>
                  <th className="py-3 px-4">Reference ID</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Incident Date</th>
                  <th className="py-3 px-4">Loss Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-700/60 text-slate-300">
                {complaints.map((c) => (
                  <tr key={c._id} className="hover:bg-navy-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-electric-400">
                      {c.complaintId}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-200">
                      {c.incidentCategory}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(c.incidentDate).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-200">
                      {c.financialLoss > 0
                        ? `₹${Number(c.financialLoss).toLocaleString('en-IN')}`
                        : '—'}
                    </td>
                    <td className="py-3.5 px-4">{getStatusBadge(c.status)}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedComplaint(c)}
                        className="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 hover:border-electric-500/40 font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-electric-400" /> View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Account Security Dashboard */}
      <AccountSecurityPanel />

      {/* Selected Complaint Detail Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm">
          <div className="bg-navy-800 border border-navy-700 rounded-2xl max-w-2xl w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-navy-700">
              <div>
                <span className="text-xs text-slate-400">Complaint Reference:</span>
                <h3 className="text-xl font-mono font-bold text-electric-400">
                  {selectedComplaint.complaintId}
                </h3>
              </div>
              <div>{getStatusBadge(selectedComplaint.status)}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-slate-400">Incident Category</p>
                <p className="font-semibold text-slate-200 mt-0.5">
                  {selectedComplaint.incidentCategory}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Incident Date & Time</p>
                <p className="font-semibold text-slate-200 mt-0.5">
                  {new Date(selectedComplaint.incidentDate).toLocaleDateString('en-IN')}{' '}
                  {selectedComplaint.incidentTime}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Financial Loss</p>
                <p className="font-semibold text-slate-200 mt-0.5">
                  {selectedComplaint.financialLoss > 0
                    ? `₹${Number(selectedComplaint.financialLoss).toLocaleString('en-IN')}`
                    : 'None Reported'}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Transaction ID / UTR</p>
                <p className="font-mono text-slate-200 mt-0.5">
                  {selectedComplaint.transactionId || 'N/A'}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-400 mb-1">Incident Description</p>
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-700/80 text-xs text-slate-300 leading-relaxed max-h-36 overflow-y-auto">
                {selectedComplaint.description}
              </div>
            </div>

            {selectedComplaint.adminRemarks && (
              <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 space-y-1">
                <p className="font-bold flex items-center gap-1.5 text-blue-300">
                  <CheckCircle2 className="w-4 h-4" /> Administrative Remarks
                </p>
                <p>{selectedComplaint.adminRemarks}</p>
              </div>
            )}

            {/* Evidence files */}
            {selectedComplaint.evidenceFiles && selectedComplaint.evidenceFiles.length > 0 && (
              <div>
                <p className="text-xs text-slate-400 mb-2">
                  Uploaded Evidence ({selectedComplaint.evidenceFiles.length})
                </p>
                <div className="space-y-2">
                  {selectedComplaint.evidenceFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-300 truncate max-w-[280px]">
                        {file.originalName}
                      </span>
                      <a
                        href={file.path}
                        target="_blank"
                        rel="noreferrer"
                        className="text-electric-400 hover:underline flex items-center gap-1 text-[11px]"
                      >
                        Download / View <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status History Timeline */}
            <div>
              <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                Status History Timeline
              </p>
              <div className="space-y-3 relative pl-4 border-l border-navy-700 text-xs">
                {selectedComplaint.statusHistory?.map((hist, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-electric-400"></span>
                    <p className="font-bold text-slate-200">
                      {hist.status}{' '}
                      <span className="text-[10px] text-slate-400 font-normal">
                        • {new Date(hist.updatedAt).toLocaleString('en-IN')}
                      </span>
                    </p>
                    <p className="text-slate-400 mt-0.5">{hist.remarks}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-navy-700 flex justify-end">
              <button
                onClick={() => setSelectedComplaint(null)}
                className="px-5 py-2 rounded-xl bg-navy-700 hover:bg-navy-600 text-slate-200 text-xs font-semibold"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
