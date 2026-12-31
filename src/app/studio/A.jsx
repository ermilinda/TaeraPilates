import React, { useState } from 'react';
import reformer from '../../assets/reformer-ivory-brown.png';
import { CLASS_PRICE, LEVELS, NAV, ORDER_STEPS, PRODUCTS, euro, photoOf, useApp, useLocker } from './core.js';
import { Barcode, BookButton, BookingActions, BookingList, CartLink, Days, Details, Go, LockerActions, Logout, Moving, Notes, Options, OrderList, ScheduleState, WeekNav, attended, placesIn, upcoming, useOptions, useSchedule } from './parts.jsx';
import './a.css';

/* A. Quiet Minimal: one action per screen, no boxes, fine type. */
export function Frame({ children }) {
  const { page } = useApp();
  return (
    <>
      <header className="top"><Go to="home" className="logo">TÆRA</Go><nav aria-label="Kryesore">{NAV.map(([to, t]) => <Go key={to} to={to} aria-current={page === to || (to === 'schedule' && page === 'group') || (to === 'shop' && page === 'product') ? 'page' : undefined}>{t}</Go>)}</nav><CartLink /></header>
      {children}
    </>
  );
}
export function Auth({ page, title, children }) {
  return <main className={`auth ${page}`}><span className="logo">TÆRA</span><img src={reformer} alt="" /><div><h1>{title}</h1>{children}</div></main>;
}

export function Home() {
  const app = useApp();
  const next = upcoming(app)[0];
  const order = app.orders.find((o) => o.step < 2);
  return (
    <main className="x-home">
      <div>
        {next ? <Go to={`done/${next.b.id}`} className="next"><p>{next.s.when}</p><h1>{next.s.time}</h1><p>{next.s.name}<br />me {next.s.first}</p></Go>
          : <div className="next x-empty"><h1>Asnjë klasë ende</h1><p>Gjej orën që të përshtatet.</p></div>}
        {next ? <Go to="locker" className="btn">Hap dollapin</Go> : <Go to="schedule" className="btn">Rezervo një klasë</Go>}
        {!next && <Go to="locker" className="link">Hap dollapin</Go>}
        {order && <Go to={`order/${order.id}`} className="link">Porosia {order.id}: {ORDER_STEPS[order.step].toLowerCase()}</Go>}
      </div>
      <img src={reformer} alt="" />
    </main>
  );
}

const Dots = ({ s }) => <span className="dots" aria-hidden="true">{Array.from({ length: s.size }, (_, i) => <i key={i} className={i < s.taken ? 'on' : ''} />)}</span>;

export function Schedule({ param }) {
  const app = useApp();
  const cal = useSchedule(param);
  const { s, list, days, day } = cal;
  const detail = s && cal.status === 'ready' && (
    <section className="x-detail" key={s.key}>
      <p>{s.when}</p>
      <h1>{s.time}</h1>
      <h2>{s.name}</h2>
      <p className="about">{s.text}</p>
      <p>{LEVELS[s.level]}, {s.minutes} minuta<br />me {s.teacher}<br />{euro(CLASS_PRICE)}, paguhet në studio</p>
      <Dots s={s} /><p>{placesIn(app, s)} · grup deri në {s.size}</p>
      <BookButton s={s} />
    </section>
  );
  if (param && !app.wide) return <main className="x-page group"><Go to="schedule" className="link">Orari</Go>{detail}</main>;
  return (
    <main className="x-page sched">
      <aside><WeekNav cal={cal} /><Days cal={cal} /></aside>
      <section>
        <Moving />
        <h1 className="day">{days[day].long}</h1>
        <ScheduleState cal={cal}>
          <ul>{list.map((x) => <li key={x.key}><Go to={`group/${x.key}`} aria-current={app.wide && s?.key === x.key ? 'true' : undefined}><b>{x.time}</b><span>{x.name}<small>{x.first} · {LEVELS[x.level]} · {placesIn(app, x)}</small></span></Go></li>)}</ul>
        </ScheduleState>
      </section>
      {app.wide && detail}
    </main>
  );
}

export function Done({ b, s }) {
  return (
    <main className="x-page done"><svg className="tick" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" /><path d="m32 51 13 13 25-28" /></svg>
      <h1>{s.when}<br />{s.time}</h1><p>{s.name} me {s.first}, {s.minutes} minuta.<br />Merr çorapet grip.</p><BookingActions b={b} />
    </main>
  );
}

export function Shop() {
  const { wide } = useApp();
  const [at, setAt] = useState(0);
  if (!wide) {
    return <main className="shop"><h1 className="hide">Dyqani</h1><ul>{PRODUCTS.map((p, i) => <li key={p.id}><Go to={`product/${p.id}`}><img src={photoOf(p)} alt="" /><h2>{p.name}</h2><p>{euro(p.price)}<span>{i + 1} nga {PRODUCTS.length}</span></p></Go></li>)}</ul></main>;
  }
  return (
    <main className="x-page shop">
      <h1 className="hide">Dyqani</h1>
      <ul>{PRODUCTS.map((p, i) => <li key={p.id}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{p.name}</button></li>)}</ul>
      <Buy key={at} p={PRODUCTS[at]} />
    </main>
  );
}
function Buy({ p }) {
  const o = useOptions(p);
  return <><img src={o.photo} alt={p.name} /><section><h2>{p.name}</h2><p className="x-price">{euro(p.price)}</p><p>{p.text}</p><Options p={p} o={o} /></section></>;
}
export const Product = ({ p }) => <main className="x-page product"><Go to="shop" className="link">Dyqani</Go><Buy p={p} /></main>;

export function Locker() {
  const l = useLocker();
  return (
    <main className={`x-page locker is-${l.phase}`}>
      <div className="ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" /><circle className="go" cx="100" cy="100" r="98" pathLength="1" /></svg>{l.phase === 'open' || l.phase === 'opening' ? <b>14</b> : l.phase === 'occupied' ? <b>9</b> : <Barcode />}</div>
      <div><div role="status"><h1>{l.text[0]}</h1><p>{l.text[1]}</p></div><LockerActions l={l} /></div>
    </main>
  );
}
export function Profile() {
  const app = useApp();
  return (
    <main className="x-page x-profile"><h1>{app.user.name}</h1><p>{attended(app)} klasa të ndjekura</p>
      <div>{[['Rezervimet', <BookingList />], ['Porositë', <OrderList />], ['Njoftimet', <Notes />], ['Të dhënat', <Details />]].map(([t, c], i) => <details key={t} open={app.wide || i === 0}><summary>{t}</summary>{c}</details>)}</div><Logout />
    </main>
  );
}
