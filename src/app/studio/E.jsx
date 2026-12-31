import React, { useState } from 'react';
import group from '../../assets/class-sculpt-mat.jpg';
import { INSTRUCTORS, LEVELS, NAV, ORDER_STEPS, PRODUCTS, TODAY, euro, photoOf, sessionsOn, useApp, useLocker, weekDays, sessionByKey } from './core.js';
import { Barcode, BookButton, BookingActions, BookingList, CartLink, Days, Details, Go, Info, LockerActions, Logout, Moving, Notes, Options, OrderList, ScheduleState, WeekNav, attended, bookingFor, placesIn, upcoming, useOptions, useSchedule } from './parts.jsx';
import './e.css';

/* E. Community: the group, the instructor and your own rhythm come first. */
const PEOPLE = ['LM', 'AK', 'JB', 'NS', 'EH', 'TR', 'MV', 'DC', 'FS', 'RG', 'BL', 'IP'];
const Face = ({ id }) => <i className="face" aria-hidden="true">{INSTRUCTORS[id].name.split(' ').map((w) => w[0]).join('')}</i>;
function Circle({ s }) {
  const mine = !!bookingFor(useApp(), s);
  return <div className="circle" role="img" aria-label={`${s.taken + (mine ? 1 : 0)} nga ${s.size} vende të zëna`}>{Array.from({ length: s.size }, (_, i) => <i key={i} className={i < s.taken ? 'on' : mine && i === s.taken ? 'me' : ''}>{i < s.taken ? PEOPLE[i] : mine && i === s.taken ? 'Ti' : ''}</i>)}</div>;
}
const GOAL = 3;
function Rhythm() {
  const app = useApp();
  const week = weekDays(0).map((d) => d.iso);
  const now = app.bookings.filter((b) => week.includes(sessionByKey(b.key).iso)).length;
  return (
    <section className="rhythm"><h2>{now} nga {GOAL} këtë javë</h2>
      <div role="img" aria-label={`Klasat në javët e fundit: ${[...app.history, now].join(', ')}`}>{[...app.history, now].map((n, i, all) => <i key={i} className={i === all.length - 1 ? 'now' : ''} style={{ height: `${14 + n * 24}px` }}><b>{n}</b></i>)}</div>
      <p>{now >= GOAL ? 'Objektivi u arrit.' : now ? `Edhe ${GOAL - now} dhe e arrin objektivin.` : 'Nis me klasën e parë.'}</p></section>
  );
}

export function Frame({ children }) {
  const { page, user } = useApp();
  return (
    <>
      <header className="top"><Go to="home" className="logo">TÆRA</Go><nav aria-label="Kryesore">{NAV.map(([to, t]) => <Go key={to} to={to} aria-current={page === to || (to === 'schedule' && page === 'group') || (to === 'shop' && page === 'product') ? 'page' : undefined}>{to === 'schedule' ? 'Grupet' : t}</Go>)}</nav><CartLink /><Go to="profile" className="face" aria-label="Profili">{user.name[0]}</Go></header>
      {children}
    </>
  );
}
export const Auth = ({ page, title, children }) => <main className={`auth ${page}`}><div className="blob"><img src={group} alt="" /></div><div><p className="logo">TÆRA</p><h1>{page === 'start' ? 'Lëvizim bashkë' : title}</h1>{children}</div></main>;

export function Home() {
  const app = useApp();
  const next = upcoming(app)[0];
  const s = next?.s ?? sessionsOn(TODAY)[1];
  const order = app.orders.find((o) => o.step < 2);
  return (
    <main className="x-page x-home">
      <section className="lead"><h1>{next ? 'Grupi yt të pret' : `Mirë se erdhe, ${app.user.name.split(' ')[0]}`}</h1>
        <div className="party"><img src={s.photo} alt="" /><div><h2>{s.name}</h2><p>{s.when}, {s.time}, me {s.first}</p><Circle s={s} />{next ? <Go to={`done/${next.b.id}`} className="btn ghost">Shiko rezervimin</Go> : <Go to={`group/${s.key}`} className="btn ghost">Shiko grupin</Go>}</div></div>
        <Go to="locker" className="btn">Hap dollapin</Go>
      </section>
      <Rhythm />
      <section className="team"><h2>Instruktorët</h2><ul>{Object.entries(INSTRUCTORS).map(([id, t]) => <li key={id}><Go to="schedule"><Face id={id} /><span>{t.name}<small>{t.focus}</small></span></Go></li>)}</ul></section>
      {order && <section className="note"><h2>Porosia {order.id}</h2><p>{ORDER_STEPS[order.step]}</p><Go to={`order/${order.id}`} className="link">Shiko porosinë</Go></section>}
    </main>
  );
}

