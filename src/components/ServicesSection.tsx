import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import type { SiteContent } from '../types/portfolio';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  services: SiteContent['services'];
  onSelectPackage: (packageName: string, price: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectPackage,
}) => {
  return (
    <section
      id="services"
      className="py-16 md:py-24 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
            {services.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
            {services.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            {services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id || idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: idx * 0.05 }}
              className="h-full"
            >
              <TiltCard maxTilt={3.5} className="h-full">
                <article
                  className={`h-full p-6 sm:p-7 rounded-2xl flex flex-col justify-between gap-6 transition-shadow duration-200 hover:shadow-lg dark:hover:shadow-black/30 ${
                    pkg.highlighted
                      ? 'bg-white dark:bg-zinc-900 border-2 border-blue-600 dark:border-blue-500'
                      : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p
                        className={`text-xs font-medium ${
                          pkg.highlighted
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-500 dark:text-zinc-400'
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                          {pkg.name}
                        </h3>
                        <span className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums whitespace-nowrap">
                          {pkg.price}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-slate-800 dark:text-zinc-200 leading-relaxed pt-3 border-t border-slate-100 dark:border-zinc-800">
                      {pkg.content}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {pkg.deliverables.map((item, dIdx) => (
                        <li
                          key={`${item}-${dIdx}`}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300"
                        >
                          <Check
                            className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name, pkg.price)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] ${
                      pkg.highlighted
                        ? 'text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
                        : 'text-slate-900 dark:text-zinc-100 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
