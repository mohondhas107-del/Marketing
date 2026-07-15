interface Props {
  value: number;
  max: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}

const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-3.5' };

export default function Progress({ value, max, color = 'bg-primary-500', size = 'md' }: Props) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className={`w-full ${heights[size]} bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden`}>
      <div
        className={`${color} ${heights[size]} rounded-full transition-all duration-700 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
