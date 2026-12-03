import React from 'react';

interface HeavenlyCloudsProps {
  variant?: 'hero' | 'header' | 'section';
}

const HERO_MOTES = [
  { left: '12%', top: '68%', size: '5px', dur: '13s', delay: '0s' },
  { left: '24%', top: '42%', size: '4px', dur: '16s', delay: '2.5s' },
  { left: '37%', top: '76%', size: '6px', dur: '15s', delay: '1.2s' },
  { left: '54%', top: '32%', size: '4px', dur: '12s', delay: '3.8s' },
  { left: '66%', top: '68%', size: '5px', dur: '17s', delay: '0.8s' },
  { left: '78%', top: '44%', size: '4px', dur: '14s', delay: '4.1s' },
  { left: '88%', top: '62%', size: '5px', dur: '15s', delay: '2s' },
];

export const HeavenlyClouds: React.FC<HeavenlyCloudsProps> = ({ variant = 'section' }) => {
  if (variant === 'hero') {
    return (
      <>
        {/* Soft Celestial Sunbeams descending gently from above */}
        <div
          data-parallax-anchor="top"
          data-parallax-speed="0.06"
          className="absolute inset-x-0 -top-12 h-[75%] heavenly-rays pointer-events-none opacity-65"
          aria-hidden="true"
        />

        {/* Soft diffused atmospheric cloud wisps along top corners & bottom horizon */}
        <div
          data-parallax-anchor="top"
          data-parallax-speed="0.08"
          className="absolute -top-12 -left-16 w-[320px] sm:w-[480px] h-40 rounded-full bg-pure-white/45 blur-3xl animate-cloud-slow pointer-events-none"
          aria-hidden="true"
        />

        <div
          data-parallax-anchor="top"
          data-parallax-speed="0.06"
          className="absolute -top-10 -right-16 w-[320px] sm:w-[480px] h-40 rounded-full bg-pure-white/45 blur-3xl animate-cloud-reverse pointer-events-none"
          aria-hidden="true"
        />

        {/* Soft bottom horizon cloud bank blending smoothly into the white wave */}
        <div
          data-parallax-anchor="top"
          data-parallax-speed="-0.08"
          className="absolute -bottom-6 left-[-8%] w-[55%] h-32 sm:h-40 rounded-full bg-pure-white/90 blur-2xl animate-cloud-slow pointer-events-none"
          aria-hidden="true"
        />
        <div
          data-parallax-anchor="top"
          data-parallax-speed="-0.1"
          className="absolute -bottom-6 right-[-8%] w-[60%] h-36 sm:h-44 rounded-full bg-pure-white/95 blur-2xl animate-cloud-reverse pointer-events-none"
          aria-hidden="true"
        />
        <div
          data-parallax-anchor="top"
          data-parallax-speed="-0.06"
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-24 sm:h-28 rounded-full bg-pure-white/85 blur-2xl animate-mist-glide pointer-events-none"
          aria-hidden="true"
        />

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
          data-parallax-anchor="top"
          data-parallax-speed="0.06"
          className="absolute inset-x-0 -top-10 h-full heavenly-rays pointer-events-none opacity-75"
          aria-hidden="true"
        />
        <div
          data-parallax-anchor="top"
          data-parallax-speed="0.08"
          className="absolute -top-8 -left-12 w-64 sm:w-96 h-36 rounded-full bg-pure-white/75 blur-3xl animate-cloud-slow pointer-events-none"
          aria-hidden="true"
        />
        <div
          data-parallax-anchor="top"
          data-parallax-speed="-0.07"
          className="absolute bottom-2 -right-12 w-64 sm:w-96 h-36 rounded-full bg-pure-white/75 blur-3xl animate-cloud-reverse pointer-events-none"
          aria-hidden="true"
        />
      </>
    );
  }

  return (
    <>
      <div
        data-parallax-speed="0.08"
        className="absolute top-6 -left-16 w-60 sm:w-96 h-32 sm:h-40 rounded-full bg-pure-white/60 blur-3xl animate-cloud-slow pointer-events-none"
        aria-hidden="true"
      />
      <div
        data-parallax-speed="-0.08"
        className="absolute bottom-6 -right-16 w-60 sm:w-96 h-32 sm:h-40 rounded-full bg-sky-blue/35 blur-3xl animate-cloud-reverse pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
};
