import React from 'react';

export default function Logo() {
  return (
    <a href="/" className="wt-logo" aria-label="WITNESS TAMIZHAN Home">
      <span className="wt-logo-emblem" aria-hidden="true">
        <svg
          width="42"
          height="42"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="32,3 58,15 58,47 32,61 6,47 6,15"
            fill="#151515"
            stroke="#E50914"
            strokeWidth="2.5"
          />
          <circle cx="32" cy="18" r="5" fill="#FFFFFF" />
          <path
            d="M14 27L19 21L24 26L27 24H37L40 26L45 21L50 27L46 34L42 30L39 46H25L22 30L18 34L14 27Z"
            fill="#FFFFFF"
          />
          <path
            d="M27.5 29H36.5M32 29V42M28.5 34.5H35.5M29 39H35"
            stroke="#080808"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="14"
            y1="50"
            x2="50"
            y2="50"
            stroke="#E50914"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect x="12" y="45.5" width="4" height="9" rx="1" fill="#E50914" />
          <rect x="48" y="45.5" width="4" height="9" rx="1" fill="#E50914" />
        </svg>
      </span>
      <span className="wt-logo-text">
        <span className="wt-logo-title">
          Witness <span className="wt-logo-accent">Tamizhan.</span>
        </span>
        <span className="wt-logo-sub">Reset &amp; Start your fitness journey</span>
      </span>
    </a>
  );
}
