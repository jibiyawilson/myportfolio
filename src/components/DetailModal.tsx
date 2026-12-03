import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export interface DetailModalData {
  eyebrow: string;
  title: string;
  body: string;
}

interface DetailModalProps {
  data: DetailModalData | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ data, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!data) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      id="detail-modal"
      className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="bg-pure-white rounded-xl border border-champagne-gold max-w-lg w-full max-h-[88vh] overflow-y-auto p-5 sm:p-8 heavenly-shadow flex flex-col gap-4 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span id="modal-eyebrow" className="font-label text-label-sm text-secondary">
              {data.eyebrow}
            </span>
            <h3 id="modal-title" className="font-headline text-headline-sm text-primary mt-1 break-words">
              {data.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-cloud-white border border-outline-variant flex items-center justify-center text-primary hover:bg-sky-blue/40 shrink-0 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <p id="modal-body" className="font-body text-body-md text-on-surface-variant leading-relaxed">
          {data.body}
        </p>
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-heavenly rounded-full bg-primary text-on-primary px-6 py-2 font-body text-label-lg hover:bg-on-primary-container transition-colors"
          >
            {t.modalCloseBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
