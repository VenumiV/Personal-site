import Link from 'next/link';

import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-avatar">
          <ThemePortrait width={160} height={160} priority />
        </div>

        <h1 className="hero-title">
          <span className="hero-name">Venumi Alagoda</span>
        </h1>

        <p className="hero-tagline">
          Software Engineering Undergraduate &amp; Aspiring Project Manager.
          <br />
          Public Relations Head at{' '}
          <a href="https://aiesec.org" className="hero-highlight">
            AIESEC
          </a>{' '}
          with a strong full-stack development foundation.
        </p>

        <div className="hero-chips">
          <span className="hero-chip">AIESEC PR Head</span>
          <span className="hero-chip">MERN Stack</span>
          <span className="hero-chip">JCoS 2026</span>
        </div>

        <div className="hero-cta">
          <Link href="/about" className="button">
            About Me
          </Link>
          <Link href="/resume" className="button button-secondary">
            View Resume
          </Link>
        </div>
      </div>

      <div className="hero-bg" aria-hidden="true">
        <div className="hero-gradient" />
      </div>
    </section>
  );
}
