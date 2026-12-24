import React from 'react';
import { CLASSES, REFORMERS, TAKEN } from '../data.js';
import { Link } from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { navigate } from '../router.js';
import heroPhoto from '../assets/landing-hero.jpg';
import visitPhoto from '../assets/visit-studio.jpg';
import '../styles/landing.css';

const FEATURES = [
  ['Light-filled room', 'Tall windows, warm wood and soft morning sun.'],
  ['Your own reformer', 'Choose your spot in the room when you book.'],
  ['Founding members', 'A founding rate for the first members of TÆRA.'],
];

const CLASS_ROWS = [
  { id: 'foundations', time: '09:30', text: 'Springs, straps and breath. The best place to start.' },
  { id: 'flow', time: '12:15', text: 'Continuous movement that builds strength and control.' },
  { id: 'sculpt', time: '18:00', text: 'Slow, focused work for deep muscle tone.' },
  { id: 'wakeup', time: '07:00', text: 'An early class to start the day moving.' },
];

const STEPS = [
  ['Pick a day and time', 'See the whole week and how many spots are left.'],
  ['Choose your reformer', 'Front row, back row, by the window. Your call.'],
  ['Arrive and move', 'Your credits and bookings stay in the app.'],
];

const QUESTIONS = [
  ['Do I need experience?', 'No. Reformer Foundations is made for your first classes.'],
  ['What should I bring?', 'Bring grip socks.'],
  ['How do I cancel a class?', 'You can cancel free until [X] hours before the class.'],
  [
    'What is a Founding Membership?',
    'A monthly membership for the first members of TÆRA: [classes per week], booking before everyone else and the founding rate for [X] months.',
  ],
];

function PhonePreview() {
  return (
    <div className="lp-phone" aria-hidden="true">
      <p className="lp-phone-title">Pick your reformer</p>
      <p className="lp-phone-sub">Reformer Foundations · Tue 5 Jan · 09:30</p>
      <div className="lp-phone-room">
        <p>Front · Instructor</p>
        {REFORMERS.map((n) => (
          <span key={n} className={n === 5 ? 'is-mine' : TAKEN.includes(n) ? 'is-taken' : ''} />
        ))}
      </div>
      <div className="lp-phone-picked">
        <strong>5</strong>
        <p>Reformer 5<small>Back row, by the window</small></p>
      </div>
      <p className="lp-phone-confirm">Confirm</p>
    </div>
  );
}

