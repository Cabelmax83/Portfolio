import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { SiteContent } from '../types/portfolio';

interface TestimonialsSectionProps {
  testimonialsSection: SiteContent['testimonialsSection'];
  testimonials: SiteContent['testimonials'];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonialsSection,
  testimonials,
}) => {
  return (
    <section
      id="temoignages"
      className="py-16 md:py-24 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
            {testimonialsSection.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
            {testimonialsSection.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            {testimonialsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id || idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-zinc-400">{item.context}</span>
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                    {item.timeSaved}
                  </span>
                </div>

                <div className="space-y-3 text-sm leading-relaxed">
                  <p className="text-slate-500 dark:text-zinc-400">{item.before}</p>

                  <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{testimonialsSection.transitionLabel}</span>
                  </div>

                  <p className="font-medium text-slate-900 dark:text-zinc-100">{item.after}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-zinc-800">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-zinc-50">
                  {item.author}
                </p>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
