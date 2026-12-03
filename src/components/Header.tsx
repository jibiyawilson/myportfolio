import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Header: React.FC = () => {
  const { lang, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isLeadership = location.pathname === '/leadership';
  const isGallery = location.pathname === '/gallery';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const desktopLinkClass = (active: boolean) =>
    active
      ? 'font-body text-[13.5px] 2xl:text-label-lg text-primary font-semibold border-b-2 border-antique-gold pb-0.5 transition-colors duration-state-change whitespace-nowrap'
      : 'font-body text-[13.5px] 2xl:text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap';

  const mobileLinkClass = (active: boolean) =>
    active
      ? 'px-3 py-2.5 rounded-md font-body text-label-lg text-primary bg-cloud-white hover:bg-sky-blue/40 transition-colors'
      : 'px-3 py-2.5 rounded-md font-body text-label-lg text-on-surface hover:bg-cloud-white transition-colors';

  return (
    <header className="sticky top-0 z-50 bg-pure-white/90 backdrop-blur-md border-b border-champagne-gold/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-2.5 sm:py-3">
          {/* Brand Emblem & Church Name */}
          <Link
            to="/#home"
            onClick={closeMobileMenu}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 xl:shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold rounded-md"
          >
            <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-cloud-white border border-champagne-gold flex items-center justify-center shadow-sm transition-transform duration-state-change group-hover:scale-105">
              <svg
                viewBox="0 0 36 36"
                className="w-5 h-5 sm:w-6 sm:h-6 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="18" cy="18" r="15" stroke="#C5A15B" strokeWidth="1.2" strokeDasharray="2 2" />
                <path d="M18 7v22M11 14h14" />
                <circle cx="18" cy="7" r="1.3" fill="#C5A15B" stroke="none" />
                <circle cx="18" cy="29" r="1.3" fill="#C5A15B" stroke="none" />
                <circle cx="11" cy="14" r="1.3" fill="#C5A15B" stroke="none" />
                <circle cx="25" cy="14" r="1.3" fill="#C5A15B" stroke="none" />
              </svg>
            </div>
            <div className="flex flex-col min-w-0">
              <span
                data-design-text-token="title-lg"
                className="font-headline text-[13px] sm:text-[15px] 2xl:text-title-lg font-semibold text-primary leading-snug xl:whitespace-nowrap"
              >
                {t.navBrandTitle}
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-label text-[11px] sm:text-label-sm text-secondary truncate"
              >
                {t.navBrandSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-4 2xl:gap-6">
            <Link to="/#home" className={desktopLinkClass(isHome)}>
              {t.navHome}
            </Link>
            <Link to="/leadership" className={desktopLinkClass(isLeadership)}>
              {t.navLeadership}
            </Link>
            <Link to="/#qurbana" className={desktopLinkClass(false)}>
              {t.navQurbana}
            </Link>
            <Link to="/#organizations" className={desktopLinkClass(false)}>
              {t.navOrgs}
            </Link>
            <Link to="/gallery" className={desktopLinkClass(isGallery)}>
              {t.navGallery}
            </Link>
            <Link to="/#contact" className={desktopLinkClass(false)}>
              {t.navContact}
            </Link>
          </nav>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-full bg-cloud-white border border-champagne-gold p-0.5 sm:p-1 shadow-sm"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                id="btn-lang-ml"
                onClick={() => setLanguage('ml')}
                className={`px-2 sm:px-3 py-1 rounded-full font-body text-[11px] sm:text-label-sm transition-colors duration-state-change ${
                  lang === 'ml'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:text-primary'
                }`}
              >
                മലയാളം
              </button>
              <button
                type="button"
                id="btn-lang-en"
                onClick={() => setLanguage('en')}
                className={`px-2 sm:px-3 py-1 rounded-full font-label text-[11px] sm:text-label-sm transition-colors duration-state-change ${
                  lang === 'en'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:text-primary'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pure-white text-primary border border-outline-variant hover:bg-tertiary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px] sm:text-[22px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen ? 'max-h-72 opacity-100 pb-4 pt-2 border-t border-outline-variant/60' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2">
            <Link to="/#home" onClick={closeMobileMenu} className={mobileLinkClass(isHome)}>
              {t.navHome}
            </Link>
            <Link to="/leadership" onClick={closeMobileMenu} className={mobileLinkClass(isLeadership)}>
              {t.navLeadership}
            </Link>
            <Link to="/#qurbana" onClick={closeMobileMenu} className={mobileLinkClass(false)}>
              {t.navQurbana}
            </Link>
            <Link to="/#organizations" onClick={closeMobileMenu} className={mobileLinkClass(false)}>
              {t.navOrgs}
            </Link>
            <Link to="/gallery" onClick={closeMobileMenu} className={mobileLinkClass(isGallery)}>
              {t.navGallery}
            </Link>
            <Link to="/#contact" onClick={closeMobileMenu} className={mobileLinkClass(false)}>
              {t.navContact}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};
