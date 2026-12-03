import React, { useEffect, useState } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Lightbox } from '../components/Lightbox';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_IMAGES, STITCH_IMAGES } from '../data/churchData';

export const GalleryPage: React.FC = () => {
  const { t } = useLanguage();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'ഫോട്ടോ ഗാലറി | Bethlehem St. Martha Mariyam Syrian Church, Thalakode';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട് — ഫോട്ടോ ഗാലറി. Photo Gallery of Bethlehem St. Martha Mariyam Syrian Church, Thalakode.'
      );
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-pure-white">
      <Header />

      <main className="flex-1">
        {/* HEAVENLY GALLERY HEADER */}
        <section id="gallery" className="relative overflow-hidden bg-cloud-white pt-14 pb-20">
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={STITCH_IMAGES.heavenlyCloudsHero}
              alt=""
              className="w-full h-full object-cover opacity-85"
            />
            <img
              src={STITCH_IMAGES.cloudOverlayPng}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-pure-white/75 via-sky-blue/30 to-pure-white" />
            <div className="absolute inset-0 sunlight-glow animate-sun-pulse" />
          </div>
          <div className="absolute top-6 left-10 w-64 h-28 rounded-full bg-pure-white/85 blur-2xl animate-cloud-slow pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-72 h-32 rounded-full bg-pure-white/85 blur-2xl animate-cloud-reverse pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">
            <span className="font-body text-label-md text-secondary">{t.galleryEyebrow}</span>
            <h1 className="font-editorial text-display-md-mobile lg:text-display-md text-primary text-balance">
              {t.galleryHeading}
            </h1>
            <div className="flex items-center gap-3 w-40" aria-hidden="true">
              <div className="h-px flex-1 bg-antique-gold/60" />
              <span className="w-2 h-2 rotate-45 bg-antique-gold" />
              <div className="h-px flex-1 bg-antique-gold/60" />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-none" aria-hidden="true">
            <svg
              viewBox="0 0 1440 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-12"
              preserveAspectRatio="none"
            >
              <path
                d="M0 70V38C150 12 310 14 470 36C630 58 790 16 960 22C1130 28 1290 52 1440 30V70H0Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* CLEAN MASONRY PHOTO GALLERY (CLOUDY HEAVENLY BACKDROP) */}
        <section className="relative overflow-hidden py-12 lg:py-16 bg-gradient-to-b from-pure-white via-cloud-white to-pure-white">
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-12 left-4 w-72 h-32 rounded-full bg-sky-blue/30 blur-3xl animate-cloud-slow pointer-events-none" />
          <div className="absolute bottom-12 right-4 w-80 h-32 rounded-full bg-sky-blue/30 blur-3xl animate-cloud-reverse pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div id="gallery-grid" className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_IMAGES.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightboxSrc(src)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxSrc(src);
                    }
                  }}
                  className="break-inside-avoid group relative rounded-lg overflow-hidden bg-pure-white border border-champagne-gold/60 heavenly-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold"
                >
                  <img
                    src={src}
                    alt={`Bethlehem St. Martha Mariyam Syrian Church, Thalakode gallery ${idx + 1}`}
                    className="w-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </div>
  );
};
