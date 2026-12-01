import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Download, Layers, Printer, Sparkles, Terminal } from 'lucide-react';
import type { SiteContent } from '../types/portfolio';
import { TiltCard } from './TiltCard';

const SKILL_ICONS = [Terminal, Code2, Cpu, Layers];

interface AboutSectionProps {
  about: SiteContent['about'];
  heroRole: string;
  heroPitch: string;
  contactEmail: string;
  discordHandle: string;
  cvEducation: SiteContent['cvEducation'];
  cvExperiences: SiteContent['cvExperiences'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  about,
  heroRole,
  heroPitch,
  contactEmail,
  discordHandle,
  cvEducation,
  cvExperiences,
}) => {
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    setPortraitError(false);
  }, [about.profile.portraitImage]);

  const handleDownloadTextCv = () => {
    const lines = [
      `CV — ${about.profile.fullName} ([NEXUS] Business Management Program — NBMP)`,
      heroRole,
      `Email : ${contactEmail}`,
      `Discord : ${discordHandle}`,
      '',
      '=== SYNTHÈSE & PRINCIPES NBMP ===',
      heroPitch,
      ...about.values.map((v) => `- ${v.title} : ${v.description}`),
      '',
      '=== COMPÉTENCES NBMP ===',
      ...about.skills.map((s) => `- ${s.name} (${s.domain}) : ${s.context}`),
      '',
      '=== FORMATION ===',
      ...cvEducation.flatMap((e) => [
        `${e.period} | ${e.title} (${e.organization})`,
        ...e.details.map((d) => `  - ${d}`),
      ]),
      '',
      '=== EXPÉRIENCES & PROJETS MARQUANTS ===',
      ...cvExperiences.flatMap((e) => [
        `${e.period} | ${e.title} (${e.organization})`,
        ...e.details.map((d) => `  - ${d}`),
      ]),
      '',
      '=== LANGUES, ATOUTS & OBJECTIFS ===',
      '- Langues : Français (langue maternelle), Anglais (B2 — documentation technique)',
      '- Atouts : Curiosité technique, autonomie d’apprentissage, rigueur algorithmique, esprit d’équipe, vitesse d’exécution (n8n, Python, IA)',
      '- Objectifs : Double diplôme (Bac américain ⇒ double diplôme) · MPSI → Polytechnique (l’X) · Intersection Code × IA × Automatisation',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_NBMP_Maxence_Cabellan.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="apropos" className="py-16 md:py-24 border-b border-slate-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Intro + Profile Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              {about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              {about.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
              {about.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {about.values.map((val, idx) => (
                <div
                  key={`${val.title}-${idx}`}
                  className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                >
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-zinc-50">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Profile Card + Quick CV Export */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 shrink-0">
                {!portraitError && about.profile.portraitImage ? (
                  <img
                    src={about.profile.portraitImage}
                    alt={`Portrait de ${about.profile.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-blue-600 dark:text-blue-400">
                    MC
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-zinc-50">
                  {about.profile.fullName}
                </h3>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                  {about.profile.cardSubtitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                  {about.profile.cardTagline}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 space-y-2 text-xs text-slate-600 dark:text-zinc-300">
              <p>
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  {about.profile.formationLabel}
                </span>{' '}
                {about.profile.formationValue}
              </p>
              <p>
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  {about.profile.approachLabel}
                </span>{' '}
                {about.profile.approachValue}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center gap-2.5 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{about.profile.printCvLabel}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadTextCv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium text-slate-700 dark:text-zinc-200 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{about.profile.downloadCvLabel}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {about.skills.map((skill, idx) => {
            const Icon = SKILL_ICONS[idx % SKILL_ICONS.length] || Sparkles;
            return (
              <motion.div
                key={skill.id || idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <TiltCard maxTilt={4} className="h-full">
                  <div className="h-full p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs text-slate-500 dark:text-zinc-400">
                          {skill.domain}
                        </span>
                        <Icon
                          className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-zinc-50">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                        {skill.context}
                      </p>
                    </div>

                    <p className="pt-3 border-t border-slate-100 dark:border-zinc-800 text-xs font-mono text-slate-500 dark:text-zinc-400">
                      {skill.highlights.join(' · ')}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Dev Tools Strip */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {about.devTools.map((tool, idx) => (
            <div
              key={tool.id || idx}
              className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800"
            >
              <p className="text-xs text-slate-500 dark:text-zinc-400">{tool.role}</p>
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
                {tool.name}
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tool.reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
