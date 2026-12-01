import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import type { ContactFormData, SiteContent, ValidationErrors } from '../types/portfolio';
import { isSafeHttpOrDataUrl, validateContactForm } from '../utils/portfolioLogic';

interface ContactSectionProps {
  brandName: string;
  contactSection: SiteContent['contactSection'];
  contactInfo: SiteContent['contactInfo'];
  preselectedSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  brandName,
  contactSection,
  contactInfo,
  preselectedSubject = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: preselectedSubject,
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  React.useEffect(() => {
    if (preselectedSubject) {
      setFormData((prev) => ({ ...prev, subject: preselectedSubject }));
      setSubmitted(false);
    }
  }, [preselectedSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.discordHandle);
      setCopiedDiscord(true);
      window.setTimeout(() => setCopiedDiscord(false), 2500);
    } catch {
      setCopiedDiscord(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateContactForm(formData);
    if (!check.valid) {
      setErrors(check.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
    formData.subject || 'NBMP — Demande d’accompagnement & automatisation IA',
  )}&body=${encodeURIComponent(
    formData.message
      ? `Bonjour ${brandName},\n\n${formData.message}\n\nCordialement,\n${formData.name} (${formData.email})`
      : '',
  )}`;

  const safeExternal = (url: string) => (isSafeHttpOrDataUrl(url) ? url : '#');

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
            {contactSection.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
            {contactSection.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            {contactSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: All 5 Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-5">
              <div>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mb-1">
                  {contactInfo.emailLabel}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-900 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 break-all"
                  >
                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>{contactInfo.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copier l'adresse e-mail"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-zinc-800">
                <p className="text-xs text-slate-500 dark:text-zinc-400 mb-1">
                  {contactInfo.discordLabel}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={safeExternal(contactInfo.discordUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="font-mono">{contactInfo.discordHandle}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDiscord}
                    aria-label="Copier l'identifiant Discord"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedDiscord ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-zinc-800">
                <p className="text-xs text-slate-500 dark:text-zinc-400 mb-1">
                  {contactInfo.locationLabel}
                </p>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-zinc-200">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>{contactInfo.locationText}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {contactInfo.platformsLabel}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={safeExternal(contactInfo.githubUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 rounded-xl transition-colors"
                  >
                    <span>{contactInfo.githubLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={safeExternal(contactInfo.linkedinUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 rounded-xl transition-colors"
                  >
                    <span>{contactInfo.linkedinLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={safeExternal(contactInfo.maltUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 rounded-xl transition-colors"
                  >
                    <span>{contactInfo.maltLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  {contactSection.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                  placeholder={contactSection.namePlaceholder}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-xl text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  {contactSection.emailInputLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                  placeholder={contactSection.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-xl text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
              >
                {contactSection.subjectLabel}
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData((d) => ({ ...d, subject: e.target.value }))}
                placeholder={contactSection.subjectPlaceholder}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-xl text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.subject && (
                <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
              >
                {contactSection.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData((d) => ({ ...d, message: e.target.value }))}
                placeholder={contactSection.messagePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-xl text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            {submitted && (
              <div
                role="status"
                className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 space-y-2"
              >
                <p className="font-semibold">Message validé pour {brandName}.</p>
                <p>
                  Expédiez-le directement via votre messagerie :{' '}
                  <a href={mailtoHref} className="underline font-semibold">
                    Ouvrir dans votre client mail
                  </a>
                  .
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{contactSection.submitLabel}</span>
              </button>

              <a
                href={mailtoHref}
                className="text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white underline"
              >
                {contactSection.directMailLabel}
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
