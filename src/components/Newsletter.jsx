import React, { useEffect, useRef, useState } from 'react';
import ReformerAnatomy from './ReformerAnatomy.jsx';
import HeroIntro from './HeroIntro.jsx';
import HeroVideo from './HeroVideo.jsx';
import NewsletterSignup from './NewsletterSignup.jsx';

import classSculpt from '../assets/class-sculpt-mat.jpg';
import classReformer from '../assets/class-reformer-studio.jpg';
import classPrenatal from '../assets/class-prenatal-studio.jpg';
import reformerGlide4kVideo from '../assets/hero-reformer-glide-4k.mp4';
import reformerGlide4kPoster from '../assets/hero-reformer-glide-4k-poster.jpg';
// The same video cut for tall screens: the camera stands further back, so the whole reformer is in view.
import reformerGlidePhoneVideo from '../assets/hero-reformer-glide-phone.mp4';
import reformerGlidePhonePoster from '../assets/hero-reformer-glide-phone-poster.jpg';
import useMediaQuery from '../hooks/useMediaQuery.js';
import TaeraLogo, { TaeraMark } from './TaeraLogo.jsx';

const CLASSES = [
  {
    title: 'Sculpt & Tone',
    img: classSculpt,
    alt: 'Woman doing a side stretch on a mat',
    panelPos: '62% 50%',
    text: 'Mat work that stretches and strengthens – long, lean lines built through slow, controlled flow.',
  },
  {
    title: 'Reformer Pilates',
    img: classReformer,
    alt: 'Woman kneeling on a reformer with one leg extended',
    panelPos: '58% 60%',
    text: 'Our signature class on the reformer – spring resistance for deep core strength, posture and control.',
  },
  {
    title: 'Pre & Postnatal',
    img: classPrenatal,
    alt: 'Pregnant woman kneeling on a mat',
    panelPos: '55% 40%',
    text: 'Gentle, adapted movement for pregnancy and the months after – breath, core and pelvic floor at your pace.',
  },
];

// The big footer TÆRA: one element per letter, so each one can rise on its own while scrolling.
const FOOTER_WORDMARK = Array.from('TÆRA');

