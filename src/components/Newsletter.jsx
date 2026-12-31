import React, { useEffect, useRef, useState } from 'react';
import Countdown from './Countdown.jsx';
import ReformerLineArt from './ReformerLineArt.jsx';
import ReformerAnatomy from './ReformerAnatomy.jsx';
import HeroIntro, { INTRO_VERSIONS } from './HeroIntro.jsx';

import heroImg from '../assets/hero.jpg';
import logoTaera from '../assets/logo-taera.png';
import logoIcon from '../assets/logo-icon-ivory.png';
import logoLetterT from '../assets/logo-letter-t.svg';
import logoLetterAe from '../assets/logo-letter-ae.svg';
import logoLetterR from '../assets/logo-letter-r.svg';
import logoLetterA from '../assets/logo-letter-a.svg';
import classSculpt from '../assets/class-sculpt-mat.jpg';
import classReformer from '../assets/class-reformer-studio.jpg';
import classPrenatal from '../assets/class-prenatal-studio.jpg';
import studioVideo from '../assets/studio-teaser.mp4';
import studioPoster from '../assets/studio-teaser-poster.jpg';
import reformerStudioVideo from '../assets/hero-reformer-studio.mp4';
import reformerStudioPoster from '../assets/hero-reformer-studio-poster.jpg';
import goldenStudioVideo from '../assets/hero-golden-studio.mp4';
import goldenStudioPoster from '../assets/hero-golden-studio-poster.jpg';
import reformerGlideVideo from '../assets/hero-reformer-glide.mp4';
import reformerGlidePoster from '../assets/hero-reformer-glide-poster.jpg';
import reformerGlide4kVideo from '../assets/hero-reformer-glide-4k.mp4';
import reformerGlide4kPoster from '../assets/hero-reformer-glide-4k-poster.jpg';
import reformerGlideWideVideo from '../assets/hero-reformer-glide-wide.mp4';
import reformerGlideWidePoster from '../assets/hero-reformer-glide-wide-poster.jpg';

const CLASSES = [
  {
    title: 'Sculpt & Tone',
    img: classSculpt,
    alt: 'Woman doing a side stretch on a mat',
    pos: '50% 45%',
    kind: 'Mat',
    panelPos: '62% 50%',
    text: 'Mat work that stretches and strengthens – long, lean lines built through slow, controlled flow.',
    points: ['Mat work & deep stretch', 'Long, lean strength', 'Every level welcome'],
  },
  {
    title: 'Reformer Pilates',
    img: classReformer,
    alt: 'Woman kneeling on a reformer with one leg extended',
    pos: '50% 72%',
    kind: 'Reformer',
    panelPos: '58% 60%',
    featured: true,
    text: 'Our signature class on the reformer – spring resistance for deep core strength, posture and control.',
    points: ['Premium reformers', 'Small groups, personal cues', 'Beginner to advanced'],
  },
  {
    title: 'Pre & Postnatal',
    img: classPrenatal,
    alt: 'Pregnant woman kneeling on a mat',
    pos: '50% 30%',
    kind: 'Pregnancy & after',
    panelPos: '55% 40%',
    text: 'Gentle, adapted movement for pregnancy and the months after – breath, core and pelvic floor at your pace.',
    points: ['Adapted for each trimester', 'Core & pelvic floor focus', 'Calm, supportive pace'],
  },
];

// The big footer TÆRA uses the logo's own letters, traced from the logo artwork
// into SVG so they stay sharp at any size. One file per letter so each one can
// rise on its own while scrolling. Each SVG keeps the old PNG's canvas, so `ratio`
// (width / height) is unchanged.
const FOOTER_WORDMARK = [
  { letter: 'T', src: logoLetterT, ratio: 0.8994 },
  { letter: 'Æ', src: logoLetterAe, ratio: 1.284 },
  { letter: 'R', src: logoLetterR, ratio: 0.8018 },
  { letter: 'A', src: logoLetterA, ratio: 1.0503 },
];
const FOOTER_LOCKUP = Array.from('TÆRA PILATES STUDIO');
const FOOTER_WIDE = Array.from('Tæra Pilates Studio');
const letterStyle = ({ src, ratio }, index) => ({ '--i': index, '--mask': `url("${src}")`, '--ratio': ratio });

// One background colour for everything below the hero video – all from the TÆRA palette.
const PAGE_THEMES = [
  { name: 'Espresso', swatch: '#301d16' },
  { name: 'Burgundy', swatch: '#511c24' },
  { name: 'Olive', swatch: '#6b6a55' },
  { name: 'Taupe', swatch: '#af9c8b' },
  { name: 'Sand', swatch: '#d2bfae' },
  { name: 'Ivory', swatch: '#efe5dc' },
];
// Version numbers stay fixed, so a removed version leaves a gap (00 = hide the section).
const RAIL_OPTIONS = {
  hero: [0, 1, 3, 6, 7, 8, 9, 10, 11, 12],
  opening: [0, 1, 2, 3, 5, 7, 8, 9, 10, 11],
  letter: [0, 1, 2, 3, 4, 5],
  classes: [0, 1, 2, 3, 5, 6, 7, 9, 10, 11, 12],
  facts: [0, 1, 2, 4],
  footer: [0, 1, 7, 8, 9, 10, 11, 12],
  theme: PAGE_THEMES.map((_, index) => index + 1),
};
// Hero variants that play their own video instead of the page's hero video.
const HERO_VIDEO_SWAPS = {
  8: { key: 'reformer', src: reformerStudioVideo, poster: reformerStudioPoster },
  9: { key: 'golden', src: goldenStudioVideo, poster: goldenStudioPoster },
  10: { key: 'glide', src: reformerGlideVideo, poster: reformerGlidePoster },
  11: { key: 'glide-4k', src: reformerGlide4kVideo, poster: reformerGlide4kPoster },
  12: { key: 'glide-wide', src: reformerGlideWideVideo, poster: reformerGlideWidePoster },
};
// Sections that can take their own colour from PAGE_THEMES (0 = follow the page colour in "Colors").
const TONE_SECTIONS = ['opening', 'letter', 'classes', 'facts', 'footer'];

