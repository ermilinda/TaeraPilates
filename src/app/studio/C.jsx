import React from 'react';
import clip from '../../assets/v12-pilates.mp4';
import still from '../../assets/v12-pilates-poster.jpg';
import { LEVELS, NAV, ORDER_STEPS, PRODUCTS, euro, photoOf, useApp, useLocker } from './core.js';
import { Barcode, BookButton, BookingActions, BookingList, CartLink, Days, Details, Go, Info, LockerActions, Logout, Moving, Notes, Options, OrderList, ScheduleState, WeekNav, attended, placesIn, upcoming, useOptions, useSchedule } from './parts.jsx';
import './c.css';

/* C. Motion: type and shapes that stretch, hold and release. */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const Clip = () => <video src={clip} poster={still} autoPlay={!calm} muted loop playsInline aria-hidden="true" />;

export function Frame({ children }) {
  const { page } = useApp();
  const at = NAV.findIndex(([to]) => to === ({ group: 'schedule', done: 'schedule', product: 'shop', cart: 'shop', checkout: 'shop', order: 'shop' }[page] ?? page));
  return (
    <>
      <header className="top"><Go to="home" className="logo">TÆRA</Go><CartLink /></header>
      <div className="move" key={page}>{children}</div>
      <nav className="dock" aria-label="Kryesore">{NAV.map(([to, t], i) => <Go key={to} to={to} aria-current={i === at ? 'page' : undefined}>{t}</Go>)}</nav>
    </>
  );
}
export const Auth = ({ page, title, children }) => <main className={`auth ${page}`}><div className="arch"><Clip /></div><div><p className="logo">TÆRA</p><h1 className="breathe">{title}</h1>{children}</div></main>;

export function Home() {
  const app = useApp();
  const next = upcoming(app)[0];
  const order = app.orders.find((o) => o.step < 2);
  return (
    <main className="x-home">
      <div className="arch"><Clip /></div>
      <div>
        <h1 className="breathe">Merr frymë</h1>
        {next ? <Go to={`done/${next.b.id}`} className="bar" style={{ '--fill': '100%' }}><b>{next.s.time}</b><span>{next.s.name}<small>{next.s.when}, me {next.s.first}</small></span></Go>
          : <Go to="schedule" className="bar" style={{ '--fill': '100%' }}><b>+</b><span>Rezervo një klasë<small>Zgjidh ditën dhe orën</small></span></Go>}
        <Go to="locker" className="btn pull">Hap dollapin</Go>
        {order && <Go to={`order/${order.id}`} className="link">Porosia {order.id}: {ORDER_STEPS[order.step].toLowerCase()}</Go>}
      </div>
    </main>
  );
}

export function Schedule({ param }) {
  const app = useApp();
  const cal = useSchedule(param);
  const { s, list, days, day } = cal;
  const detail = s && cal.status === 'ready' && (
    <section className="x-detail" key={s.key}>
      <h1>{s.name}</h1><p>{s.when}, {s.time}–{s.until}</p>
      <div className="spring" role="img" aria-label={placesIn(app, s)}>{Array.from({ length: s.size }, (_, i) => <i key={i} className={i < s.taken ? 'on' : ''} />)}</div>
      <p className="left">{placesIn(app, s)}</p><p>{s.text} Me {s.teacher}.</p><Info s={s} /><BookButton s={s} className="btn pull" />
    </section>
  );
  if (param && !app.wide) return <main className="x-page group"><Go to="schedule" className="link">Orari</Go>{detail}</main>;
  return (
    <main className="x-page sched">
      <section>
        <h1>{days[day].long}</h1><WeekNav cal={cal} /><Days cal={cal} /><Moving />
        <ScheduleState cal={cal}>
          <ul>{list.map((x, i) => <li key={x.key} style={{ '--i': i, '--from': `${((x.start - 420) / 840) * 100}%` }}><Go to={`group/${x.key}`} className="bar" style={{ '--fill': `${(x.taken / x.size) * 100}%` }} aria-current={app.wide && s?.key === x.key ? 'true' : undefined}><b>{x.time}</b><span>{x.name}<small>{LEVELS[x.level]} · {x.minutes} min · {x.first}</small></span><em>{placesIn(app, x)}</em></Go></li>)}</ul>
        </ScheduleState>
      </section>
      {app.wide && detail}
    </main>
  );
}
export const Done = ({ b, s }) => (
  <main className="x-page done"><svg viewBox="0 0 300 120" aria-hidden="true"><path pathLength="1" d="M4 90c40 0 50-70 90-70s40 84 80 84 60-80 122-80" /></svg>
    <h1 className="breathe">Gati</h1><p className="left">{s.when} në {s.time}</p><p>{s.name} me {s.first}. Merr çorapet grip.</p><BookingActions b={b} /></main>
);
export const Shop = () => (
  <main className="x-page shop"><h1>Dyqani</h1><ul>{PRODUCTS.map((p) => <li key={p.id}><Go to={`product/${p.id}`}><img src={photoOf(p)} alt="" /><span><b>{p.name}</b>{euro(p.price)}</span></Go></li>)}</ul></main>
);
export function Product({ p }) {
  const o = useOptions(p);
  return <main className="x-page product"><img key={o.photo} src={o.photo} alt={p.name} /><div><Go to="shop" className="link">Dyqani</Go><h1>{p.name}</h1><p>{p.text}</p><p className="left">{euro(p.price)}</p><Options p={p} o={o} /></div></main>;
}
export function Locker() {
  const l = useLocker();
  return (
    <main className={`x-page locker is-${l.phase}`}>
      <div className="frame"><div className="inside" /><div className="door"><b>{l.phase === 'occupied' ? 9 : 14}</b><Barcode /></div></div>
      <div><div role="status"><h1>{l.text[0]}</h1><p>{l.text[1]}</p></div><LockerActions l={l} /></div>
    </main>
  );
}
export function Profile() {
  const app = useApp();
  return (
    <main className="x-page x-profile"><h1>{app.user.name}</h1><p className="left">{attended(app)} klasa të ndjekura</p>
      <div><section><h2>Rezervimet</h2><BookingList /></section><section><h2>Porositë</h2><OrderList /></section><section><h2>Njoftimet</h2><Notes /></section><section><h2>Të dhënat</h2><Details /><Logout /></section></div></main>
  );
}
