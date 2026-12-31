import React from 'react';
import Countdown from './Countdown.jsx';
import heroImage from '../assets/hero.jpg';
import reformerImage from '../assets/class-reformer.jpg';
import sculptImage from '../assets/class-sculpt.jpg';
import prenatalImage from '../assets/class-prenatal.jpg';
import logoTaera from '../assets/logo-taera.png';
import '../styles/newsletter-v2.css';

const CLASSES = [
  { number: '01', title: 'Reformer', detail: 'Strength, length & control', image: reformerImage },
  { number: '02', title: 'Sculpt', detail: 'A little heat. A lot of power.', image: sculptImage },
  { number: '03', title: 'Prenatal', detail: 'Move with care, at every stage.', image: prenatalImage },
];

function formatOpeningDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '01.01.2027';
  return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;
}

export default function NewsletterV2({ openingDate = '2027-01-01T09:00:00', ctaUrl = '#' }) {
  const dateLabel = formatOpeningDate(openingDate);

  return (
    <main className="v2">
      <header className="v2__nav">
        <a href="/v2" aria-label="TÆRA Studio home">
          <img src={logoTaera} alt="TÆRA Pilates Studio" />
        </a>
        <nav className="v2__sections" aria-label="Main navigation">
          <a href="#v2-classes">The practice</a>
          <a href="#v2-opening">Opening</a>
        </nav>
        <nav className="v2__versions" aria-label="Choose a design version">
          <a href="/">V1</a>
          <a href="/v2" aria-current="page">V2</a>
          <a href="/v3">V3</a>
          <a href="/v4">V4</a>
          <a href="/v5">V5</a>
          <a href="/v6">V6</a>
          <a href="/v7">V7</a>
          <a href="/v8">V8</a>
          <a href="/v9">V9</a>
          <a href="/v10">V10</a>
          <a href="/v11">V11</a>
          <a href="/v12">V12</a>
          <a href="/v13">V13</a>
          <a href="/v14">V14</a>
          <a href="/v15">V15</a>
          <a href="/v16">V16</a>
          <a href="/v17">V17</a>
          <a href="/v18">V18</a>
          <a href="/v19">V19</a>
          <a href="/v20">V20</a>
        </nav>
        <a className="v2__nav-cta" href={ctaUrl}>Join the waitlist <span aria-hidden="true">↗</span></a>
      </header>

      <section className="v2__hero" aria-labelledby="v2-title">
        <img className="v2__hero-image" src={heroImage} alt="A Pilates movement in the warm light of the studio" />
        <div className="v2__hero-shade" />
        <div className="v2__hero-copy">
          <p className="v2__eyebrow">A new rhythm in Chur, Switzerland</p>
          <h1 id="v2-title">Find your<br /><em>still point.</em></h1>
          <div className="v2__hero-bottom">
            <p>Reformer Pilates, thoughtful movement<br />and room to come back to yourself.</p>
          </div>
        </div>
        <span className="v2__hero-index">TÆRA STUDIO <span>·</span> 01 / 03</span>
      </section>

      <section id="v2-classes" className="v2__practice">
        <div className="v2__section-heading">
          <p className="v2__eyebrow">A practice for every body</p>
          <h2>Move with<br /><em>intention.</em></h2>
          <p className="v2__intro">
            Small-group classes, considered teaching and a space that lets you focus on how movement feels.
          </p>
        </div>
        <div className="v2__class-list">
          {CLASSES.map((item) => (
            <article className="v2__class" key={item.number}>
              <div className="v2__class-image-wrap">
                <img src={item.image} alt={`${item.title} Pilates class`} />
                <span>{item.number}</span>
              </div>
              <div className="v2__class-caption">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="v2-opening" className="v2__opening">
        <div className="v2__opening-copy">
          <p className="v2__eyebrow">Make space for yourself</p>
          <h2>Doors open<br /><em>01.01.2027</em></h2>
          <p>We can’t wait to welcome you to our new Reformer Pilates studio in Chur.</p>
          <a className="v2__button" href={ctaUrl}>Be the first to know <span aria-hidden="true">↗</span></a>
        </div>
        <div className="v2__countdown">
          <span className="v2__countdown-label">Until we move together</span>
          <Countdown target={openingDate} variant="pills" />
          <span className="v2__opening-date">{dateLabel} <i>·</i> Chur, Switzerland</span>
        </div>
      </section>

      <footer className="v2__footer">
        <img src={logoTaera} alt="TÆRA Pilates Studio" />
        <span>Movement, with meaning.</span>
        <a href="/">Return to version 1 ↗</a>
      </footer>
    </main>
  );
}
