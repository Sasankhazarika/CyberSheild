import React from 'react';
import { CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import { evaluatePassword } from '../utils/passwordPolicy';

export const PasswordStrengthMeter = ({ password }) => {
  const { checks, strength, percent, isCommon } = evaluatePassword(password);

  const barColor =
    strength === 'Strong'
      ? 'bg-emerald-500'
      : strength === 'Medium'
      ? 'bg-amber-400'
      : 'bg-red-500';

  const labelColor =
    strength === 'Strong'
      ? 'text-emerald-400'
      : strength === 'Medium'
      ? 'text-amber-400'
      : 'text-red-400';

  const requirements = [
    { key: 'minLength', label: 'At least 12 characters' },
    { key: 'hasUpper', label: 'One uppercase letter (A-Z)' },
    { key: 'hasLower', label: 'One lowercase letter (a-z)' },
    { key: 'hasNumber', label: 'One number (0-9)' },
    { key: 'hasSpecial', label: 'One special character (!@#$...)' },
    { key: 'notCommon', label: 'Not a common or easily guessed password' },
  ];

  return (
    <div className="mt-2.5 p-3 rounded-xl bg-navy-900/90 border border-navy-700/80 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">Password Strength</span>
        <span className={`font-bold ${password ? labelColor : 'text-slate-500'}`}>
          {password ? strength : 'Enter password'}
        </span>
      </div>

      <div className="w-full h-1.5 bg-navy-800 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {isCommon && (
        <div className="flex items-center gap-1.5 text-[11px] text-red-400">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>Avoid common words or predictable patterns.</span>
        </div>
      )}

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
        {requirements.map((req) => {
          const ok = checks[req.key];
          return (
            <li
              key={req.key}
              className={`flex items-center gap-1.5 text-[11px] ${
                ok ? 'text-emerald-400' : 'text-slate-400'
              }`}
            >
              {ok ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Circle className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              )}
              <span>{req.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
