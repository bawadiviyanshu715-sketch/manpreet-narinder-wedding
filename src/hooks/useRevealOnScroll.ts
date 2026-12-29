import { useEffect, useRef, useState } from 'react';

function shouldSkipRevealAnimation() {
  if (typeof window === 'undefined') return true;
  const prefersReduced =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  return prefersReduced || typeof IntersectionObserver === 'undefined';
}

/**
 * Gently marks a section/element as entered once it intersects or is scrolled past.
 * Initializes visible immediately if reduced motion is preferred or IO is absent.
 */
export function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(shouldSkipRevealAnimation);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const revealIfReached = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || revealIfReached()) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 0px 0px' },
    );

    observer.observe(el);

    const onTrigger = () => {
      if (revealIfReached()) {
        observer.disconnect();
        window.removeEventListener('scroll', onTrigger);
        window.removeEventListener('hashchange', onTrigger);
      }
    };

    const rafId = window.requestAnimationFrame(onTrigger);
    window.addEventListener('scroll', onTrigger, { passive: true });
    window.addEventListener('hashchange', onTrigger);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onTrigger);
      window.removeEventListener('hashchange', onTrigger);
    };
  }, [visible]);

  return { ref, visible };
}
