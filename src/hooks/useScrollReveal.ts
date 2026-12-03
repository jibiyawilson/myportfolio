import { useEffect } from 'react';

export function useScrollReveal(triggerKey?: string): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      elements.forEach((el) => {
        el.dataset.revealState = 'visible';
      });
      return;
    }

    const revealElement = (el: HTMLElement) => {
      const delay = el.dataset.revealDelay;
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.dataset.revealState = 'visible';
    };

    const vh = window.innerHeight || 800;

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        revealElement(el);
      } else {
        el.dataset.revealState = 'pending';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            revealElement(target);
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => {
      if (el.dataset.revealState === 'pending') {
        observer.observe(el);
      }
    });

    const onScrollBackup = () => {
      const currentVh = window.innerHeight || 800;
      elements.forEach((el) => {
        if (el.dataset.revealState === 'pending') {
          const rect = el.getBoundingClientRect();
          if (rect.top < currentVh * 0.95) {
            revealElement(el);
            observer.unobserve(el);
          }
        }
      });
    };

    window.addEventListener('scroll', onScrollBackup, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBackup);
    };
  }, [triggerKey]);
}

