import React, { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Link } from '../components/Shell.jsx';
import { dayById, reformerPlace } from '../data.js';
import { navigate } from '../router.js';
import room from '../assets/visit-studio.jpg';
import { classById, downloadCalendar, when } from './store.js';

const FEELINGS = ['Too easy', 'Just right', 'Too hard'];
const order = (a, b) => dayById(a.day).date - dayById(b.day).date || a.time.localeCompare(b.time);

function Split({ booking, children }) {
  return (
    <div className="v4-flow">
      <div className="v4-stage">
        <img src={classById(booking.classId).photo} alt="" className={`v4-img-${booking.classId}`} />
      </div>
      <div className="v4-panel v4-panel-center">{children}</div>
    </div>
  );
}

export function Booked({ booking }) {
  const item = classById(booking.classId);
  return (
    <Split booking={booking}>
      <h1>See you on {dayById(booking.day).long}</h1>
      <p className="v4-lead">{item.name}<br />{when(booking)}<br />Reformer {booking.spot}, {reformerPlace(booking.spot).toLowerCase()}</p>
      <div className="v4-row">
        <button type="button" className="v4-btn v4-main" onClick={() => downloadCalendar(booking)}>Add to calendar</button>
        <Link to="/v4/me" className="v4-btn">My classes</Link>
      </div>
      <h2>Before you come</h2>
      <ul className="v4-ticks">
        <li><Icon name="check" size={18} /> Pack your grip socks</li>
        <li><Icon name="check" size={18} /> Wear something you can stretch in</li>
        <li><Icon name="check" size={18} /> Find us at [ADDRESS], Chur</li>
        <li><Icon name="check" size={18} /> Open My classes to check in when you arrive</li>
      </ul>
    </Split>
  );
}

export function CheckIn({ booking, studio }) {
  const item = classById(booking.classId);
  return (
    <Split booking={booking}>
      <h1>Welcome in</h1>
      <div className="v4-pass">
        <p>{item.name}<span>{when(booking)}</span></p>
        <strong>{booking.spot}</strong>
        <p>Your reformer<span>{reformerPlace(booking.spot)}</span></p>
        <p>Booking<span>{booking.id}</span></p>
      </div>
      <button
        type="button"
        className="v4-btn v4-main v4-wide"
        onClick={() => {
          studio.change(booking.id, { status: 'attended' });
          navigate(`/v4/after/${booking.id}`);
        }}
      >
        I'm here, check me in
      </button>
    </Split>
  );
}

export function After({ booking, studio, onBook }) {
  const [note, setNote] = useState(booking.note ?? '');
  const item = classById(booking.classId);
  return (
    <Split booking={booking}>
      <h1>You're checked in</h1>
      <p className="v4-lead">Enjoy {item.name}. When you are done, tell us how it felt.</p>
      <div className="v4-pay" role="group" aria-label="How did it feel?">
        {FEELINGS.map((name) => (
          <button key={name} type="button" aria-pressed={booking.feeling === name} onClick={() => studio.change(booking.id, { feeling: name })}>{name}</button>
        ))}
      </div>
      {booking.feeling && (
        <div className="v4-fields">
          <label>Anything to add?<textarea rows="3" value={note} onChange={(event) => setNote(event.target.value)} onBlur={() => studio.change(booking.id, { note })} /></label>
        </div>
      )}
      <div className="v4-row">
        <button type="button" className="v4-btn v4-main" onClick={() => onBook({ classId: booking.classId })}>Book the next one</button>
        <Link to="/v4/me" className="v4-btn">My classes</Link>
      </div>
    </Split>
  );
}

