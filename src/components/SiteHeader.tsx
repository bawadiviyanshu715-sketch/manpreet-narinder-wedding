import { useEffect, useState } from 'react';
import { MailOpen } from 'lucide-react';
import { MonogramCrest } from './Ornament';

interface SiteHeaderProps {
  onReplayEnvelope?: () => void;
}

export function SiteHeader({ onReplayEnvelope }: SiteHeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="site-header">
      <a href="#invitation" className="skip-link visually-hidden">
        Skip to invitation
      </a>
      <div className="container site-header__inner">
        <a href="#invitation" className="site-header__brand">
          <MonogramCrest className="site-header__crest" />
          <span className="site-header__wordmark">Manpreet &amp; Narinder</span>
        </a>
        <nav aria-label="Primary" className="site-header__nav">
          <ul className="site-header__list">
            <li>
              <a href="#scratch-reveals" className="site-header__link">
                Reveals
              </a>
            </li>
            <li>
              <a href="#wedding-events" className="site-header__link">
                Events
              </a>
            </li>
            <li>
              <a href="#venues-directions" className="site-header__link">
                Directions
              </a>
            </li>
            {onReplayEnvelope && (
              <li>
                <button
                  type="button"
                  className="site-header__replay-btn"
                  onClick={onReplayEnvelope}
                >
                  <MailOpen size={14} aria-hidden="true" />
                  <span className="site-header__replay-label">
                    Envelope<span className="visually-hidden"> — replay invitation cover</span>
                  </span>
                </button>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div
        className="site-header__progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
