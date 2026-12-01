import React from 'react';

// "Anatomy of a reformer": line drawing with dotted leaders to each labelled part.
// Stage "frame" = wooden frame, legs and risers; stage "detail" = carriage, pads,
// footbar, springs, platform, ropes and handles. Labels fade in one after another.
const FRAME = [
  'M116 313 L675 438',
  'M157 368 L628 483',
  'M116 313 L136 302 L262 277',
  'M262 277 L330 289',
  'M600 352 L822 373',
  'M116 313 V432 L148 440 V365',
  'M140 362 V424',
  'M628 483 V596 L660 606 L706 586 V470',
  'M675 438 Q680 462 706 470 L800 426 Q822 414 822 373',
  'M760 446 V538 L790 528 V433',
  'M130 305 V200 Q130 191 140 191 Q150 191 150 200 V300',
  'M222 285 V186 Q222 177 231 177 Q240 177 240 186 V281',
];

const DETAIL = [
  'M309 343 L420 302 L603 330 L497 376 Z',
  'M309 343 V353 L497 389 L603 343 V330 M497 376 V389',
  'M322 330 V286 Q322 270 338 268 Q356 268 356 284 V322',
  'M386 300 V262 Q386 250 400 250 Q414 250 414 264 V296',
  'M262 336 L292 326 L306 334 L276 344 Z',
  'M650 268 L755 236 Q765 233 767 243 Q769 252 758 256 L653 287 Q643 290 641 280 Q639 271 650 268 Z',
  'M618 412 L650 286 M631 414 L662 284',
  'M700 392 L748 258 M712 394 L760 256',
  'M716 330 L744 386 M706 362 L716 330',
  'M538 381 V404 M551 377 V401 M564 373 V397 M577 369 V393',
  'M548 401 l6 -7 l6 7 l6 -7 l6 7 l6 -7 l6 7 l6 -7 l6 7 l6 -7 l6 7',
  'M670 434 L812 370 L824 376 L684 442 Z',
  'M140 207 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
  'M231 190 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
  'M146 207 L288 237 M238 191 L372 211',
  'M144 211 L278 334 M236 195 L392 300',
  'M288 236 L372 232 Q378 236 372 242 L350 258 Q344 262 338 256 Z',
  'M372 210 L450 214 Q456 218 450 223 L428 235 Q422 238 418 232 Z',
];

// parts that get a soft fill once drawn (carriage top, footbar, platform)
const SOLID = new Set([0, 5, 11]);

const LABELS = [
  {"text":"Straps","x":445,"y":108,"anchor":"start","leader":"M330 232 C 310 190, 320 160, 350 138 S 392 114, 394 112","head":"M380 108 L395 111 L391 125"},
  {"text":"Shoulder","text2":"pads","x":553,"y":150,"anchor":"middle","leader":"M418 268 C 440 282, 480 285, 498 262 S 520 215, 527 203","head":"M516 206 L528 201 L531 214"},
  {"text":"Footbar","x":785,"y":172,"anchor":"start","leader":"M707 253 C 702 222, 718 196, 744 184 S 768 174, 772 173","head":"M760 168 L773 173 L762 182"},
  {"text":"Springs","x":845,"y":268,"anchor":"start","leader":"M590 390 L822 268","head":""},
  {"text":"Risers","x":110,"y":263,"anchor":"end","leader":"M150 257 L118 257","head":"M124 251 L116 257 L124 263"},
  {"text":"Rails","x":90,"y":473,"anchor":"end","leader":"M205 343 C 200 380, 196 420, 175 448 S 120 476, 98 466","head":""},
  {"text":"Headrest","x":218,"y":472,"anchor":"start","leader":"M262 340 L262 436","head":"M255 430 L262 440 L269 430"},
  {"text":"Carriage","x":415,"y":507,"anchor":"start","leader":"M462 388 L462 478","head":"M454 470 L462 482 L470 470"},
  {"text":"Platform","x":798,"y":578,"anchor":"start","leader":"M792 402 C 830 410, 848 440, 846 480 L845 544","head":"M838 538 L845 550 L852 538"},
];

export default function ReformerAnatomy({ className = '' }) {
  return (
    <svg
      className={`anatomy-art ${className}`}
      viewBox="0 78 990 534"
      role="img"
      aria-label="Reformer with its parts: straps, shoulder pads, footbar, springs, risers, rails, headrest, carriage and platform"
    >
      {FRAME.map((d) => (
        <path key={d} className="anatomy-art__line" data-stage="frame" d={d} pathLength="1" />
      ))}
      {DETAIL.map((d, index) => (
        <path
          key={d}
          className="anatomy-art__line"
          data-stage="detail"
          data-solid={SOLID.has(index) ? '' : undefined}
          d={d}
          pathLength="1"
        />
      ))}
      {LABELS.map((label, index) => (
        <g className="anatomy-art__label" key={label.text} style={{ '--i': index }}>
          <path className="anatomy-art__leader" d={label.leader} />
          {label.head && <path className="anatomy-art__head" d={label.head} />}
          <text x={label.x} y={label.y} textAnchor={label.anchor}>
            {label.text.toUpperCase()}
            {label.text2 && <tspan x={label.x} dy="28">{label.text2.toUpperCase()}</tspan>}
          </text>
        </g>
      ))}
    </svg>
  );
}
