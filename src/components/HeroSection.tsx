import { useEffect, useRef, type KeyboardEvent } from 'react';
import { portrait, resumeUrl } from '../data/portfolio';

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
        <a className="menu-button primary-choice" href="#Experience">
          Work &amp; Experience
        </a>
        <a className="menu-button" href="#Projects">
          Projects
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
      <section className="home-profile" aria-labelledby="home-profile-heading">
        <div className="profile-intro">
          <img
            src={import.meta.env.BASE_URL + portrait.image}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            style={{ objectPosition: portrait.position }}
          />
          <div>
            <h2 id="home-profile-heading">About me</h2>
            <p>
              I’m a software engineer in Atlanta and an Information Technology
              Honors Scholar at Kennesaw State University. My work at
              Chick-fil-A ranged from Android checkout screens used in
              restaurants to internal tools that automated manual tasks.
            </p>
          </div>
        </div>
        <ul className="profile-highlights" aria-label="Highlights">
          <li>
            <h3>Android point of sale</h3>
            <p>
              Redesigned ordering screens for an app running on 13,000+ devices.
            </p>
          </li>
          <li>
            <h3>Software testing</h3>
            <p>
              Added 469 Kotlin tests for ordering, payments, and connectivity.
            </p>
          </li>
          <li>
            <h3>Side projects</h3>
            <p>
              Built GymTracker for iOS and Android and Com-un, a community
              discovery demo.
            </p>
          </li>
        </ul>
      </section>
    </section>
  );
}
export default HeroSection;
