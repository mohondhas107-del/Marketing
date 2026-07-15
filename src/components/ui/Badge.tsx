import { type ReactNode } from 'react';

type Tone = 'primary' | 'success' | 'warning' | 'error' | 'neutral';

const tones: Record<Tone, string> = {
  primary: 'bg-primary-500/10 text-primary-600 dark:text-primary-400 border-primary-500/20',
  success: 'bg-success-500/10 text-success-600 dark:text-success-400 border-success-500/20',
  warning: 'bg-warning-500/10 text-warning-600 dark:text-warning-400 border-warning-500/20',
  error: 'bg-error-500/10 text-error-600 dark:text-error-400 border-error-500/20',
  neutral: 'bg-neutral-500/10 text-neutral-600 dark:text-neutral-400 border-neutral-500/20',
};

export default function Badge({ tone = 'neutral', children, className = '' }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
