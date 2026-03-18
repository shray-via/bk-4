import clsx from 'clsx';

export default function CategoryPill({ label, active }) {
  return (
    <span
      className={clsx(
        'min-h-[44px] rounded-full px-4 py-3 text-sm font-semibold tracking-[0.18em]',
        active
          ? 'bg-cream-50 text-ink-950'
          : 'bg-white/5 text-cream-200 ring-1 ring-white/10'
      )}
    >
      {label}
    </span>
  );
}
