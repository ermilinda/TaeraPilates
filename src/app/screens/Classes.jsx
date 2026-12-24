import React, { useState } from 'react';
import Shell from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { CLASSES, DAYS, SCHEDULE } from '../data.js';

const FILTERS = {
  'All formats': () => true,
  Reformer: (item) => item.format === 'Reformer',
  Mat: (item) => item.format === 'Mat',
  Beginner: (item) => item.level === 'Beginner',
};
const PARTS = [
  { name: 'Morning', from: '00:00', to: '12:00' },
  { name: 'Midday', from: '12:00', to: '17:00' },
  { name: 'Evening', from: '17:00', to: '24:00' },
];

const status = (slot) => {
  if (slot.spots) return `${slot.spots} spots`;
  return slot.waitlist ? 'Waitlist' : 'Full';
};

export default function Classes({ day, onDay, onOpenClass }) {
  const [filter, setFilter] = useState('All formats');
  const slots = (SCHEDULE[day] ?? []).filter((slot) => FILTERS[filter](CLASSES[slot.classId]));
  const parts = PARTS.map((part) => ({
    ...part,
    slots: slots.filter((slot) => slot.time >= part.from && slot.time < part.to),
  })).filter((part) => part.slots.length);

  return (
    <Shell active="/classes" className="classes">
      <header className="page-head">
        <div>
          <h1>Classes</h1>
          <p className="muted">TÆRA Studio · Chur · January</p>
        </div>
        <button type="button" className="round" aria-label="More filters">
          <Icon name="filters" />
        </button>
      </header>

      <div className="classes-controls">
        <div className="days">
          {DAYS.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === day} onClick={() => onDay(item.id)}>
              <span>{item.short}</span>
              <strong>{item.date}</strong>
            </button>
          ))}
        </div>
        <div className="chips">
          {Object.keys(FILTERS).map((name) => (
            <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="parts">
        {parts.map((part) => (
          <section key={part.name}>
            <h2 className="eyebrow">{part.name}</h2>
            {part.slots.map((slot) => {
              const item = CLASSES[slot.classId];
              return (
                <button
                  key={slot.time}
                  type="button"
                  className={`slot${slot.classId === 'foundations' ? ' slot-picked' : ''}`}
                  onClick={() => onOpenClass(slot.classId, day, slot.time)}
                >
                  <span className="slot-time">
                    {slot.time}
                    <small>{item.minutes} min</small>
                  </span>
                  <span className="slot-info">
                    <span className="item-title">{item.name}</span>
                    <small>{item.level} · [Instructor]</small>
                  </span>
                  <span className={`slot-status${slot.spots ? ' is-open' : ''}`}>{status(slot)}</span>
                </button>
              );
            })}
          </section>
        ))}
        {!parts.length && <p className="muted empty">No classes to show for this day.</p>}
      </div>
    </Shell>
  );
}