export default function Landing({ onOpenClass }) {
  const start = () => navigate('/home');

  return (
    <div className="lp">
      <header className="lp-hero">
        <img className="lp-cover" src={heroPhoto} alt="" />
        <div className="lp-nav">
          <a href="#top" className="lp-logo" aria-label="TÆRA Pilates Studio">
            <span>TÆRA</span>
            <small>Pilates Studio</small>
          </a>
          <nav aria-label="Main">
            <a href="#studio">Studio</a>
            <a href="#classes">Classes</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="lp-nav-actions">
            <Link to="/home">Sign in</Link>
            <button type="button" className="lp-btn lp-btn-sand lp-btn-small" onClick={start}>Create account</button>
          </div>
        </div>
        <div className="lp-hero-text">
          <p className="lp-eyebrow">Reformer Pilates · Chur</p>
          <h1>Welcome to TÆRA.</h1>
          <p>A calm, light-filled studio. Book your class and pick your reformer in a few taps.</p>
          <div className="lp-hero-actions">
            <button type="button" className="lp-btn lp-btn-sand" onClick={start}>Create account</button>
            <a href="#classes" className="lp-btn">See classes</a>
          </div>
        </div>
        <a href="#studio" className="lp-scroll">Scroll</a>
      </header>

      <main>
        <section id="studio" className="lp-studio">
          <p className="lp-eyebrow">The studio</p>
          <h2>A calm, light-filled studio in Chur, made for slow and precise movement on the reformer.</h2>
          <ul>
            {FEATURES.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="classes" className="lp-wrap lp-classes">
          <div className="lp-classes-head">
            <h2>Classes</h2>
            <p>Group reformer classes for every level, from your first session to a strong, steady practice.</p>
          </div>
          <ol>
            {CLASS_ROWS.map(({ id, time, text }, index) => (
              <li key={id}>
                <button type="button" onClick={() => onOpenClass(id, 'tue', time)}>
                  <span className="lp-class-no">0{index + 1}</span>
                  <span className="lp-class-name">{CLASSES[id].name}</span>
                  <span className="lp-class-meta">{CLASSES[id].level} · {CLASSES[id].minutes} min</span>
                  <span className="lp-class-text">{text}</span>
                  <span className="lp-class-go"><Icon name="forward" size={18} /></span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section className="lp-booking">
          <div className="lp-wrap">
            <div>
              <p className="lp-eyebrow">Booking</p>
              <h2>Three taps to your spot.</h2>
              <ol>
                {STEPS.map(([title, text], index) => (
                  <li key={title}>
                    <span aria-hidden="true">{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <button type="button" className="lp-btn lp-btn-sand" onClick={start}>Create account</button>
            </div>
            <PhonePreview />
          </div>
        </section>

        <section id="pricing" className="lp-wrap lp-pricing">
          <p className="lp-eyebrow">Pricing</p>
          <h2>Membership &amp; packs</h2>
          <div className="lp-cards">
            <article className="lp-card-sand">
              <p className="lp-eyebrow">Membership <small>Limited spots</small></p>
              <h3>Founding Membership</h3>
              <p className="lp-price">CHF [PRICE] <small>/ month</small></p>
              <ul className="lp-perks">
                <li>[Classes per week]</li>
                <li>Book before everyone else</li>
                <li>Founding rate for [X] months</li>
              </ul>
              <Link to="/packages" className="lp-btn lp-btn-dark">Become a founding member</Link>
            </article>
            <article>
              <p className="lp-eyebrow">Class packs</p>
              <h3>Come when it suits you</h3>
              <dl>
                <div><dt>10-class pack</dt><dd>CHF [PRICE]</dd></div>
                <div><dt>5-class pack</dt><dd>CHF [PRICE]</dd></div>
              </dl>
              <p className="lp-card-note">Valid [X] months</p>
              <Link to="/packages" className="lp-btn">Buy a pack</Link>
            </article>
            <article>
              <p className="lp-eyebrow">Drop in</p>
              <h3>Single class</h3>
              <p className="lp-price">CHF [PRICE]</p>
              <p className="lp-card-note">Any group class. A good way to try your first session.</p>
              <Link to="/classes" className="lp-btn">Book a class</Link>
            </article>
          </div>
        </section>

        <section id="visit" className="lp-visit">
          <img className="lp-cover" src={visitPhoto} alt="Sunlit TÆRA studio with reformers" />
          <div className="lp-visit-card">
            <p className="lp-eyebrow">Visit</p>
            <h2>Find us in Chur.</h2>
            <address>
              [ADDRESS], Chur, Switzerland
              <span>[OPENING HOURS]</span>
            </address>
            <p>Grand opening <strong>01.01.2027 · 09:00</strong></p>
            <button type="button">Get directions</button>
          </div>
        </section>

        <section id="faq" className="lp-wrap lp-faq">
          <h2>Questions</h2>
          <div>
            {QUESTIONS.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <h2>it's time, Chur.</h2>
        <p>Create your account and book your first class.</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            start();
          }}
        >
          <input type="email" name="email" placeholder="Your email" aria-label="Your email" autoComplete="email" required />
          <button type="submit" className="lp-btn lp-btn-sand">Create account</button>
        </form>
        <p className="lp-member">Already a member? <Link to="/home">Sign in</Link></p>
        <div className="lp-wrap lp-legal">
          <span className="lp-legal-logo">TÆRA</span>
          <nav aria-label="Footer">
            <a href="#classes">Classes</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="#visit">Visit</a>
          </nav>
          <span>© 2027 TÆRA Pilates Studio · Chur</span>
        </div>
      </footer>
    </div>
  );
}
