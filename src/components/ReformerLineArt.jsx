import React from 'react';

// Line drawing of a reformer (angled view) with labelled parts.
// Stage "frame" = the wooden structure, stage "detail" = carriage, shoulder rests,
// straps, pulleys and ropes. Both draw themselves on scroll; the labels fade in last.
const FRAME = [
  'M8 413 L825 291 V400 L8 552',
  'M8 401 L815 284 L825 291',
  'M400 479 V492 L530 487 V455',
  'M760 412 V516 L792 521 L825 532 V400',
  'M792 406 V521',
  'M445 271 H572 Q578 271 580 278 L583 288 H678 L684 283 Q688 279 694 279 L815 284',
  'M502 271 V113 Q502 108 507 108 H530 Q535 108 535 113 V271',
  'M518 132 V256',
  'M745 283 V119 Q745 114 750 114 H773 Q778 114 778 119 V285',
  'M761 180 V276',
];

const DETAIL = [
  'M100 320 L186 326',
  'M274 331 L330 336 L346 350',
  'M335 322 L500 298 L545 296',
  'M20 288 V204 Q20 186 38 186 H80 Q98 186 98 204 V288',
  'M18 288 H100 V316 H18 Z',
  'M188 296 V214 Q188 197 206 197 H254 Q272 197 272 214 V296',
  'M186 296 H274 V329 H186 Z',
  'M100 298 L186 302 M100 312 L186 318',
  'M274 301 L391 274 M274 322 L391 290',
  'M398 281 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
  'M336 347 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
  'M493 134 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
  'M737 146 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
  'M485 125 L272 213',
  'M492 146 L276 232',
  'M727 136 L404 276',
  'M736 160 L341 345',
];

const LABELS = [
  { text: 'shoulder rests', x: 208, y: 125, w: 238, caret: 'down' },
  { text: 'straps', x: 388, y: 207, w: 156, caret: 'down' },
  { text: 'frame', x: 290, y: 590, w: 194, caret: 'up' },
];

const LABEL_H = 58;

function caretPath({ x, y, caret }) {
  return caret === 'down'
    ? `M${x - 12} ${y + LABEL_H / 2} L${x} ${y + LABEL_H / 2 + 14} L${x + 12} ${y + LABEL_H / 2}`
    : `M${x - 12} ${y - LABEL_H / 2} L${x} ${y - LABEL_H / 2 - 14} L${x + 12} ${y - LABEL_H / 2}`;
}

export default function ReformerLineArt({ className = '' }) {
  return (
    <svg className={`reformer-art ${className}`} viewBox="0 90 860 545" role="img" aria-label="Reformer with shoulder rests, straps and frame">
      {FRAME.map((d) => (
        <path key={d} className="reformer-art__line" data-stage="frame" d={d} pathLength="1" />
      ))}
      {DETAIL.map((d) => (
        <path key={d} className="reformer-art__line" data-stage="detail" d={d} pathLength="1" />
      ))}
      <g className="reformer-art__labels">
        {LABELS.map((label) => (
          <g className="reformer-art__label" key={label.text}>
            <rect x={label.x - label.w / 2} y={label.y - LABEL_H / 2} width={label.w} height={LABEL_H} rx="14" />
            <path d={caretPath(label)} />
            <text x={label.x} y={label.y + 9} textAnchor="middle">{label.text}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
