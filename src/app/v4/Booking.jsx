import React, { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { DAYS, REFORMERS, dayById, reformerPlace } from '../data.js';
import { navigate } from '../router.js';
import room from '../assets/visit-studio.jpg';
import studio from '../assets/welcome-studio.jpg';
import teacher from '../../assets/class-reformer.jpg';
import care from '../../assets/class-prenatal-studio.jpg';
import golden from '../../assets/v14-pilates-poster.jpg';
import { CLASS_LIST, PLANS, classById, planById, slotsOf, takenIn, when } from './store.js';

const HEALTH = ['I am pregnant or gave birth recently', 'I have an injury or pain', 'I had surgery recently', 'I have a medical condition'];
const PAYMENTS = ['TWINT', 'Card', 'At the studio'];
const TITLES = {
  class: 'Which class?',
  time: 'When suits you?',
  reformer: 'Pick your reformer',
  you: 'Who is coming?',
  health: 'Anything we should know?',
  plan: 'How do you want to pay?',
  review: 'All good?',
};
const PHOTOS = { time: studio, reformer: room, you: teacher, health: care, plan: golden };

const isDone = (step, draft, studioState) => ({
  class: !!draft.classId,
  time: !!draft.time,
  reformer: !!draft.spot,
  you: !!studioState.profile,
  health: studioState.healthDone,
  plan: !!draft.plan && !!draft.pay,
  review: false,
})[step];

export default function Booking({ step: wanted, studio: state }) {
  const { draft, setDraft, update } = state;
  const [profile, setProfile] = useState(state.profile ?? { name: '', email: '', phone: '' });
  const [health, setHealth] = useState([]);
  const [agreed, setAgreed] = useState(false);
  const steps = draft.steps;
  const firstOpen = steps.findIndex((name) => !isDone(name, draft, state));
  const index = Math.min(Math.max(steps.indexOf(wanted), 0), firstOpen);
  const step = steps[index];
  const item = draft.classId ? classById(draft.classId) : null;

  const go = (name) => navigate(`/v4/book/${name}`);
  const next = () => go(steps[index + 1]);
  const back = () => (index ? go(steps[index - 1]) : navigate(state.profile ? '/v4/me' : '/v4'));
  const joinWaitlist = (day, time) => {
    update((old) => ({ waitlist: [...old.waitlist, { classId: draft.classId, day, time }] }));
  };
  const onWaitlist = (day, time) =>
    state.waitlist.some((entry) => entry.classId === draft.classId && entry.day === day && entry.time === time);
  const isBooked = (day, time) =>
    state.bookings.some((entry) => entry.status === 'booked' && entry.id !== draft.moving && entry.day === day && entry.time === time);

  const submit = (event) => {
    event.preventDefault();
    if (step === 'you') update({ profile });
    if (step === 'health') update({ healthDone: true });
    if (step === 'review') {
      const id = state.confirm();
      navigate(`/v4/booked/${id}`);
      return;
    }
    next();
  };

  const ready = { you: true, health: agreed, review: true }[step] ?? isDone(step, draft, state);
  const summary = [item?.name, draft.time && `${dayById(draft.day).short} ${dayById(draft.day).date} Jan, ${draft.time}`, draft.spot && `Reformer ${draft.spot}`]
    .filter(Boolean).join(' · ');

  return (
    <form className="v4-flow" onSubmit={submit}>
      <div className="v4-stage">
        <img key={step + draft.classId} src={PHOTOS[step] ?? item?.photo ?? studio} alt="" className={PHOTOS[step] ? '' : `v4-img-${draft.classId}`} />
      </div>
      <div className="v4-panel">
        <div className="v4-progress">
          <button type="button" className="v4-round" aria-label="Back" onClick={back}><Icon name="back" /></button>
          <span role="progressbar" aria-label="Booking progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={index + 1}>
            {steps.map((name, n) => <i key={name} className={n <= index ? 'is-done' : ''} />)}
          </span>
          <small>{index + 1} of {steps.length}</small>
        </div>
        <h1>{draft.moving && step === 'time' ? 'Pick a new time' : TITLES[step]}</h1>

        {step === 'class' && (
          <div className="v4-options" role="group" aria-label="Classes">
            {CLASS_LIST.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={entry.id === draft.classId}
                onClick={() => setDraft({ classId: entry.id, day: undefined, time: undefined, spot: undefined })}
              >
                <strong>{entry.name}</strong>
                <span>{entry.level} · {entry.minutes} min</span>
                <span>{entry.text}</span>
              </button>
            ))}
          </div>
        )}

        {step === 'time' && (
          <ul className="v4-days">
            {DAYS.map((day) => {
              const slots = slotsOf(draft.classId, day.id);
              return slots.length ? (
                <li key={day.id}>
                  <p><strong>{day.long}</strong> {day.date} January</p>
                  {slots.map(({ time, free }) => {
                    if (isBooked(day.id, time)) return <span key={time} className="v4-tag">{time} · Booked</span>;
                    if (!free) {
                      const waiting = onWaitlist(day.id, time);
                      return (
                        <button key={time} type="button" className="v4-wait" disabled={waiting} onClick={() => joinWaitlist(day.id, time)}>
                          <strong>{time}</strong> {waiting ? 'On the waitlist' : 'Full, join waitlist'}
                        </button>
                      );
                    }
                    return (
                      <button
                        key={time}
                        type="button"
                        aria-pressed={draft.day === day.id && draft.time === time}
                        onClick={() => setDraft({ day: day.id, time, spot: undefined })}
                      >
                        <strong>{time}</strong> {free} free
                      </button>
                    );
                  })}
                </li>
              ) : null;
            })}
          </ul>
        )}

        {step === 'reformer' && (
          <>
            <div className="v4-room">
              <p>Instructor</p>
              {REFORMERS.map((n) => {
                const taken = takenIn(draft).includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={taken}
                    aria-pressed={draft.spot === n}
                    aria-label={`Reformer ${n}, ${taken ? 'taken' : reformerPlace(n)}`}
                    onClick={() => setDraft({ spot: n })}
                  >
                    <strong>{n}</strong>
                    {taken ? 'Taken' : 'Free'}
                  </button>
                );
              })}
            </div>
            <p className="v4-help" aria-live="polite">
              {draft.spot ? `Reformer ${draft.spot}: ${reformerPlace(draft.spot).toLowerCase()}.` : 'The window is on the left, next to 1 and 5.'}
            </p>
          </>
        )}

        {step === 'you' && (
          <div className="v4-fields">
            {[['name', 'Full name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['phone', 'Mobile number', 'tel', 'tel']].map(([key, label, type, auto]) => (
              <label key={key}>
                {label}
                <input type={type} name={key} autoComplete={auto} required value={profile[key]} onChange={(event) => setProfile({ ...profile, [key]: event.target.value })} />
              </label>
            ))}
            <p className="v4-help">We use these for your bookings, and to reach you if a class changes.</p>
          </div>
        )}

        {step === 'health' && (
          <div className="v4-checks">
            <p className="v4-help">Tick what applies, or leave it empty.</p>
            {HEALTH.map((label) => (
              <label key={label}>
                <input
                  type="checkbox"
                  checked={health.includes(label)}
                  onChange={() => setHealth(health.includes(label) ? health.filter((entry) => entry !== label) : [...health, label])}
                />
                {label}
              </label>
            ))}
            {health.length > 0 && (
              <>
                <p className="v4-info">Please check with your doctor before your first class, and arrive a little early to talk to your instructor.</p>
                <label className="v4-text">What should your instructor know?<textarea rows="3" /></label>
              </>
            )}
            <label className="v4-agree">
              <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
              I agree to the [STUDIO TERMS] and [PRIVACY POLICY].
            </label>
          </div>
        )}

        {step === 'plan' && (
          <>
            <div className="v4-options" role="group" aria-label="Packages">
              {PLANS.map((plan) => (
                <button key={plan.id} type="button" aria-pressed={plan.id === draft.plan} onClick={() => setDraft({ plan: plan.id })}>
                  <strong>{plan.name}<em>{plan.price}</em></strong>
                  <span>{plan.text}</span>
                </button>
              ))}
            </div>
            <h2>Pay with</h2>
            <div className="v4-pay" role="group" aria-label="Payment method">
              {PAYMENTS.map((name) => (
                <button key={name} type="button" aria-pressed={name === draft.pay} onClick={() => setDraft({ pay: name })}>{name}</button>
              ))}
            </div>
          </>
        )}

        {step === 'review' && (
          <>
            <dl className="v4-review">
              <div><dt>Class</dt><dd>{item.name}<small>{item.level} · {item.minutes} min · with [Instructor]</small></dd></div>
              <div><dt>When</dt><dd>{when(draft)}</dd></div>
              <div><dt>Where</dt><dd>Reformer {draft.spot}<small>{reformerPlace(draft.spot)}</small></dd></div>
              <div><dt>Who</dt><dd>{state.profile.name}<small>{state.profile.email}</small></dd></div>
              <div>
                <dt>Price</dt>
                <dd>
                  {draft.moving ? 'No extra cost' : draft.plan && steps.includes('plan') ? planById(draft.plan).name : state.member === 'active' ? 'In your membership' : '1 credit'}
                  <small>
                    {steps.includes('plan') && !draft.moving
                      ? `${planById(draft.plan).price}, ${draft.pay}`
                      : state.member === 'active' || draft.moving ? '' : `${state.credits - 1} left after this`}
                  </small>
                </dd>
              </div>
            </dl>
            <p className="v4-help">Cancel free until [X] hours before. This is a preview: no payment is taken and nothing is sent.</p>
          </>
        )}

        <div className="v4-bar">
          <p>{step !== 'review' && summary}</p>
          <button type="submit" className="v4-btn v4-main" disabled={!ready}>
            {step === 'review' ? (draft.moving ? 'Move my class' : 'Confirm booking') : 'Continue'}
          </button>
        </div>
      </div>
    </form>
  );
}
