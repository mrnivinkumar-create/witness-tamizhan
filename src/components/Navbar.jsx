import React, { useEffect, useRef, useState } from 'react';

export default function Navbar({
  navItems,
  activeRoute,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMenu();
      }
    };

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        onCloseMenu();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, onCloseMenu]);

  return (
    <header
      ref={headerRef}
      className={`wt-navbar ${isScrolled ? 'is-scrolled' : ''} ${
        isMenuOpen ? 'is-menu-open' : ''
      }`}
    >
      <div className="wt-navbar-inner">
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

        <div className="wt-navbar-right">
          <nav
            id="wt-header-nav"
            className={`wt-reveal-nav ${isMenuOpen ? 'is-open' : ''}`}
            aria-label="Primary navigation"
            aria-hidden={!isMenuOpen}
          >
            <ul className="wt-reveal-nav-list">
              {navItems.map((item, idx) => {
                const reverseOrder = navItems.length - 1 - idx;
                const isActive = activeRoute === item.id;
                return (
                  <li
                    key={item.id}
                    className="wt-reveal-nav-item"
                    style={{ '--stagger': reverseOrder }}
                  >
                    <a
                      href={item.path}
                      className={`wt-nav-link ${isActive ? 'is-active' : ''}`}
                      tabIndex={isMenuOpen ? 0 : -1}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => onNavigate(event, item.id)}
                    >
                      {item.label}
                      <span className="wt-nav-dot" aria-hidden="true">
                        .
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className={`wt-menu-trigger ${isMenuOpen ? 'is-open' : ''}`}
            onClick={onToggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="wt-header-nav"
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
          >
            <span className="wt-menu-word">Menu</span>
            <span className="wt-menu-icon" aria-hidden="true">
              <span className="wt-menu-line wt-menu-line--top" />
              <span className="wt-menu-line wt-menu-line--bottom" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