// The "Dear TÆRA community" letter between the opening and the classes. Set to true to show it.
const SHOW_LETTER = false;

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
  openingDate = '2027-03-01T09:00:00',
  ctaUrl = '#newsletter', // the sign-up form in the footer
  email = 'info@taera.ch',
  phone = '', // no number yet; while empty, the call buttons and number stay hidden
  instagramHandle = 'taerastudio',
  instagramUrl = `https://www.instagram.com/${instagramHandle}/`,
}) {
  const newsletterRef = useRef(null);
  const isPhone = useMediaQuery('(max-width: 760px)');
  // Same condition as in newsletter.css: on bigger screens the footer pins while its wordmark is built.
  const footerPins = useMediaQuery('(min-width: 761px) and (min-height: 620px)');
  const [openPanel, setOpenPanel] = useState(1);
  const phoneHref = phone && `tel:${phone.replace(/[^\d+]/g, '')}`;
  const dateLabel = formatDate(openingDate);
  const timeLabel = formatTime(openingDate);
  const parsedOpeningDate = new Date(openingDate);
  const openingDayLabel = Number.isNaN(parsedOpeningDate.getTime())
    ? '01 March'
    : `${pad(parsedOpeningDate.getDate())} ${new Intl.DateTimeFormat('en', { month: 'long' }).format(parsedOpeningDate)}`;

  useEffect(() => {
    const root = newsletterRef.current;
    if (!root) return undefined;

    const targets = root.querySelectorAll('[data-reveal]');
    const revealAll = () => targets.forEach((target) => target.setAttribute('data-visible', 'true'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealObserver = null;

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

    return () => revealObserver?.disconnect();
  }, []);

  // Opening: the section pins to the screen while the reformer drawing draws itself
  // (frame first, then the parts, labels last); then the page scrolls on.
  useEffect(() => {
    const root = newsletterRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const section = root.querySelector('.opening-art');
    const drawing = root.querySelector('.opening-art__anatomy');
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
  }, []);

  // Footer: the TÆRA wordmark rises letter by letter.
  // Pinned footer: it follows the scroll and settles exactly when the page ends.
  // Phones: it rises once it comes into view, as a CSS transition. Safari on iPhone scrolls
  // without waiting for JavaScript, so letters moved on scroll always arrive late and stutter.
  useEffect(() => {
    const root = newsletterRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const card = root.querySelector('.taera-footer');
    const wordmark = root.querySelector('.taera-footer__wordmark');
    const letters = Array.from(root.querySelectorAll('.taera-footer__letter'));
    if (!card || !wordmark || !letters.length) return undefined;

    if (!footerPins) {
      if (!('IntersectionObserver' in window)) return undefined;
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1]; // a fast flick reports several at once: the last is current
          // Reset only when it is completely out of view, so nobody sees the letters drop.
          if (!entry.isIntersecting) card.classList.remove('is-risen');
          else if (entry.intersectionRatio >= 0.35) card.classList.add('is-risen');
        },
        { threshold: [0, 0.35] }
      );
      card.classList.add('taera-footer--rise');
      observer.observe(wordmark);
      return () => {
        observer.disconnect();
        card.classList.remove('taera-footer--rise', 'is-risen');
      };
    }

    let frame = null;
    const update = () => {
      frame = null;
      const viewport = window.innerHeight;
      const remaining = Math.max(0, document.documentElement.scrollHeight - (window.scrollY + viewport));
      const entered = viewport - wordmark.getBoundingClientRect().top;
      // 0 when the wordmark's slot reaches the bottom of the screen, 1 at the very end of the page.
      const progress = entered <= 0 ? 0 : clamp01(entered / (entered + remaining));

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
      card.classList.remove('taera-footer--scroll');
      letters.forEach((letter) => letter.style.removeProperty('--letter-progress'));
    };
  }, [footerPins]);

  return (
    <main className="nl" ref={newsletterRef}>
      {/* ---------- Hero ---------- */}
      <section className="hero" id="hero">
        <HeroVideo
          key={isPhone ? 'phone' : 'wide'}
          src={isPhone ? reformerGlidePhoneVideo : reformerGlide4kVideo}
          poster={isPhone ? reformerGlidePhonePoster : reformerGlide4kPoster}
        />
        <div className="hero__shade" aria-hidden="true" />
        <HeroIntro openingDate={openingDate} />

        <header className="hero__nav container" data-reveal="nav">
          <TaeraLogo className="hero__logo" />
          <nav className="hero__links" aria-label="Newsletter sections">
            <a href="#classes">Classes</a>
            <a href="#opening">Opening</a>
            <a className="btn btn--pill btn--sm" href={ctaUrl}>
              Save my spot
            </a>
          </nav>
        </header>
      </section>

      {/* ---------- Opening ---------- */}
      <div id="opening" className="opening container">
        {/* "Body • Mind • Soul": pins while the reformer drawing draws itself on scroll */}
        <section className="opening-art" aria-labelledby="opening-art-title">
          <div className="opening-art__sticky">
            <div className="opening-art__inner">
              <h2 className="opening-art__title" id="opening-art-title">
                Body <i aria-hidden="true">•</i> Mind <i aria-hidden="true">•</i> Soul
              </h2>
              <p className="opening-art__sub">how we shape the quality of our life</p>

              <div className="opening-art__meta">
                <p className="opening-art__when">
                  <strong>{openingDayLabel}</strong>
                  <strong>Doors <time dateTime={openingDate}>{timeLabel}</time></strong>
                </p>
                <span className="opening-art__divider" aria-hidden="true" />
                <p className="opening-art__where">
                  <strong>TÆRA</strong>
                  <strong>Pilates</strong>
                  <small>7000 Chur, Switzerland</small>
                </p>
              </div>

              <ReformerAnatomy className="opening-art__anatomy" />
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Letter ---------- */}
      {SHOW_LETTER && (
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
      )}

      {/* ---------- Classes ---------- */}
      <section id="classes" className="classes container">
        {/* Expanding panels: tap a class to open it */}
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
              {/* Drawn, not typed: iPhones show the ↗ character as a blue emoji. */}
              <span className="class-panels__cta-icon" aria-hidden="true">
                <svg viewBox="0 0 12 12"><path d="M2 10 10 2M3.6 2H10v6.4" /></svg>
              </span>
              <span className="class-panels__cta-text">Save my spot</span>
            </a>
          </div>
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
        {/* Dark card with the scroll-built TÆRA wordmark */}
        <div className="taera-footer">
          <div className="taera-footer__shade" aria-hidden="true" />
          <div className="taera-footer__grain" aria-hidden="true" />

          <div className="taera-footer__top">
            <a className="taera-footer__mark" href="#hero" aria-label="TÆRA Studio, back to top">
              <TaeraMark />
            </a>
            <p className="taera-footer__tagline">Move slow. Live strong.</p>
          </div>

          <div className="taera-footer__intro">
            <div className="taera-footer__lead" id="newsletter" data-reveal="footer-intro">
              <h2>Let’s begin <span>with a breath.</span></h2>
              <NewsletterSignup email={email} />
            </div>
            {phoneHref && (
              <div className="taera-footer__actions" data-reveal="footer-intro">
                <a href={phoneHref}>Book a call <span aria-hidden="true">→</span></a>
              </div>
            )}
            <address className="taera-footer__contact" data-reveal="footer-intro">
              {phoneHref && (
                <a href={phoneHref} aria-label={`Call TÆRA Studio ${phone}`}>
                  <svg className="taera-footer__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <path d="M21 16.4v2.9a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7 18.8 18.8 0 0 1-2.9-8.2A1.9 1.9 0 0 1 4 2.3h2.9a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.8 9.8a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.8Z" />
                  </svg>
                  <span>{phone}</span>
                </a>
              )}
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
      </footer>
    </main>
  );
}
