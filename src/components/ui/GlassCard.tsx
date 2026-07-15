import { type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = '', hover = true }: Props) {
  return (
    <div className={`${hover ? 'glass-card' : 'glass'} rounded-3xl ${className}`}>
      {children}
    </div>
  );
}
