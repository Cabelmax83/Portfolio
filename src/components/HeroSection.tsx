import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, FileText, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenMediaManager: () => void;
  projectCount: number;
  demoCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenMediaManager,
  projectCount,
  demoCount,
}) => {
  return (
    <section
      id="accueil"
      className="relative pt-8 pb-12 md:pt-14 md:pb-16 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Toolbar: Dark Mode Switch & Demo Studio Access (keeps Top Bar clean) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/70 dark:border-zinc-800/70">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300">
            <span className="font-medium text-slate-900 dark:text-zinc-100">
              Première Générale · Spécialité NSI
            </span>
            <span aria-hidden="true">·</span>
            <span>Portfolio & Démonstrations</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMediaManager}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Gérer les démos</span>
            </button>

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
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">
                Maxence Cabellan — Développeur & Élève en NSI
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 dark:text-zinc-50 leading-[1.08] text-balance">
                Concevoir des interfaces rapides, rigoureuses et immersives.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                Élève de première passionné par l’informatique, je développe des applications web
                réactives avec React et Tailwind CSS, des visualisations 3D sous Three.js et des
                outils algorithmiques en Python.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('projets')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.98] cursor-pointer"
              >
                <span>Découvrir mes projets</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('cv')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-slate-800 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.98] cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Consulter mon CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Three.js Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-950 flex flex-col"
          >
            <Hero3DCanvas isDark={isDark} />
            <div className="px-4 py-2.5 border-t border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
              <span>Scène 3D interactive · Three.js PBR</span>
              <span>Glisser avec la souris ou le doigt</span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums">
              {projectCount}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              Projets documentés avec code & démos
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums">
              {demoCount}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              Démonstrations multimédias & interactives
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums">
              1re NSI
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              Spécialité Numérique & Sciences Informatiques
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums">
              100 %
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              Responsive mobile, tablette & navigation tactile
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
