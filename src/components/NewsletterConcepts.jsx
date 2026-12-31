import React from 'react';
import Countdown from './Countdown.jsx';
import heroImage from '../assets/hero.jpg';
import reformerImage from '../assets/class-reformer.jpg';
import sculptImage from '../assets/class-sculpt.jpg';
import prenatalImage from '../assets/class-prenatal.jpg';
import logoTaera from '../assets/logo-taera.png';
import '../styles/newsletter-concepts.css';

const CLASS_IMAGES = [
  { title: 'Reformer Pilates', note: 'Build strength with intention.', image: reformerImage },
  { title: 'Sculpt & Tone', note: 'Find your power in every move.', image: sculptImage },
  { title: 'Pre & Postnatal', note: 'A practice that meets you here.', image: prenatalImage },
];

const VERSIONS = [
  { label: 'V1', href: '/' },
  { label: 'V2', href: '/v2' },
  { label: 'V3', href: '/v3' },
  { label: 'V4', href: '/v4' },
  { label: 'V5', href: '/v5' },
  { label: 'V6', href: '/v6' },
  { label: 'V7', href: '/v7' },
  { label: 'V8', href: '/v8' },
  { label: 'V9', href: '/v9' },
  { label: 'V10', href: '/v10' },
  { label: 'V11', href: '/v11' },
  { label: 'V12', href: '/v12' },
  { label: 'V13', href: '/v13' },
  { label: 'V14', href: '/v14' },
  { label: 'V15', href: '/v15' },
  { label: 'V16', href: '/v16' },
  { label: 'V17', href: '/v17' },
  { label: 'V18', href: '/v18' },
  { label: 'V19', href: '/v19' },
  { label: 'V20', href: '/v20' },
];

function VersionNav({ current, theme = 'dark' }) {
  return (
    <header className={`concept-nav concept-nav--${theme}`}>
      <a className="concept-nav__brand" href="/" aria-label="TÆRA Studio, version one">
        <img src={logoTaera} alt="TÆRA Pilates Studio" />
      </a>
      <nav className="concept-nav__versions" aria-label="Choose a design version">
        {VERSIONS.map((version) => (
          <a
            key={version.label}
            href={version.href}
            aria-current={current === version.label ? 'page' : undefined}
            className={current === version.label ? 'is-current' : ''}
          >
            {version.label}
          </a>
        ))}
      </nav>
      <a className="concept-nav__cta" href="#opening">Join the waitlist <span aria-hidden="true">↗</span></a>
    </header>
  );
}

