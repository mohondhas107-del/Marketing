import { type ReactNode } from 'react';

interface Tab {
  label: string;
  value: string;
  icon?: ReactNode;
}

interface Props {
  tabs: Tab[];
  active: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function Tabs({ tabs, active, onChange, className = '' }: Props) {
  return (
    <div className={`inline-flex items-center gap-1 glass rounded-2xl p-1.5 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            active === tab.value
              ? 'bg-primary-600 text-white shadow-glow'
              : 'text-neutral-600 dark:text-neutral-300 hover:bg-primary-500/10'
          }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
