import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { STITCH_IMAGES } from '../data/churchData';

interface FooterProps {
  withCloudBackdrop?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ withCloudBackdrop = false }) => {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-pure-white via-cloud-white to-sky-blue/60 border-t border-champagne-gold/60 pt-12 sm:pt-14 pb-8 sm:pb-10">
      {withCloudBackdrop && (
        <>
          <div data-parallax-speed="0.06" className="absolute inset-0 pointer-events-none opacity-35">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <div
            data-parallax-speed="0.08"
            className="absolute top-4 left-4 sm:left-12 w-52 sm:w-72 h-24 sm:h-28 rounded-full bg-pure-white/75 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="-0.08"
            className="absolute bottom-4 right-4 sm:right-12 w-56 sm:w-80 h-24 sm:h-28 rounded-full bg-pure-white/75 blur-3xl animate-cloud-reverse pointer-events-none"
          />
        </>
      )}

      <div data-reveal="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-champagne-gold/50">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pure-white border border-champagne-gold flex items-center justify-center shadow-sm shrink-0">
                <svg
                  viewBox="0 0 36 36"
                  className="w-6 h-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M18 7v22M11 14h14" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="font-headline text-base sm:text-title-lg text-primary leading-snug">
                  {t.footerChurchName}
                </p>
                <p className="font-label text-label-sm text-secondary">{t.footerLocation}</p>
              </div>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant max-w-sm">
              {t.footerDesc}
            </p>
            <p className="font-headline text-label-lg text-primary pt-1">{t.footerTagline}</p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-primary">{t.footerQuickLinks}</h3>
            <div className="grid grid-cols-2 gap-2.5 font-body text-body-sm text-on-surface-variant">
              <Link to="/#home" className="hover:text-primary transition-colors">
                {t.navHome}
              </Link>
              <Link to="/leadership" className="hover:text-primary transition-colors">
                {t.navLeadership}
              </Link>
              <Link to="/#qurbana" className="hover:text-primary transition-colors">
                {t.navQurbana}
              </Link>
              <Link to="/#organizations" className="hover:text-primary transition-colors">
                {t.navOrgs}
              </Link>
              <Link to="/gallery" className="hover:text-primary transition-colors">
                {t.navGallery}
              </Link>
              <Link to="/#contact" className="hover:text-primary transition-colors">
                {t.navContact}
              </Link>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-primary">{t.footerConnectTitle}</h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {t.footerContactPlaceholder}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Link
                to="/#contact"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-pure-white border border-champagne-gold flex items-center justify-center text-primary hover:bg-sky-blue/40 hover:-translate-y-0.5 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">public</span>
              </Link>
              <Link
                to="/#contact"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-pure-white border border-champagne-gold flex items-center justify-center text-primary hover:bg-sky-blue/40 hover:-translate-y-0.5 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">play_circle</span>
              </Link>
              <Link
                to="/#contact"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-pure-white border border-champagne-gold flex items-center justify-center text-primary hover:bg-sky-blue/40 hover:-translate-y-0.5 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-on-surface-variant font-body text-label-sm">
          <span>{t.footerCopyright}</span>
          <span>{t.footerCraftNote}</span>
        </div>
      </div>
    </footer>
  );
};
