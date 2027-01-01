import React from 'react';
import { WordmarkLetters, WORDMARK_HEIGHT, WORDMARK_PATH, WORDMARK_WIDTH } from './TaeraWordmark.jsx';

/**
 * The hero's opening screen ("Through the letters"): TÆRA cut out of a dark
 * veil, then the camera flies through the Æ into the 4K reformer-glide
 * video. Styles live in styles/hero-intros.css.
 */
export default function HeroIntro({ openingMonth, openingYear, texts }) {
  return (
    <div className="intro intro--15">
      {/* A dark veil with TÆRA cut out of it: the video plays inside the letters,
          then the veil scales up around the Æ's stem until only video is left.
          The letters are real holes, not a black-and-white mask: browsers that recolour
          pages in dark mode (Samsung Internet) swap black and white and break a mask. */}
      <svg className="i15-veil" aria-hidden="true" focusable="false">
        <svg x="8%" y="25%" width="84%" height="50%" viewBox={`0 0 ${WORDMARK_WIDTH} ${WORDMARK_HEIGHT}`} overflow="visible">
          <g className="i15-veil__zoom">
            <path className="i15-veil__fill" fillRule="evenodd" d={`M-6000-6000H7600V6400H-6000Z${WORDMARK_PATH}`} />
            <WordmarkLetters letterClassName="i15-veil__letter" />
          </g>
        </svg>
      </svg>
      <p className="i15-veil-note" aria-hidden="true">
        <span>Pilates Studio</span>
        <i />
        <span>Chur</span>
      </p>

      <div className="i15-copy">
        <h1 className="intro-script i15-title"><span className="intro-write">{texts.title}</span></h1>
        <p className="i15-sub">{texts.opening(openingMonth, openingYear)}</p>
      </div>
    </div>
  );
}
