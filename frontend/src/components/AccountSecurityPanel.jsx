import React, { useState, useEffect } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Bell,
  Activity,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';
import { evaluatePassword } from '../utils/passwordPolicy';

export const AccountSecurityPanel = () => {
  const { updateSessionToken } = useAuth();
  const [security, setSecurity] = useState({
    lastLoginAt: null,
    lastLoginIp: '',
    loginHistory: [],
    securityNotifications: [],
  });
  const [loadingSecurity, setLoadingSecurity] = useState(true);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [changing, setChanging] = useState(false);
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');

  const passwordEval = evaluatePassword(newPassword);
  const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword;

  const fetchSecurity = async () => {
    try {
      setLoadingSecurity(true);
      const res = await api.get('/api/auth/security');
      if (res.data.success && res.data.security) {
        setSecurity(res.data.security);
      }
    } catch (err) {
      console.error('Failed to load account security overview:', err);
    } finally {
      setLoadingSecurity(false);
    }
  };

  useEffect(() => {
    fetchSecurity();
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess('');

    if (!currentPassword) {
      setPwError('Please enter your current password');
      return;
    }
    if (!passwordEval.allPassed) {
      setPwError('New password does not meet all strong password requirements');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match');
      return;
    }

    try {
      setChanging(true);
      const res = await api.post('/api/auth/change-password', {
        currentPassword,
        newPassword,
        confirmPassword,
      });

      if (res.data.success) {
        if (res.data.token) {
          updateSessionToken(res.data.token);
        }
        setPwSuccess(res.data.message || 'Password updated successfully.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        fetchSecurity();
      }
    } catch (err) {
      setPwError(
        err.response?.data?.message ||
          err.response?.data?.errors?.[0]?.msg ||
          'Failed to update password'
      );
    } finally {
      setChanging(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Change Password Card */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-navy-700/80">
          <div className="w-9 h-9 rounded-xl bg-electric-500/10 text-electric-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Account Security & Password</h3>
            <p className="text-xs text-slate-400">
              Changing your password signs out all other active sessions.
            </p>
          </div>
        </div>

        {pwError && (
          <div className="p-3 rounded-xl bg-red-950/70 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{pwError}</span>
          </div>
        )}

        {pwSuccess && (
          <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{pwSuccess}</span>
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Current Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                required
                autoComplete="current-password"
                className="w-full pl-10 pr-10 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
              >
                {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 12 characters"
                required
                autoComplete="new-password"
                className="w-full pl-10 pr-10 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
              >
                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {newPassword.length > 0 && <PasswordStrengthMeter password={newPassword} />}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Confirm New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                required
                autoComplete="new-password"
                className="w-full pl-10 pr-10 py-2 bg-navy-900 border border-navy-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-electric-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
              >
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {confirmPassword.length > 0 && (
              <p
                className={`mt-1.5 text-[11px] flex items-center gap-1.5 ${
                  passwordsMatch ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {passwordsMatch ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Passwords match</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Passwords do not match</span>
                  </>
                )}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={changing || !currentPassword || !passwordEval.allPassed || !passwordsMatch}
            className="w-full py-2.5 px-4 rounded-xl font-bold bg-electric-500 hover:bg-electric-400 text-navy-900 text-xs sm:text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {changing ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Recent Login Activity & Security Notifications */}
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-navy-700/80">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Recent Login Activity & Alerts</h3>
            <p className="text-xs text-slate-400">
              {security.lastLoginAt
                ? `Last sign-in: ${new Date(security.lastLoginAt).toLocaleString('en-IN')}`
                : 'Monitoring your account sessions'}
            </p>
          </div>
        </div>

        {loadingSecurity ? (
          <div className="py-8 text-center text-xs text-slate-400">Loading security activity...</div>
        ) : (
          <>
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5 text-electric-400" /> Security Notifications
              </h4>
              {security.securityNotifications.length === 0 ? (
                <p className="text-xs text-slate-500">No security alerts recorded yet.</p>
              ) : (
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {security.securityNotifications.slice(0, 5).map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl border text-xs ${
                        item.type === 'warning'
                          ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
                          : item.type === 'success'
                          ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                          : 'bg-navy-900/70 border-navy-700 text-slate-300'
                      }`}
                    >
                      <p>{item.message}</p>
                      <p className="text-[10px] opacity-70 mt-0.5">
                        {new Date(item.createdAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Recent Sign-In Attempts
              </h4>
              {security.loginHistory.length === 0 ? (
                <p className="text-xs text-slate-500">No recent sign-in activity recorded.</p>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {security.loginHistory.slice(0, 5).map((entry, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-lg bg-navy-900/70 border border-navy-700/70 text-[11px]"
                    >
                      <div>
                        <span
                          className={`font-semibold ${
                            entry.status === 'success' ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {entry.status === 'success' ? 'Successful Sign-In' : 'Failed Attempt'}
                        </span>
                        <p className="text-slate-400 text-[10px]">
                          IP: {entry.ip || 'unknown'}
                        </p>
                      </div>
                      <span className="text-slate-400 text-[10px]">
                        {new Date(entry.timestamp).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
