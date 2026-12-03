import React, { useEffect } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeavenlyClouds } from '../components/HeavenlyClouds';
import { useLanguage } from '../context/LanguageContext';
import { LEADERSHIP_MEMBERS, STITCH_IMAGES } from '../data/churchData';
import { useScrollParallax } from '../hooks/useScrollParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const LeadershipPage: React.FC = () => {
  const { t } = useLanguage();

  useScrollParallax('leadership');
  useScrollReveal('leadership');

  useEffect(() => {
    document.title = 'ആത്മീയ നേതൃത്വം | Bethlehem St. Martha Mariyam Syrian Church, Thalakode';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട് — ആത്മീയ നേതൃത്വം. Spiritual Leadership of Bethlehem St. Martha Mariyam Syrian Church, Thalakode.'
      );
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-pure-white overflow-x-clip">
      <Header />

      <main className="flex-1">
        {/* HEAVENLY LEADERSHIP HEADER */}
        <section id="leadership" className="relative overflow-hidden bg-cloud-white pt-12 sm:pt-14 pb-16 sm:pb-20">
          <div className="absolute inset-0 pointer-events-none">
            <div data-parallax-speed="0.16" className="w-full h-full">
              <img
                src={STITCH_IMAGES.heavenlyCloudsHero}
                alt=""
                className="w-full h-full object-cover opacity-85 scale-110"
              />
            </div>
            <div data-parallax-speed="0.1" className="absolute inset-0">
              <img
                src={STITCH_IMAGES.cloudOverlayPng}
                alt=""
                className="w-full h-full object-cover opacity-35 mix-blend-screen scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-pure-white/75 via-sky-blue/30 to-pure-white" />
            <div className="absolute inset-0 sunlight-glow animate-sun-pulse" />
          </div>
          <HeavenlyClouds variant="header" />
          <div
            data-parallax-speed="-0.06"
            className="absolute top-6 left-4 sm:left-10 w-48 sm:w-64 h-24 sm:h-28 rounded-full bg-pure-white/85 blur-2xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.06"
            className="absolute bottom-10 right-4 sm:right-10 w-52 sm:w-72 h-24 sm:h-32 rounded-full bg-pure-white/85 blur-2xl animate-cloud-reverse pointer-events-none"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4 animate-hero-enter">
            <span className="font-body text-label-md text-secondary">{t.leadershipEyebrow}</span>
            <h1 className="font-editorial text-display-md-mobile sm:text-[34px] sm:leading-[44px] lg:text-display-md text-primary text-balance">
              {t.leadershipHeading}
            </h1>
            <div className="flex items-center gap-3 w-40" aria-hidden="true">
              <div className="h-px flex-1 bg-antique-gold/60" />
              <span className="w-2.5 h-2.5 rotate-45 bg-antique-gold animate-cross-glow" />
              <div className="h-px flex-1 bg-antique-gold/60" />
            </div>
            <p className="font-body text-base sm:text-body-lg text-on-surface-variant max-w-2xl text-pretty">
              {t.leadershipSub}
            </p>
          </div>

          <div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-none" aria-hidden="true">
            <svg
              viewBox="0 0 1440 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-10 sm:h-12"
              preserveAspectRatio="none"
            >
              <path
                d="M0 70V38C150 12 310 14 470 36C630 58 790 16 960 22C1130 28 1290 52 1440 30V70H0Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* LEADERSHIP PROFILE CARDS (CLOUDY HEAVENLY BACKDROP) */}
        <section className="relative overflow-hidden py-12 sm:py-14 lg:py-20 bg-gradient-to-b from-pure-white via-cloud-white to-pure-white">
          <div data-parallax-speed="0.08" className="absolute inset-0 pointer-events-none opacity-30">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.07"
            className="absolute top-12 left-4 w-52 sm:w-72 h-24 sm:h-32 rounded-full bg-sky-blue/30 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.07"
            className="absolute bottom-12 right-4 w-56 sm:w-80 h-24 sm:h-32 rounded-full bg-sky-blue/30 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
              {LEADERSHIP_MEMBERS.map((member, idx) => (
                <article
                  key={member.id}
                  data-reveal="up"
                  data-reveal-delay={String(idx * 100)}
                  data-component-id="card-elevated"
                  data-component-type="card"
                  data-component-variant="elevated"
                  className="heavenly-card h-full flex flex-col gap-4 rounded-lg bg-pure-white border border-champagne-gold/70 p-5 sm:p-6 heavenly-shadow"
                >
                  <div className="rounded-md bg-cloud-white border border-outline-variant/60 aspect-square flex flex-col items-center justify-center text-tertiary gap-2">
                    <span className="material-symbols-outlined text-[44px]">{member.icon}</span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {t.photoPlaceholderLabel}
                    </span>
                  </div>
                  <header className="flex flex-col gap-1">
                    <span data-design-text-token="label-md" className="font-body text-label-md text-secondary">
                      {t[member.roleKey]}
                    </span>
                    <h2 data-design-text-token="title-md" className="font-headline text-title-md text-primary">
                      {t[member.nameKey]}
                    </h2>
                  </header>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">
                    {t[member.descKey]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
