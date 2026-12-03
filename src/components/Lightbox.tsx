import React, { useEffect } from 'react';

interface LightboxProps {
  src: string | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ src, onClose }) => {
  useEffect(() => {
    if (!src) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      id="gallery-lightbox"
      className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-pure-white rounded-xl p-3 border border-champagne-gold heavenly-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-pure-white/95 border border-champagne-gold flex items-center justify-center text-primary shadow-sm hover:bg-cloud-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <img
          id="lightbox-img"
          src={src}
          alt="Bethlehem St. Martha Mariyam Syrian Church, Thalakode gallery photograph"
          className="w-full max-h-[82vh] object-contain rounded-lg bg-cloud-white"
        />
      </div>
    </div>
  );
};
