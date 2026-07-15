import { type ReactNode } from 'react';

interface Props {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = {
  xs: 'w-7 h-7 text-xs',
  sm: 'w-9 h-9 text-sm',
  md: 'w-11 h-11 text-base',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
};

export default function Avatar({ src, alt = '', fallback = '?', size = 'md', className = '' }: Props) {
  return (
    <div className={`${sizes[size]} rounded-full overflow-hidden flex items-center justify-center font-bold shrink-0 ring-2 ring-white/50 dark:ring-white/10 ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary-400 to-accent-400 text-white flex items-center justify-center">
          {fallback.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  );
}

export function AvatarGroup({ children, max = 4 }: { children: ReactNode; max?: number }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className="flex -space-x-2">
      {items.slice(0, max).map((child, i) => (
        <div key={i} className="ring-2 ring-white dark:ring-neutral-900 rounded-full relative z-10" style={{ zIndex: items.length - i }}>
          {child}
        </div>
      ))}
      {items.length > max && (
        <div className="w-9 h-9 rounded-full glass flex items-center justify-center text-xs font-bold text-neutral-500 ring-2 ring-white dark:ring-neutral-900">
          +{items.length - max}
        </div>
      )}
    </div>
  );
}
