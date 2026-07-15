interface Props {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  size?: 'sm' | 'md';
}

const trackSizes = { sm: 'w-9 h-5', md: 'w-12 h-7' };
const thumbSizes = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5' };
const translateX = { sm: 'translate-x-4', md: 'translate-x-5' };

export default function Toggle({ checked, onChange, label, size = 'md' }: Props) {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative ${trackSizes[size]} rounded-full transition-colors ${checked ? 'bg-primary-600' : 'bg-neutral-300 dark:bg-neutral-700'}`}
      >
        <span
          className={`absolute top-1/2 -translate-y-1/2 left-1 ${thumbSizes[size]} rounded-full bg-white shadow-md transition-transform ${checked ? translateX[size] : ''}`}
        />
      </button>
      {label && <span className="text-sm text-neutral-700 dark:text-neutral-300">{label}</span>}
    </label>
  );
}
