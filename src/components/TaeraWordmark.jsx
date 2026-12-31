import React from 'react';
import letterT from '../assets/logo-letter-t.svg?raw';
import letterAe from '../assets/logo-letter-ae.svg?raw';
import letterR from '../assets/logo-letter-r.svg?raw';
import letterA from '../assets/logo-letter-a.svg?raw';

// The TÆRA logo letters as one inline SVG. The paths come straight from the
// traced logo letters (one file per letter, all 338 units tall); `x` places each
// letter where it sits in the original logo artwork (logo-taera-mark.png,
// 1577 × 338), so the spacing matches the logo exactly.
const pathOf = (svg) => svg.match(/\sd="([^"]+)"/)?.[1] ?? '';

export const WORDMARK_WIDTH = 1577;
export const WORDMARK_HEIGHT = 338;
export const WORDMARK_LETTERS = [
  { key: 't', d: pathOf(letterT), x: 3 },
  { key: 'ae', d: pathOf(letterAe), x: 325 },
  { key: 'r', d: pathOf(letterR), x: 910 },
  { key: 'a', d: pathOf(letterA), x: 1217 },
];

/** The four letter paths, each in its own group so CSS can move one letter
    without losing its place in the word. Use inside an <svg> or <mask>. */
export function WordmarkLetters({ fill = 'currentColor', letterClassName }) {
  return WORDMARK_LETTERS.map((letter, index) => (
    <g key={letter.key} transform={`translate(${letter.x} 0)`}>
      <path className={letterClassName} d={letter.d} fill={fill} fillRule="evenodd" style={{ '--i': index }} />
    </g>
  ));
}

export default function TaeraWordmark({ className, letterClassName, label = 'TÆRA' }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${WORDMARK_WIDTH} ${WORDMARK_HEIGHT}`}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      <WordmarkLetters letterClassName={letterClassName} />
    </svg>
  );
}
