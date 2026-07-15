import { type ReactNode } from 'react';
import { type LucideIcon } from 'lucide-react';

interface Props {
  icon?: LucideIcon;
  title: string;
  message?: string;
  tone?: 'success' | 'error' | 'warning' | 'info';
  action?: ReactNode;
  onClose?: () => void;
}

const toneStyles = {
  success: { bg: 'bg-success-500/10', border: 'border-success-500/30', icon: 'text-success-500' },
  error: { bg: 'bg-error-500/10', border: 'border-error-500/30', icon: 'text-error-500' },
  warning: { bg: 'bg-warning-500/10', border: 'border-warning-500/30', icon: 'text-warning-500' },
  info: { bg: 'bg-primary-500/10', border: 'border-primary-500/30', icon: 'text-primary-500' },
};

export default function Alert({ icon: Icon, title, message, tone = 'info', action, onClose }: Props) {
  const s = toneStyles[tone];
  return (
    <div className={`flex items-start gap-3 p-4 rounded-2xl border ${s.bg} ${s.border}`}>
      {Icon && <Icon className={`w-5 h-5 ${s.icon} shrink-0 mt-0.5`} />}
      <div className="flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {message && <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">{message}</p>}
      </div>
      {action}
      {onClose && (
        <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600 text-sm">✕</button>
      )}
    </div>
  );
}
