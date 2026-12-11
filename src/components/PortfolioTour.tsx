import { useEffect, useRef, useState } from 'react';
import './PortfolioTour.css';

export type PortfolioScreen = 'Home' | 'Experience' | 'Projects' | 'Contact';
const stops = [
  { screen: 'Home', title: 'Main menu', next: 'Walk to Projects' },
  {
    screen: 'Projects',
    title: 'Projects · GymTracker',
    next: 'Walk to Contact',
  },
  { screen: 'Contact', title: 'Contact', next: 'Finish tour' },
] as const;
const walkTime = 720;

type Props = {
  screen: PortfolioScreen;
  onNavigate: (screen: PortfolioScreen) => void;
  onExit: () => void;
};

function PortfolioTour({ screen, onNavigate, onExit }: Props) {
  const [stopIndex, setStopIndex] = useState<number | null>(null);
  const [walking, setWalking] = useState(false);
  const nextHashRef = useRef<string | undefined>(undefined);
  const timerRef = useRef<number | undefined>(undefined);
  const actionRef = useRef<HTMLButtonElement>(null);
  const stop = stopIndex === null ? undefined : stops[stopIndex];

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  // A normal link or browser Back should always take precedence over the tour.
  useEffect(() => {
    const cancelOnHashChange = () => {
      const tourNavigation = window.location.hash === nextHashRef.current;
      nextHashRef.current = undefined;
      if (tourNavigation) return;
      window.clearTimeout(timerRef.current);
      timerRef.current = undefined;
      setWalking(false);
      setStopIndex(null);
    };
    window.addEventListener('hashchange', cancelOnHashChange);
    return () => window.removeEventListener('hashchange', cancelOnHashChange);
  }, []);

  function endTour() {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
    setWalking(false);
    setStopIndex(null);
    if (screen === 'Home') actionRef.current?.focus();
    else onExit();
  }

  function advance() {
    if (stopIndex === null) {
      setStopIndex(0);
      return;
    }
    if (walking) return;
    const nextIndex = stopIndex + 1;
    const next = stops[nextIndex];
    if (!next) {
      endTour();
      return;
    }
    function arrive() {
      timerRef.current = undefined;
      setStopIndex(nextIndex);
      setWalking(false);
      nextHashRef.current = `#${next.screen}`;
      onNavigate(next.screen);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      arrive();
    } else {
      setWalking(true);
      timerRef.current = window.setTimeout(arrive, walkTime);
    }
  }

  if (!stop && screen !== 'Home') return null;
  return (
    <section
      className={
        stop ? 'portfolio-tour portfolio-tour--active' : 'portfolio-tour'
      }
      aria-label="Portfolio tour"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && stop) {
          event.preventDefault();
          endTour();
        }
      }}
    >
      <div className="tour-controls">
        {stop && (
          <p className="tour-location" role="status">
            {(stopIndex ?? 0) + 1}/{stops.length} · {stop.title}
          </p>
        )}
        <div className="tour-actions">
          <button
            ref={actionRef}
            className="tour-button"
            type="button"
            onClick={advance}
            aria-disabled={walking || undefined}
          >
            {stop?.next ?? 'Play walkthrough'}
          </button>
          {stop && (
            <button className="tour-stop" type="button" onClick={endTour}>
              Stop tour
            </button>
          )}
        </div>
      </div>
      {stop && (
        <div className="tour-track" aria-hidden="true">
          <span
            className={
              walking ? 'tour-traveler tour-traveler--walking' : 'tour-traveler'
            }
          >
            <span
              className={
                stop.screen === 'Contact'
                  ? 'tour-sprite tour-sprite--wave'
                  : 'tour-sprite'
              }
            />
          </span>
        </div>
      )}
    </section>
  );
}

export default PortfolioTour;
