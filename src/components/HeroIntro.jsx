import React from 'react';
import useCountdown from '../hooks/useCountdown.js';
import { WordmarkLetters, WORDMARK_HEIGHT, WORDMARK_WIDTH } from './TaeraWordmark.jsx';

const pad = (n) => String(n).padStart(2, '0');

function openingDay(openingDate) {
  const date = new Date(openingDate);
  if (Number.isNaN(date.getTime())) return '01 March 2027';
  const month = new Intl.DateTimeFormat('en', { month: 'long' }).format(date);
  return `${pad(date.getDate())} ${month} ${date.getFullYear()}`;
}

/**
 * The hero's opening screen ("Through the letters"): TÆRA cut out of a dark
 * veil, then the camera flies through the Æ into the 4K reformer-glide
 * video. Styles live in styles/hero-intros.css.
 */
export default function HeroIntro({ openingDate }) {
  // Days, hours and minutes only: ticking seconds make the calm hero restless.
  const units = useCountdown(openingDate).slice(0, 3);

  return (
    <div className="intro intro--15">
      {/* A dark veil with TÆRA cut out of it: the video plays inside the letters,
          then the veil scales up around the Æ's stem until only video is left. */}
      <svg className="i15-veil" aria-hidden="true" focusable="false">
        <defs>
          <mask id="i15-letters" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="#fff" />
            <g className="i15-veil__zoom">
              {/* Invisible full-size box: gives the group the same box as the whole
                  SVG, so the zoom origin below means the same in every browser. */}
              <rect width="100%" height="100%" fill="none" />
              <svg x="8%" y="25%" width="84%" height="50%" viewBox={`0 0 ${WORDMARK_WIDTH} ${WORDMARK_HEIGHT}`} overflow="visible">
                <WordmarkLetters fill="#fff" letterClassName="i15-veil__letter" />
              </svg>
            </g>
          </mask>
        </defs>
        <rect className="i15-veil__fill" width="100%" height="100%" mask="url(#i15-letters)" />
      </svg>
      <p className="i15-veil-note" aria-hidden="true">
        <span>Pilates Studio</span>
        <i />
        <span>Chur</span>
      </p>

      <div className="i15-copy">
        <h1 className="intro-script i15-title"><span className="intro-write">Coming soon</span></h1>
        <p className="i15-sub">Opening {openingDay(openingDate)} in Chur</p>
        <div className="i15-count" role="timer" aria-label="Countdown to opening">
          {units.map((unit) => (
            <span key={unit.label}>
              <strong>{unit.value}</strong>
              <small>{unit.label}</small>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
