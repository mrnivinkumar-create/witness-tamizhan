import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onNavigate }) {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.playsInline = true;

    const tryPlay = () => {
      if (!videoEl.paused) return;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser policy; keep ambient dark stage active
        });
      }
    };

    tryPlay();
    videoEl.addEventListener('loadeddata', tryPlay);
    videoEl.addEventListener('canplay', tryPlay);

    return () => {
      videoEl.removeEventListener('loadeddata', tryPlay);
      videoEl.removeEventListener('canplay', tryPlay);
    };
  }, []);

  return (
    <section className="wt-hero" id="hero" aria-label="WITNESS TAMIZHAN Hero">
      <div className="wt-hero-media" aria-hidden="true">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="wt-hero-video"
            src="/videos/gym-background.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <div className="wt-hero-fallback" />
        )}

        <div className="wt-hero-overlay" />
        <div className="wt-hero-spotlight" />
        <div className="wt-hero-streak wt-hero-streak--one" />
        <div className="wt-hero-streak wt-hero-streak--two" />
        <svg
          className="wt-hero-lightning"
          viewBox="0 0 600 400"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M420 0L340 165H415L310 400"
            stroke="url(#wtHeroBolt)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="wtHeroBolt"
              x1="420"
              y1="0"
              x2="310"
              y2="400"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF3030" stopOpacity="0" />
              <stop offset="45%" stopColor="#E50914" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E50914" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="wt-hero-container">
        <div className="wt-hero-content">
          <h1 className="wt-hero-headline">
            <span className="wt-headline-line">YOUR ONLY</span>
            <span className="wt-headline-line">COMPETITION IS</span>
            <span className="wt-headline-line wt-headline-highlight">
              YESTERDAY&apos;S YOU.
            </span>
          </h1>

          <div className="wt-headline-underline" aria-hidden="true" />

          <p className="wt-hero-subcopy">
            Every rep. Every drop of sweat. Every day stronger. The next version
            of you starts here.
          </p>

          <div className="wt-hero-actions">
            <a
              href="/membership"
              className="wt-btn wt-btn-primary"
              onClick={(event) => onNavigate(event, 'membership')}
            >
              <span>EXPLORE FOR FUTURE</span>
              <ArrowRight
                size={18}
                strokeWidth={2.5}
                className="wt-btn-arrow"
                aria-hidden="true"
              />
            </a>

            <a
              href="/#contact"
              className="wt-btn wt-btn-outline"
              onClick={(event) => onNavigate(event, 'contact')}
            >
              CONTACT US
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
