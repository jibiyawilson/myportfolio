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
        const rect = el.getBoundingClientRect();
        // Skip elements far outside viewport to keep scrolling lightweight
        if (rect.bottom < -300 || rect.top > vh + 300) return;

        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const clamped = Math.max(-240, Math.min(240, centerOffset * speed));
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

