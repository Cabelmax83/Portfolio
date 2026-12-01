import React, { useState } from 'react';
import { Image as ImageIcon, Upload } from 'lucide-react';
import { compressImageToDataUrl } from '../../utils/siteContentService';

export const AdminSectionCard: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => (
  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4">
    <div>
      <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-zinc-50">
        {title}
      </h3>
      {subtitle && (
        <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{subtitle}</p>
      )}
    </div>
    {children}
  </div>
);

export const AdminInput: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ label, value, onChange, placeholder, type = 'text' }) => (
  <label className="block space-y-1">
    <span className="block text-xs font-medium text-slate-700 dark:text-zinc-300">{label}</span>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 min-h-[40px] text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
    />
  </label>
);

export const AdminTextarea: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}> = ({ label, value, onChange, rows = 3, placeholder }) => (
  <label className="block space-y-1">
    <span className="block text-xs font-medium text-slate-700 dark:text-zinc-300">{label}</span>
    <textarea
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
    />
  </label>
);

export const AdminImageEditor: React.FC<{
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
}> = ({ label, value, onChange }) => {
  const [compressing, setCompressing] = useState(false);
  const [err, setErr] = useState('');

  const handleFile = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErr('Sélectionnez un fichier image (JPG, PNG, WebP).');
      return;
    }
    setErr('');
    setCompressing(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onChange(dataUrl);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Erreur lors du traitement de l’image.');
    } finally {
      setCompressing(false);
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium text-slate-700 dark:text-zinc-300">{label}</span>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="w-24 h-16 rounded-lg overflow-hidden border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 shrink-0 flex items-center justify-center">
          {value ? (
            <img
              src={value}
              alt={label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-slate-400" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... ou /src/assets/images/..."
            aria-label={label}
            className="w-full px-3 py-2 min-h-[40px] text-xs font-mono bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 rounded-lg cursor-pointer">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{compressing ? 'Compression...' : 'Importer depuis mon appareil'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => void handleFile(e.target.files?.[0] || null)}
                className="sr-only"
              />
            </label>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="px-2.5 py-1.5 text-xs text-slate-500 hover:text-rose-600 dark:text-zinc-400 dark:hover:text-rose-400 cursor-pointer"
              >
                Effacer
              </button>
            )}
          </div>
          {err && <p className="text-xs text-rose-600 dark:text-rose-400">{err}</p>}
        </div>
      </div>
    </div>
  );
};