export function Schedule({ param }) {
  const app = useApp();
  const cal = useSchedule(param);
  const [who, setWho] = useState('');
  const { s, list, days, day } = cal;
  const shown = list.filter((x) => !who || x.teacherId === who);
  const detail = s && cal.status === 'ready' && (
    <section className="x-detail" key={s.key}>
      <img src={s.photo} alt="" /><h1>{s.name}</h1><p>{s.when}, {s.time}–{s.until}. {s.text}</p>
      <Circle s={s} /><p><b>{placesIn(app, s)}</b></p>
      <div className="with"><Face id={s.teacherId} /><p>{s.teacher}<small>{INSTRUCTORS[s.teacherId].focus}</small></p></div><Info s={s} /><BookButton s={s} />
    </section>
  );
  if (param && !app.wide) return <main className="x-page group"><Go to="schedule" className="link">Grupet</Go>{detail}</main>;
  return (
    <main className="x-page sched">
      <section><h1>{days[day].long}</h1><WeekNav cal={cal} /><Days cal={cal} />
        <div className="seg who" role="group" aria-label="Instruktori"><button type="button" aria-pressed={!who} onClick={() => setWho('')}>Të gjithë</button>{Object.entries(INSTRUCTORS).map(([id, t]) => <button key={id} type="button" aria-pressed={who === id} onClick={() => setWho(id)}>{t.name.split(' ')[0]}</button>)}</div><Moving />
        <ScheduleState cal={cal}><ul className="groups">{shown.map((x) => <li key={x.key}><Go to={`group/${x.key}`} aria-current={app.wide && s?.key === x.key ? 'true' : undefined}><Face id={x.teacherId} /><span><b>{x.time} {x.name}</b><small>{LEVELS[x.level]}, {x.minutes} min, me {x.first}</small></span><em>{placesIn(app, x)}</em></Go></li>)}{!shown.length && <li className="none">Nuk ka grup këtë ditë. <button type="button" className="link" onClick={() => setWho('')}>Shiko të gjithë</button></li>}</ul></ScheduleState>
      </section>
      {app.wide && detail}
    </main>
  );
}
export const Done = ({ b, s }) => <main className="x-page done"><section><h1>Je në grup</h1><p>{s.name}, {s.when.toLowerCase()} në {s.time}, me {s.first}. Merr çorapet grip.</p><Circle s={s} /><BookingActions b={b} /></section><img src={s.photo} alt="" /></main>;
export const Shop = () => <main className="x-page shop"><h1>Nga studioja jonë</h1><ul>{PRODUCTS.map((p) => <li key={p.id}><Go to={`product/${p.id}`}><img src={photoOf(p)} alt="" /><b>{p.name}</b><span>{euro(p.price)}</span></Go></li>)}</ul></main>;
export function Product({ p }) {
  const o = useOptions(p);
  return <main className="x-page product"><img src={o.photo} alt={p.name} /><div><Go to="shop" className="link">Dyqani</Go><h1>{p.name}</h1><p>{p.text}</p><p className="x-price">{euro(p.price)}</p><Options p={p} o={o} /></div></main>;
}
export function Locker() {
  const l = useLocker();
  return <main className={`x-page locker is-${l.phase}`}><div className="x-spot">{['scan', 'unreadable', 'code'].includes(l.phase) ? <Barcode /> : <b>{l.phase === 'occupied' ? 9 : 14}</b>}</div><div><div role="status"><h1>{l.text[0]}</h1><p>{l.text[1]}</p></div><LockerActions l={l} /></div></main>;
}
export function Profile() {
  const app = useApp();
  return <main className="x-page x-profile"><header><h1>{app.user.name}</h1><p>{attended(app)} klasa të ndjekura</p></header><Rhythm /><section><h2>Rezervimet</h2><BookingList /></section><section><h2>Porositë</h2><OrderList /></section><section><h2>Njoftimet</h2><Notes /></section><section><h2>Të dhënat</h2><Details /><Logout /></section></main>;
}
