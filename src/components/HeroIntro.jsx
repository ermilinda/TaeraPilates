import React from 'react';
import useCountdown from '../hooks/useCountdown.js';
import { WordmarkLetters, WORDMARK_HEIGHT, WORDMARK_WIDTH } from './TaeraWordmark.jsx';

const pad = (n) => String(n).padStart(2, '0');

function openingFacts(openingDate) {
  const date = new Date(openingDate);
  if (Number.isNaN(date.getTime())) return { date: '01.01.2027', time: '09:00' };
  return {
    date: `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`,
    time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

/**
 * The hero's opening screen (V15 · Through the letters): TÆRA cut out of a dark
 * veil, then the camera flies through the Æ into the 4K reformer-glide video
 * (Hero 11). Styles live in styles/hero-intros.css, scoped by .nl[data-intro].
 */
export default function HeroIntro({ openingDate }) {
  const units = useCountdown(openingDate);
  const facts = openingFacts(openingDate);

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
        <p className="i15-kicker">
          <span>Opening {facts.date}</span>
          <i aria-hidden="true" />
          <span>Doors {facts.time}</span>
        </p>
        <h1 className="intro-script i15-title"><span className="intro-write">Coming soon</span></h1>
        <p className="i15-sub">it's almost time, Chur.</p>
        <div className="i15-count" role="timer" aria-label="Countdown to opening">
          {units.map((unit) => (
            <span key={unit.label}>
              <strong>{unit.value}</strong>
              <small>{unit.label}</small>
            </span>
          ))}
        </div>
      </div>

      <div className="i15-rail" aria-hidden="true">
        <span>Reformer Pilates &amp; More</span>
        <span className="i15-rail__scroll">Scroll</span>
        <span>Chur, Switzerland</span>
      </div>
    </div>
  );
}
