import React, { useEffect, useRef, useState } from 'react';
import useCountdown from '../hooks/useCountdown.js';
import TaeraWordmark, { WordmarkLetters, WORDMARK_HEIGHT, WORDMARK_WIDTH } from './TaeraWordmark.jsx';

/*
 * V15–V20: six intro screens for the V1 hero. All of them play the same 4K
 * reformer-glide video as V1 (Hero 11); each one changes the colour grade, the
 * layout of the "Coming soon" label and the opening animation. Styles live in
 * styles/hero-intros.css, scoped by .nl[data-intro="NN"].
 *
 * 15 Through the letters – TÆRA cut out of a dark veil, the camera flies through the Æ
 * 16 The cover          – magazine cover: giant TÆRA masthead, cover lines, label on top
 * 17 First light        – the video goes from night to golden hour, label bottom left
 * 18 Breathe            – a breathing ring (4 s in, 4 s out), viewfinder corners, label centred
 * 19 The arch           – ivory page, the video opens as an arch, "Coming | soon" either side
 * 20 The countdown      – wine-toned video, giant rolling countdown numbers, label on top
 */
export const INTRO_VERSIONS = [15, 16, 17, 18, 19, 20];

const pad = (n) => String(n).padStart(2, '0');

function openingFacts(openingDate) {
  const date = new Date(openingDate);
  const valid = !Number.isNaN(date.getTime());
  const day = valid ? pad(date.getDate()) : '01';
  const monthNumber = valid ? pad(date.getMonth() + 1) : '01';
  const year = valid ? date.getFullYear() : 2027;
  return {
    day,
    monthNumber,
    year,
    shortYear: String(year).slice(-2),
    month: valid ? new Intl.DateTimeFormat('en', { month: 'long' }).format(date) : 'January',
    weekday: valid ? new Intl.DateTimeFormat('en', { weekday: 'long' }).format(date) : 'Friday',
    time: valid ? `${pad(date.getHours())}:${pad(date.getMinutes())}` : '09:00',
    dateShort: `${day}.${monthNumber}.${year}`,
    isNewYear: day === '01' && monthNumber === '01',
  };
}