function ClassCards({ layout }) {
  return (
    <div className={`concept-classes concept-classes--${layout}`}>
      {CLASS_IMAGES.map((item, index) => (
        <article className="concept-class" key={item.title}>
          <div className="concept-class__image">
            <img src={item.image} alt={item.title} />
            <span>0{index + 1}</span>
          </div>
          <div className="concept-class__caption">
            <h3>{item.title}</h3>
            <p>{item.note}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function formatOpeningDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '01.01.2027';
  return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;
}

function ConceptFooter({ current }) {
  return (
    <footer className="concept-footer">
      <img src={logoTaera} alt="TÆRA Pilates Studio" />
      <p>Reformer Pilates &amp; More <span>·</span> Chur, Switzerland</p>
      <span>{current} / 11</span>
    </footer>
  );
}

export function NewsletterV3({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  const dateLabel = formatOpeningDate(openingDate);

  return (
    <main className="concept concept--v3">
      <VersionNav current="V3" />
      <section className="v3-hero">
        <div className="v3-hero__copy">
          <p className="concept-eyebrow">A considered kind of movement <span>·</span> Chur, Switzerland</p>
          <h1>Come back<br />to <em>yourself.</em></h1>
          <p className="v3-hero__intro">A light-filled studio for Reformer Pilates, mindful strength and the small joy of feeling at home in your body.</p>
          <a className="concept-link" href="#practice">Discover the practice</a>
          <span className="v3-hero__index">01 — A NEW SPACE TO MOVE</span>
        </div>
        <div className="v3-hero__visual">
          <img src={heroImage} alt="A flowing reformer Pilates movement" />
          <span className="v3-hero__seal">MOVE<br />WITH<br />CARE</span>
        </div>
      </section>

      <section className="v3-practice" id="practice">
        <div className="v3-section-intro">
          <p className="concept-eyebrow">The TÆRA practice</p>
          <h2>Strong, soft<br />and <em>always yours.</em></h2>
        </div>
        <ClassCards layout="editorial" />
      </section>

      <section className="v3-opening" id="opening">
        <div>
          <p className="concept-eyebrow">Your new studio in Chur</p>
          <h2>Opening<br /><em>{dateLabel}</em></h2>
          <p>Thoughtful classes. Personal attention. A little more space to breathe.</p>
          <a className="concept-button" href={ctaUrl}>Join the waitlist <span aria-hidden="true">↗</span></a>
        </div>
        <div className="v3-opening__timer">
          <span className="concept-eyebrow">The countdown is on</span>
          <Countdown target={openingDate} variant="pills" />
        </div>
      </section>
      <ConceptFooter current="V3" />
    </main>
  );
}

export function NewsletterV4({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  const dateLabel = formatOpeningDate(openingDate);

  return (
    <main className="concept concept--v4">
      <VersionNav current="V4" />
      <section className="v4-hero">
        <img src={heroImage} alt="Pilates movement against a calm studio backdrop" />
        <div className="v4-hero__veil" />
        <div className="v4-hero__copy">
          <p className="concept-eyebrow">TÆRA Studio <span>—</span> Chur</p>
          <h1>The art<br />of <em>showing up.</em></h1>
          <div className="v4-hero__foot">
            <p>Move with focus.<br />Leave feeling more like you.</p>
          </div>
        </div>
        <div className="v4-hero__aside">REFORMER PILATES<br />A SPACE TO RESET<br />46°51' N — 9°31' E</div>
      </section>

      <section className="v4-manifesto" id="v4-practice">
        <span className="v4-manifesto__mark">T</span>
        <p>Not a perfect practice.<br />A <em>personal</em> one.</p>
        <span className="concept-eyebrow">Small groups · Thoughtful teaching · All levels welcome</span>
      </section>

      <section className="v4-classes">
        <div className="v4-classes__head">
          <p className="concept-eyebrow">Find your way in</p>
          <h2>Three ways<br />to <em>feel good.</em></h2>
        </div>
        <ClassCards layout="dark" />
      </section>

      <section className="v4-opening" id="opening">
        <div className="v4-opening__top">
          <p className="concept-eyebrow">The beginning of something good</p>
          <a className="v4-opening__arrow" href={ctaUrl} aria-label="Join the waitlist">↗</a>
        </div>
        <h2>See you<br /><em>on the reformer.</em></h2>
        <div className="v4-opening__bottom">
          <p>Grand opening <strong>{dateLabel}</strong><br />Chur, Switzerland</p>
          <Countdown target={openingDate} variant="pills" />
        </div>
      </section>
      <ConceptFooter current="V4" />
    </main>
  );
}

export function NewsletterV5({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  const dateLabel = formatOpeningDate(openingDate);

  return (
    <main className="concept concept--v5">
      <VersionNav current="V5" theme="light" />
      <section className="v5-hero">
        <div className="v5-hero__title">
          <p className="concept-eyebrow">Reformer Pilates &amp; More <span>·</span> Chur</p>
          <h1>A softer<br /><em>kind of strong.</em></h1>
        </div>
        <div className="v5-hero__frame">
          <img src={reformerImage} alt="A calm, focused reformer Pilates practice" />
          <span className="v5-hero__caption">YOUR SPACE TO RESET <i>01 / 03</i></span>
        </div>
        <p className="v5-hero__note">More than a workout.<br />A moment that belongs to you.</p>
      </section>

      <div className="v5-ribbon" aria-hidden="true">
        <span>MOVE WITH INTENTION <i>✳</i> FEEL AT HOME <i>✳</i> FIND YOUR FLOW <i>✳</i> MOVE WITH INTENTION <i>✳</i></span>
      </div>

      <section className="v5-practice" id="v5-practice">
        <div className="v5-practice__head">
          <p className="concept-eyebrow">Made for real life</p>
          <h2>Find the<br /><em>practice that fits.</em></h2>
        </div>
        <ClassCards layout="gallery" />
      </section>

      <section className="v5-opening" id="opening">
        <div className="v5-opening__image">
          <img src={heroImage} alt="TÆRA Studio's signature reformer movement" />
          <span>YOUR NEXT CHAPTER STARTS HERE</span>
        </div>
        <div className="v5-opening__copy">
          <p className="concept-eyebrow">Opening in Chur</p>
          <h2>01 <span>/</span> 01 <span>/</span> 2027</h2>
          <p>Be part of the very first TÆRA community. We’d love to move with you.</p>
          <Countdown target={openingDate} variant="pills" />
          <a className="concept-button" href={ctaUrl}>Save your place <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <ConceptFooter current="V5" />
    </main>
  );
}
