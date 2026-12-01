import React, { useEffect, useRef, useState } from 'react';
import Countdown from './Countdown.jsx';

import heroImg from '../assets/hero.jpg';
import logoTaera from '../assets/logo-taera.png';
import logoIcon from '../assets/logo-icon-ivory.png';
import classSculpt from '../assets/class-sculpt-mat.jpg';
import classReformer from '../assets/class-reformer-studio.jpg';
import classPrenatal from '../assets/class-prenatal-studio.jpg';
import studioVideo from '../assets/studio-teaser.mp4';
import studioPoster from '../assets/studio-teaser-poster.jpg';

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

const FOOTER_WORDMARK = ['T', 'Æ', 'R', 'A'];

/* Shared pieces for the dark "Our classes" versions (10–12) */
function TitleLockup() {
  return (
    <h2 className="title-lockup">
      <span className="title-lockup__big">TÆRA</span>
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
}) {
  const newsletterRef = useRef(null);
  const [showFloatingDate, setShowFloatingDate] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const [railOpen, setRailOpen] = useState(false);
  const [stackActive, setStackActive] = useState(0);
  const [openPanel, setOpenPanel] = useState(1);
  const [activeClass, setActiveClass] = useState(1);
  const [deckDragX, setDeckDragX] = useState(0);
  const deckDragRef = useRef({ startX: 0, dragging: false });
  const [variants, setVariants] = useState({
    hero: 1,
    opening: 1,
    letter: 1,
    classes: 1,
    facts: 1,
    footer: 1,
  });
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

    const classCards = Array.from(root.querySelectorAll('.classes__card'));
    let classFrame = null;
    const updateClassCards = () => {
      if (root.dataset.classesVariant !== '4') {
        classCards.forEach((card) => {
          card.style.removeProperty('--class-scale');
          card.style.removeProperty('--class-opacity');
          card.style.removeProperty('translate');
        });
        return;
      }
      if (window.innerWidth <= 760 || classCards.length < 2) return;
      const section = root.querySelector('.classes');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));

      classCards.forEach((card, index) => {
        const rise = 30 * index;
        const y = -rise * progress;
        const scaleStage = Math.max(0, Math.min(1, (progress - index * 0.28) / 0.28));
        const scale = 1 - scaleStage * 0.12;
        const opacity = 1 - scaleStage * 0.1;

        card.style.setProperty('translate', `0 ${y.toFixed(1)}px`);
        card.style.setProperty('--class-scale', scale.toFixed(3));
        card.style.setProperty('--class-opacity', opacity.toFixed(3));
      });
    };
    const requestClassCardsUpdate = () => {
      if (classFrame === null) classFrame = window.requestAnimationFrame(() => {
        updateClassCards();
        classFrame = null;
      });
    };
    if (classCards.length) {
      window.addEventListener('scroll', requestClassCardsUpdate, { passive: true });
      window.addEventListener('resize', requestClassCardsUpdate);
      updateClassCards();
    }

    return () => {
      revealObserver?.disconnect();
      dateObserver?.disconnect();
      if (updateFloatingDate) window.removeEventListener('scroll', updateFloatingDate);
      if (classCards.length) {
        window.removeEventListener('scroll', requestClassCardsUpdate);
        window.removeEventListener('resize', requestClassCardsUpdate);
      }
      if (classFrame !== null) window.cancelAnimationFrame(classFrame);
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

  const startDeckDrag = (event) => {
    deckDragRef.current = { startX: event.clientX, dragging: true };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDeckDrag = (event) => {
    if (!deckDragRef.current.dragging) return;
    setDeckDragX(Math.max(-180, Math.min(180, event.clientX - deckDragRef.current.startX)));
  };

  const endDeckDrag = (event) => {
    if (!deckDragRef.current.dragging) return;
    deckDragRef.current.dragging = false;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    if (Math.abs(deckDragX) > 48) {
      setActiveClass((current) => {
        if (deckDragX < 0) return Math.min(CLASSES.length - 1, current + 1);
        return Math.max(0, current - 1);
      });
    }
    setDeckDragX(0);
  };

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
              <span>{label}</span>
              <strong>{variants[key] === 0 ? '00' : String(variants[key]).padStart(2, '0')}</strong>
            </button>
            <div className="section-rail__options" aria-label={`${label} variants`}>
              {Array.from({ length: { classes: 13, footer: 10 }[key] ?? 8 }, (_, index) => index).map((variant) => (
                <button
                  key={variant}
                  type="button"
                  className={variants[key] === variant ? 'is-current' : ''}
                  aria-label={variant === 0 ? `Hide ${label} section` : `Choose ${label} version ${variant}`}
                  aria-pressed={variants[key] === variant}
                  onClick={() => setVariants((current) => ({ ...current, [key]: variant }))}
                >
                  {String(variant).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>
        ))}
        </div>
      </aside>

      {showVideoIntro && variants.hero !== 0 && (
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

      {showFloatingDate && variants.opening !== 0 && (
        <a className="opening__floating-date" href="#opening" aria-label={`Opening day ${openingDay} ${openingMonthYear}`}>
          <span>Opening day</span>
          <strong>{openingDay}</strong>
          <span>{openingMonthYear}</span>
        </a>
      )}

      {/* ---------- Hero ---------- */}
      <section className="hero" id="hero">
        <video
          className="hero__video"
          src={heroVideo}
          poster={heroPoster}
          muted
          autoPlay
          loop
          playsInline
          aria-label="TÆRA Studio curtain video"
        />
        <img className="hero__img" src={heroImg} alt="Woman performing a stretch on a reformer" />
        <div className="hero__shade" aria-hidden="true" />

        <header className="hero__nav container" data-reveal="nav">
          <img className="hero__logo" src={logoTaera} alt="TÆRA Pilates Studio" />
          <nav className="hero__links" aria-label="Newsletter sections">
            <a href="#classes">Classes</a>
            <a href="#opening">Opening</a>
            <details className="hero__version-menu">
              <summary aria-label="Choose a design version">V</summary>
              <div className="hero__version-options" aria-label="Design versions">
                {Array.from({ length: 12 }, (_, index) => {
                  const version = index + 1;
                  return (
                    <a
                      key={version}
                      href={version === 1 ? '/' : `/v${version}`}
                      aria-current={version === 1 ? 'page' : undefined}
                    >
                      V{version}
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

        <div className="hero__headline container" data-reveal="headline">
          <h1>Coming soon</h1>
          <p>it's almost time, Chur.</p>
        </div>
      </section>

      {/* ---------- Grand Opening glass panel ---------- */}
      <div id="opening" className="opening container">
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
      </div>

      {/* ---------- Letter ---------- */}
      <section className="letter container" id="letter" aria-labelledby="letter-heading">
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
      <section id="classes" className="classes container">
        <header className="classes__heading" data-reveal="classes-copy">
          <div>
            <p>Reformer Pilates &amp; More</p>
            <h2>Our <em>Classes</em></h2>
          </div>
          <div className="classes__deck-copy" aria-hidden="true">
            <p>OPENING {dateLabel}</p>
            <h3>Your first class<br />is <em>almost here</em></h3>
          </div>
          <span>
            From Mat to Reformer and Prenatal Pilates, embrace strength, flexibility, and mindful movement at every stage of your journey.
          </span>
          <div className="classes__deck-tabs" aria-label="Class selection">
            <button type="button" className={activeClass === 1 ? 'is-current' : ''} onClick={() => setActiveClass(1)}>
              <small>01</small><span>Opening day</span>
            </button>
            {CLASSES.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={activeClass === index ? 'is-current' : ''}
                onClick={() => setActiveClass(index)}
              >
                <small>0{index + 2}</small><span>{item.title}</span>
              </button>
            ))}
          </div>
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
            <figure
              className={`classes__card ${activeClass === index ? 'is-active' : ''}`}
              key={item.title}
              data-reveal="class-card"
              data-card-index={index}
              style={{ '--deck-drag-x': `${deckDragX}px` }}
              onPointerDown={startDeckDrag}
              onPointerMove={moveDeckDrag}
              onPointerUp={endDeckDrag}
              onPointerCancel={endDeckDrag}
            >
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
          <div className="classes__deck-countdown" aria-label="Countdown until opening">
            <Countdown target={openingDate} variant="pills" />
          </div>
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
      <section className="facts container" id="details">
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
      <footer className="footer" id="footer">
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
            {FOOTER_WORDMARK.map((letter, index) => (
              <span className="taera-footer__letter" aria-hidden="true" key={letter} style={{ '--i': index }}>
                {letter}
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
            <span aria-hidden="true">TÆRA</span>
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
