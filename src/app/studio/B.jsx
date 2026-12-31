import React from 'react';
import cover from '../../assets/class-reformer.jpg';
import wideCover from '../../assets/hero.jpg';
import sculpt from '../../assets/class-sculpt.jpg';
import { LEVELS, NAV, ORDER_STEPS, PRODUCTS, TODAY, euro, photoOf, sessionsOn, useApp, useLocker } from './core.js';
import { Barcode, BookButton, BookingActions, BookingList, CartLink, Days, Details, Go, Info, LockerActions, Logout, Moving, Notes, Options, OrderList, ScheduleState, WeekNav, attended, placesIn, upcoming, useOptions, useSchedule } from './parts.jsx';
import './b.css';

/* B. Editorial: a magazine. Covers, contents pages and spreads. */
export function Frame({ children }) {
  const { page } = useApp();
  return (
    <>
      <nav className="rail" aria-label="Kryesore"><Go to="home" className="mast">TÆRA</Go>{NAV.map(([to, t]) => <Go key={to} to={to} aria-current={page === to || (to === 'schedule' && page === 'group') || (to === 'shop' && page === 'product') ? 'page' : undefined}>{t}</Go>)}</nav>
      <CartLink />
      {children}
    </>
  );
}
export function Auth({ page, title, children }) {
  return <main className={`auth ${page}`}><img src={page === 'start' ? cover : sculpt} alt="" /><p className="mast">TÆRA</p><div><h1>{title}</h1>{children}</div></main>;
}

export function Home() {
  const app = useApp();
  const next = upcoming(app)[0];
  const order = app.orders.find((o) => o.step < 2);
  return (
    <main className="x-home">
      <header className="cover">
        <img src={app.wide ? wideCover : cover} alt="" />
        <h1>{next ? <>{next.s.name.split(' ')[0]}<br /><i>{next.s.name.split(' ').slice(1).join(' ')}</i></> : <>Zgjatu<br /><i>pak më shumë</i></>}</h1>
        <div>
          <p>{next ? `${next.s.when} në ${next.s.time}, me ${next.s.first}` : 'Klasa jote e parë të pret.'}</p>
          <Go to="locker" className="btn">Hap dollapin</Go>
          <Go to={next ? `done/${next.b.id}` : 'schedule'} className="link">{next ? 'Shiko rezervimin' : 'Rezervo një klasë'}</Go>
        </div>
      </header>
      <section className="paper contents">
        <h2>Sot në studio</h2>
        <ul>{sessionsOn(TODAY).map((s) => <li key={s.key}><Go to={`group/${s.key}`}><b>{s.time}</b><span>{s.name}</span><small>{placesIn(app, s)}</small></Go></li>)}</ul>
      </section>
      <section className="paper shelf">
        <img src={photoOf(PRODUCTS[0])} alt="" />
        <div>{order ? <><h2>Porosia {order.id}</h2><p>{ORDER_STEPS[order.step]}.</p><Go to={`order/${order.id}`} className="btn">Shiko porosinë</Go></> : <><h2>Mos rrëshqit</h2><p>Çorape me pika silikoni, {euro(PRODUCTS[0].price)}.</p><Go to="product/socks" className="btn">Shiko çorapet</Go></>}</div>
      </section>
    </main>
  );
}

export function Schedule({ param }) {
  const app = useApp();
  const cal = useSchedule(param);
  const { s, list, days, day } = cal;
  const story = s && cal.status === 'ready' && (
    <article className="story" key={s.key}>
      <header><img src={s.photo} alt="" /><h1>{s.name}</h1></header>
      <div>
        <p className="lead">{s.text}</p>
        <p>{s.when}, {s.time}–{s.until}. Me {s.teacher}.</p>
        <Info s={s} />
        <p className="left">{placesIn(app, s)}</p>
        <BookButton s={s} />
      </div>
    </article>
  );
  if (param && !app.wide) return <main className="group">{story}</main>;
  return (
    <main className="paper sched">
      <section>
        <h1>{days[day].long.split(' ')[1]}</h1>
        <WeekNav cal={cal} /><Days cal={cal} /><Moving />
        <div className="contents"><ScheduleState cal={cal}>
          <ul>{list.map((x) => <li key={x.key}><Go to={`group/${x.key}`} aria-current={app.wide && s?.key === x.key ? 'true' : undefined}><b>{x.time}</b><span>{x.name}<em>{LEVELS[x.level]}, {x.minutes} min, {x.first}</em></span><small>{placesIn(app, x)}</small></Go></li>)}</ul>
        </ScheduleState></div>
      </section>
      {app.wide && story}
    </main>
  );
}

const onDay = (s) => (s.when === 'Sot' ? 'sot' : `të ${s.day.long.slice(2).replace('diel', 'dielë')}n`);
export const Done = ({ b, s }) => (
  <main className="done"><img src={s.photo} alt="" /><div><h1>Shihemi <i>{onDay(s)}</i></h1><p>{s.name} në {s.time}, me {s.first}.<br />{s.day.long}, {s.day.date} janar. Merr çorapet grip.</p><BookingActions b={b} /></div></main>
);

export const Shop = () => (
  <main className="paper shop"><h1>Dyqani</h1>
    <ul>{PRODUCTS.map((p) => <li key={p.id} className={`s-${p.id}`}><Go to={`product/${p.id}`}><img src={photoOf(p)} alt="" /><h2>{p.name}</h2><p>{euro(p.price)}</p></Go></li>)}</ul>
  </main>
);
export function Product({ p }) {
  const o = useOptions(p);
  return <main className="paper product"><img src={o.photo} alt={p.name} /><div><Go to="shop" className="link">Dyqani</Go><h1>{p.name}</h1><p className="lead">{p.text}</p><p className="x-price">{euro(p.price)}</p><Options p={p} o={o} /></div></main>;
}
export function Locker() {
  const l = useLocker();
  return (
    <main className={`locker is-${l.phase}`}>
      <div className="plate"><b aria-hidden="true">{l.phase === 'occupied' ? 9 : 14}</b>{['scan', 'unreadable'].includes(l.phase) && <div className="window"><Barcode /></div>}</div>
      <div><div role="status"><h1>{l.text[0]}</h1><p>{l.text[1]}</p></div><LockerActions l={l} /></div>
    </main>
  );
}
export function Profile() {
  const app = useApp();
  const [first, ...rest] = app.user.name.split(' ');
  return (
    <main className="paper x-profile"><header><h1>{first}<br /><i>{rest.join(' ')}</i></h1><p>{attended(app)} klasa të ndjekura</p></header>
      <div><section><h2>Rezervimet</h2><BookingList /></section><section><h2>Porositë</h2><OrderList /></section><section><h2>Njoftimet</h2><Notes /></section><section><h2>Të dhënat</h2><Details /><Logout /></section></div>
    </main>
  );
}
