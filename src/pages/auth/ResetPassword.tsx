import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Check, ArrowRight, Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../../components/layouts/AuthLayout';
import { Input } from '../../components/ui/Form';
import Button from '../../components/ui/Button';

const requirements = [
  { label: 'At least 8 characters', test: (v: string) => v.length >= 8 },
  { label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { label: 'One number', test: (v: string) => /\d/.test(v) },
  { label: 'One special character', test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [done, setDone] = useState(false);

  const match = confirm.length > 0 && password === confirm;
  const allMet = requirements.every((r) => r.test(password));
  const strength = requirements.filter((r) => r.test(password)).length;

  if (done) {
    return (
      <AuthLayout title="Set new password" subtitle="Enter your new password below.">
        <div className="glass-card rounded-3xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-success-500/15 flex items-center justify-center mx-auto mb-5">
            <Check className="w-8 h-8 text-success-500" />
          </div>
          <h3 className="font-display text-xl font-bold mb-2">Password updated</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
            Your password has been changed successfully. You can now sign in with your new password.
          </p>
          <Link to="/login">
            <Button className="w-full" size="lg">Continue to sign in <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Set new password" subtitle="Enter your new password below.">
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); if (allMet && match) setDone(true); }}>
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">New password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-11 pr-11 py-3 rounded-xl glass text-sm text-neutral-800 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
            />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600" aria-label="Toggle visibility">
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {password.length > 0 && (
          <div className="glass rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-300 ${strength <= 1 ? 'bg-error-500 w-1/4' : strength === 2 ? 'bg-warning-500 w-2/4' : strength === 3 ? 'bg-accent-500 w-3/4' : 'bg-success-500 w-full'}`} />
              </div>
              <span className="text-xs font-medium text-neutral-500">{['Weak', 'Weak', 'Fair', 'Good', 'Strong'][strength]}</span>
            </div>
            <ul className="space-y-1.5">
              {requirements.map((r) => {
                const met = r.test(password);
                return (
                  <li key={r.label} className="flex items-center gap-2 text-xs">
                    <Check className={`w-3.5 h-3.5 ${met ? 'text-success-500' : 'text-neutral-300 dark:text-neutral-600'}`} />
                    <span className={met ? 'text-neutral-700 dark:text-neutral-300' : 'text-neutral-400'}>{r.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Confirm password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type={showConfirm ? 'text' : 'password'}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              className={`w-full pl-11 pr-11 py-3 rounded-xl glass text-sm text-neutral-800 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all ${confirm.length > 0 && !match ? 'ring-2 ring-error-500/50' : ''}`}
            />
            <button type="button" onClick={() => setShowConfirm((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600" aria-label="Toggle visibility">
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {confirm.length > 0 && !match && <p className="mt-1 text-xs text-error-500">Passwords do not match</p>}
          {confirm.length > 0 && match && <p className="mt-1 text-xs text-success-500 flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Passwords match</p>}
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={!allMet || !match}>
          Reset password <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-500">
        Remember your password? <Link to="/login" className="text-primary-500 font-semibold hover:underline">Back to sign in</Link>
      </p>
    </AuthLayout>
  );
}
