import { type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

export default function SectionCard({ children, className = '' }: Props) {
  return (
    <div className={`glass rounded-3xl p-6 ${className}`}>
      {children}
    </div>
  );
}
