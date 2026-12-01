import React from 'react';
import Countdown from './Countdown.jsx';
import heroImage from '../assets/hero.jpg';
import reformerImage from '../assets/class-reformer.jpg';
import sculptImage from '../assets/class-sculpt.jpg';
import prenatalImage from '../assets/class-prenatal.jpg';
import logoTaera from '../assets/logo-taera.png';
import '../styles/newsletter-v6-v8.css';

const VERSIONS = Array.from({ length: 12 }, (_, index) => `V${index + 1}`);

function VersionNav({ current, dark = false }) {
  return (
    <header className={`new-nav${dark ? ' new-nav--dark' : ''}`}>
      <a className="new-nav__logo" href="/" aria-label="TÆRA Studio home">
        <img src={logoTaera} alt="TÆRA Pilates Studio" />
      </a>
      <nav aria-label="Choose a design version">
        {VERSIONS.map((version) => (
          <a key={version} href={version === 'V1' ? '/' : `/${version.toLowerCase()}`} aria-current={current === version ? 'page' : undefined}>
            {version}
          </a>
        ))}
      </nav>
      <a className="new-nav__cta" href="#new-opening">Book your first class <span aria-hidden="true">↗</span></a>
    </header>
  );
}

function NewFooter({ current }) {
  return (
    <footer className="new-footer">
      <img src={logoTaera} alt="TÆRA Pilates Studio" />
      <span>Move well. Feel more like you. · Chur, Switzerland</span>
      <span>{current} / 11</span>
    </footer>
  );
}

function NewClassList() {
  return (
    <div className="new-class-list">
      {[
        ['01', 'Reformer', reformerImage, 'Strength, length & control'],
        ['02', 'Sculpt', sculptImage, 'Build heat. Find your power.'],
        ['03', 'Pre & Postnatal', prenatalImage, 'Movement for every season.'],
      ].map(([number, title, image, note]) => (
        <article className="new-class" key={number}>
          <img src={image} alt={`${title} Pilates class`} />
          <span>{number}</span>
          <div><h3>{title}</h3><p>{note}</p></div>
          <span className="new-class__arrow" aria-hidden="true">↗</span>
        </article>
      ))}
    </div>
  );
}

export function NewsletterV6({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  return (
    <main className="new-design new-design--v6">
      <VersionNav current="V6" />
      <section className="v6-hero">
        <div className="v6-hero__top"><span>Independent movement studio</span><span>46°51′ N / 9°31′ E</span></div>
        <p className="v6-hero__index">01 <i>—</i> THE TÆRA METHOD</p>
        <h1>Move<br /><em>with</em><br />purpose<span>.</span></h1>
        <div className="v6-hero__side">
          <img src={heroImage} alt="A focused Pilates movement in the studio" />
          <p>Reformer Pilates<br />Chur, Switzerland</p>
        </div>
        <a className="v6-hero__link" href="#new-opening">Explore the studio <span aria-hidden="true">↓</span></a>
      </section>
      <section className="v6-method">
        <div><span className="new-eyebrow">01 / Our point of view</span><h2>Considered<br />movement.<br /><em>Lasting change.</em></h2></div>
        <p>Small groups. Thoughtful coaching. A practice that meets you where you are — and helps you find what comes next.</p>
      </section>
      <section className="v6-classes">
        <div className="new-section-title"><span className="new-eyebrow">The practice / 03 ways in</span><h2>Find your form.</h2></div>
        <NewClassList />
      </section>
      <section className="v6-opening" id="new-opening">
        <div><span className="new-eyebrow">The doors open</span><h2>01.01.2027</h2><p>Your new place to move, reset and feel at home in your body.</p><a href={ctaUrl}>Join the first class <span aria-hidden="true">↗</span></a></div>
        <div><span className="new-eyebrow">Opening in</span><Countdown target={openingDate} variant="pills" /></div>
      </section>
      <NewFooter current="V6" />
    </main>
  );
}

export function NewsletterV7({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  return (
    <main className="new-design new-design--v7">
      <VersionNav current="V7" dark />
      <section className="v7-hero">
        <img className="v7-hero__image" src={heroImage} alt="Pilates practice in a sunlit studio" />
        <div className="v7-hero__overlay" />
        <div className="v7-hero__copy"><span className="new-eyebrow">TÆRA / Chur / Est. 2027</span><h1>A place<br />to come<br /><em>back to you.</em></h1><a href="#v7-practice">Enter the studio <span aria-hidden="true">↘</span></a></div>
        <div className="v7-hero__stamp"><span>OPENING</span><strong>01</strong><span>JAN 2027</span></div>
        <p className="v7-hero__caption">STRENGTH WITHOUT THE NOISE. MOVEMENT WITH MEANING.</p>
      </section>
      <section className="v7-intro" id="v7-practice"><span className="new-eyebrow">A quieter kind of strength</span><p>We made room for a different pace. Come for the movement; leave with a little more space in your mind.</p></section>
      <section className="v7-classes"><div className="new-section-title"><span className="new-eyebrow">Choose your practice</span><h2>Start where<br /><em>you are.</em></h2></div><NewClassList /></section>
      <section className="v7-opening" id="new-opening"><span className="new-eyebrow">First light / 01 January 2027</span><h2>See you<br /><em>on the reformer.</em></h2><Countdown target={openingDate} variant="pills" /><a href={ctaUrl}>Reserve a place <span aria-hidden="true">↗</span></a></section>
      <NewFooter current="V7" />
    </main>
  );
}

export function NewsletterV8({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  return (
    <main className="new-design new-design--v8">
      <VersionNav current="V8" />
      <section className="v8-hero">
        <div className="v8-hero__copy"><span className="new-eyebrow">A little more you, every day</span><h1>Good things<br />happen when<br /><em>you move.</em></h1><p>Your friendly neighborhood Pilates studio is opening in Chur.</p><a href="#new-opening">Come say hello <span aria-hidden="true">↗</span></a></div>
        <div className="v8-hero__art"><img src={sculptImage} alt="Pilates sculpt class with a ball" /><span className="v8-hero__flower" aria-hidden="true">✳</span><span className="v8-hero__tag">MOVE AT<br />YOUR PACE</span></div>
        <div className="v8-hero__ticker" aria-hidden="true"><span>REFORMER · SCULPT · PRENATAL · GOOD ENERGY · REFORMER · SCULPT ·</span></div>
      </section>
      <section className="v8-classes"><div className="new-section-title"><span className="new-eyebrow">Pick your kind of good</span><h2>Three ways<br />to feel great.</h2></div><NewClassList /></section>
      <section className="v8-community"><div className="v8-community__image"><img src={prenatalImage} alt="A prenatal Pilates student sitting on her mat" /></div><div><span className="new-eyebrow">Room for every body</span><h2>Come as<br /><em>you are.</em></h2><p>New to Pilates? Already love it? Wherever you are in your journey, there’s a spot here for you.</p><a href={ctaUrl}>Save me a spot <span aria-hidden="true">↗</span></a></div></section>
      <section className="v8-opening" id="new-opening"><div><span className="new-eyebrow">Mark your calendar</span><h2>We open<br /><em>01.01.2027</em></h2><p>Chur, we can’t wait to move with you.</p></div><div><Countdown target={openingDate} variant="pills" /><a href={ctaUrl}>Count me in <span aria-hidden="true">↗</span></a></div></section>
      <NewFooter current="V8" />
    </main>
  );
}
