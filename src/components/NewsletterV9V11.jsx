import React, { useEffect, useState } from 'react';
import Countdown from './Countdown.jsx';
import studioVideo from '../assets/studio-teaser.mp4';
import studioPoster from '../assets/studio-teaser-poster.jpg';
import logoTaera from '../assets/logo-taera.png';
import reformerImage from '../assets/class-reformer.jpg';
import sculptImage from '../assets/class-sculpt.jpg';
import prenatalImage from '../assets/class-prenatal.jpg';
import '../styles/newsletter-v9-v11.css';

const VERSIONS = Array.from({ length: 13 }, (_, index) => `V${index + 1}`);

const TEASERS = {
  V9: {
    message: 'Something is unfolding.',
    intro: 'A new movement space is finding its shape in Chur.',
    button: 'Discover the studio',
    theme: 'warm',
  },
  V10: {
    message: 'A new rhythm is taking shape.',
    intro: 'Reformer Pilates, thoughtful movement and room to breathe.',
    button: 'Find your rhythm',
    theme: 'soft',
  },
  V11: {
    message: 'Your space to reset is on its way.',
    intro: 'A softer start. A stronger you. Made for every season of life.',
    button: 'Make room for you',
    theme: 'deep',
  },
};

const CLASSES = [
  { number: '01', title: 'Reformer Pilates', description: 'Build strength, length and control with mindful, low-impact movement.', image: reformerImage },
  { number: '02', title: 'Sculpt & Tone', description: 'Focused, feel-good sessions that bring energy and strength to your practice.', image: sculptImage },
  { number: '03', title: 'Pre & Postnatal', description: 'Supportive movement designed to meet you where you are.', image: prenatalImage },
];

function VersionNav({ current }) {
  return (
    <nav className="teaser-nav" aria-label="Choose a design version">
      {VERSIONS.map((version) => (
        <a
          key={version}
          href={version === 'V1' ? '/' : `/${version.toLowerCase()}`}
          aria-current={current === version ? 'page' : undefined}
        >
          {version}
        </a>
      ))}
    </nav>
  );
}

function Typewriter({ text }) {
  const [visibleText, setVisibleText] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleText(text);
      return undefined;
    }

    let position = 0;
    let timer;
    const typeNextCharacter = () => {
      position += 1;
      setVisibleText(text.slice(0, position));
      if (position < text.length) timer = window.setTimeout(typeNextCharacter, 180);
    };
    const startTimer = window.setTimeout(typeNextCharacter, 1100);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(timer);
    };
  }, [text]);

  return (
    <>
      <span className="teaser-screen-reader">{text}</span>
      <span aria-hidden="true">{visibleText}<i className="teaser-caret" /></span>
    </>
  );
}

export default function NewsletterV9V11({ version, openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  const teaser = TEASERS[version];
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setMotionAllowed(!motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  return (
    <main className={`teaser teaser--${version.toLowerCase()} teaser--${teaser.theme}`}>
      <section className="teaser-hero" aria-labelledby="teaser-heading">
        <div className="teaser-video-stage" aria-hidden="true">
          {motionAllowed ? (
            <video autoPlay muted loop playsInline poster={studioPoster}>
              <source src={studioVideo} type="video/mp4" />
            </video>
          ) : (
            <img src={studioPoster} alt="" />
          )}
          <div className="teaser-video-shade" />
          <div className="teaser-caption-mask" />
        </div>
        <header className="teaser-header">
          <a className="teaser-brand" href="/" aria-label="TÆRA Studio home">
            <img src={logoTaera} alt="TÆRA Pilates Studio" />
          </a>
          <VersionNav current={version} />
          <a className="teaser-header-cta" href="#teaser-opening">Join the waitlist <span aria-hidden="true">↗</span></a>
        </header>
        <div className="teaser-copy">
          <span className="teaser-status">COMING SOON <i>·</i> REFORMER PILATES <i>·</i> CHUR</span>
          <h1 id="teaser-heading"><Typewriter text={teaser.message} /></h1>
          <p>{teaser.intro}</p>
          <a className="teaser-scroll" href="#teaser-studio" aria-label="Scroll to discover the studio">
            <span>Discover TÆRA</span><i aria-hidden="true">↓</i>
          </a>
        </div>
        <span className="teaser-hero-index">A NEW SPACE TO MOVE <i>—</i> 01 / 03</span>
      </section>

      <section className="teaser-studio" id="teaser-studio">
        <div className="teaser-studio-copy">
          <span className="teaser-eyebrow">A little more space to breathe</span>
          <h2>Movement that<br />brings you <em>back to you.</em></h2>
          <p>
            TÆRA is a light-filled Pilates studio in Chur, created for focused movement, thoughtful coaching and the
            small joy of feeling at home in your body.
          </p>
          <a href="#teaser-classes">Get to know the practice <span aria-hidden="true">↘</span></a>
        </div>
        <figure className="teaser-studio-image">
          <img src={reformerImage} alt="A calm, light-filled Reformer Pilates studio" />
          <figcaption>THOUGHTFUL MOVEMENT · CHUR, SWITZERLAND</figcaption>
        </figure>
      </section>

      <section className="teaser-classes" id="teaser-classes">
        <header className="teaser-section-heading">
          <div><span className="teaser-eyebrow">Find your way in</span><h2>A practice for<br /><em>every body.</em></h2></div>
          <p>Small-group classes and personal attention, whatever your experience or stage of life.</p>
        </header>
        <div className="teaser-class-grid">
          {CLASSES.map((item) => (
            <article className="teaser-class" key={item.number}>
              <div className="teaser-class-image">
                <img src={item.image} alt={item.title} />
                <span>{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="teaser-opening" id="teaser-opening">
        <div className="teaser-opening-copy">
          <span className="teaser-eyebrow">Your new studio in Chur</span>
          <h2>We open<br /><em>01.01.2027</em></h2>
          <p>Be part of the beginning. Sign up to hear about opening news, class times and first access to the studio.</p>
          <a href={ctaUrl}>{teaser.button} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="teaser-countdown">
          <span className="teaser-eyebrow">The doors open in</span>
          <Countdown target={openingDate} variant="pills" />
          <span className="teaser-location">TÆRA STUDIO <i>·</i> CHUR, SWITZERLAND</span>
        </div>
      </section>

      <footer className="teaser-footer">
        <img src={logoTaera} alt="TÆRA Pilates Studio" />
        <span>Reformer Pilates &amp; More <i>·</i> Chur</span>
        <a href="mailto:hello@taerastudio.ch">Say hello <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
