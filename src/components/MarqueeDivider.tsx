import React from 'react';

interface MarqueeDividerProps {
  items: string[];
}

export const MarqueeDivider: React.FC<MarqueeDividerProps> = ({ items }) => {
  if (!items || items.length === 0) return null;
  const track = [...items, ...items];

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
