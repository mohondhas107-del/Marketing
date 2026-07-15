import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck, Mail, ArrowRight, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function VerifyEmail() {
  const [email] = useState('you@company.com');
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const handleResend = () => {
    if (seconds > 0) return;
    setResending(true);
    setTimeout(() => {
      setResending(false);
      setResent(true);
      setSeconds(45);
      setTimeout(() => setResent(false), 3000);
    }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative px-6 py-12 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="mesh-blob bg-primary-300/30" style={{ width: 420, height: 420, top: '5%', left: '-5%' }} />
        <div className="mesh-blob bg-accent-300/25" style={{ width: 360, height: 360, bottom: '0%', right: '-5%', animationDelay: '2s' }} />
      </div>

      {/* Logo */}
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
          <Mail className="w-5 h-5 text-white" />
        </div>
        <span className="font-display font-bold text-lg tracking-tight">OmniReply<span className="text-primary-500"> AI</span></span>
      </Link>

      <div className="w-full max-w-lg text-center">
        <div className="glass-card rounded-4xl p-10 sm:p-12 animate-scale-in">
          {/* Icon */}
          <div className="relative w-24 h-24 mx-auto mb-7">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 opacity-20 blur-xl animate-pulse-glow" />
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
              <MailCheck className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">Verify your email</h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed mb-2">
            We sent a verification link to
          </p>
          <p className="font-display font-semibold text-primary-600 dark:text-primary-400 text-lg mb-7 break-all">{email}</p>

          <div className="glass rounded-2xl p-5 text-left flex items-start gap-3.5 mb-7">
            <ShieldCheck className="w-5 h-5 text-success-500 shrink-0 mt-0.5" />
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Click the link in the email to activate your account. The link expires in 24 hours. If you don't see the email, check your spam or junk folder.
            </p>
          </div>

          {/* Resend */}
          <div className="mb-6">
            <button
              onClick={handleResend}
              disabled={seconds > 0 || resending}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-sm font-semibold hover:scale-105 active:scale-95 transition-all disabled:opacity-60 disabled:pointer-events-none"
            >
              {resending ? <><RefreshCw className="w-4 h-4 animate-spin" /> Sending…</>
                : resent ? <><CheckCircle2 className="w-4 h-4 text-success-500" /> Link sent!</>
                : seconds > 0 ? <><RefreshCw className="w-4 h-4" /> Resend in {seconds}s</>
                : <><RefreshCw className="w-4 h-4" /> Resend verification email</>}
            </button>
          </div>

          <div className="pt-6 border-t border-neutral-200/50 dark:border-neutral-800/50">
            <p className="text-sm text-neutral-500">
              Wrong email?{' '}
              <Link to="/register" className="text-primary-500 font-semibold hover:underline">Sign up again</Link>
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-neutral-500">
          <Link to="/login" className="hover:text-primary-500 transition-colors flex items-center gap-1.5">
            <ArrowRight className="w-4 h-4 rotate-180" /> Back to login
          </Link>
          <Link to="/help" className="hover:text-primary-500 transition-colors">Need help?</Link>
        </div>
      </div>
    </div>
  );
}
