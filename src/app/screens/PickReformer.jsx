import React from 'react';
import Shell, { Link } from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { CLASSES, CREDITS, REFORMERS, TAKEN, dayById, reformerPlace } from '../data.js';

function ReformerShape() {
  return (
    <svg className="reformer-shape" viewBox="0 0 26 54" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <rect x=".6" y=".6" width="24.8" height="52.8" rx="3.5" />
      <path d="M5 6.8h16M8 2.8v7M18 2.8v7M6 43h14M6 47.5h14" />
      <rect className="carriage" x="5" y="18" width="16" height="14" rx="3" />
    </svg>
  );
}

export default function PickReformer({ selection, onSelect, onConfirm }) {
  const item = CLASSES[selection.classId];
  const day = dayById(selection.day);

  return (
    <Shell active="/classes" booking className="picker">
      <header className="picker-head">
        <Link to="/class" className="round" aria-label="Back to class">
          <Icon name="back" />
        </Link>
        <div className="picker-title">
          <h1>Pick your reformer</h1>
          <p>{REFORMERS.length - TAKEN.length} of {REFORMERS.length} free</p>
        </div>
        <p className="muted">{item.name} · {day.short} {day.date} Jan · {selection.time}</p>
      </header>

      <section className="room" aria-label="Studio floor plan">
        <p className="room-front">Front · Instructor</p>
        <p className="room-window"><span>Window</span></p>
        <div className="room-grid">
          {REFORMERS.map((n) => {
            const taken = TAKEN.includes(n);
            const mine = n === selection.reformer;
            return (
              <button
                key={n}
                type="button"
                className="spot"
                disabled={taken}
                aria-pressed={mine}
                aria-label={`Reformer ${n}, ${taken ? 'taken' : mine ? 'your spot' : 'free'}`}
                onClick={() => onSelect({ ...selection, reformer: n })}
              >
                <strong>{n}</strong>
                <ReformerShape />
                <span>{taken ? 'Taken' : mine ? 'Yours' : 'Free'}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="picker-side">
        <ul className="legend muted">
          <li className="legend-free">Free</li>
          <li className="legend-taken">Taken</li>
          <li className="legend-mine">Your spot</li>
        </ul>
        <div className="picked" aria-live="polite">
          <strong>{selection.reformer}</strong>
          <div>
            <h2 className="item-title">Reformer {selection.reformer}</h2>
            <p className="muted small">{reformerPlace(selection.reformer)}</p>
          </div>
        </div>
      </div>

      <footer className="book-bar">
        <div>
          <strong>1 class credit</strong>
          <p className="muted small">{CREDITS.left} of {CREDITS.total} left after this</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onConfirm}>Confirm</button>
      </footer>
    </Shell>
  );
}
