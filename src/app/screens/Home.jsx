import React from 'react';
import Shell, { Brand, Link } from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { CLASSES, CREDITS, SCHEDULE, dayById } from '../data.js';

export default function Home({ booking, onOpenClass }) {
  const next = CLASSES[booking.classId];
  const day = dayById(booking.day);

  return (
    <Shell active="/home" className="home">
      <div className="home-top">
        <Brand />
        <button type="button" className="round" aria-label="Notifications">
          <Icon name="bell" />
        </button>
      </div>

      <header className="home-hello">
        <h1>Good morning</h1>
        <p className="muted">Monday, 4 January</p>
      </header>

      <div className="home-main">
        <section className="feature">
          <p className="eyebrow">Your next class</p>
          <h2 className="feature-title">{next.name}</h2>
          <p className="muted feature-lines">
            {day.short} {day.date} Jan · {booking.time} · {next.minutes} min
            <br />
            Reformer {booking.reformer} · with [Instructor]
          </p>
          <div className="feature-actions">
            <Link to="/profile" className="pill pill-sand">View booking</Link>
            <button type="button" className="pill">Add to calendar</button>
          </div>
        </section>

        <section className="credits">
          <div className="credits-row">
            <h2>Class credits</h2>
            <p className="muted"><strong>{CREDITS.left}</strong> of {CREDITS.total} left</p>
          </div>
          <div className="credits-bar">
            <span style={{ width: `${(CREDITS.left / CREDITS.total) * 100}%` }} />
          </div>
          <p className="muted small">10-class pack · expires [date]</p>
        </section>
      </div>

      <section className="today">
        <div className="section-head">
          <h2>Today at the studio</h2>
          <Link to="/classes" className="text-link">See all</Link>
        </div>
        <ul className="today-list">
          {SCHEDULE.mon.map((slot) => {
            const item = CLASSES[slot.classId];
            return (
              <li key={slot.time}>
                <span className="today-time">{slot.time}</span>
                <div className="grow">
                  <h3 className="item-title">{item.name}</h3>
                  <p className="muted small">
                    {item.level} · {item.minutes} min · {slot.spots ? `${slot.spots} spots` : 'Full'}
                  </p>
                </div>
                <button
                  type="button"
                  className={`pill${slot.spots ? ' pill-sand' : ''}`}
                  onClick={() => onOpenClass(slot.classId, 'mon', slot.time)}
                >
                  {slot.spots ? 'Book' : 'Waitlist'}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </Shell>
  );
}
