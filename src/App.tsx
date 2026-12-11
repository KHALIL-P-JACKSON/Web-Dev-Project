import { useEffect, useRef, useSyncExternalStore } from 'react';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import PortfolioTour, {
  type PortfolioScreen,
} from './components/PortfolioTour';
import { portrait, resumeUrl } from './data/portfolio';

function readScreen(): PortfolioScreen {
  switch (window.location.hash.toLowerCase()) {
    case '#projects':
      return 'Projects';
    case '#experience':
    case '#about':
      return 'Experience';
    case '#contact':
      return 'Contact';
    default:
      return 'Home';
  }
}

function subscribeToScreenChange(onScreenChange: () => void) {
  window.addEventListener('hashchange', onScreenChange);
  return () => window.removeEventListener('hashchange', onScreenChange);
}

function App() {
  const screen = useSyncExternalStore(subscribeToScreenChange, readScreen);
  const mainRef = useRef<HTMLElement>(null);
  const previousScreenRef = useRef(screen);
  const tourDestinationRef = useRef<PortfolioScreen | null>(null);
  const home = screen === 'Home';
  useEffect(() => {
    const goBack = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        readScreen() !== 'Home' &&
        !event.defaultPrevented
      )
        window.location.hash = 'Home';
    };
    window.addEventListener('keydown', goBack);
    return () => window.removeEventListener('keydown', goBack);
  }, []);
  useEffect(() => {
    if (previousScreenRef.current === screen) return;
    const previous = previousScreenRef.current;
    previousScreenRef.current = screen;
    window.scrollTo(0, 0);
    const tourArrival = tourDestinationRef.current === screen;
    tourDestinationRef.current = null;
    if (tourArrival) return;
    const target =
      screen === 'Home'
        ? mainRef.current?.querySelector<HTMLAnchorElement>(
            `a[href="#${previous}"]`
          )
        : null;
    (target ?? mainRef.current)?.focus({ preventScroll: true });
  }, [screen]);
  return (
    <div className={'world ' + (home ? 'title-screen' : 'inner-screen')}>
      <a
        className="skip-link"
        href="#main-content"
        tabIndex={0}
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="screen-bar">
        <a
          className="player"
          href="#Home"
          aria-label="Khalil Jackson, main menu"
        >
          <img
            src={import.meta.env.BASE_URL + portrait.image}
            alt=""
            width="44"
            height="44"
          />
          <span>
            <strong>Khalil Jackson</strong>
            <small>Software developer</small>
          </span>
        </a>
        {!home && (
          <nav className="screen-shortcuts" aria-label="Quick links">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
              Résumé <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#Contact"
              aria-current={screen === 'Contact' ? 'page' : undefined}
            >
              Contact
            </a>
          </nav>
        )}
      </header>
      <PortfolioTour
        screen={screen}
        onNavigate={(next) => {
          tourDestinationRef.current = next;
          window.location.hash = next;
        }}
        onExit={() => mainRef.current?.focus({ preventScroll: true })}
      />
      <main ref={mainRef} tabIndex={-1} id="main-content">
        {home ? (
          <HeroSection />
        ) : (
          <div className="content-window">
            <a className="back-link" href="#Home">
              ← Main menu
            </a>
            {screen === 'Projects' ? (
              <ProjectsSection />
            ) : screen === 'Experience' ? (
              <ExperienceSection />
            ) : (
              <ContactSection />
            )}
            <a className="menu-button done-button" href="#Home">
              Done
            </a>
          </div>
        )}
      </main>
      <footer className="screen-footer">
        <span>Atlanta, Georgia</span>
        <details className="credits">
          <summary>Credits</summary>
          <div>
            <strong>World background</strong>
            <p>
              A cropped, green-tinted frame from Xbox México’s{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Minecraft_Alpha_Gameplay.webm">
                Minecraft Alpha gameplay
              </a>
              , used under{' '}
              <a href="https://creativecommons.org/licenses/by/3.0/">
                CC BY 3.0
              </a>
              . Menu layout inspired by{' '}
              <a href="https://www.youtube.com/watch?v=5Ru7MQxFtiA">
                Java Edition gameplay footage
              </a>
              .
            </p>
          </div>
        </details>
      </footer>
    </div>
  );
}
export default App;
