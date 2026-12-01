import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Layers, Lock, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import type { SiteContent } from '../types/portfolio';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroSectionProps {
  hero: SiteContent['hero'];
  isDark: boolean;
  isAdmin: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenAdminStudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  hero,
  isDark,
  isAdmin,
  onToggleTheme,
  onNavigate,
  onOpenAdminStudio,
}) => {
  return (
    <section
      id="accueil"
      className="relative pt-6 pb-12 md:pt-10 md:pb-16 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Toolbar: Profile Tagline + Owner-Only Admin Trigger + Dark Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-slate-200/80 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-300">
            <span className="font-medium text-slate-900 dark:text-zinc-100">
              {hero.roleBadge}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdminStudio}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Studio Admin</span>
                <Lock className="w-3 h-3 opacity-75" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Passer au mode clair' : 'Passer au mode sombre'}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  <span>Mode clair</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                  <span>Mode sombre</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">
              {hero.eyebrow}
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-slate-900 dark:text-zinc-50 leading-[1.1] text-balance">
              {hero.headline}
            </h1>

            <p className="mt-4 text-sm sm:text-base font-medium text-slate-700 dark:text-zinc-200">
              {hero.subtitle}
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-xl">
              {hero.pitch}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.98] cursor-pointer"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-slate-800 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.98] cursor-pointer"
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>{hero.secondaryCtaLabel}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Contained Interactive 3D Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <Hero3DCanvas
              isDark={isDark}
              canvasLabel={hero.canvasLabel}
              canvasHint={hero.canvasHint}
            />
          </motion.div>
        </div>

        {/* Full-Width 4-Column Social Proof Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {hero.proofStats.map((stat, idx) => (
            <div key={`${stat.value}-${idx}`}>
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
