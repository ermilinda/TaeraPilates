import React from 'react';
import room from '../../assets/hero-reformer-studio-poster.jpg';
import Icon from '../components/Icon.jsx';
import { LEVELS, NAV, ORDER_STEPS, PRODUCTS, TODAY, euro, photoOf, sessionsOn, useApp, useLocker } from './core.js';
import { Barcode, BookButton, BookingActions, BookingList, CartLink, Days, Details, Go, Info, LockerActions, Logout, Moving, Notes, Options, OrderList, OrderTrack, ScheduleState, WeekNav, attended, placesIn, upcoming, useOptions, useSchedule } from './parts.jsx';
import './d.css';

/* D. Smart Dashboard: schedule, locker and orders work from the first screen. */
const ICONS = { home: 'home', schedule: 'calendar', locker: 'lock', shop: 'bag', profile: 'user' };
const Sign = ({ to }) => (ICONS[to] === 'lock' || ICONS[to] === 'bag'
  ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">{to === 'locker' ? <path d="M6 3h12v18H6zM14.500 11v3M9 6.500h6" strokeLinecap="round" /> : <path d="M5 8h14l1 12.500H4zM8.500 10V7a3.500 3.500 0 0 1 7 0v3" />}</svg>
  : <Icon name={ICONS[to]} size={22} />);

export function Frame({ children }) {
  const { page } = useApp();
  return (
    <>
      <nav className="side" aria-label="Kryesore"><Go to="home" className="logo">TÆRA</Go>{NAV.map(([to, t]) => <Go key={to} to={to} className={to} aria-current={page === to || (to === 'schedule' && page === 'group') || (to === 'shop' && page === 'product') ? 'page' : undefined}><Sign to={to} />{t}</Go>)}<CartLink /></nav>
      <header className="top"><span className="logo">TÆRA</span><CartLink /></header>
      {children}
    </>
  );
}
export const Auth = ({ page, title, children }) => <main className={`auth ${page}`}><img src={room} alt="" /><div><p className="logo">TÆRA</p><h1>{title}</h1>{children}</div></main>;

function LockerTile() {
  const l = useLocker('idle');
  return <section className={`tile lock is-${l.phase}`}><div role="status"><h2>{l.text[0]}</h2><p>{l.text[1]}</p></div>{l.phase !== 'code' && <Barcode />}<LockerActions l={l} /></section>;
}
export function Home() {
  const app = useApp();
  const next = upcoming(app)[0];
  const order = app.orders.find((o) => o.step < 2);
  return (
    <main className="x-page dash">
      <section className="tile next">
        {next ? <><p>{next.s.when}, me {next.s.first}</p><h1>{next.s.time}<span>{next.s.name}</span></h1><Go to={`done/${next.b.id}`} className="btn ghost">Menaxho</Go></> : <><p>Mirë se erdhe</p><h1><span>Zgjidh klasën e parë</span></h1><Go to="schedule" className="btn ghost">Hap orarin</Go></>}
      </section>
      <LockerTile />
      <section className="x-today"><h2>Sot</h2><ul>{sessionsOn(TODAY).map((s) => <li key={s.key}><Go to={`group/${s.key}`}><b>{s.time}</b><span>{s.name}<small>{placesIn(app, s)}</small></span></Go><BookButton s={s} short className="btn x-small" /></li>)}</ul></section>
      <section className="tile order"><h2>{order ? `Porosia ${order.id}` : 'Porositë'}</h2>{order ? <><OrderTrack order={order} /><Go to={`order/${order.id}`} className="link">Shiko porosinë</Go></> : <><p>Asnjë porosi aktive.</p><Go to="shop" className="link">Hap dyqanin</Go></>}</section>
      <section className="quick"><h2>Për klasën</h2><ul>{PRODUCTS.slice(0, 3).map((p) => <li key={p.id}><Go to={`product/${p.id}`}><img src={photoOf(p)} alt="" /><span>{p.name}<small>{euro(p.price)}</small></span></Go></li>)}</ul></section>
    </main>
  );
}

