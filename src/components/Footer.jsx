import React from 'react';

export default function Footer({ navItems, onNavigate }) {
  return (
    <footer className="wt-footer" aria-label="Site footer">
      <div className="wt-footer-glow" aria-hidden="true" />

      <div className="wt-footer-container">
        <div className="wt-footer-top">
          <div className="wt-footer-brand">
            <a
              href="/"
              className="wt-logo"
              onClick={(event) => onNavigate(event, 'home')}
            >
              <span className="wt-logo-text">
                <span className="wt-logo-title">
                  Witness <span className="wt-logo-accent">Tamizhan.</span>
                </span>
                <span className="wt-logo-sub">
                  Reset &amp; Start your fitness journey
                </span>
              </span>
            </a>
            <p className="wt-footer-tagline">
              Strength, discipline, and dedicated coaching built around your daily
              progression.
            </p>
          </div>

          <nav className="wt-footer-nav" aria-label="Footer navigation">
            <span className="wt-footer-nav-label">EXPLORE</span>
            <ul className="wt-footer-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    className="wt-footer-link"
                    onClick={(event) => onNavigate(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="wt-footer-bottom">
          <p className="wt-footer-copy">
            &copy; {new Date().getFullYear()} WITNESS TAMIZHAN &ndash; STRENGTH
            &amp; BODYBUILDING. All rights reserved.
          </p>
          <span className="wt-footer-motto">NO EXCUSES. JUST DISCIPLINE.</span>
        </div>
      </div>
    </footer>
  );
}
