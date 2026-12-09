import { resumeUrl } from '../data/portfolio';
import { useEffect, useRef, type KeyboardEvent } from 'react';

function navigateMenu(event: KeyboardEvent<HTMLElement>) {
  const links = Array.from(event.currentTarget.querySelectorAll('a'));
  const index = links.indexOf(document.activeElement as HTMLAnchorElement);
  if (index < 0) return;
  const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[
    event.key
  ];
  if (step === undefined) return;
  event.preventDefault();
  links[(index + step + links.length) % links.length].focus();
}

function HeroSection() {
  const menuRef = useRef<HTMLElement>(null);
  useEffect(() => {
    function enterMenu(event: globalThis.KeyboardEvent) {
      if (
        event.target !== document.body &&
        event.target !== document.querySelector('main')
      )
        return;
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      const links = menuRef.current?.querySelectorAll('a');
      if (!links?.length) return;
      event.preventDefault();
      links[event.key === 'ArrowUp' ? links.length - 1 : 0].focus();
    }
    window.addEventListener('keydown', enterMenu);
    return () => window.removeEventListener('keydown', enterMenu);
  }, []);
  return (
    <section className="menu-home" aria-labelledby="hero-heading">
      <div className="wordmark">
        <h1 id="hero-heading">KHALIL JACKSON</h1>
        <p>Portfolio Edition</p>
      </div>
      <nav
        ref={menuRef}
        className="main-menu"
        aria-label="Main navigation"
        onKeyDown={navigateMenu}
      >
        <a className="menu-button primary-choice" href="#Projects">
          Projects
        </a>
        <a className="menu-button" href="#Experience">
          Work &amp; Experience
        </a>
        <a className="menu-button" href="#Contact">
          Get in Touch
        </a>
        <div className="secondary-menu">
          <a
            className="menu-button"
            target="_blank"
            rel="noopener noreferrer"
            href={resumeUrl}
          >
            Résumé <span aria-hidden="true">↗</span>
          </a>
          <a
            className="menu-button"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/KHALIL-P-JACKSON"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
      <p className="key-hint">
        <kbd>↑</kbd>
        <kbd>↓</kbd> Navigate <span />
        <kbd>Enter</kbd> Select
      </p>
    </section>
  );
}
export default HeroSection;
