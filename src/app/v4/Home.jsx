import React from 'react';
import Icon from '../components/Icon.jsx';
import hero from '../assets/landing-hero.jpg';
import visit from '../assets/visit-studio.jpg';
import { CLASS_LIST, PLANS } from './store.js';

const JOURNEY = [
  ['Find your class', 'Four reformer classes, from first timer to regular.'],
  ['Pick a time and a reformer', 'See what is free and choose your place in the room.'],
  ['Tell us about you', 'Your details and anything your instructor should know.'],
  ['Choose how to pay', 'One class, a pack or a membership.'],
  ['Come and move', 'Check in on your phone when you arrive.'],
  ['Keep going', 'Rate the class, book the next one, change plans when life does.'],
];
const QUESTIONS = [
  ['Do I need experience?', 'No. Reformer Foundations is made for your first classes.'],
  ['What should I bring?', 'Grip socks.'],
  ['Can I cancel?', 'Yes, free until [X] hours before your class.'],
  ['What if a class is full?', 'Join the waitlist and find it in your account.'],
];

export default function Home({ onBook }) {
  return (
    <main>
      <header className="v4-hero">
        <img src={hero} alt="" />
        <div>
          <h1>Your first class starts here</h1>
          <p>Reformer Pilates in Chur. Book in a few steps and we guide you through the rest.</p>
          <button type="button" className="v4-btn v4-main" onClick={() => onBook()}>Book your first class</button>
        </div>
      </header>

      <section className="v4-wrap v4-journey">
        <h2>From first visit to regular</h2>
        <ol>
          {JOURNEY.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section id="classes" className="v4-wrap">
        <h2>Classes</h2>
        <div className="v4-classes">
          {CLASS_LIST.map((item) => (
            <button key={item.id} type="button" onClick={() => onBook({ classId: item.id })}>
              <img src={item.photo} alt="" className={`v4-img-${item.id}`} />
              <span>
                <strong>{item.name}</strong>
                {item.level} · {item.minutes} min
              </span>
              <Icon name="forward" />
            </button>
          ))}
        </div>
      </section>

      <section id="prices" className="v4-wrap">
        <h2>Prices</h2>
        <ul className="v4-prices">
          {PLANS.map((plan) => (
            <li key={plan.id}>
              <h3>{plan.name}</h3>
              <p>{plan.text}</p>
              <strong>{plan.price}</strong>
              <button type="button" className="v4-btn" aria-label={`Choose ${plan.name}`} onClick={() => onBook({ plan: plan.id })}>Choose</button>
            </li>
          ))}
        </ul>
      </section>

      <section id="visit" className="v4-visit">
        <img src={visit} alt="The TÆRA studio with reformers by the window" />
        <div className="v4-wrap">
          <div>
            <h2>Visit us</h2>
            <p>[ADDRESS], Chur, Switzerland<br />[OPENING HOURS]</p>
            <p>Grand opening 01.01.2027 · 09:00</p>
          </div>
          <div>
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <footer className="v4-end">
        <h2>it's time, Chur.</h2>
        <button type="button" className="v4-btn v4-main" onClick={() => onBook()}>Book a class</button>
        <p>© 2027 TÆRA Pilates Studio · Chur</p>
      </footer>
    </main>
  );
}
