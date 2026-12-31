import React, { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Link } from '../components/Shell.jsx';
import { CLASSES, DAYS, REFORMERS, SCHEDULE, dayById } from '../data.js';
import { SESSIONS, endTime } from './V2.jsx';
import useMediaQuery from '../useMediaQuery.js';
import heroVideo from '../../assets/hero-reformer-glide-wide.mp4';
import heroPoster from '../assets/visit-studio.jpg';
import roomPhoto from '../assets/welcome-studio.jpg';
import teacherPhoto from '../../assets/class-reformer.jpg';
import '../styles/v3.css';

const LEVELS = ['Every level', 'Beginner', 'Intermediate'];
const SECTIONS = [
  ['#week', 'Schedule'],
  ['#finder', 'Class finder'],
  ['#first', 'First visit'],
];

const EXPERIENCE = [
  ['It would be my first time', 'foundations'],
  ['I have done a few classes', null],
  ['I train regularly', null],
];
const MOODS = [
  ['Keep moving, start to finish', 'flow'],
  ['Go slow and work deep', 'sculpt'],
  ['Get it done before the day starts', 'wakeup'],
];

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`v3-nav${open ? ' is-open' : ''}`}>
      <Link to="/" className="v3-wordmark" aria-label="TÆRA Pilates Studio, home">TÆRA</Link>
      <nav aria-label="Main" onClick={() => setOpen(false)}>
        {SECTIONS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <Link to="/packages">Prices</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <a href="#week" className="v3-btn v3-btn-sand">Book a class</a>
      <button type="button" className="v3-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
      </button>
    </div>
  );
}

/* One mark per reformer in the room, so you see how full a class is. */
function Spots({ free }) {
  return (
    <span className="v3-spots">
      <span aria-hidden="true">
        {REFORMERS.map((n) => <i key={n} className={n > REFORMERS.length - free ? 'is-free' : ''} />)}
      </span>
      {free ? `${free} of ${REFORMERS.length} free` : 'Full'}
    </span>
  );
}

function Week({ onReserve }) {
  const [dayId, setDayId] = useState('tue');
  const [level, setLevel] = useState(LEVELS[0]);
  const day = dayById(dayId);
  const slots = (SCHEDULE[dayId] ?? []).filter(
    ({ classId }) => level === LEVELS[0] || [level, 'All levels'].includes(CLASSES[classId].level),
  );

  return (
    <section id="week" className="v3-week">
      <div className="v3-week-side">
        <h2>The week <em>ahead</em></h2>
        <p>Choose a day, see how many reformers are free and take the one you like.</p>
        <div className="v3-levels">
          {LEVELS.map((name) => (
            <button key={name} type="button" aria-pressed={name === level} onClick={() => setLevel(name)}>{name}</button>
          ))}
        </div>
      </div>

      <div>
        <div className="v3-days">
          {DAYS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === dayId}
              className={SCHEDULE[item.id] ? 'has-classes' : ''}
              onClick={() => setDayId(item.id)}
            >
              {item.short}
              <strong>{item.date}</strong>
            </button>
          ))}
        </div>
        <h3 className="v3-date" aria-live="polite">{day.long}, {day.date} January</h3>
        <ul className="v3-slots">
          {slots.map((slot) => {
            const item = CLASSES[slot.classId];
            return (
              <li key={`${dayId}${slot.time}`} className={slot.spots ? '' : 'is-full'}>
                <p className="v3-time">{slot.time}<small>to {endTime(slot.time, item.minutes)}</small></p>
                <div className="v3-what">
                  <h4>{item.name}</h4>
                  <p>{item.level} · with [Instructor]</p>
                </div>
                <Spots free={slot.spots} />
                <button
                  type="button"
                  className="v3-btn"
                  disabled={!slot.spots}
                  aria-label={`Book ${item.name}, ${slot.time}`}
                  onClick={() => onReserve(slot.classId, dayId, slot.time)}
                >
                  {slot.spots ? 'Book' : 'Full'}
                </button>
              </li>
            );
          })}
        </ul>
        {!slots.length && (
          <p className="v3-none">
            No classes to show here.{' '}
            <button type="button" onClick={() => { setDayId('tue'); setLevel(LEVELS[0]); }}>Go to Tuesday</button>
          </p>
        )}
      </div>
    </section>
  );
}