export function Schedule({ param }) {
  const app = useApp();
  const cal = useSchedule(param);
  const { s, list, days } = cal;
  const detail = s && cal.status === 'ready' && (
    <section className="tile x-detail" key={s.key}>
      <p>{s.when}, {s.time}–{s.until}</p><h1>{s.name}</h1><p>{s.text}</p>
      <div className="meter"><i style={{ width: `${(s.taken / s.size) * 100}%` }} /></div><p><b>{placesIn(app, s)}</b>, {s.taken} nga {s.size} të zëna</p>
      <p>Me {s.teacher}</p><Info s={s} /><BookButton s={s} />
    </section>
  );
  if (param && !app.wide) return <main className="x-page group"><Go to="schedule" className="link">Orari</Go>{detail}</main>;
  return (
    <main className="x-page sched">
      <section><header><h1>Orari</h1><WeekNav cal={cal} /></header><Moving />
        {!app.wide && <Days cal={cal} />}
        <ScheduleState cal={cal} any={app.wide}>
          {app.wide ? <div className="week">{days.map((d) => <div key={d.iso} className={d.iso === TODAY ? 'now' : ''}><h2>{d.short} <b>{d.date}</b></h2>{sessionsOn(d.iso).map((x) => <Go key={x.key} to={`group/${x.key}`} aria-current={s?.key === x.key ? 'true' : undefined} className={x.free ? '' : 'full'}><b>{x.time}</b>{x.name}<small>{placesIn(app, x)}</small></Go>)}{!sessionsOn(d.iso).length && <p>Pushim</p>}</div>)}</div>
            : <div className="x-today"><ul>{list.map((x) => <li key={x.key}><Go to={`group/${x.key}`}><b>{x.time}</b><span>{x.name}<small>{LEVELS[x.level]} · {x.first} · {placesIn(app, x)}</small></span></Go><BookButton s={x} short className="btn x-small" /></li>)}</ul></div>}
        </ScheduleState>
      </section>
      {app.wide && detail}
    </main>
  );
}
export const Done = ({ b, s }) => <main className="x-page done"><section className="tile"><p>E konfirmuar</p><h1>{s.name}</h1><dl className="info">{[['Kur', `${s.when}, ${s.time}–${s.until}`], ['Instruktori', s.teacher], ['Merr me vete', 'Çorape grip'], ['Rezervimi', b.id]].map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl><BookingActions b={b} /></section></main>;
export function Shop() {
  return <main className="x-page shop"><h1>Dyqani</h1>{['Çorape', 'Termose', 'Veshje'].map((g) => <section key={g}><h2>{g}</h2><ul>{PRODUCTS.filter((p) => p.group === g).map((p) => <li key={p.id}><Go to={`product/${p.id}`}><img src={photoOf(p)} alt="" /><span>{p.name}<small>{p.sizes ? p.sizes.join(', ') : `${p.colors.length} ngjyra`}</small></span><b>{euro(p.price)}</b></Go></li>)}</ul></section>)}</main>;
}
export function Product({ p }) {
  const o = useOptions(p);
  return <main className="x-page product"><img src={o.photo} alt={p.name} /><section className="tile"><Go to="shop" className="link">Dyqani</Go><h1>{p.name}</h1><p>{p.text}</p><p className="x-price">{euro(p.price)}</p><Options p={p} o={o} /></section></main>;
}
export function Locker() {
  const l = useLocker();
  return <main className={`x-page locker is-${l.phase}`}><div className="wall" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} className={i === (l.phase === 'occupied' ? 8 : 13) ? 'mine' : ''}>{i + 1}</i>)}</div><section className="tile lock"><div role="status"><h1>{l.text[0]}</h1><p>{l.text[1]}</p></div>{l.phase !== 'code' && <Barcode />}<LockerActions l={l} /></section></main>;
}
export function Profile() {
  const app = useApp();
  return <main className="x-page x-profile"><section><h1>{app.user.name}</h1><p>{attended(app)} klasa të ndjekura</p><Details /><Notes /><Logout /></section><section><h2>Rezervimet</h2><BookingList /><h2>Porositë</h2><OrderList /></section></main>;
}
