import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import churchHeroImg from '../Images/Chrurch.jpg';
import { DetailModal, DetailModalData } from '../components/DetailModal';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeavenlyClouds } from '../components/HeavenlyClouds';
import { useLanguage } from '../context/LanguageContext';
import {
  DEFAULT_SCHEDULES,
  EVENTS,
  ORGANIZATIONS,
  STITCH_IMAGES,
  ScheduleItem,
} from '../data/churchData';
import { useScrollParallax } from '../hooks/useScrollParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

function loadSavedSchedules(): ScheduleItem[] {
  try {
    const saved = localStorage.getItem('bethlehem_schedules');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length === DEFAULT_SCHEDULES.length) {
        return parsed as ScheduleItem[];
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SCHEDULES.map((item) => ({ ...item }));
}

function saveSchedulesToStorage(schedules: ScheduleItem[]): void {
  try {
    localStorage.setItem('bethlehem_schedules', JSON.stringify(schedules));
  } catch {
    // ignore storage errors
  }
}

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [schedules, setSchedules] = useState<ScheduleItem[]>(loadSavedSchedules);
  const [editorOpen, setEditorOpen] = useState(false);
  const [draftTimes, setDraftTimes] = useState<string[]>([]);
  const [modalData, setModalData] = useState<DetailModalData | null>(null);

  useScrollParallax('home');
  useScrollReveal('home');

  useEffect(() => {
    document.title =
      'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട് | Bethlehem St. Martha Mariyam Syrian Church, Thalakode';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട്, കേരളം — വിശ്വാസത്തിലും സ്നേഹത്തിലും കൂട്ടായ്മയിലും ഒരുമിച്ച്. Official website of Bethlehem St. Martha Mariyam Syrian Church, Thalakode, Kerala.'
      );
    }
  }, []);

  const syncDraftFromSchedules = (items: ScheduleItem[]) => {
    setDraftTimes(items.map((item) => (lang === 'ml' ? item.mlTime : item.enTime)));
  };

  useEffect(() => {
    if (editorOpen) {
      syncDraftFromSchedules(schedules);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleToggleEditor = () => {
    if (!editorOpen) {
      syncDraftFromSchedules(schedules);
      setEditorOpen(true);
    } else {
      setEditorOpen(false);
    }
  };

  const handleSaveSchedules = () => {
    const updated = schedules.map((item, idx) => ({
      ...item,
      mlTime: lang === 'ml' ? (draftTimes[idx] ?? item.mlTime) : item.mlTime,
      enTime: lang === 'en' ? (draftTimes[idx] ?? item.enTime) : item.enTime,
    }));
    setSchedules(updated);
    saveSchedulesToStorage(updated);
    setEditorOpen(false);
  };

  const handleResetSchedules = () => {
    const reset = DEFAULT_SCHEDULES.map((item) => ({ ...item }));
    setSchedules(reset);
    saveSchedulesToStorage(reset);
    syncDraftFromSchedules(reset);
  };

  const openOrgModal = (id: string) => {
    const org = ORGANIZATIONS.find((o) => o.id === id);
    if (!org) return;
    setModalData({
      eyebrow: lang === 'ml' ? 'ഇടവക സംഘടന' : 'Parish Organization',
      title: lang === 'ml' ? org.mlTitle : org.enTitle,
      body: lang === 'ml' ? org.mlFull : org.enFull,
    });
  };

  const openEventModal = (id: string) => {
    const ev = EVENTS.find((e) => e.id === id);
    if (!ev) return;
    setModalData({
      eyebrow: lang === 'ml' ? ev.dateMl : ev.dateEn,
      title: lang === 'ml' ? ev.mlTitle : ev.enTitle,
      body: lang === 'ml' ? ev.mlFull : ev.enFull,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-pure-white overflow-x-clip">
      <Header />

      <main className="flex-1">
        {/* 2. HERO LANDING: FULL-BLEED CHURCH IMAGE ACROSS PAGE WITH HEAVENLY PARALLAX CLOUDS */}
        <section
          id="home"
          className="relative overflow-hidden bg-cloud-white min-h-[82svh] sm:min-h-[84vh] flex flex-col justify-between items-center pt-6 sm:pt-10 pb-20 sm:pb-24 px-4"
        >
          {/* Full-Width Edge-to-Edge Church Photograph & Parallax Heavenly Cloud Atmosphere */}
          <div className="absolute inset-0 pointer-events-none">
            <div data-parallax-speed="0.18" className="w-full h-full">
              <img
                src={churchHeroImg}
                alt="Bethlehem St. Martha Mariyam Syrian Church, Thalakode"
                className="w-full h-full object-cover object-[center_18%] sm:object-[center_14%] scale-105"
              />
            </div>
            <div data-parallax-speed="0.1" className="absolute inset-0">
              <img
                src={STITCH_IMAGES.cloudOverlayPng}
                alt=""
                className="w-full h-full object-cover opacity-35 mix-blend-screen scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-pure-white/45 via-transparent to-pure-white/95" />
            <div className="absolute inset-0 sunlight-glow animate-sun-pulse opacity-85" />
          </div>

          <HeavenlyClouds variant="hero" />

          {/* Drifting Soft Cloud Formations framing the Church Sky */}
          <div
            data-parallax-speed="-0.07"
            className="absolute top-6 left-2 sm:left-6 w-48 sm:w-72 h-24 sm:h-32 rounded-full bg-pure-white/65 blur-2xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.09"
            className="absolute top-16 right-2 sm:right-8 w-52 sm:w-80 h-24 sm:h-36 rounded-full bg-pure-white/70 blur-2xl animate-cloud-reverse pointer-events-none"
          />
          <div
            data-parallax-speed="-0.12"
            className="absolute bottom-14 left-1/4 sm:left-1/3 w-64 sm:w-96 h-24 sm:h-32 rounded-full bg-pure-white/85 blur-2xl animate-cloud-slow pointer-events-none"
          />

          {/* Top Subtle Sacred Cross Badge */}
          <div className="relative z-10 inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-pure-white/90 backdrop-blur-sm border border-champagne-gold px-3.5 sm:px-4 py-1.5 shadow-sm max-w-full animate-hero-enter">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-antique-gold shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 3v18M6 9h12" />
            </svg>
            <span
              data-design-text-token="label-md"
              className="font-body text-xs sm:text-label-md text-secondary truncate"
            >
              {t.heroBadge}
            </span>
          </div>

          {/* Open Sanctuary View Area (keeps church architecture & cross unobstructed) */}
          <div className="flex-1 min-h-[260px] sm:min-h-[360px]" aria-hidden="true" />

          {/* Bottom Scroll Cue */}
          <a
            href="#hero-details"
            className="relative z-10 inline-flex flex-col items-center gap-1 rounded-full bg-pure-white/85 backdrop-blur-sm border border-champagne-gold/70 px-5 py-2 shadow-sm text-primary hover:text-secondary hover:bg-pure-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold animate-float-gentle animate-hero-enter-delay-2"
          >
            <span className="font-body text-xs sm:text-label-sm text-secondary text-center">
              {t.scrollCue}
            </span>
            <span className="material-symbols-outlined text-[22px]">keyboard_arrow_down</span>
          </a>

          {/* Soft Cloud Formation Bottom Edge */}
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-none" aria-hidden="true">
            <svg
              viewBox="0 0 1440 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-12 sm:h-16 md:h-20"
              preserveAspectRatio="none"
            >
              <path
                d="M0 100V56C95 28 210 22 330 46C450 70 570 20 710 24C850 28 960 72 1105 52C1250 32 1355 18 1440 38V100H0Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* 3. RISING CHURCH DETAILS & TITLE (REVEALS ON SCROLL) */}
        <section
          id="hero-details"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-pure-white via-cloud-white/70 to-pure-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.1" className="absolute inset-0 pointer-events-none opacity-25">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.06"
            className="absolute -top-10 right-4 sm:right-10 w-56 sm:w-72 h-24 sm:h-32 rounded-full bg-sky-blue/30 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.06"
            className="absolute bottom-4 left-4 sm:left-10 w-52 sm:w-64 h-24 sm:h-28 rounded-full bg-sky-blue/25 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-5 sm:gap-6">
            <h1
              data-reveal="up"
              data-design-text-token="display-md"
              className="font-editorial text-display-md-mobile sm:text-[34px] sm:leading-[44px] lg:text-display-md text-primary text-balance"
            >
              {t.heroTitle}
            </h1>

            <p
              data-reveal="up"
              data-reveal-delay="90"
              data-design-text-token="headline-sm"
              className="font-headline text-lg sm:text-headline-sm text-tertiary"
            >
              {t.heroLocation}
            </p>

            {/* Delicate Golden Divider */}
            <div
              data-reveal="scale"
              data-reveal-delay="150"
              className="flex items-center gap-3 w-40 sm:w-48"
              aria-hidden="true"
            >
              <div className="h-px flex-1 bg-antique-gold/60" />
              <span className="w-2.5 h-2.5 rotate-45 bg-antique-gold animate-cross-glow" />
              <div className="h-px flex-1 bg-antique-gold/60" />
            </div>

            <p
              data-reveal="up"
              data-reveal-delay="210"
              data-design-text-token="body-lg"
              className="font-body text-base sm:text-body-lg text-on-surface max-w-prose text-pretty"
            >
              {t.heroTagline}
            </p>

            <div
              data-reveal="up"
              data-reveal-delay="280"
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto"
            >
              <a
                href="#welcome"
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="btn-heavenly w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 sm:px-7 py-3 sm:py-3.5 shadow-sm transition-all duration-state-change ease-state-change hover:bg-on-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2"
              >
                <span data-design-text-token="label-lg" className="font-body text-label-lg">
                  {t.heroBtnDiscover}
                </span>
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  arrow_downward
                </span>
              </a>

              <a
                href="#contact"
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-pure-white text-primary border border-champagne-gold px-6 sm:px-7 py-3 sm:py-3.5 shadow-sm transition-all duration-state-change ease-state-change hover:bg-cloud-white hover:border-antique-gold hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2"
              >
                <span data-design-text-token="label-lg" className="font-body text-label-lg">
                  {t.heroBtnContact}
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 4. WELCOME SECTION (HEAVENLY CLOUD VEIL) */}
        <section
          id="welcome"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-cloud-white via-sky-blue/25 to-pure-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.09" className="absolute inset-0 pointer-events-none opacity-30">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.08"
            className="absolute top-12 left-4 sm:left-8 w-56 sm:w-80 h-28 sm:h-36 rounded-full bg-pure-white/75 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.08"
            className="absolute bottom-12 right-4 sm:right-12 w-52 sm:w-72 h-24 sm:h-32 rounded-full bg-sky-blue/30 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          {/* Soft Cloud Top Edge */}
          <div
            className="absolute top-0 left-0 right-0 pointer-events-none leading-none rotate-180"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-8 sm:h-10"
              preserveAspectRatio="none"
            >
              <path
                d="M0 60V30C180 8 360 44 540 28C720 12 900 46 1080 26C1260 6 1380 24 1440 34V60H0Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
              <div data-reveal="left" className="lg:col-span-5">
                <div className="heavenly-card rounded-xl bg-pure-white p-2 sm:p-2.5 border border-champagne-gold/70 heavenly-shadow">
                  <img
                    src={STITCH_IMAGES.sacredAltarLight}
                    alt="Sacred cross and altar candles bathed in gentle morning light"
                    className="w-full aspect-[4/3] object-cover rounded-lg"
                  />
                </div>
              </div>

              <div data-reveal="right" data-reveal-delay="100" className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
                <span data-design-text-token="label-md" className="font-body text-label-md text-secondary">
                  {t.welcomeEyebrow}
                </span>
                <h2
                  data-design-text-token="headline-lg"
                  className="font-editorial text-headline-lg-mobile sm:text-[30px] sm:leading-[40px] lg:text-headline-lg text-primary text-balance"
                >
                  {t.welcomeHeading}
                </h2>

                <div className="flex items-center gap-3 w-36" aria-hidden="true">
                  <div className="h-0.5 flex-1 bg-antique-gold" />
                  <span className="material-symbols-outlined text-[16px] text-antique-gold">stat_0</span>
                  <div className="h-0.5 flex-1 bg-champagne-gold" />
                </div>

                <p
                  data-design-text-token="body-lg"
                  className="font-body text-base sm:text-body-lg text-on-surface leading-relaxed text-pretty"
                >
                  {t.welcomePara1}
                </p>

                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty"
                >
                  {t.welcomePara2}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div
                    data-reveal="up"
                    data-reveal-delay="160"
                    className="heavenly-card flex items-start gap-3 p-4 rounded-lg bg-pure-white border border-outline-variant/70 heavenly-shadow"
                  >
                    <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5 shrink-0">
                      volunteer_activism
                    </span>
                    <div>
                      <h3 className="font-headline text-title-md text-primary">{t.welcomeCard1Title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">{t.welcomeCard1Desc}</p>
                    </div>
                  </div>
                  <div
                    data-reveal="up"
                    data-reveal-delay="260"
                    className="heavenly-card flex items-start gap-3 p-4 rounded-lg bg-pure-white border border-outline-variant/70 heavenly-shadow"
                  >
                    <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5 shrink-0">
                      auto_awesome
                    </span>
                    <div>
                      <h3 className="font-headline text-title-md text-primary">{t.welcomeCard2Title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">{t.welcomeCard2Desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ABOUT OUR CHURCH (EDITORIAL TIMELINE & HERITAGE) */}
        <section
          id="about"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-pure-white via-cloud-white/60 to-pure-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.08" className="absolute inset-0 pointer-events-none opacity-25">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <div className="absolute inset-0 sunlight-glow animate-sun-pulse pointer-events-none opacity-70" />
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.07"
            className="absolute top-10 left-0 w-56 sm:w-72 h-28 sm:h-32 rounded-full bg-sky-blue/25 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.07"
            className="absolute bottom-10 right-0 w-56 sm:w-80 h-28 sm:h-32 rounded-full bg-sky-blue/25 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal="up"
              className="max-w-3xl mx-auto text-center flex flex-col items-center gap-3 mb-10 sm:mb-14"
            >
              <span className="font-body text-label-md text-secondary">{t.aboutEyebrow}</span>
              <h2 className="font-editorial text-headline-lg-mobile sm:text-[30px] sm:leading-[40px] lg:text-headline-lg text-primary text-balance">
                {t.aboutHeading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{t.aboutIntro}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
              <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l-2 border-champagne-gold flex flex-col gap-6 sm:gap-8">
                <article
                  data-reveal="up"
                  data-reveal-delay="0"
                  className="heavenly-card relative bg-cloud-white rounded-lg p-5 sm:p-6 border border-outline-variant/80 heavenly-shadow"
                >
                  <span
                    className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-antique-gold ring-4 ring-pure-white animate-cross-glow"
                    aria-hidden="true"
                  />
                  <span className="inline-block font-label text-label-sm text-secondary mb-1">
                    {t.timeline1Tag}
                  </span>
                  <h3 className="font-headline text-title-lg text-primary mb-2">{t.timeline1Title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {t.timeline1Desc}
                  </p>
                </article>

                <article
                  data-reveal="up"
                  data-reveal-delay="120"
                  className="heavenly-card relative bg-cloud-white rounded-lg p-5 sm:p-6 border border-outline-variant/80 heavenly-shadow"
                >
                  <span
                    className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-antique-gold ring-4 ring-pure-white animate-cross-glow"
                    aria-hidden="true"
                  />
                  <span className="inline-block font-label text-label-sm text-secondary mb-1">
                    {t.timeline2Tag}
                  </span>
                  <h3 className="font-headline text-title-lg text-primary mb-2">{t.timeline2Title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {t.timeline2Desc}
                  </p>
                </article>

                <article
                  data-reveal="up"
                  data-reveal-delay="240"
                  className="heavenly-card relative bg-cloud-white rounded-lg p-5 sm:p-6 border border-outline-variant/80 heavenly-shadow"
                >
                  <span
                    className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-antique-gold ring-4 ring-pure-white animate-cross-glow"
                    aria-hidden="true"
                  />
                  <span className="inline-block font-label text-label-sm text-secondary mb-1">
                    {t.timeline3Tag}
                  </span>
                  <h3 className="font-headline text-title-lg text-primary mb-2">{t.timeline3Title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {t.timeline3Desc}
                  </p>
                </article>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <div
                  data-reveal="right"
                  data-reveal-delay="80"
                  className="heavenly-card rounded-xl bg-cloud-white p-2.5 sm:p-3 border border-champagne-gold/70 heavenly-shadow"
                >
                  <div className="rounded-lg overflow-hidden bg-pure-white aspect-[4/3] flex flex-col items-center justify-center">
                    <img
                      src={STITCH_IMAGES.keralaFeastLight}
                      alt="Traditional Kerala church oil lamp and jasmine flowers"
                      className="w-full h-full object-cover rounded-md transition-transform duration-surface-enter hover:scale-[1.03]"
                    />
                  </div>
                  <p className="pt-3 px-2 font-body text-body-sm text-secondary text-center">
                    {t.aboutPhotoCaption}
                  </p>
                </div>

                <div
                  data-reveal="right"
                  data-reveal-delay="200"
                  className="heavenly-card rounded-lg bg-cloud-white p-5 sm:p-6 border border-champagne-gold/60 heavenly-shadow flex flex-col gap-3"
                >
                  <h3 className="font-headline text-title-lg text-primary">{t.aboutPillarTitle}</h3>
                  <ul className="flex flex-col gap-2.5 font-body text-body-sm text-on-surface-variant">
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-antique-gold shrink-0" />
                      <span>{t.aboutPillar1}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-antique-gold shrink-0" />
                      <span>{t.aboutPillar2}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-antique-gold shrink-0" />
                      <span>{t.aboutPillar3}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. HOLY QURBANA & PRAYER SCHEDULE (DYNAMICALLY EDITABLE) */}
        <section
          id="qurbana"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-pure-white via-cloud-white/75 to-pure-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.08" className="absolute inset-0 pointer-events-none opacity-25">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.06"
            className="absolute top-8 right-4 sm:right-12 w-56 sm:w-72 h-24 sm:h-32 rounded-full bg-sky-blue/25 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.07"
            className="absolute bottom-8 left-4 sm:left-12 w-56 sm:w-80 h-24 sm:h-32 rounded-full bg-sky-blue/20 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              data-reveal="up"
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
            >
              <div className="flex flex-col gap-3 max-w-2xl">
                <span className="font-body text-label-md text-secondary">{t.qurbanaEyebrow}</span>
                <h2 className="font-editorial text-headline-lg-mobile sm:text-[30px] sm:leading-[40px] lg:text-headline-lg text-primary">
                  {t.qurbanaHeading}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">{t.qurbanaNote}</p>
              </div>

              <button
                type="button"
                onClick={handleToggleEditor}
                className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-cloud-white text-primary border border-champagne-gold px-5 py-2.5 shadow-sm hover:bg-sky-blue/30 hover:border-antique-gold transition-all duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">edit_calendar</span>
                <span className="font-body text-label-lg">{t.qurbanaEditBtn}</span>
              </button>
            </div>

            <div
              id="schedule-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
            >
              {schedules.map((item, idx) => (
                <article
                  key={item.id}
                  data-reveal="up"
                  data-reveal-delay={String((idx % 3) * 90)}
                  data-component-id="card-schedule"
                  data-component-type="card"
                  data-component-variant="elevated"
                  className="heavenly-card h-full flex flex-col justify-between gap-4 rounded-lg bg-pure-white border border-champagne-gold/70 p-5 sm:p-6 heavenly-shadow"
                >
                  <div className="flex flex-col gap-3">
                    <span className="w-10 h-10 rounded-full bg-tertiary-container text-tertiary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    </span>
                    <h3 className="font-headline text-title-md text-primary">
                      {lang === 'ml' ? item.mlTitle : item.enTitle}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {lang === 'ml' ? item.mlDesc : item.enDesc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-outline-variant/60 flex items-center gap-2 text-secondary">
                    <span className="material-symbols-outlined text-[18px] shrink-0">schedule</span>
                    <span className="font-body text-label-md tabular-nums break-words">
                      {lang === 'ml' ? item.mlTime : item.enTime}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {editorOpen && (
              <div
                id="schedule-editor"
                className="mt-8 rounded-lg bg-cloud-white border border-champagne-gold p-5 sm:p-6 heavenly-shadow animate-modal-enter"
              >
                <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-outline-variant/60">
                  <h3 className="font-headline text-title-lg text-primary">{t.scheduleEditorTitle}</h3>
                  <button
                    type="button"
                    onClick={handleToggleEditor}
                    aria-label="Close schedule editor"
                    className="text-on-surface-variant hover:text-primary"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                <div id="schedule-editor-rows" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {schedules.map((item, idx) => (
                    <label key={item.id} className="flex flex-col gap-1.5">
                      <span className="font-body text-label-md text-primary">
                        {lang === 'ml' ? item.mlTitle : item.enTitle}
                      </span>
                      <input
                        type="text"
                        value={draftTimes[idx] ?? ''}
                        onChange={(e) => {
                          const next = [...draftTimes];
                          next[idx] = e.target.value;
                          setDraftTimes(next);
                        }}
                        className="w-full rounded-md border border-outline-variant bg-pure-white px-3 py-2 font-body text-body-sm text-on-surface focus:border-antique-gold focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleResetSchedules}
                    className="rounded-full px-5 py-2 border border-outline-variant text-on-surface font-body text-label-lg hover:bg-pure-white transition-colors"
                  >
                    {t.scheduleResetBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveSchedules}
                    className="btn-heavenly rounded-full px-6 py-2 bg-primary text-on-primary font-body text-label-lg hover:bg-on-primary-container transition-colors"
                  >
                    {t.scheduleSaveBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 8. CHURCH ORGANIZATIONS (CLOUD VEIL BACKDROP) */}
        <section
          id="organizations"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-cloud-white via-sky-blue/25 to-cloud-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.1" className="absolute inset-0 pointer-events-none opacity-35">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <div className="absolute inset-0 sunlight-glow animate-sun-pulse pointer-events-none opacity-65" />
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.08"
            className="absolute top-10 left-4 sm:left-8 w-56 sm:w-80 h-24 sm:h-32 rounded-full bg-pure-white/75 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.08"
            className="absolute bottom-10 right-4 sm:right-8 w-56 sm:w-80 h-24 sm:h-32 rounded-full bg-pure-white/75 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal="up"
              className="max-w-3xl mx-auto text-center flex flex-col items-center gap-3 mb-10 sm:mb-12"
            >
              <span className="font-body text-label-md text-secondary">{t.orgsEyebrow}</span>
              <h2 className="font-editorial text-headline-lg-mobile sm:text-[30px] sm:leading-[40px] lg:text-headline-lg text-primary">
                {t.orgsHeading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{t.orgsSub}</p>
            </div>

            <div
              id="organizations-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
            >
              {ORGANIZATIONS.map((org, idx) => (
                <article
                  key={org.id}
                  data-reveal="up"
                  data-reveal-delay={String((idx % 3) * 90)}
                  data-component-id="card-org"
                  data-component-type="card"
                  data-component-variant="action"
                  className="heavenly-card h-full flex flex-col justify-between gap-4 rounded-lg bg-pure-white border border-outline-variant/80 p-5 sm:p-6 heavenly-shadow"
                >
                  <div className="flex flex-col gap-3">
                    <span className="w-11 h-11 rounded-full bg-tertiary-container text-tertiary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]">{org.icon}</span>
                    </span>
                    <h3 className="font-headline text-title-md text-primary">
                      {lang === 'ml' ? org.mlTitle : org.enTitle}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                      {lang === 'ml' ? org.mlShort : org.enShort}
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-outline-variant/60 flex justify-end">
                    <button
                      type="button"
                      onClick={() => openOrgModal(org.id)}
                      className="group inline-flex items-center gap-1 text-primary hover:text-secondary font-body text-label-lg transition-colors"
                    >
                      <span>{t.readMore}</span>
                      <span className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. EVENTS & ANNOUNCEMENTS */}
        <section
          id="events"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-pure-white via-cloud-white/60 to-pure-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.08" className="absolute inset-0 pointer-events-none opacity-25">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.06"
            className="absolute top-10 right-4 sm:right-10 w-56 sm:w-72 h-24 sm:h-32 rounded-full bg-sky-blue/25 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.06"
            className="absolute bottom-8 left-4 sm:left-8 w-56 sm:w-80 h-24 sm:h-32 rounded-full bg-sky-blue/20 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              data-reveal="up"
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
            >
              <div className="flex flex-col gap-3">
                <span className="font-body text-label-md text-secondary">{t.eventsEyebrow}</span>
                <h2 className="font-editorial text-headline-lg-mobile sm:text-[30px] sm:leading-[40px] lg:text-headline-lg text-primary">
                  {t.eventsHeading}
                </h2>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant max-w-md">{t.eventsSub}</p>
            </div>

            <div
              id="events-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
            >
              {EVENTS.map((ev, idx) => (
                <article
                  key={ev.id}
                  data-reveal="up"
                  data-reveal-delay={String(idx * 110)}
                  data-component-id="card-event"
                  data-component-type="card"
                  data-component-variant="action"
                  className="heavenly-card group h-full flex flex-col justify-between gap-4 rounded-lg bg-pure-white border border-champagne-gold/70 overflow-hidden heavenly-shadow"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-cloud-white overflow-hidden">
                      <img
                        src={ev.img}
                        alt={lang === 'ml' ? ev.mlTitle : ev.enTitle}
                        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-secondary-container text-on-secondary-container border border-antique-gold/50 px-3 py-1 font-label text-label-sm shadow-sm">
                        {lang === 'ml' ? ev.dateMl : ev.dateEn}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6 pb-2 flex flex-col gap-2">
                      <h3 className="font-headline text-title-md text-primary">
                        {lang === 'ml' ? ev.mlTitle : ev.enTitle}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                        {lang === 'ml' ? ev.mlDesc : ev.enDesc}
                      </p>
                    </div>
                  </div>
                  <footer className="px-5 sm:px-6 pb-5 pt-3 border-t border-outline-variant/50 flex justify-end">
                    <button
                      type="button"
                      onClick={() => openEventModal(ev.id)}
                      className="inline-flex items-center gap-1 text-primary hover:text-secondary font-body text-label-lg transition-colors"
                    >
                      <span>{t.moreInfo}</span>
                      <span className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. CONTACT & LOCATION (DIRECT PHONE, ADDRESS & MAP — NO FORM) */}
        <section
          id="contact"
          className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-cloud-white via-sky-blue/25 to-pure-white relative overflow-hidden"
        >
          <div data-parallax-speed="0.09" className="absolute inset-0 pointer-events-none opacity-30">
            <img src={STITCH_IMAGES.softCloudVeil} alt="" className="w-full h-full object-cover scale-105" />
          </div>
          <div className="absolute inset-0 sunlight-glow animate-sun-pulse pointer-events-none opacity-60" />
          <HeavenlyClouds variant="section" />
          <div
            data-parallax-speed="-0.07"
            className="absolute top-12 left-4 sm:left-10 w-56 sm:w-72 h-24 sm:h-32 rounded-full bg-pure-white/75 blur-3xl animate-cloud-slow pointer-events-none"
          />
          <div
            data-parallax-speed="0.07"
            className="absolute bottom-12 right-4 sm:right-10 w-56 sm:w-80 h-24 sm:h-32 rounded-full bg-pure-white/75 blur-3xl animate-cloud-reverse pointer-events-none"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              data-reveal="up"
              className="max-w-3xl mx-auto text-center flex flex-col items-center gap-3 mb-10 sm:mb-12"
            >
              <span className="font-body text-label-md text-secondary">{t.contactEyebrow}</span>
              <h2 className="font-editorial text-headline-lg-mobile sm:text-[30px] sm:leading-[40px] lg:text-headline-lg text-primary">
                {t.contactHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              {/* Left 6 Cols: Direct Contact Cards (Phone, WhatsApp, Email, Address) */}
              <div
                data-reveal="left"
                className="lg:col-span-6 rounded-lg bg-pure-white border border-champagne-gold/70 p-5 sm:p-8 heavenly-shadow flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-5">
                  <h3 className="font-headline text-title-lg text-primary break-words">
                    {t.contactChurchName}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-md bg-cloud-white border border-outline-variant/70 flex items-start gap-3">
                      <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5 shrink-0">
                        call
                      </span>
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-primary">{t.contactPhoneLabel}</p>
                        <p className="font-body text-body-sm text-on-surface-variant tabular-nums break-words">
                          {t.contactPhoneValue}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-md bg-cloud-white border border-outline-variant/70 flex items-start gap-3">
                      <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5 shrink-0">
                        chat
                      </span>
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-primary">{t.contactWhatsappLabel}</p>
                        <p className="font-body text-body-sm text-on-surface-variant tabular-nums break-words">
                          {t.contactWhatsappValue}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5 shrink-0">
                      mail
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-primary">{t.contactEmailLabel}</p>
                      <p className="font-body text-body-sm text-on-surface-variant break-words">
                        {t.contactEmailValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5 shrink-0">
                      location_on
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-primary">{t.contactAddressLabel}</p>
                      <p className="font-body text-body-sm text-on-surface-variant break-words">
                        {t.contactAddressValue}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/60 flex flex-wrap gap-3">
                  <a
                    href="https://maps.google.com/?q=Thalakode,Kerala,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    className="btn-heavenly w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 sm:px-7 py-3 sm:py-3.5 shadow-sm transition-all duration-state-change ease-state-change hover:bg-on-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">directions</span>
                    <span data-design-text-token="label-lg" className="font-body text-label-lg">
                      {t.contactDirectionsBtn}
                    </span>
                  </a>
                  <Link
                    to="/leadership"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-pure-white text-primary border border-champagne-gold px-6 py-3 sm:py-3.5 shadow-sm transition-all duration-state-change ease-state-change hover:bg-cloud-white hover:border-antique-gold hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2"
                  >
                    <span className="font-body text-label-lg">{t.navLeadership}</span>
                  </Link>
                </div>
              </div>

              {/* Right 6 Cols: Google Maps Integration & Parish Office Hours */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div
                  data-reveal="right"
                  data-reveal-delay="100"
                  className="heavenly-card flex-1 rounded-lg bg-pure-white border border-champagne-gold/70 p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-3 min-h-[220px] sm:min-h-[240px] heavenly-shadow"
                >
                  <span className="celestial-halo w-12 h-12 rounded-full bg-tertiary-container text-tertiary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px]">map</span>
                  </span>
                  <p className="font-headline text-title-md text-primary">{t.contactMapTitle}</p>
                  <p className="font-body text-body-sm text-on-surface-variant max-w-sm">
                    {t.contactMapDesc}
                  </p>
                </div>

                <div
                  data-reveal="right"
                  data-reveal-delay="200"
                  className="heavenly-card rounded-lg bg-pure-white border border-outline-variant/80 p-5 sm:p-6 heavenly-shadow flex items-start gap-4"
                >
                  <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">schedule</span>
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-headline text-title-md text-primary">{t.officeHoursTitle}</h4>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1">
                      {t.officeHoursDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer withCloudBackdrop />

      <DetailModal data={modalData} onClose={() => setModalData(null)} />
    </div>
  );
};
