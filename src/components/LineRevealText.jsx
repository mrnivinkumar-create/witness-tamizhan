import React, { useEffect, useRef, useState } from 'react';

const trackedGroups = new Set();
let rafScheduled = false;
let listenersBound = false;

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function updateTrackedGroups() {
  rafScheduled = false;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;

  trackedGroups.forEach((entry) => {
    const el = entry.el;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Progress 0 when top enters bottom 94% of viewport, 1 when top reaches 52% of viewport
    const startY = vh * 0.94;
    const endY = vh * 0.5;
    const raw = (startY - rect.top) / Math.max(1, startY - endY);
    entry.onProgress(clamp01(raw));
  });
}

function scheduleUpdate() {
  if (rafScheduled) return;
  rafScheduled = true;
  window.requestAnimationFrame(updateTrackedGroups);
}

function ensureGlobalListeners() {
  if (listenersBound) return;
  listenersBound = true;
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
}

function cleanupGlobalListenersIfEmpty() {
  if (!listenersBound || trackedGroups.size > 0) return;
  listenersBound = false;
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
}

/**
 * Scroll-synchronized line-by-line text reveal with red light sweep.
 * Progress reverses smoothly when scrolling upward and respects reduced motion.
 */
export default function LineRevealText({
  lines,
  as: WrapperTag = 'div',
  className = '',
  lineClassName = '',
  accentLineIndex = -1,
}) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(1);
      return undefined;
    }

    const el = containerRef.current;
    if (!el) return undefined;

    const entry = {
      el,
      onProgress: (val) => setProgress(val),
    };

    ensureGlobalListeners();

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([ioEntry]) => {
              if (ioEntry.isIntersecting) {
                trackedGroups.add(entry);
                scheduleUpdate();
              } else {
                trackedGroups.delete(entry);
                // Smoothly reset when below viewport, keep visible when scrolled past above
                const rect = el.getBoundingClientRect();
                const vh = window.innerHeight || 800;
                if (rect.top > vh * 0.94) {
                  setProgress(0);
                } else if (rect.bottom < 0) {
                  setProgress(1);
                }
              }
            },
            { rootMargin: '40px 0px 40px 0px', threshold: 0 }
          )
        : null;

    if (observer) {
      observer.observe(el);
    } else {
      trackedGroups.add(entry);
    }

    scheduleUpdate();

    return () => {
      trackedGroups.delete(entry);
      if (observer) observer.disconnect();
      cleanupGlobalListenersIfEmpty();
    };
  }, []);

  const lineCount = Math.max(1, lines.length);

  return (
    <WrapperTag
      ref={containerRef}
      className={`wt-line-reveal-group ${className}`.trim()}
    >
      {lines.map((line, index) => {
        const span = Math.max(0.45, 1 - (lineCount - 1) * 0.14);
        const start = index * (lineCount > 1 ? (1 - span) / (lineCount - 1) : 0);
        const lineProgress = clamp01((progress - start) / span);
        const sweepProgress = clamp01((lineProgress - 0.35) / 0.65);
        const sweepOpacity = Math.sin(sweepProgress * Math.PI);
        const isAccent = index === accentLineIndex;

        return (
          <span
            key={index}
            className={`wt-reveal-line ${isAccent ? 'is-accent' : ''} ${
              lineProgress > 0.85 ? 'is-lit' : ''
            } ${lineClassName}`.trim()}
            style={{
              '--line-p': lineProgress.toFixed(3),
              '--line-sweep': sweepProgress.toFixed(3),
              '--line-sweep-opacity': sweepOpacity.toFixed(3),
            }}
          >
            <span className="wt-reveal-line-inner">{line}</span>
            <span className="wt-reveal-line-sweep" aria-hidden="true" />
          </span>
        );
      })}
    </WrapperTag>
  );
}
