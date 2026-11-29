import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pb-20 md:pb-8 pt-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
        <div>
          <p className="font-medium text-slate-900 dark:text-zinc-100">
            {PROFILE_INFO.fullName} · {new Date().getFullYear()}
          </p>
          <p className="mt-0.5 text-xs">
            Portfolio NSI conçu avec React, TypeScript, Tailwind CSS et Three.js.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate('projets')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Projets
          </button>
          <button
            type="button"
            onClick={() => onNavigate('competences')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Compétences
          </button>
          <button
            type="button"
            onClick={() => onNavigate('cv')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            CV
          </button>
          <button
            type="button"
            onClick={() => onNavigate('accueil')}
            aria-label="Remonter en haut de la page"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Haut de page</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
