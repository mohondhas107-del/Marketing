import { type ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: number;
  trendLabel?: string;
  color?: string;
  className?: string;
}

export default function StatCard({ title, value, icon, trend, trendLabel, color = 'text-primary-500', className = '' }: Props) {
  return (
    <div className={`glass-card rounded-3xl p-6 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-2xl ${color.replace('text-', 'bg-')}/10 flex items-center justify-center ${color}`}>
          {icon}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trend >= 0 ? 'text-success-500' : 'text-error-500'}`}>
            {trend >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="font-display text-2xl font-bold mb-1">{value}</div>
      <div className="text-sm text-neutral-500 dark:text-neutral-400">
        {title}
        {trendLabel && <span className="ml-1 text-xs">· {trendLabel}</span>}
      </div>
    </div>
  );
}