/* ---------- V15 · Through the letters ---------- */
function IntroLetters({ facts, units }) {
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
          <span>Opening {facts.dateShort}</span>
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

/* ---------- V16 · The cover ---------- */
function IntroCover({ facts, ctaUrl }) {
  return (
    <div className="intro intro--16">
      <div className="intro-grain" aria-hidden="true" />
      <p className="i16-dateline">
        <strong>N° 01</strong>
        <span>Winter {facts.year - 1}/{facts.shortYear}</span>
      </p>

      <div className="i16-page">
        <TaeraWordmark className="i16-masthead" letterClassName="i16-masthead__letter" label="TÆRA Pilates Studio" />
        <div className="i16-rule">
          <span>The Opening Issue</span>
          <span>Reformer · Mat · Pre &amp; Postnatal</span>
          <span>Chur, Switzerland</span>
        </div>

        <div className="i16-body">
          <div className="i16-lines">
            <p className="i16-line">
              <strong className="i16-line__big">{facts.day}.{facts.monthNumber}</strong>
              <b>The day we open our doors</b>
              <span>{facts.weekday} · Doors {facts.time}</span>
            </p>
            <p className="i16-line i16-line--extra">
              <b>Small groups.<br />Big change.</b>
              <span>Every class, personally cued</span>
            </p>
          </div>
          <div className="i16-lines i16-lines--right">
            <p className="i16-line">
              <em className="i16-line__tag">Members first</em>
              <b>Founding<br />Memberships</b>
              <span>Secure your spot before we open</span>
            </p>
            <p className="i16-line i16-line--extra">
              <b>Move slow.<br />Live strong.</b>
              <span>Inside: our three classes</span>
            </p>
          </div>
          <h1 className="intro-script i16-title"><span className="intro-write">Coming soon</span></h1>
        </div>

        <div className="i16-foot">
          <a className="i16-turn" href="#opening">
            Turn the page <span aria-hidden="true">↓</span>
          </a>
          <a className="i16-cta" href={ctaUrl}>
            Save my spot <span aria-hidden="true">↗</span>
          </a>
          <div className="i16-barcode" aria-hidden="true">
            <span className="i16-barcode__bars" />
            <small>N° 01 · {facts.dateShort}</small>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- V17 · First light ---------- */
function IntroFirstLight({ facts, units, ctaUrl }) {
  return (
    <div className="intro intro--17">
      <div className="i17-night" aria-hidden="true" />
      <div className="i17-sun" aria-hidden="true" />
      <div className="i17-horizon" aria-hidden="true" />
      <div className="i17-shade" aria-hidden="true" />

      <div className="i17-layout">
        <div className="i17-copy">
          <p className="i17-kicker">
            <i aria-hidden="true" />
            {facts.dateShort} — Doors {facts.time}
          </p>
          <h1 className="intro-script i17-title"><span className="intro-write">Coming soon</span></h1>
          <p className="i17-lede">
            {facts.isNewYear ? 'with the first light of the year.' : `with the first light of ${facts.day} ${facts.month}.`}
          </p>
          <p className="i17-text">
            A calm, light-filled reformer studio in Chur. Small groups, premium reformers – every level welcome.
          </p>
          <div className="i17-actions">
            <a className="i17-cta" href={ctaUrl}>
              Save my spot <span aria-hidden="true">↗</span>
            </a>
            <a className="i17-link" href="#classes">Explore the classes</a>
          </div>
        </div>

        <aside className="i17-count" role="timer" aria-label="Countdown to opening">
          <p>Until first light</p>
          <dl>
            {units.map((unit) => (
              <div key={unit.label}>
                <dd>{unit.value}</dd>
                <dt>{unit.label}</dt>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}

/* ---------- V18 · Breathe ---------- */
function IntroBreathe({ facts, units }) {
  const [days, hours, minutes, seconds] = units;
  return (
    <div className="intro intro--18">
      <div className="i18-vignette" aria-hidden="true" />
      <div className="i18-ripple" aria-hidden="true" />
      <div className="i18-ring" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <circle className="i18-ring__line" cx="100" cy="100" r="99" pathLength="1" />
          <circle className="i18-ring__breath" cx="100" cy="100" r="99" pathLength="1" />
        </svg>
      </div>

      <div className="i18-center">
        <p className="i18-cue" aria-hidden="true">
          <span>Inhale</span>
          <span>Exhale</span>
        </p>
        <h1 className="intro-script i18-title"><span className="intro-write">Coming soon</span></h1>
        <p className="i18-sub">Breathe in. We open on {facts.day} {facts.month}.</p>
      </div>

      <div className="i18-frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <p className="i18-corner i18-corner--tl">
        <span>46.85° N</span>
        <span>9.53° E</span>
      </p>
      <p className="i18-corner i18-corner--tr">
        <span>Opening day</span>
        <span>{facts.dateShort} · {facts.time}</span>
      </p>
      <p className="i18-corner i18-corner--bl">
        <span>TÆRA Pilates Studio</span>
        <span>7000 Chur, Switzerland</span>
      </p>
      <p className="i18-corner i18-corner--br" role="timer" aria-label="Countdown to opening">
        <span>Until we open</span>
        <span className="i18-time">
          {days.value}d {hours.value}h {minutes.value}m {seconds.value}s
        </span>
      </p>
    </div>
  );
}

/* ---------- V19 · The arch ---------- */
const SHORT_UNITS = { Days: 'Days', Hours: 'Hrs', Minutes: 'Min', Seconds: 'Sec' };

function IntroArch({ facts, units, ctaUrl }) {
  // The words are drawn twice: burgundy on the ivory page, and ivory clipped to
  // the arch, so each word changes colour exactly where it crosses the video.
  const words = (
    <>
      <span className="i19-word i19-word--coming"><span className="intro-write">Coming</span></span>{' '}
      <span className="i19-word i19-word--soon"><span className="intro-write">soon</span></span>
    </>
  );
  return (
    <div className="intro intro--19">
      <div className="i19-tone" aria-hidden="true" />
      <div className="i19-outline" aria-hidden="true" />
      <h1 className="i19-type i19-type--ink">{words}</h1>
      <div className="i19-type i19-type--light" aria-hidden="true">{words}</div>

      <div className="i19-side i19-side--left">
        <p className="i19-label">TÆRA Pilates Studio</p>
        <p className="i19-text">A calm, light-filled studio for Reformer Pilates &amp; more – opening in Chur this winter.</p>
        <p className="i19-tags">Reformer · Mat · Pre &amp; Postnatal</p>
      </div>

      <div className="i19-side i19-side--right">
        <p className="i19-label">Opening day</p>
        <p className="i19-date">{facts.day}.{facts.monthNumber}.{facts.shortYear}</p>
        <p className="i19-doors">{facts.weekday} · Doors {facts.time}</p>
        <p className="i19-count" role="timer" aria-label="Countdown to opening">
          {units.map((unit) => (
            <span key={unit.label}>
              <strong>{unit.value}</strong> {SHORT_UNITS[unit.label] ?? unit.label}
            </span>
          ))}
        </p>
      </div>

      <a className="i19-cta" href={ctaUrl}>
        Save my spot <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

/* ---------- V20 · The countdown ---------- */
const DIGIT_STRIP = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

/** One odometer digit. Counting down moves the strip forward; when a digit
    wraps (0 → 9, 0 → 5 …) it rolls on into the second copy of the strip and
    then jumps back without animating, so it never spins backwards. */
function RollingDigit({ digit }) {
  const [state, setState] = useState({ pos: 9 - digit, animate: false });
  const previous = useRef(digit);

  useEffect(() => {
    const from = previous.current;
    previous.current = digit;
    if (from === digit) return;
    setState({ pos: digit < from ? 9 - digit : 19 - digit, animate: true });
  }, [digit]);

  return (
    <span className="roll__digit">
      <span
        className={`roll__strip${state.animate ? '' : ' is-still'}`}
        style={{ '--pos': state.pos }}
        onTransitionEnd={() => setState((current) => (current.pos > 9 ? { pos: current.pos - 10, animate: false } : current))}
      >
        {DIGIT_STRIP.map((n, index) => (
          <span key={index}>{n}</span>
        ))}
      </span>
    </span>
  );
}

function RollingNumber({ value }) {
  const digits = Array.from(value);
  return (
    <span className="roll" aria-hidden="true">
      {digits.map((digit, index) => (
        <RollingDigit key={digits.length - index} digit={Number(digit)} />
      ))}
    </span>
  );
}

function IntroCountdown({ facts, units, ctaUrl }) {
  // The numbers start at 00 and roll to the real countdown once the screen is in.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="intro intro--20">
      <div className="i20-tint" aria-hidden="true" />
      <div className="i20-top">
        <p className="i20-kicker">
          <span>TÆRA Pilates Studio</span>
          <i aria-hidden="true" />
          <span>Chur</span>
        </p>
        <h1 className="intro-script i20-title"><span className="intro-write">Coming soon</span></h1>
        <p className="i20-sub">
          Doors open {facts.weekday}, {facts.day} {facts.month} {facts.year} · {facts.time}
        </p>
      </div>

      <div
        className="i20-clock"
        role="timer"
        aria-label={`${units[0].value} days, ${units[1].value} hours and ${units[2].value} minutes until we open`}
      >
        {units.map((unit, index) => (
          <React.Fragment key={unit.label}>
            {index > 0 && <span className="i20-colon" aria-hidden="true">:</span>}
            <span className="i20-unit">
              <span className="i20-unit__label" aria-hidden="true">{unit.label}</span>
              <RollingNumber value={ready ? unit.value.padStart(2, '0') : '0'.repeat(Math.max(2, unit.value.length))} />
            </span>
          </React.Fragment>
        ))}
      </div>

      <div className="i20-foot">
        <span>Reformer Pilates &amp; More</span>
        <a href={ctaUrl}>
          Save my spot <span aria-hidden="true">↗</span>
        </a>
        <span>Founding Memberships</span>
      </div>
    </div>
  );
}

const INTROS = {
  15: IntroLetters,
  16: IntroCover,
  17: IntroFirstLight,
  18: IntroBreathe,
  19: IntroArch,
  20: IntroCountdown,
};

export default function HeroIntro({ version, openingDate, ctaUrl }) {
  const units = useCountdown(openingDate);
  const Intro = INTROS[version];
  if (!Intro) return null;
  return <Intro facts={openingFacts(openingDate)} units={units} ctaUrl={ctaUrl} />;
}
