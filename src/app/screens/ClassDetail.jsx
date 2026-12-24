import React, { useState } from 'react';
import Shell, { Link } from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { CLASSES, SCHEDULE, dayById } from '../data.js';
import { navigate } from '../router.js';
import photo from '../assets/class-reformer.jpg';

export default function ClassDetail({ selection, onSelect }) {
  const [liked, setLiked] = useState(false);
  const item = CLASSES[selection.classId];
  const day = dayById(selection.day);
  const times = item.times ?? SCHEDULE[selection.day].filter((slot) => slot.classId === selection.classId);
  const canBook = times.some((slot) => slot.time === selection.time && slot.spots > 0);

  return (
    <Shell active="/classes" booking className="detail">
      <header className="detail-hero">
        <img src={photo} alt="" />
        <div className="detail-tools">
          <Link to="/classes" className="round" aria-label="Back to classes">
            <Icon name="back" />
          </Link>
          <button
            type="button"
            className={`round${liked ? ' is-liked' : ''}`}
            aria-label="Save class"
            aria-pressed={liked}
            onClick={() => setLiked(!liked)}
          >
            <Icon name="heart" />
          </button>
        </div>
        <div className="detail-title">
          <p className="eyebrow">{item.format} · Group</p>
          <h1>{item.name}</h1>
          <ul className="tags">
            <li>{item.level}</li>
            <li>{item.minutes} min</li>
            <li>[Instructor]</li>
          </ul>
        </div>
      </header>

      <div className="detail-body">
        <p className="muted detail-text">{item.description ?? '[Class description]'}</p>

        <div className="section-head">
          <h2>{day.long}, {day.date} January</h2>
          <Link to="/classes" className="text-link">Change day</Link>
        </div>
        <div className="times">
          {times.map((slot) => (
            <button
              key={slot.time}
              type="button"
              disabled={!slot.spots}
              aria-pressed={slot.spots > 0 && slot.time === selection.time}
              onClick={() => onSelect({ ...selection, time: slot.time })}
            >
              {slot.time} <small>{slot.spots ? `${slot.spots} left` : 'Full'}</small>
            </button>
          ))}
        </div>

        <ul className="notes muted">
          <li><Icon name="clock" size={18} /> Cancel free until [X] hours before</li>
          <li><Icon name="sock" size={18} /> Bring grip socks</li>
        </ul>
      </div>

      <footer className="book-bar">
        <div>
          <strong className="book-price">1 credit</strong>
          <p className="muted small">or CHF [PRICE]</p>
        </div>
        <button type="button" className="btn btn-primary" disabled={!canBook} onClick={() => navigate('/class/reformer')}>
          {canBook ? 'Choose reformer' : 'Class is full'}
        </button>
      </footer>
    </Shell>
  );
}
