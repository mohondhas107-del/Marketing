interface Props {
  current: number;
  total: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ current, total, onPageChange }: Props) {
  if (total <= 1) return null;
  const pages: number[] = [];
  const start = Math.max(1, current - 2);
  const end = Math.min(total, start + 4);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex items-center gap-1.5">
      <button
        onClick={() => onPageChange(current - 1)}
        disabled={current === 1}
        className="w-9 h-9 rounded-lg glass text-sm font-medium disabled:opacity-40 hover:scale-105 transition-transform"
      >
        ←
      </button>
      {start > 1 && <span className="text-neutral-400 px-1">…</span>}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
            p === current ? 'bg-primary-600 text-white shadow-glow' : 'glass hover:scale-105'
          }`}
        >
          {p}
        </button>
      ))}
      {end < total && <span className="text-neutral-400 px-1">…</span>}
      <button
        onClick={() => onPageChange(current + 1)}
        disabled={current === total}
        className="w-9 h-9 rounded-lg glass text-sm font-medium disabled:opacity-40 hover:scale-105 transition-transform"
      >
        →
      </button>
    </div>
  );
}
