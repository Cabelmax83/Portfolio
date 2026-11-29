import React from 'react';

const ITEMS = [
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Python & NSI',
  'Three.js & WebGL',
  'Algorithmique des graphes',
  'Design Responsive',
  'Gestes Tactiles',
  'Référencement SEO',
];

export const MarqueeDivider: React.FC = () => {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center gap-8">
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-600 dark:text-zinc-300 whitespace-nowrap">
              {label}
            </span>
            <span className="text-slate-300 dark:text-zinc-700" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
