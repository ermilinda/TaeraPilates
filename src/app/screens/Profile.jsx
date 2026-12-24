import React, { useState } from 'react';
import Shell, { Link } from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { CLASSES, CREDITS, dayById } from '../data.js';

export default function Profile({ booking }) {
  const [tab, setTab] = useState('Upcoming');
  const day = dayById(booking.day);

  return (
    <Shell active="/profile" className="profile">
      <header className="profile-head">
        <span className="avatar"><Icon name="user" size={28} /></span>
        <div className="grow">
          <h1>[Your name]</h1>
          <p className="muted small"><strong>Founding</strong> member · since Jan 2027</p>
        </div>
        <button type="button" className="round" aria-label="Settings"><Icon name="sun" /></button>
      </header>

      <div className="stats">
        <p><strong>{CREDITS.left}</strong> Credits left</p>
        <p><strong>1</strong> Upcoming class</p>
      </div>

      <section className="bookings">
        <div className="tabs">
          {['Upcoming', 'Past'].map((name) => (
            <button key={name} type="button" aria-pressed={name === tab} onClick={() => setTab(name)}>{name}</button>
          ))}
        </div>
        {tab === 'Upcoming' ? (
          <>
            <article className="booking">
              <div className="grow">
                <h2 className="item-title">{CLASSES[booking.classId].name}</h2>
                <p className="muted small">
                  {day.short} {day.date} Jan · {booking.time} · Reformer {booking.reformer}
                </p>
              </div>
              <Link to="/class" className="pill pill-sand">Manage</Link>
            </article>
            <article className="booking booking-waitlist">
              <div className="grow">
                <h2 className="item-title">Reformer Sculpt · waitlist</h2>
                <p className="muted small">Mon 4 Jan · 18:00 · you're 2nd</p>
              </div>
              <button type="button" className="pill">Leave</button>
            </article>
          </>
        ) : (
          <p className="muted empty">No past classes yet.</p>
        )}
      </section>

      <section className="account">
        <h2 className="eyebrow">Account</h2>
        <ul>
          <li><Link to="/packages">Payment and packages <Icon name="chevron" size={18} /></Link></li>
          <li><button type="button">Notifications <Icon name="chevron" size={18} /></button></li>
          <li><button type="button">Language <span className="muted">English</span> <Icon name="chevron" size={18} /></button></li>
          <li><button type="button">Studio info and help <Icon name="chevron" size={18} /></button></li>
        </ul>
      </section>
    </Shell>
  );
}
