import React, { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Link } from '../components/Shell.jsx';
import { CLASSES, DAYS, SCHEDULE } from '../data.js';
import { navigate } from '../router.js';
import welcomePhoto from '../../assets/class-sculpt.jpg';
import reservePhoto from '../../assets/class-reformer.jpg';
import sessionsPhoto from '../assets/visit-studio.jpg';
import foundationsPhoto from '../assets/class-reformer.jpg';
import flowPhoto from '../../assets/class-reformer-studio.jpg';
import sculptPhoto from '../../assets/class-sculpt.jpg';
import wakeupPhoto from '../../assets/class-sculpt-mat.jpg';
import '../styles/v2.css';

export const SESSIONS = [
  { id: 'foundations', time: '09:30', photo: foundationsPhoto, text: 'Springs, straps and breath. The best place to start.' },
  { id: 'flow', time: '12:15', photo: flowPhoto, text: 'Continuous movement that builds strength and control.' },
  { id: 'sculpt', time: '18:00', photo: sculptPhoto, text: 'Slow, focused work for deep muscle tone.' },
  { id: 'wakeup', time: '07:00', photo: wakeupPhoto, text: 'An early class to start the day moving.' },
];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'All levels'];

export const endTime = (time, minutes) => {
  const [hours, mins] = time.split(':').map(Number);
  const total = hours * 60 + mins + minutes;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};
const slotsFor = (day) => SCHEDULE[day] ?? [];

function Logo() {
  return (
    <span className="v2-logo">
      TÆRA<small>Pilates Studio</small>
    </span>
  );
}

function TopBar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="v2-top">
      <button type="button" className="v2-menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
      </button>
      <Link to="/v2" aria-label="TÆRA Pilates Studio"><Logo /></Link>
      <Link to="/profile" className="v2-avatar" aria-label="Profile"><Icon name="user" size={18} /></Link>
      {open && (
        <nav className="v2-menu-list" aria-label="Main">
          <Link to="/v2/sessions">Classes</Link>
          <Link to="/v2/reserve">Reservation</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      )}
    </div>
  );
}

export function WelcomeV2() {
  return (
    <main className="v2 v2-welcome">
      <img src={welcomePhoto} alt="" />
      <div className="v2-welcome-text">
        <h1><Logo /></h1>
        <div>
          <p>Book reformer classes, pick your spot in the room and keep your credits in one calm place.</p>
          <button type="button" className="v2-btn v2-btn-ivory" onClick={() => navigate('/v2/sessions')}>
            Get started now
          </button>
        </div>
      </div>
    </main>
  );
}

export function ReserveV2({ choice, onChoose, onReserve }) {
  const slots = slotsFor(choice.day);
  const chosen = slots.find((slot) => slot.time === choice.time && slot.spots > 0);

  return (
    <main className="v2 v2-reserve">
      <header className="v2-hero">
        <img src={reservePhoto} alt="" />
        <TopBar />
        <h1 className="v2-title"><small>Pilates group</small>Reformer<small>Reservation</small></h1>
      </header>

      <section className="v2-sheet">
        <h2><Icon name="calendar" size={18} /> Select a reservation date</h2>
        <p className="v2-hint">Cancel free until [X] hours before.</p>
        <div className="v2-days">
          {DAYS.map((day) => (
            <button
              key={day.id}
              type="button"
              aria-pressed={day.id === choice.day}
              onClick={() => onChoose({ day: day.id, time: null })}
            >
              <strong>{day.date}</strong>
              {day.short}
            </button>
          ))}
        </div>

        <h2><Icon name="clock" size={18} /> Select a time slot</h2>
        {slots.length ? (
          <div className="v2-slots">
            {slots.map((slot) => {
              const item = CLASSES[slot.classId];
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.spots}
                  aria-pressed={slot === chosen}
                  onClick={() => onChoose({ ...choice, time: slot.time })}
                >
                  {slot.time} – {endTime(slot.time, item.minutes)}
                  <small>{item.name.replace('Reformer ', '')} · {slot.spots ? `${slot.spots} spots` : 'Full'}</small>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="v2-hint v2-none">No classes to show for this day.</p>
        )}

        <div className="v2-pay">
          <p>Price<strong>1 credit <small>/ session</small></strong><span>or CHF [PRICE]</span></p>
          <button
            type="button"
            className="v2-btn"
            disabled={!chosen}
            onClick={() => onReserve(chosen.classId, choice.day, chosen.time)}
          >
            Book now
          </button>
        </div>
        <p className="v2-terms">Next, you pick your reformer in the room.</p>
      </section>
    </main>
  );
}

export function SessionsV2({ onChoose, onOpenClass }) {
  const [filtering, setFiltering] = useState(false);
  const [level, setLevel] = useState('All');
  const sessions = SESSIONS.filter(({ id }) => level === 'All' || CLASSES[id].level === level);

  const book = ({ id, time }) => {
    const slot = slotsFor('tue').find((item) => item.classId === id && item.spots > 0);
    onChoose({ day: 'tue', time: slot ? time : null });
    navigate('/v2/reserve');
  };

  return (
    <main className="v2 v2-sessions">
      <header className="v2-hero">
        <img src={sessionsPhoto} alt="" />
        <TopBar />
        <h1 className="v2-title"><small>TÆRA Studio</small>Pilates classes<small>Reservation</small></h1>
      </header>

      <section className="v2-list">
        <div className="v2-list-head">
          <h2>{level === 'All' ? 'Reformer classes' : `Reformer classes · ${level}`}</h2>
          <button type="button" aria-label="Filter by level" aria-expanded={filtering} onClick={() => setFiltering(!filtering)}>
            <Icon name="filters" />
          </button>
        </div>
        {filtering && (
          <div className="v2-levels">
            {LEVELS.map((name) => (
              <button key={name} type="button" aria-pressed={name === level} onClick={() => setLevel(name)}>{name}</button>
            ))}
          </div>
        )}
        <div className="v2-cards">
          {sessions.map((session) => {
            const item = CLASSES[session.id];
            return (
              <article key={session.id}>
                <img src={session.photo} alt="" className={`v2-photo-${session.id}`} />
                <div>
                  <p className="v2-level">{item.level} · {item.minutes} min</p>
                  <h3>{item.name}</h3>
                  <p>{session.text}</p>
                  <div className="v2-card-actions">
                    <button type="button" className="v2-btn v2-btn-ivory" onClick={() => book(session)}>Book now</button>
                    <button type="button" className="v2-more" onClick={() => onOpenClass(session.id, 'tue', session.time)}>
                      Read more
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
