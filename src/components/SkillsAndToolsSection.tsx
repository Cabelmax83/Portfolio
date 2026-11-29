import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Database, GitBranch, Layers, Terminal } from 'lucide-react';
import { DEV_TOOLS, SKILLS_LIST } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const SKILL_ICONS = [Code2, Layers, Cpu, Database, Terminal, GitBranch];

export const SkillsAndToolsSection: React.FC = () => {
  return (
    <section
      id="competences"
      className="py-14 md:py-20 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part 1: Compétences Techniques */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
              02. Compétences Techniques
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              Maîtrise technique du web moderne et de l’algorithmique NSI.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Des bases solides en informatique fondamentale combinées aux standards actuels de
              l’écosystème React, TypeScript et graphisme 3D temps réel.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS_LIST.map((skill, idx) => {
              const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <div className="h-full p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="text-xs text-slate-500 dark:text-zinc-400">
                            {skill.domain}
                          </span>
                          <Icon
                            className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-zinc-50">
                          {skill.name}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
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
        </div>

        {/* Part 2: Outils de Développement Favoris */}
        <div className="pt-10 border-t border-slate-200 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1.5">
                Environnement de Travail
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
                Mes outils de développement favoris.
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md">
              Une chaîne d’outils optimisée pour la rapidité d’exécution, la qualité du code et la
              fluidité visuelle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {DEV_TOOLS.map((tool, idx) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="p-5 rounded-2xl bg-slate-100/70 dark:bg-zinc-900/70 border border-slate-200 dark:border-zinc-800 hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-colors"
              >
                <p className="text-xs text-slate-500 dark:text-zinc-400">{tool.role}</p>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-zinc-50 mt-1">
                  {tool.name}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                  {tool.reason}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
