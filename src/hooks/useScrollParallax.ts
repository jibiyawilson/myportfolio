import { useEffect } from 'react';

export function useScrollParallax(triggerKey?: string): void {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.querySelectorAll<HTMLElement>('[data-parallax-speed]').forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      document.documentElement.style.setProperty('--scroll-y', `${scrollY.toFixed(1)}px`);

      const nodes = document.querySelectorAll<HTMLElement>('[data-parallax-speed]');
      nodes.forEach((el) => {
        const speed = parseFloat(el.dataset.parallaxSpeed || '0');
        if (!speed) return;

        // Top-anchored elements (like the hero church photo) start at exactly 0px at scrollY=0
        if (el.dataset.parallaxAnchor === 'top') {
          const offset = Math.min(180, scrollY * speed);
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.bottom < -300 || rect.top > vh + 300) return;

        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const clamped = Math.max(-180, Math.min(180, centerOffset * speed));
        el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [triggerKey]);
}