export function Me({ studio, onBook }) {
  const [canceling, setCanceling] = useState(null);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState('');
  const { profile, bookings, waitlist, credits, member } = studio;

  if (!profile) {
    return (
      <main className="v4-wrap v4-me">
        <h1>My classes</h1>
        <p className="v4-lead">Your bookings, credits and details appear here once you book your first class.</p>
        <button type="button" className="v4-btn v4-main" onClick={() => onBook()}>Book your first class</button>
      </main>
    );
  }

  const coming = bookings.filter((item) => item.status === 'booked').sort(order);
  const past = bookings.filter((item) => item.status === 'attended').sort(order);
  const invite = async () => {
    const link = `${window.location.origin}/v4`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied('Link copied. Send it to a friend.');
    } catch {
      setCopied(link);
    }
  };

  return (
    <main className="v4-wrap v4-me">
      <header>
        <h1>Hello, {profile.name.trim().split(' ')[0]}</h1>
        <button type="button" className="v4-btn v4-main" onClick={() => onBook()}>Book a class</button>
      </header>

      <div className="v4-me-grid">
        <div>
          <section>
            <h2>Coming up</h2>
            {coming.map((booking) => (
              <article key={booking.id} className="v4-ticket">
                <img src={classById(booking.classId).photo} alt="" className={`v4-img-${booking.classId}`} />
                <div>
                  <h3>{classById(booking.classId).name}</h3>
                  <p>{when(booking)}<br />Reformer {booking.spot}, {reformerPlace(booking.spot).toLowerCase()}</p>
                  {canceling === booking.id ? (
                    <div className="v4-row" role="alert">
                      <p>Cancel this class?{booking.credit ? ' Your credit comes back.' : ''}</p>
                      <button type="button" className="v4-btn v4-small" onClick={() => studio.cancel(booking.id)}>Yes, cancel</button>
                      <button type="button" className="v4-text-btn" onClick={() => setCanceling(null)}>Keep it</button>
                    </div>
                  ) : (
                    <div className="v4-row">
                      <Link to={`/v4/check-in/${booking.id}`} className="v4-btn v4-main v4-small">Check in</Link>
                      <button type="button" className="v4-text-btn" onClick={() => onBook({ classId: booking.classId, moving: booking.id }, 'time')}>Change time</button>
                      <button type="button" className="v4-text-btn" onClick={() => downloadCalendar(booking)}>Calendar</button>
                      <button type="button" className="v4-text-btn" onClick={() => setCanceling(booking.id)}>Cancel</button>
                    </div>
                  )}
                </div>
              </article>
            ))}
            {!coming.length && <p className="v4-help">Nothing booked yet.</p>}
          </section>

          {waitlist.length > 0 && (
            <section>
              <h2>Waitlist</h2>
              <ul className="v4-lines">
                {waitlist.map((entry) => (
                  <li key={entry.classId + entry.day + entry.time}>
                    <p>{classById(entry.classId).name}<span>{when(entry)}</span></p>
                    <button type="button" className="v4-text-btn" onClick={() => studio.update({ waitlist: waitlist.filter((other) => other !== entry) })}>Leave</button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {past.length > 0 && (
            <section>
              <h2>Done</h2>
              <ul className="v4-lines">
                {past.map((booking) => (
                  <li key={booking.id}>
                    <p>{classById(booking.classId).name}<span>{when(booking)}{booking.feeling && ` · ${booking.feeling}`}</span></p>
                    {!booking.feeling && <Link to={`/v4/after/${booking.id}`} className="v4-text-btn">Rate it</Link>}
                    <button type="button" className="v4-text-btn" onClick={() => onBook({ classId: booking.classId }, 'time')}>Book again</button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside>
          <section className="v4-box">
            {member ? (
              <>
                <h2>Founding Membership</h2>
                <p>{member === 'active' ? 'Active' : 'Paused. Resume it to book with your membership.'}</p>
                <button type="button" className="v4-btn v4-small" onClick={() => studio.update({ member: member === 'active' ? 'paused' : 'active' })}>
                  {member === 'active' ? 'Pause membership' : 'Resume membership'}
                </button>
              </>
            ) : (
              <>
                <strong className="v4-count">{credits}</strong>
                <h2>{credits === 1 ? 'credit left' : 'credits left'}</h2>
                <p>{credits ? 'Valid [X] months.' : 'You choose a new pack with your next booking.'}</p>
              </>
            )}
          </section>
          <section className="v4-box">
            <h2>Your details</h2>
            {editing ? (
              <form
                className="v4-fields"
                onSubmit={(event) => {
                  event.preventDefault();
                  studio.update({ profile: Object.fromEntries(new FormData(event.currentTarget)) });
                  setEditing(false);
                }}
              >
                <label>Full name<input name="name" defaultValue={profile.name} required /></label>
                <label>Email<input name="email" type="email" defaultValue={profile.email} required /></label>
                <label>Mobile number<input name="phone" type="tel" defaultValue={profile.phone} required /></label>
                <button type="submit" className="v4-btn v4-small">Save</button>
              </form>
            ) : (
              <>
                <p>{profile.name}<br />{profile.email}<br />{profile.phone}</p>
                <button type="button" className="v4-text-btn" onClick={() => setEditing(true)}>Edit</button>
              </>
            )}
          </section>
          <section className="v4-box v4-box-photo">
            <img src={room} alt="" />
            <h2>Bring a friend</h2>
            <button type="button" className="v4-btn v4-small" onClick={invite}>Copy link</button>
            <p aria-live="polite">{copied}</p>
          </section>
          <button type="button" className="v4-text-btn" onClick={() => { studio.reset(); navigate('/v4'); }}>Sign out and clear this demo</button>
        </aside>
      </div>
    </main>
  );
}