function Finder({ onOpenClass }) {
  const [step, setStep] = useState('experience');
  const [result, setResult] = useState(null);
  const session = SESSIONS.find(({ id }) => id === result);

  const answer = (classId) => {
    setResult(classId);
    setStep(classId ? 'result' : 'mood');
  };
  const question = step === 'experience' ? 'Have you been on a reformer before?' : 'What do you need today?';

  return (
    <section id="finder" className="v3-finder">
      <img key={result ?? 'room'} src={session?.photo ?? roomPhoto} alt="" className={`v3-find-${result ?? 'room'}`} />
      <div className="v3-finder-text" aria-live="polite">
        {session ? (
          <>
            <p className="v3-note">Your class</p>
            <h2><em>{CLASSES[result].name}</em></h2>
            <p>{session.text}</p>
            <p className="v3-meta">{CLASSES[result].level} · {CLASSES[result].minutes} min</p>
            <div className="v3-finder-actions">
              <button type="button" className="v3-btn v3-btn-sand" onClick={() => onOpenClass(result, 'tue', session.time)}>
                See this class
              </button>
              <button type="button" className="v3-link" onClick={() => { setResult(null); setStep('experience'); }}>
                Start again
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="v3-note">Not sure which class?</p>
            <h2>{question}</h2>
            <div className="v3-answers">
              {(step === 'experience' ? EXPERIENCE : MOODS).map(([label, classId]) => (
                <button key={label} type="button" onClick={() => answer(classId)}>
                  {label}
                  <Icon name="forward" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default function ClassesV3({ onReserve, onOpenClass }) {
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <div className="v3">
      <Nav />
      <header className="v3-hero">
        <video key={String(still)} src={heroVideo} poster={heroPoster} autoPlay={!still} muted loop playsInline aria-hidden="true" />
        <div>
          <h1>Eight reformers.<br /><em>One is yours.</em></h1>
          <div className="v3-hero-foot">
            <p>Group reformer classes in Chur, from your first session to a strong, steady practice.</p>
            <a href="#week" className="v3-btn v3-btn-ivory">See the week</a>
          </div>
        </div>
      </header>

      <main>
        <Week onReserve={onReserve} />
        <Finder onOpenClass={onOpenClass} />

        <section id="first" className="v3-first">
          <h2>Your first <em>visit</em></h2>
          <div className="v3-bento">
            <article className="v3-tile-photo">
              <img src={teacherPhoto} alt="Side plank on the reformer" />
              <h3>New to this? Good.</h3>
              <p>Reformer Foundations is made for your first classes.</p>
            </article>
            <article className="v3-tile-sand">
              <h3>Bring grip socks</h3>
              <p>Pack a pair for class.</p>
              <svg className="v3-sock" viewBox="0 0 124 130" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <path d="M62 4h42v66c0 9-4 16-11 21l-41 31c-12 9-29 6-38-6s-6-27 6-36l33-25c6-4 9-9 9-16z" />
                <path d="M62 20h42M104 66c-15 0-25 10-23 32M40 65c12 6 20 18 20 51" />
                <g fill="currentColor" stroke="none">
                  <circle cx="24" cy="98" r="2.5" /><circle cx="35" cy="90" r="2.5" /><circle cx="30" cy="110" r="2.5" /><circle cx="42" cy="102" r="2.5" />
                </g>
              </svg>
            </article>
            <article className="v3-tile-dark">
              <h3>Plans change</h3>
              <p>Cancel free until [X] hours before your class.</p>
            </article>
            <article className="v3-tile-room">
              <div>
                <h3>Pick your place</h3>
                <p>Front row, back row, by the window. You choose when you book.</p>
              </div>
              <span aria-hidden="true">{REFORMERS.map((n) => <i key={n} className={n === 5 ? 'is-mine' : ''}>{n}</i>)}</span>
            </article>
          </div>
        </section>
      </main>

      <footer className="v3-footer">
        <h2><em>it's time, Chur.</em></h2>
        <p>Founding memberships are open.</p>
        <div className="v3-footer-actions">
          <a href="#week" className="v3-btn v3-btn-sand">Book a class</a>
          <Link to="/packages" className="v3-btn">See memberships</Link>
        </div>
        <p className="v3-giant" aria-hidden="true">TÆRA</p>
        <div className="v3-legal">
          <span>[ADDRESS], Chur, Switzerland</span>
          <span>[OPENING HOURS]</span>
          <span>Grand opening 01.01.2027 · 09:00</span>
          <span>© 2027 TÆRA Pilates Studio</span>
        </div>
      </footer>
    </div>
  );
}
