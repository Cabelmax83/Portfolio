import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Printer } from 'lucide-react';
import {
  CV_EDUCATION,
  CV_EXPERIENCES,
  CV_LANGUAGES_AND_STRENGTHS,
  PROFILE_INFO,
} from '../data/portfolioData';

export const CvSection: React.FC = () => {
  const [portraitError, setPortraitError] = useState(false);

  const handleDownloadTextCv = () => {
    const lines = [
      `${PROFILE_INFO.fullName} — ${PROFILE_INFO.role}`,
      `Email : ${PROFILE_INFO.email}`,
      `Localisation : ${PROFILE_INFO.location}`,
      '',
      '=== FORMATION ===',
      ...CV_EDUCATION.flatMap((e) => [
        `${e.period} | ${e.title} (${e.organization})`,
        ...e.details.map((d) => `  - ${d}`),
      ]),
      '',
      '=== EXPÉRIENCES & RÉALISATIONS ===',
      ...CV_EXPERIENCES.flatMap((e) => [
        `${e.period} | ${e.title} (${e.organization})`,
        ...e.details.map((d) => `  - ${d}`),
      ]),
      '',
      '=== LANGUES & ATOUTS ===',
      ...CV_LANGUAGES_AND_STRENGTHS.languages.map((l) => `- ${l.label} : ${l.level}`),
      ...CV_LANGUAGES_AND_STRENGTHS.strengths.map((s) => `- ${s}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_Maxence_Cabellan.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="cv" className="py-14 md:py-20 border-b border-slate-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
              03. Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              Parcours scolaire, réalisations et profil technique.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Imprimer / PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTextCv}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium text-slate-800 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Télécharger (.txt)</span>
            </button>
          </div>
        </div>

        {/* CV Main Editorial Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-6 sm:p-8 lg:p-10 space-y-10"
        >
          {/* Identity Summary Header */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 border-b border-slate-200 dark:border-zinc-800">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 shrink-0">
              {!portraitError ? (
                <img
                  src={PROFILE_INFO.portraitImage}
                  alt="Portrait de Maxence Cabellan"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-blue-600 dark:text-blue-400">
                  MC
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-zinc-50">
                {PROFILE_INFO.fullName}
              </h3>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {PROFILE_INFO.role}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                {PROFILE_INFO.email} · {PROFILE_INFO.location} · {PROFILE_INFO.availability}
              </p>
            </div>
          </div>

          {/* Formation & Expériences 2-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Formation */}
            <div className="space-y-6">
              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-zinc-50 pb-2 border-b border-slate-100 dark:border-zinc-800">
                Formation académique
              </h4>
              <div className="space-y-6">
                {CV_EDUCATION.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    <p className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      {entry.period}
                    </p>
                    <h5 className="font-semibold text-base text-slate-900 dark:text-zinc-100">
                      {entry.title}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {entry.organization}
                    </p>
                    <ul className="pt-1.5 space-y-1 text-sm text-slate-600 dark:text-zinc-300 list-disc pl-4">
                      {entry.details.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Expériences & Projets */}
            <div className="space-y-6">
              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-zinc-50 pb-2 border-b border-slate-100 dark:border-zinc-800">
                Expériences & Projets marquants
              </h4>
              <div className="space-y-6">
                {CV_EXPERIENCES.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    <p className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      {entry.period}
                    </p>
                    <h5 className="font-semibold text-base text-slate-900 dark:text-zinc-100">
                      {entry.title}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {entry.organization}
                    </p>
                    <ul className="pt-1.5 space-y-1 text-sm text-slate-600 dark:text-zinc-300 list-disc pl-4">
                      {entry.details.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Langues & Atouts */}
          <div className="pt-8 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-zinc-50 mb-3">
                Langues
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-300">
                {CV_LANGUAGES_AND_STRENGTHS.languages.map((lang) => (
                  <li key={lang.label}>
                    <span className="font-semibold text-slate-900 dark:text-zinc-100">
                      {lang.label}
                    </span>{' '}
                    — {lang.level}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-zinc-50 mb-3">
                Atouts & Savoir-être
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-zinc-300 list-disc pl-4">
                {CV_LANGUAGES_AND_STRENGTHS.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
