import React from 'react';

interface HeavenlyCloudsProps {
  variant?: 'hero' | 'header' | 'section';
}

const CloudSilhouette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="cloudFluff" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
        <stop offset="60%" stopColor="#F8FBFF" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#DCEEFF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="145" cy="92" rx="115" ry="42" fill="url(#cloudFluff)" />
    <ellipse cx="220" cy="70" rx="105" ry="52" fill="url(#cloudFluff)" />
    <ellipse cx="295" cy="96" rx="98" ry="38" fill="url(#cloudFluff)" />
    <ellipse cx="205" cy="105" rx="165" ry="34" fill="url(#cloudFluff)" />
  </svg>
);

const HERO_MOTES = [
  { left: '12%', top: '68%', size: '5px', dur: '13s', delay: '0s' },
  { left: '24%', top: '42%', size: '4px', dur: '16s', delay: '2.5s' },
  { left: '37%', top: '76%', size: '6px', dur: '15s', delay: '1.2s' },
  { left: '52%', top: '34%', size: '4px', dur: '12s', delay: '3.8s' },
  { left: '66%', top: '70%', size: '5px', dur: '17s', delay: '0.8s' },
  { left: '78%', top: '48%', size: '4px', dur: '14s', delay: '4.1s' },
  { left: '88%', top: '64%', size: '5px', dur: '15s', delay: '2s' },
];

export const HeavenlyClouds: React.FC<HeavenlyCloudsProps> = ({ variant = 'section' }) => {
  if (variant === 'hero') {
    return (
      <>
        {/* Celestial Sunbeams descending from above */}
        <div
          data-parallax-speed="0.08"
          className="absolute inset-x-0 -top-12 h-[85%] heavenly-rays pointer-events-none"
          aria-hidden="true"
        />

        {/* Far-layer luminous clouds (slow parallax) */}
        <div
          data-parallax-speed="0.12"
          className="absolute -top-6 -left-16 w-[320px] sm:w-[460px] lg:w-[560px] pointer-events-none"
          aria-hidden="true"
        >
          <CloudSilhouette className="w-full h-auto animate-cloud-slow opacity-90" />
        </div>

        <div
          data-parallax-speed="0.1"
          className="absolute top-6 -right-14 w-[300px] sm:w-[440px] lg:w-[540px] pointer-events-none"
          aria-hidden="true"
        >
          <CloudSilhouette className="w-full h-auto animate-cloud-reverse opacity-90" />
        </div>

        {/* Mid-layer billowing clouds */}
        <div
          data-parallax-speed="-0.08"
          className="absolute top-1/3 -left-24 w-[260px] sm:w-[380px] pointer-events-none"
          aria-hidden="true"
        >
          <CloudSilhouette className="w-full h-auto animate-cloud-billow opacity-80" />
        </div>

        <div
          data-parallax-speed="-0.1"
          className="absolute top-[28%] -right-20 w-[260px] sm:w-[400px] pointer-events-none"
          aria-hidden="true"
        >
          <CloudSilhouette className="w-full h-auto animate-cloud-billow opacity-80" />
        </div>

        {/* Near-layer soft horizon cloud mist */}
        <div
          data-parallax-speed="-0.16"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[115%] max-w-[1200px] h-40 pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-full h-full rounded-full bg-pure-white/80 blur-2xl animate-mist-glide" />
        </div>

        {/* Floating golden light motes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {HERO_MOTES.map((mote, i) => (
            <span
              key={i}
              className="heaven-mote"
              style={
                {
                  left: mote.left,
                  top: mote.top,
                  width: mote.size,
                  height: mote.size,
                  '--mote-duration': mote.dur,
                  '--mote-delay': mote.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </>
    );
  }

  if (variant === 'header') {
    return (
      <>
        <div
          data-parallax-speed="0.06"
          className="absolute inset-x-0 -top-10 h-full heavenly-rays pointer-events-none opacity-80"
          aria-hidden="true"
        />
        <div
          data-parallax-speed="0.1"
          className="absolute -top-4 -left-10 w-[240px] sm:w-[360px] pointer-events-none"
          aria-hidden="true"
        >
          <CloudSilhouette className="w-full h-auto animate-cloud-slow opacity-90" />
        </div>
        <div
          data-parallax-speed="-0.09"
          className="absolute bottom-4 -right-10 w-[260px] sm:w-[380px] pointer-events-none"
          aria-hidden="true"
        >
          <CloudSilhouette className="w-full h-auto animate-cloud-reverse opacity-90" />
        </div>
      </>
    );
  }

  return (
    <>
      <div
        data-parallax-speed="0.08"
        className="absolute top-6 -left-12 w-[220px] sm:w-[340px] pointer-events-none opacity-75"
        aria-hidden="true"
      >
        <CloudSilhouette className="w-full h-auto animate-cloud-slow" />
      </div>
      <div
        data-parallax-speed="-0.08"
        className="absolute bottom-6 -right-12 w-[240px] sm:w-[360px] pointer-events-none opacity-75"
        aria-hidden="true"
      >
        <CloudSilhouette className="w-full h-auto animate-cloud-reverse" />
      </div>
    </>
  );
};