/* Shared pieces for the dark "Our classes" versions (10–12) */
function TitleLockup() {
  return (
    <h2 className="title-lockup">
      <span className="title-lockup__big" role="img" aria-label="TÆRA" />
      <span className="title-lockup__stack">
        <span className="title-lockup__tag">Mat · Reformer · Prenatal</span>
        <span className="title-lockup__word">Classes</span>
      </span>
    </h2>
  );
}

function SparkleGlyph() {
  return (
    <svg className="class-showcase__glyph" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 2c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10Z" />
    </svg>
  );
}

const pad = (n) => String(n).padStart(2, '0');
const clamp01 = (value) => Math.min(1, Math.max(0, value));

function formatDate(date) {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? '' : `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

function formatTime(date) {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? '' : `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * TÆRA newsletter – one responsive component.
 * ≥ 761px: wide web layout (nav, side-by-side columns).
 * ≤ 760px: mobile / email-style layout (centered hero, stacked sections).
 * All switching happens in CSS (styles/newsletter.css).
 */
export default function Newsletter({
  openingDate = '2027-01-01T09:00:00',
  ctaUrl = '#',
  address = '[STREET & NO.]',
  email = 'hello@[YOUR-DOMAIN].ch',
  phone = '+41 81 000 000',
  instagramHandle = 'taerastudio',
  instagramUrl = `https://www.instagram.com/${instagramHandle}/`,
  websiteUrl = '#',
  heroVideo = studioVideo,
  heroPoster = studioPoster,
  version = 1,
}) {
  const newsletterRef = useRef(null);
  const [showFloatingDate, setShowFloatingDate] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const [railOpen, setRailOpen] = useState(false);
  const [stackActive, setStackActive] = useState(0);
  const [openPanel, setOpenPanel] = useState(1);
  // What the page shows when it first opens (0 = section hidden).
  const [variants, setVariants] = useState({
    // Main page opens on Hero 11 (4K reformer glide), and so do the intro
    // versions V15–V20. V12 and V14 keep Hero 01, which plays their own video.
    hero: version === 1 || INTRO_VERSIONS.includes(version) ? 11 : 1,
    opening: 11,
    letter: 0,
    classes: 12,
    facts: 1,
    footer: 9,
    theme: 1,
  });
  const [sectionTones, setSectionTones] = useState(() => Object.fromEntries(TONE_SECTIONS.map((key) => [key, 0])));
  const toneOf = (key) => sectionTones[key] || undefined;
  // V15–V20 replace the hero's "Coming soon" with their own intro screen, as
  // long as Hero 11 (the V1 video) is chosen.
  const intro = INTRO_VERSIONS.includes(version) && variants.hero === 11 ? version : undefined;
  const [showVideoIntro, setShowVideoIntro] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return window.sessionStorage.getItem('taera-video-intro') !== 'seen';
  });
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const dateLabel = formatDate(openingDate);
  const timeLabel = formatTime(openingDate);
  const parsedOpeningDate = new Date(openingDate);
  const openingDay = Number.isNaN(parsedOpeningDate.getTime()) ? '01' : pad(parsedOpeningDate.getDate());
  const openingMonthYear = Number.isNaN(parsedOpeningDate.getTime())
    ? 'JANUARY 2027'
    : `${new Intl.DateTimeFormat('en', { month: 'long' }).format(parsedOpeningDate).toUpperCase()} ${parsedOpeningDate.getFullYear()}`;
  const posterDate = Number.isNaN(parsedOpeningDate.getTime())
    ? { day: '01 January', weekday: 'FRIDAY · 2027' }
    : {
      day: `${pad(parsedOpeningDate.getDate())} ${new Intl.DateTimeFormat('en', { month: 'long' }).format(parsedOpeningDate)}`,
      weekday: `${new Intl.DateTimeFormat('en', { weekday: 'long' }).format(parsedOpeningDate).toUpperCase()} · ${parsedOpeningDate.getFullYear()}`,
    };

  useEffect(() => {
    const root = newsletterRef.current;
    if (!root) return undefined;

    const targets = root.querySelectorAll('[data-reveal]');
    const revealAll = () => targets.forEach((target) => target.setAttribute('data-visible', 'true'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealObserver = null;
    let dateObserver = null;
    let updateFloatingDate = null;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
    } else {
      root.classList.add('nl--motion-ready');
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-visible', 'true');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
      );
      targets.forEach((target) => revealObserver.observe(target));
    }

    const openingDateCard = root.querySelector('.opening__date');
    if (openingDateCard && 'IntersectionObserver' in window) {
      dateObserver = new IntersectionObserver(
        ([entry]) => setShowFloatingDate(!entry.isIntersecting),
        { threshold: 0.1 }
      );
      dateObserver.observe(openingDateCard);
    } else if (openingDateCard) {
      updateFloatingDate = () => setShowFloatingDate(openingDateCard.getBoundingClientRect().bottom <= 0);
      window.addEventListener('scroll', updateFloatingDate, { passive: true });
      updateFloatingDate();
    }

    // Flag when the footer is on screen so the floating date card can step aside
    // instead of covering the footer links.
    const footer = root.querySelector('#footer');
    let footerObserver = null;
    if (footer && 'IntersectionObserver' in window) {
      footerObserver = new IntersectionObserver(([entry]) => {
        root.classList.toggle('nl--footer-in-view', entry.isIntersecting);
      });
      footerObserver.observe(footer);
    }

    return () => {
      revealObserver?.disconnect();
      dateObserver?.disconnect();
      footerObserver?.disconnect();
      root.classList.remove('nl--footer-in-view');
      if (updateFloatingDate) window.removeEventListener('scroll', updateFloatingDate);
    };
  }, []);

  // Classes 09: a pinned card where each new photo slides up over the previous one
  // and the class text switches with it.
  useEffect(() => {
    const root = newsletterRef.current;
    if (!root || variants.classes !== 9) return undefined;

    const track = root.querySelector('.class-stack__track');
    const photos = Array.from(root.querySelectorAll('.class-stack__photo'));
    if (!track || photos.length < 2) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const steps = photos.length - 1;
    let frame = null;
    const update = () => {
      frame = null;
      const rect = track.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp01(-rect.top / distance) * steps;

      photos.forEach((photo, index) => {
        let enter = index === 0 ? 1 : clamp01((progress - (index - 1) - 0.15) / 0.7);
        let covered = index === steps ? 0 : clamp01((progress - index - 0.15) / 0.7);
        if (reduceMotion) {
          enter = Math.round(enter);
          covered = 0;
        }
        photo.style.setProperty('--enter', enter.toFixed(4));
        photo.style.setProperty('--covered', covered.toFixed(4));
      });
      track.style.setProperty('--stack-progress', (progress / steps).toFixed(4));
      root.classList.toggle('nl--stack-pinned', rect.top <= 1 && rect.bottom >= window.innerHeight - 1);
      const active = Math.min(steps, Math.max(0, Math.round(progress)));
      setStackActive((current) => (current === active ? current : active));
    };
    const requestUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
      track.style.removeProperty('--stack-progress');
      root.classList.remove('nl--stack-pinned');
      photos.forEach((photo) => {
        photo.style.removeProperty('--enter');
        photo.style.removeProperty('--covered');
      });
    };
  }, [variants.classes]);

  // Opening 10 + 11: the section pins to the screen while the reformer drawing draws itself
  // (frame first, then the parts, labels last); then the page scrolls on.
  useEffect(() => {
    const root = newsletterRef.current;
    if (!root || ![10, 11].includes(variants.opening)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const section = root.querySelector('.opening-art');
    const drawing = root.querySelector(variants.opening === 11 ? '.opening-art__anatomy' : '.opening-art__drawing');
    const lines = drawing ? Array.from(drawing.querySelectorAll('path[data-stage]')) : [];
    const labelGroups = drawing ? Array.from(drawing.querySelectorAll('.anatomy-art__label')) : [];
    if (!section || !drawing || !lines.length) return undefined;
    const frameLines = lines.filter((line) => line.dataset.stage === 'frame');
    const detailLines = lines.filter((line) => line.dataset.stage === 'detail');

    let frame = null;
    const update = () => {
      frame = null;
      const viewport = window.innerHeight;
      const rect = section.getBoundingClientRect();
      let progress;
      if (rect.height > viewport + 1) {
        // pinned (desktop): start a little before the pin, finish just before it releases
        const lead = viewport * 0.35;
        progress = clamp01((lead - rect.top) / (rect.height - viewport + lead));
      } else {
        // not pinned (mobile): draw while the drawing travels up the screen
        progress = clamp01((viewport - drawing.getBoundingClientRect().top) / (viewport * 0.8));
      }
      const ease = (value) => 1 - (1 - value) ** 2;
      frameLines.forEach((line, index) => {
        const local = clamp01((progress - index * 0.02) / 0.38);
        line.style.strokeDashoffset = (1 - ease(local)).toFixed(4);
      });
      detailLines.forEach((line, index) => {
        const local = clamp01((progress - 0.3 - index * 0.016) / 0.3);
        line.style.strokeDashoffset = (1 - ease(local)).toFixed(4);
      });
      drawing.style.setProperty('--solid', clamp01((progress - 0.55) / 0.25).toFixed(3));
      drawing.style.setProperty('--labels', clamp01((progress - 0.86) / 0.12).toFixed(3));
      labelGroups.forEach((label, index) => {
        label.style.setProperty('--label', clamp01((progress - 0.76 - index * 0.016) / 0.1).toFixed(3));
      });
    };
    const requestUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    drawing.classList.add('is-scroll-drawn');
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
      drawing.classList.remove('is-scroll-drawn');
      drawing.style.removeProperty('--labels');
      drawing.style.removeProperty('--solid');
      lines.forEach((line) => line.style.removeProperty('stroke-dashoffset'));
      labelGroups.forEach((label) => label.style.removeProperty('--label'));
    };
  }, [variants.opening]);

  // Footer 10: the footer pins, the contact card lifts up and reveals the TÆRA
  // wordmark below it; the letters rise one by one (same idea as Footer 09).
  useEffect(() => {
    const root = newsletterRef.current;
    if (!root || ![10, 11, 12].includes(variants.footer)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const wrapper = root.querySelector('.footer-lift');
    const wordmark = root.querySelector('.footer-lift__wordmark');
    const letters = Array.from(root.querySelectorAll('.footer-lift__letter'));
    if (!wrapper || !wordmark || !letters.length) return undefined;

    let frame = null;
    const update = () => {
      frame = null;
      const viewport = window.innerHeight;
      const rect = wrapper.getBoundingClientRect();
      const pinned = rect.height > viewport + 1;
      let lift = 1;
      let progress;
      if (pinned) {
        progress = clamp01(-rect.top / (rect.height - viewport));
        lift = 1 - (1 - clamp01(progress / 0.55)) ** 2;
      } else {
        const remaining = Math.max(0, document.documentElement.scrollHeight - (window.scrollY + viewport));
        const entered = viewport - wordmark.getBoundingClientRect().top;
        progress = entered <= 0 ? 0 : clamp01(entered / (entered + remaining));
      }
      wrapper.style.setProperty('--lift', lift.toFixed(4));
      wrapper.style.setProperty('--sub', clamp01((progress - (pinned ? 0.86 : 0.85)) / (pinned ? 0.12 : 0.15)).toFixed(3));
      root.classList.toggle('nl--footer-landing', progress > 0);
      const fromCentre = root.dataset.footerVariant === '12';
      letters.forEach((letter, index) => {
        const isFullLockup = ['10', '11', '12'].includes(root.dataset.footerVariant);
        // Footer 12: letters appear from the middle of the word outwards
        const order = fromCentre ? Math.abs(index - (letters.length - 1) / 2) : index;
        const step = fromCentre ? 0.045 : 0.025;
        const start = pinned
          ? (isFullLockup ? 0.18 + order * step : 0.2 + order * 0.1)
          : (isFullLockup ? 0.1 + order * step : 0.12 + order * 0.11);
        const local = clamp01((progress - start) / (isFullLockup ? 0.35 : pinned ? 0.42 : 0.48));
        letter.style.setProperty('--letter-progress', (1 - (1 - local) ** 3).toFixed(4));
      });
    };
    const requestUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    wrapper.classList.add('footer-lift--scroll');
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
      root.classList.remove('nl--footer-landing');
      wrapper.classList.remove('footer-lift--scroll');
      wrapper.style.removeProperty('--lift');
      wrapper.style.removeProperty('--sub');
      letters.forEach((letter) => letter.style.removeProperty('--letter-progress'));
    };
  }, [variants.footer]);

  // Footer 09: the TÆRA wordmark rises letter by letter while you scroll,
  // and settles into the footer exactly when the page ends.
  useEffect(() => {
    const root = newsletterRef.current;
    if (!root || variants.footer !== 9) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const card = root.querySelector('.taera-footer');
    const wordmark = root.querySelector('.taera-footer__wordmark');
    const letters = Array.from(root.querySelectorAll('.taera-footer__letter'));
    if (!card || !wordmark || !letters.length) return undefined;

    let frame = null;
    const update = () => {
      frame = null;
      const viewport = window.innerHeight;
      const remaining = Math.max(0, document.documentElement.scrollHeight - (window.scrollY + viewport));
      const entered = viewport - wordmark.getBoundingClientRect().top;
      // 0 when the wordmark's slot reaches the bottom of the screen, 1 at the very end of the page.
      const progress = entered <= 0 ? 0 : clamp01(entered / (entered + remaining));

      root.classList.toggle('nl--footer-landing', progress > 0);
      letters.forEach((letter, index) => {
        const local = clamp01((progress - 0.12 - index * 0.11) / 0.48);
        letter.style.setProperty('--letter-progress', (1 - (1 - local) ** 3).toFixed(4));
      });
    };
    const requestUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    card.classList.add('taera-footer--scroll');
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
      root.classList.remove('nl--footer-landing');
      card.classList.remove('taera-footer--scroll');
      letters.forEach((letter) => letter.style.removeProperty('--letter-progress'));
    };
  }, [variants.footer]);

  useEffect(() => {
    if (!showVideoIntro) return undefined;

    const finishIntro = () => {
      window.sessionStorage.setItem('taera-video-intro', 'seen');
      setShowVideoIntro(false);
    };
    const timer = window.setTimeout(finishIntro, 3200);
    return () => window.clearTimeout(timer);
  }, [showVideoIntro]);

  return (
    <main
      className="nl nl--section-editor"
      ref={newsletterRef}
      data-hero-variant={variants.hero}
      data-opening-variant={variants.opening}
      data-letter-variant={variants.letter}
      data-classes-variant={variants.classes}
      data-facts-variant={variants.facts}
      data-footer-variant={variants.footer}
      data-theme={variants.theme}
      data-version={version}
      data-intro={intro}
    >
      <aside className={`section-rail ${railOpen ? 'is-expanded' : 'is-collapsed'}`} aria-label="Section design variants">
        <button
          className="section-rail__toggle"
          type="button"
          aria-expanded={railOpen}
          aria-controls="section-rail-panel"
          aria-label={railOpen ? 'Hide section variants' : 'Show section variants'}
          onClick={() => {
            setRailOpen((current) => !current);
            setOpenSection(null);
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
        <div className="section-rail__panel" id="section-rail-panel" hidden={!railOpen}>
        <div className="section-rail__title">Variants</div>
        {[
          ['hero', 'Hero'],
          ['opening', 'Opening'],
          ['letter', 'Letter'],
          ['classes', 'Classes'],
          ['facts', 'Details'],
          ['footer', 'Footer'],
          ['theme', 'Colors'],
        ].map(([key, label]) => (
          <div className={`section-rail__group ${openSection === key ? 'is-open' : ''}`} key={key}>
            <button
              className="section-rail__section"
              type="button"
              aria-expanded={openSection === key}
              onClick={() => {
                setOpenSection(openSection === key ? null : key);
                document.getElementById(key === 'facts' ? 'details' : key)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            >
              <span>
                {sectionTones[key] > 0 && (
                  <i className="section-rail__swatch" style={{ background: PAGE_THEMES[sectionTones[key] - 1].swatch }} aria-hidden="true" />
                )}
                {label}
              </span>
              <strong>{variants[key] === 0 ? '00' : String(variants[key]).padStart(2, '0')}</strong>
            </button>
            <div className="section-rail__options" aria-label={`${label} variants`}>
              {RAIL_OPTIONS[key].map((variant) => {
                const theme = key === 'theme' ? PAGE_THEMES[variant - 1] : null;
                let optionLabel = `Choose ${label} version ${variant}`;
                if (theme) optionLabel = `Page colour ${theme.name}`;
                else if (variant === 0) optionLabel = `Hide ${label} section`;
                return (
                  <button
                    key={variant}
                    type="button"
                    className={variants[key] === variant ? 'is-current' : ''}
                    aria-label={optionLabel}
                    title={theme?.name}
                    aria-pressed={variants[key] === variant}
                    onClick={() => setVariants((current) => ({ ...current, [key]: variant }))}
                  >
                    {theme && <i className="section-rail__swatch" style={{ background: theme.swatch }} aria-hidden="true" />}
                    {String(variant).padStart(2, '0')}
                  </button>
                );
              })}
              {TONE_SECTIONS.includes(key) && (
                <div className="section-rail__tones" role="group" aria-label={`${label} colour`}>
                  <span className="section-rail__tones-title">Colour</span>
                  <button
                    type="button"
                    className={`section-rail__tones-page ${sectionTones[key] === 0 ? 'is-current' : ''}`}
                    aria-label={`${label} follows the page colour`}
                    aria-pressed={sectionTones[key] === 0}
                    onClick={() => setSectionTones((current) => ({ ...current, [key]: 0 }))}
                  >
                    Page
                  </button>
                  {PAGE_THEMES.map((theme, index) => (
                    <button
                      key={theme.name}
                      type="button"
                      className={`section-rail__tone ${sectionTones[key] === index + 1 ? 'is-current' : ''}`}
                      style={{ '--swatch': theme.swatch }}
                      aria-label={`${label} colour ${theme.name}`}
                      title={theme.name}
                      aria-pressed={sectionTones[key] === index + 1}
                      onClick={() => setSectionTones((current) => ({ ...current, [key]: index + 1 }))}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        </div>
      </aside>

      {/* The opening intro plays the page's own video (Hero 01–07, V12, V14). Heroes
          with their own video (08–12) skip it, so the page opens straight on that video. */}
      {showVideoIntro && variants.hero !== 0 && !HERO_VIDEO_SWAPS[variants.hero] && (
        <div className="video-intro" role="presentation" onAnimationEnd={(event) => {
          if (event.animationName === 'videoIntroExit') {
            window.sessionStorage.setItem('taera-video-intro', 'seen');
            setShowVideoIntro(false);
          }
        }}>
          <video
            className="video-intro__video"
            src={heroVideo}
            poster={heroPoster}
            muted
            autoPlay
            playsInline
            aria-hidden="true"
          />
          <div className="video-intro__shade" aria-hidden="true" />
          <div className="video-intro__copy" aria-label="TÆRA Studio coming soon">
            <span>TÆRA Studio</span>
            <strong>Coming soon</strong>
            <small>Reformer Pilates · Chur</small>
          </div>
          <button className="video-intro__skip" type="button" onClick={() => {
            window.sessionStorage.setItem('taera-video-intro', 'seen');
            setShowVideoIntro(false);
          }}>Skip</button>
        </div>
      )}

      {showFloatingDate && ![0, 8, 9, 10, 11].includes(variants.opening) && (
        <a className="opening__floating-date" href="#opening" aria-label={`Opening day ${openingDay} ${openingMonthYear}`}>
          <span>Opening day</span>
          <strong>{openingDay}</strong>
          <span>{openingMonthYear}</span>
        </a>
      )}

      {/* ---------- Hero ---------- */}
      <section className="hero" id="hero">
        {/* Hero 08–12 swap in their own studio videos */}
        <video
          key={HERO_VIDEO_SWAPS[variants.hero]?.key ?? 'studio'}
          className="hero__video"
          src={HERO_VIDEO_SWAPS[variants.hero]?.src ?? heroVideo}
          poster={HERO_VIDEO_SWAPS[variants.hero]?.poster ?? heroPoster}
          muted
          autoPlay
          loop
          playsInline
          aria-label="TÆRA Studio curtain video"
        />
        <img className="hero__img" src={heroImg} alt="Woman performing a stretch on a reformer" />
        <div className="hero__shade" aria-hidden="true" />
        {intro && <HeroIntro version={intro} openingDate={openingDate} ctaUrl={ctaUrl} />}

        <header className="hero__nav container" data-reveal="nav">
          <img className="hero__logo" src={logoTaera} alt="TÆRA Pilates Studio" />
          <nav className="hero__links" aria-label="Newsletter sections">
            <a href="#classes">Classes</a>
            <a href="#opening">Opening</a>
            <details className="hero__version-menu">
              <summary aria-label="Choose a design version">V</summary>
              <div className="hero__version-options" aria-label="Design versions">
                {Array.from({ length: 20 }, (_, index) => {
                  const option = index + 1;
                  return (
                    <a
                      key={option}
                      href={option === 1 ? '/' : `/v${option}`}
                      aria-current={option === version ? 'page' : undefined}
                    >
                      V{option}
                    </a>
                  );
                })}
              </div>
            </details>
            <a className="btn btn--pill btn--sm" href={ctaUrl}>
              Save my spot
            </a>
          </nav>
        </header>

        {!intro && (
          <div className="hero__headline container" data-reveal="headline">
            <h1>Coming soon</h1>
            <p>it's almost time, Chur.</p>
          </div>
        )}
      </section>

      {/* ---------- Grand Opening glass panel ---------- */}
      <div id="opening" className="opening container" data-tone={toneOf('opening')}>
        <div className="opening__panel" data-reveal="panel">
          <aside className="opening__date" aria-label={`Opening day ${openingDay} ${openingMonthYear}`}>
            <span className="opening__date-label">Opening day</span>
            <span className="opening__date-day">{openingDay}</span>
            <span className="opening__date-month">{openingMonthYear}</span>
            <div className="opening__date-time">
              <span>Doors open</span>
              <time dateTime={openingDate}>{timeLabel}</time>
            </div>
          </aside>
          <div className="opening__content">
            <div className="opening__meta">TÆRA Studio · Chur</div>
            <h2 className="opening__title">Grand Opening</h2>
            <Countdown target={openingDate} variant="pills" />
            <p className="opening__text">
              Reformer Pilates &amp; More + <strong>Founding</strong> Memberships. A calm, light-filled studio in Chur,
              Switzerland.
            </p>
            <a className="btn btn--pill opening__cta" href={ctaUrl}>
              Stay Tuned
            </a>
          </div>
        </div>

        {/* Opening 08 – "Grand OPENING" poster with two marquee bands that never stop moving */}
        <section className="opening-poster" aria-labelledby="opening-poster-title">
          <div className="opening-poster__head" data-reveal="headline">
            <p className="opening-poster__kicker">Meet the TÆRA team in Chur!</p>
            <h2 className="opening-poster__title" id="opening-poster-title">
              <span className="opening-poster__grand">Grand</span>
              <span className="opening-poster__opening">Opening</span>
            </h2>
            <p className="opening-poster__sub">Find your strength, connect with your body.</p>
          </div>

          <div className="opening-poster__bands" aria-hidden="true">
            {[
              { key: 'a', items: ['Grand Opening', 'TÆRA Studio Chur', `Doors ${timeLabel}`], sparkle: true },
              { key: 'b', items: ['Reformer Pilates & More', 'Founding Memberships'], sparkle: false },
            ].map((band) => (
              <div className={`opening-poster__band opening-poster__band--${band.key}`} key={band.key}>
                <div className="marquee__track">
                  {[0, 1].map((copy) => (
                    <div className="marquee__group" key={copy}>
                      {[0, 1, 2].flatMap((round) => band.items.map((item) => (
                        <span className="marquee__item" key={`${round}-${item}`}>
                          {item}
                          {band.sparkle ? (
                            <svg className="marquee__sparkle" viewBox="0 0 24 24">
                              <path d="M12 2c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10Z" />
                            </svg>
                          ) : (
                            <span className="marquee__dot">·</span>
                          )}
                        </span>
                      )))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="opening-poster__bottom" data-reveal="panel">
            <dl className="opening-poster__facts">
              <div>
                <dt>{posterDate.day}</dt>
                <dd>{posterDate.weekday}</dd>
              </div>
              <div>
                <dt>Doors</dt>
                <dd><time dateTime={openingDate}>{timeLabel}</time></dd>
              </div>
              <div>
                <dt>TÆRA</dt>
                <dd>Studio · Chur</dd>
              </div>
            </dl>

            <div className="opening-poster__card">
              <p className="opening-poster__card-title">Be there<br />on day one</p>
              <p className="opening-poster__card-text">
                Leave your email and get the <strong>opening schedule</strong> first.
              </p>
              <div className="opening-poster__card-end">
                <span className="opening-poster__logo" aria-hidden="true" />
                <a className="opening-poster__cta" href={ctaUrl}>Stay Tuned</a>
              </div>
            </div>
          </div>
        </section>

        {/* Opening 09 – the Grand Opening as a ticket with a tear-off "Founding member" stub */}
        <section className="opening-ticket" aria-labelledby="opening-ticket-title">
          <svg className="opening-ticket__waves" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="opening-ticket-waves" width="120" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
                <path d="M0 22 C 20 6, 40 6, 60 22 S 100 38, 120 22" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#opening-ticket-waves)" />
          </svg>

          <div className="opening-ticket__ticket" data-reveal="panel">
            <div className="opening-ticket__main">
              <p className="opening-ticket__kicker">You’re invited to our very first class.</p>
              <h2 className="opening-ticket__title" id="opening-ticket-title">
                <span className="opening-ticket__grand">Grand</span>
                <span className="opening-ticket__opening">Opening</span>
              </h2>
              <p className="opening-ticket__sub">Find your strength, connect with your body.</p>

              <dl className="opening-ticket__facts">
                <div>
                  <dt>{posterDate.day}</dt>
                  <dd>{posterDate.weekday}</dd>
                </div>
                <div>
                  <dt>Doors</dt>
                  <dd><time dateTime={openingDate}>{timeLabel}</time></dd>
                </div>
                <div>
                  <dt>TÆRA</dt>
                  <dd>Studio · Chur</dd>
                </div>
              </dl>
            </div>

            <div className="opening-ticket__stub">
              <span className="opening-ticket__member">Founding<br />member</span>
              <strong className="opening-ticket__date">{openingDay}.{pad(parsedOpeningDate.getMonth() + 1 || 1)}</strong>
              <span className="opening-ticket__logo" role="img" aria-label="TÆRA" />
              <span className="opening-ticket__barcode" aria-hidden="true" />
            </div>
          </div>

          <div className="opening-ticket__bottom">
            <Countdown target={openingDate} variant="pills" />
            <a className="opening-ticket__cta" href={ctaUrl}>Stay Tuned</a>
          </div>
        </section>

        {/* Opening 10 + 11 – "Body • Mind • Soul": pins while the reformer drawing draws itself on scroll
            (10 = reformer with three labels, 11 = full reformer "anatomy" with nine labels) */}
        <section className="opening-art" aria-labelledby="opening-art-title">
          <div className="opening-art__sticky">
            <div className="opening-art__inner">
              <h2 className="opening-art__title" id="opening-art-title">
                Body <i aria-hidden="true">•</i> Mind <i aria-hidden="true">•</i> Soul
              </h2>
              <p className="opening-art__sub">how we shape the quality of our life</p>

              <div className="opening-art__meta">
                <p className="opening-art__when">
                  <strong>{posterDate.day}</strong>
                  <strong>Doors <time dateTime={openingDate}>{timeLabel}</time></strong>
                </p>
                <span className="opening-art__divider" aria-hidden="true" />
                <p className="opening-art__where">
                  <strong>TÆRA</strong>
                  <strong>Pilates</strong>
                  <small>7000 Chur, Switzerland</small>
                </p>
              </div>

              <ReformerLineArt className="opening-art__drawing" />
              <ReformerAnatomy className="opening-art__anatomy" />
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Letter ---------- */}
      <section className="letter container" id="letter" aria-labelledby="letter-heading" data-tone={toneOf('letter')}>
        <div className="letter__card" data-reveal="letter-body">
          <header className="letter__heading">
            <span className="letter__pill"><i aria-hidden="true" /> newsletter no. 01</span>
            <h2 id="letter-heading">Dear TÆRA<br /><em>community,</em></h2>
          </header>

          <div className="letter__copy">
            <p>
              thank you for being with us from the very beginning. In Chur, we're creating a place where movement feels
              good: bright rooms, premium reformers and small-group classes where you are truly seen.
            </p>
            <p>
              In this first newsletter, you'll find out what's ahead – and how to secure your spot as a Founding Member
              before we officially open.
            </p>
          </div>

          <a className="letter__mail" href={`mailto:${email}`} aria-label="Email TÆRA Studio">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
              <path d="m4.5 7 7.5 6 7.5-6" />
            </svg>
          </a>
        </div>

        <div className="letter__actions">
          <span className="letter__city"><i aria-hidden="true" /> Chur</span>
          <span className="letter__features">bright rooms · premium reformers · small groups</span>
          <a className="letter__cta" href={ctaUrl}>
            <strong>Become a Founding Member</strong>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* ---------- Classes ---------- */}
      <section id="classes" className="classes container" data-tone={toneOf('classes')}>
        <header className="classes__heading" data-reveal="classes-copy">
          <div>
            <p>Reformer Pilates &amp; More</p>
            <h2>Our <em>Classes</em></h2>
          </div>
          <span>
            From Mat to Reformer and Prenatal Pilates, embrace strength, flexibility, and mindful movement at every stage of your journey.
          </span>
        </header>

        {/* Classes 09 – pinned card: photos stack over each other, text switches */}
        <div className="class-stack">
          <div className="class-stack__track" style={{ '--count': CLASSES.length }}>
            <div className="class-stack__sticky">
              <div className="class-stack__card">
                <div className="class-stack__media">
                  {CLASSES.map((item, index) => (
                    <figure className="class-stack__photo" key={item.title} style={{ '--i': index }}>
                      <img src={item.img} alt={item.alt} style={{ objectPosition: item.pos }} loading="lazy" />
                    </figure>
                  ))}
                </div>

                <div className="class-stack__copy">
                  <div className="class-stack__texts" aria-live="polite">
                    {CLASSES.map((item, index) => (
                      <article
                        className={`class-stack__text ${index === stackActive ? 'is-active' : ''} ${index < stackActive ? 'is-past' : ''}`}
                        key={item.title}
                        aria-hidden={index !== stackActive}
                      >
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                        <ul>
                          {item.points.map((point) => (
                            <li key={point}>
                              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                              {point}
                            </li>
                          ))}
                        </ul>
                        <a className="class-stack__cta" href={ctaUrl} tabIndex={index === stackActive ? undefined : -1}>
                          Save my spot <span aria-hidden="true">↗</span>
                        </a>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Classes 10 – dark statement block with inline chips + staggered class cards */}
        <div className="class-showcase">

          <h2 className="class-showcase__headline" data-reveal="showcase">
            Three classes built on <SparkleGlyph /> slow, controlled movement – on the mat, on the{' '}
            <span className="class-showcase__chip class-showcase__chip--pill">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" /></svg>
              <span>Reformer</span>
            </span>{' '}
            and through pregnancy.
            <br />
            <span className="class-showcase__muted">
              Find{' '}
              <svg className="class-showcase__glyph class-showcase__glyph--half" aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3a9 9 0 0 1 0 18Z" />
              </svg>{' '}
              the one that fits you.
            </span>
          </h2>

          <div className="class-showcase__grid">
            {CLASSES.map((item, index) => (
              <article className="class-showcase__item" key={item.title} data-reveal="showcase-card">
                {index === 1 && (
                  <a className="class-showcase__cta" href={ctaUrl}>
                    Save my spot <span aria-hidden="true">↗</span>
                  </a>
                )}
                <div className="class-showcase__photo">
                  <img src={item.img} alt={item.alt} loading="lazy" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Classes 11 – bento: Reformer hero card + two side cards */}
        <div className="class-bento">
          <div className="class-bento__intro" data-reveal="showcase">
            <TitleLockup />
            <p>From Mat to Reformer and Prenatal Pilates, embrace strength, flexibility, and mindful movement at every stage of your journey.</p>
          </div>

          <div className="class-bento__grid">
            <article className="class-bento__hero" data-reveal="showcase-card">
              <img src={CLASSES[1].img} alt={CLASSES[1].alt} loading="lazy" />
              <span className="class-bento__badge">Signature class</span>
              <div className="class-bento__hero-copy">
                <div>
                  <h3>{CLASSES[1].title}</h3>
                  <p>{CLASSES[1].text}</p>
                </div>
                <a className="class-bento__cta" href={ctaUrl}>
                  Save my spot <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            {[0, 2].map((index) => {
              const item = CLASSES[index];
              return (
                <article className="class-bento__card" key={item.title} data-reveal="showcase-card">
                  <div className="class-bento__photo">
                    <img src={item.img} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="class-bento__card-copy">
                    <span>{pad(index + 1)} · {item.kind}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Classes 12 – expanding panels: tap a class to open it */}
        <div className="class-panels">
          <div className="class-panels__intro" data-reveal="showcase">
            <TitleLockup />
            <p className="class-panels__lead">
              From Mat to Reformer and Prenatal Pilates, embrace <SparkleGlyph /> strength, flexibility, and mindful
              movement <span className="class-showcase__muted">at every stage of your journey.</span>
            </p>
          </div>

          <div className="class-panels__row" data-reveal="showcase-card">
            {CLASSES.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={`class-panels__panel ${openPanel === index ? 'is-open' : ''}`}
                aria-expanded={openPanel === index}
                onClick={() => setOpenPanel(index)}
              >
                <img src={item.img} alt={item.alt} style={{ objectPosition: item.panelPos }} loading="lazy" />
                <span className="class-panels__copy">
                  <span className="class-panels__num">{pad(index + 1)}</span>
                  <span className="class-panels__title">{item.title}</span>
                  <span className="class-panels__text">{item.text}</span>
                </span>
              </button>
            ))}
            <a className="class-panels__cta" href={ctaUrl}>
              <span className="class-panels__cta-icon" aria-hidden="true">↗</span>
              <span className="class-panels__cta-text">Save my spot</span>
            </a>
          </div>
        </div>

        <div className="classes__cards">
          {CLASSES.map((item, index) => (
            <figure className="classes__card" key={item.title} data-reveal="class-card">
              <div className="classes__card-image">
                <img
                  src={item.img}
                  alt={item.alt}
                  style={{ objectPosition: item.pos }}
                />
                <div className="classes__card-shade" aria-hidden="true" />
                <a className="classes__card-arrow" href="#opening" aria-label={`Learn about ${item.title}`}>
                  <span aria-hidden="true">↗</span>
                </a>
                <figcaption>
                  <span className="classes__card-number">0{index + 1}</span>
                  <strong>{item.title}</strong>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
        <div className="classes__footer">
          <div className="classes__benefits" aria-label="Class benefits">
            <span>Small groups</span>
            <span>Every level</span>
            <span>Every stage of life</span>
          </div>
          <a className="classes__cta" href={ctaUrl}>
            Save my spot <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* ---------- Opening / location ---------- */}
      <section className="facts container" id="details" data-tone={toneOf('facts')}>
        <div className="facts__item" data-reveal="fact">
          <span className="facts__label">Opening</span>
          <span className="facts__value">{dateLabel}</span>
        </div>
        <div className="facts__item" data-reveal="fact">
          <span className="facts__label">Location</span>
          <span className="facts__value">Chur, Switzerland</span>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="footer" id="footer" data-tone={toneOf('footer')}>
        {/* Footer 10 – contact card lifts, the TÆRA wordmark rises below it */}
        <div className="footer-lift">
          <div className="footer-lift__stage">
            {variants.footer === 11 ? (
              /* Footer 11 – one huge wordmark that fades out into the bottom edge */
              <div className="footer-lift__under">
                <a className="footer-lift__wordmark footer-lift__wordmark--wide" href="#hero" aria-label="TÆRA Pilates Studio, back to top">
                  <span className="footer-lift__letters">
                    {FOOTER_WIDE.map((character, index) => (
                      <span className="footer-lift__letter" aria-hidden="true" key={`${character}-${index}`} style={{ '--i': index }}>
                        {character === ' ' ? '\u00a0' : character}
                      </span>
                    ))}
                  </span>
                </a>
              </div>
            ) : (
              <a className="footer-lift__wordmark" href="#hero" aria-label="TÆRA Pilates Studio, back to top">
                <span className="footer-lift__letters">
                  {[10, 12].includes(variants.footer)
                    ? FOOTER_LOCKUP.map((character, index) => (
                      <span
                        className="footer-lift__letter"
                        aria-hidden="true"
                        key={`${character}-${index}`}
                        style={{ '--i': index }}
                      >
                        {character === ' ' ? '\u00a0' : character}
                      </span>
                    ))
                    : FOOTER_WORDMARK.map((item, index) => (
                      <span className="footer-lift__letter" aria-hidden="true" key={item.letter} style={letterStyle(item, index)} />
                    ))}
                </span>
              </a>
            )}

            <div className="footer-lift__card">
              <div className="footer-lift__content">
                <div className="footer-lift__lead">
                  <h2>Let’s begin<br /><span>with a breath.</span></h2>
                  <div className="footer-lift__actions">
                    <a className="is-filled" href={phoneHref}>Book a call <span aria-hidden="true">→</span></a>
                    <a href={`mailto:${email}`}>Drop us an email <span aria-hidden="true">@</span></a>
                  </div>
                </div>
                <address className="footer-lift__contact">
                  <a href={phoneHref}>
                    <svg className="taera-footer__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                      <path d="M21 16.4v2.9a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7 18.8 18.8 0 0 1-2.9-8.2A1.9 1.9 0 0 1 4 2.3h2.9a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.8 9.8a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.8Z" />
                    </svg>
                    <span>{phone}</span>
                  </a>
                  <a className="footer-lift__instagram" href={instagramUrl} target="_blank" rel="noreferrer">
                    <svg className="taera-footer__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
                    </svg>
                    <span>@{instagramHandle}</span>
                  </a>
                  <p>7000 Chur, Switzerland</p>
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Footer 09 – dark card with the scroll-built TÆRA wordmark */}
        <div className="taera-footer">
          <div className="taera-footer__shade" aria-hidden="true" />
          <div className="taera-footer__grain" aria-hidden="true" />

          <div className="taera-footer__top">
            <a className="taera-footer__mark" href="#hero" aria-label="TÆRA Studio, back to top">
              <img src={logoIcon} alt="" />
            </a>
            <p className="taera-footer__tagline">Move slow. Live strong.</p>
          </div>

          <div className="taera-footer__intro">
            <div className="taera-footer__lead" data-reveal="footer-intro">
              <h2>Let’s begin<br /><span>with a breath.</span></h2>
              <div className="taera-footer__actions">
                <a href={phoneHref}>Book a call <span aria-hidden="true">→</span></a>
                <a href={`mailto:${email}`}>Drop us an email <span aria-hidden="true">@</span></a>
              </div>
            </div>
            <address className="taera-footer__contact" data-reveal="footer-intro">
              <a href={phoneHref} aria-label={`Call TÆRA Studio ${phone}`}>
                <svg className="taera-footer__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M21 16.4v2.9a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7 18.8 18.8 0 0 1-2.9-8.2A1.9 1.9 0 0 1 4 2.3h2.9a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.8 9.8a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.8Z" />
                </svg>
                <span>{phone}</span>
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label={`TÆRA Studio on Instagram, @${instagramHandle}`}>
                <svg className="taera-footer__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
                </svg>
                <span>@{instagramHandle}</span>
              </a>
              <p className="taera-footer__city">
                <svg className="taera-footer__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M19.5 10c0 5.6-7.5 11-7.5 11s-7.5-5.4-7.5-11a7.5 7.5 0 0 1 15 0Z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>
                <span>7000 Chur, Switzerland</span>
              </p>
            </address>
          </div>

          <a className="taera-footer__wordmark" href="#hero" aria-label="TÆRA Pilates Studio, back to top">
            {FOOTER_WORDMARK.map((item, index) => (
              <span className="taera-footer__letter" aria-hidden="true" key={item.letter} style={{ '--i': index }}>
                {item.letter}
              </span>
            ))}
          </a>
        </div>

        <div className="footer-deck">
          <div className="footer-deck__columns">
            <nav className="footer-deck__menu" aria-label="Footer menu">
              <h2>Menu</h2>
              <a href="#hero">Home</a>
              <a href="#classes">Classes</a>
              <a href="#opening">Opening</a>
              <a href="#letter">About TÆRA</a>
              <a href={`mailto:${email}`}>Contact</a>
            </nav>
            <nav className="footer-deck__social" aria-label="Social media">
              <h2>Socials</h2>
              <a href={instagramUrl}>Instagram</a>
              <a href={websiteUrl}>Website</a>
            </nav>
            <div className="footer-deck__resources">
              <h2>Resources</h2>
              <a href={ctaUrl}>Join the waitlist</a>
              <a href="#classes">Our classes</a>
              <a className="footer-deck__message" href={`mailto:${email}`}>Send a message</a>
            </div>
          </div>
          <a className="footer-deck__wordmark" href="#hero" aria-label="TÆRA Pilates Studio, back to top" data-reveal="footer">
            <span aria-hidden="true">TÆRA PILATES STUDIO</span>
          </a>
          <div className="footer-deck__bottom">
            <span>© {new Date().getFullYear()} TÆRA Studio · Chur, Switzerland</span>
            <span>Movement, with meaning.</span>
          </div>
        </div>
        <div className="footer__top container" data-reveal="footer">
          <div className="footer__brand">
            <img className="footer__logo" src={logoTaera} alt="TÆRA Pilates Studio" />
          </div>
          <address className="footer__address">
            {address} · 7000 Chur, Switzerland
            <br />
            {email}
          </address>
          <nav className="footer__links" aria-label="Social links">
            <a href={instagramUrl}>Instagram</a>
            <a href={websiteUrl}>Website</a>
          </nav>
        </div>
        <div className="footer__legal container">
          <span>You're receiving this email because you joined our waitlist.</span>
          <span>
            <a href="#">Unsubscribe</a> · <a href="#">Preferences</a>
          </span>
        </div>
      </footer>
    </main>
  );
}
