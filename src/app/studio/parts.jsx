import React, { useState } from 'react';
import {
  CLASS_PRICE, COLORS, LEVELS, ORDER_STEPS, addToCalendar, euro, photoOf, places, productById, sessionByKey, sessionsOn, useApp, useLoad, weekDays,
} from './core.js';

/* Behaviour shared by all five versions. Each version decides the layout and the look. */
export function Go({ to, children, ...rest }) {
  const { v, go } = useApp();
  return (
    <a
      href={`/studio/${v}/${to}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

function Field({ label, error, ...rest }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input aria-invalid={!!error} {...rest} />
      {error && <em role="alert">{error}</em>}
    </label>
  );
}

export const AUTH_TITLES = { start: 'Lëviz me kontroll', login: 'Hyr', forgot: 'Fjalëkalim i ri', register: 'Krijo llogarinë', code: 'Verifiko numrin' };
const FIELDS = {
  name: ['Emri dhe mbiemri', 'text', 'name', (t) => t.trim().length > 1 || 'Shkruaj emrin.'],
  email: ['Emaili', 'email', 'email', (t) => /^\S+@\S+\.\S+$/.test(t) || 'Kontrollo emailin.'],
  phone: ['Telefoni', 'tel', 'tel', (t) => t.replace(/\D/g, '').length > 7 || 'Kontrollo numrin.'],
  password: ['Fjalëkalimi', 'password', 'current-password', (t) => t.length > 7 || 'Të paktën 8 shenja.'],
  code: ['Kodi me 4 shifra', 'text', 'one-time-code', (t) => t === '2417' || 'Kodi nuk përputhet. Provo përsëri.'],
};
const FORMS = { login: ['email', 'password'], forgot: ['email'], register: ['name', 'email', 'phone', 'password'], code: ['code'] };
const SUBMIT = { login: 'Hyr', forgot: 'Dërgo lidhjen', register: 'Vazhdo', code: 'Verifiko' };

export function AuthForm({ page }) {
  const app = useApp();
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  if (page === 'start') {
    return (
      <div className="stack">
        <Go to="register" className="btn">Krijo llogari</Go>
        <Go to="login" className="btn ghost">Hyr</Go>
      </div>
    );
  }
  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const bad = Object.fromEntries(FORMS[page].map((n) => [n, FIELDS[n][3](data[n])]).filter(([, r]) => r !== true));
    setErrors(bad);
    if (Object.keys(bad).length) return;
    const { password, ...person } = data; // The password never leaves this function.
    if (page === 'forgot') setSent(true);
    if (page === 'register') { app.setPending(person); app.go('code'); }
    if (page === 'code') { app.update({ user: app.pending ?? { name: 'Anna Muster', email: 'anna@example.com', phone: '' } }); app.say('Llogaria është gati'); app.go('home'); }
    if (page === 'login') { app.update((s) => ({ user: s.user ?? { name: 'Anna Muster', email: data.email, phone: '' } })); app.go('home'); }
  };
  if (sent) return <div className="stack"><p role="status">Lidhja u dërgua. Kontrollo emailin.</p><Go to="login" className="btn">Kthehu te hyrja</Go></div>;
  return (
    <form className="stack" noValidate onInput={(e) => setErrors((o) => ({ ...o, [e.target.name]: undefined }))} onSubmit={submit} key={page}>
      {page === 'code' && <p>E dërguam te {app.pending?.phone ?? 'telefoni yt'}.</p>}
      {FORMS[page].map((n) => (
        <Field key={n} name={n} label={FIELDS[n][0]} type={FIELDS[n][1]} error={errors[n]}
          autoComplete={page === 'register' && n === 'password' ? 'new-password' : FIELDS[n][2]} inputMode={n === 'code' ? 'numeric' : undefined} maxLength={n === 'code' ? 4 : undefined} />
      ))}
      {page === 'code' && <p className="demo">Demo: kodi është 2417</p>}
      <button className="btn" type="submit">{SUBMIT[page]}</button>
      {page === 'login' && <Go to="forgot" className="link">Harrova fjalëkalimin</Go>}
      {page === 'login' && <Go to="register" className="link">Krijo llogari</Go>}
      {(page === 'register' || page === 'forgot') && <Go to="login" className="link">Kam llogari</Go>}
      {page === 'code' && <button type="button" className="link" onClick={() => app.say('Kodi u dërgua përsëri')}>Dërgo përsëri</button>}
    </form>
  );
}

export function useSchedule(param) {
  const app = useApp();
  const chosen = sessionByKey(param);
  const { week, day } = app.cal;
  const days = weekDays(week);
  const load = useLoad(`week-${week}`, week === 2);
  const list = sessionsOn(days[day].iso);
  const s = chosen ?? (app.wide ? list.find((x) => x.free > 0) ?? list[0] : undefined);
  const setWeek = (n) => { app.setCal({ week: n, day: 0 }); if (chosen) app.go('schedule'); };
  const setDay = (n) => { app.setCal({ week, day: n }); if (chosen) app.go('schedule'); };
  return { days, day, week, list, s, setDay, setWeek, ...load };
}

export function WeekNav({ cal }) {
  const { days, week, setWeek } = cal;
  return (
    <div className="weeknav">
      <button type="button" aria-label="Java e kaluar" disabled={week === 0} onClick={() => setWeek(week - 1)}>←</button>
      <span>{days[0].date}–{days[6].date} janar</span>
      <button type="button" aria-label="Java tjetër" disabled={week === 2} onClick={() => setWeek(week + 1)}>→</button>
    </div>
  );
}
export function Days({ cal }) {
  return (
    <div className="x-days" role="group" aria-label="Ditët">
      {cal.days.map((d) => (
        <button key={d.iso} type="button" aria-pressed={d.i === cal.day} aria-label={`${d.long}, ${d.date} janar`} onClick={() => cal.setDay(d.i)}>
          <span>{d.short}</span><b>{d.date}</b>
        </button>
      ))}
    </div>
  );
}
/* Loading, error and empty states for the timetable. */
export function ScheduleState({ cal, any, children }) {
  if (cal.status === 'loading') return <div className="skels" role="status" aria-label="Po ngarkohet orari">{[1, 2, 3, 4].map((n) => <i key={n} className="skel" />)}</div>;
  if (cal.status === 'error') return <div className="state" role="alert"><h3>Orari nuk u hap</h3><p>Kontrollo internetin dhe provo përsëri.</p><button type="button" className="btn" onClick={cal.retry}>Provo përsëri</button></div>;
  if (!any && !cal.list.length) return <div className="state"><h3>Studio pushon</h3><p>Të dielave nuk ka klasa.</p><button type="button" className="btn ghost" onClick={() => cal.setDay(0)}>Shiko të hënën</button></div>;
  return children;
}
export function Moving() {
  const app = useApp();
  if (!app.moving) return null;
  return <p className="moving" role="status">Zgjidh orarin e ri <button type="button" className="link" onClick={() => app.setMoving(null)}>Anulo</button></p>;
}

export const Level = ({ n }) => <span className="level" data-n={n}><i /><i /><i />{LEVELS[n]}</span>;
export const bookingFor = (app, s) => app.bookings.find((b) => b.key === s.key);
export const freeIn = (app, s) => s.free - (bookingFor(app, s) ? 1 : 0);
export const placesIn = (app, s) => (bookingFor(app, s) ? 'E rezervuar' : places(s.free));

export function BookButton({ s, className = 'btn', short }) {
  const app = useApp();
  const mine = bookingFor(app, s);
  const waiting = app.waitlist.includes(s.key);
  if (mine) return <Go to={`done/${mine.id}`} className={`${className} ghost`}>{short ? 'Shiko' : 'Shiko rezervimin'}</Go>;
  if (s.free < 1) {
    return (
      <button type="button" className={`${className} ghost`} aria-label={short ? `Lista e pritjes, ${s.name} ${s.time}` : undefined} onClick={() => {
        app.update((o) => ({ waitlist: waiting ? o.waitlist.filter((k) => k !== s.key) : [...o.waitlist, s.key] }));
        app.say(waiting ? 'Dole nga lista e pritjes' : 'Je në listën e pritjes');
      }}>{waiting ? (short ? 'Në listë' : 'Dil nga lista e pritjes') : short ? 'Prit' : 'Hyr në listën e pritjes'}</button>
    );
  }
  return <button type="button" className={className} aria-label={short ? `Rezervo ${s.name} ${s.time}` : undefined} onClick={() => app.book(s)}>{app.moving ? 'Zhvendos këtu' : 'Rezervo'}</button>;
}

export function BookingActions({ b, onlyManage }) {
  const app = useApp();
  const [ask, setAsk] = useState(false);
  const s = sessionByKey(b.key);
  if (ask) {
    return (
      <div className="actions" role="alert">
        <p>Ta anuloj këtë klasë?</p>
        <button type="button" className="btn" onClick={() => { app.update((o) => ({ bookings: o.bookings.filter((x) => x.id !== b.id) })); app.say('Klasa u anulua'); app.go('schedule'); }}>Po, anuloje</button>
        <button type="button" className="btn ghost" onClick={() => setAsk(false)}>Mbaje</button>
      </div>
    );
  }
  return (
    <div className="actions">
      {!onlyManage && <button type="button" className="btn" onClick={() => { addToCalendar(s, b.id); app.say('U shtua te kalendari'); }}>Shto në kalendar</button>}
      <button type="button" className="btn ghost" onClick={() => { app.setMoving(b.id); app.go('schedule'); }}>Ndrysho orarin</button>
      <button type="button" className="link" onClick={() => setAsk(true)}>Anulo klasën</button>
    </div>
  );
}

export function useOptions(p) {
  const [pick, setPick] = useState({ color: p.colors[0], size: '', qty: 1 });
  return { pick, set: (c) => setPick((o) => ({ ...o, ...c })), photo: photoOf(p, pick.color) };
}
export function Options({ p, o }) {
  const app = useApp();
  const [missing, setMissing] = useState(false);
  const add = () => {
    if (p.sizes && !o.pick.size) return setMissing(true);
    app.update((s) => {
      const same = (l) => l.id === p.id && l.color === o.pick.color && l.size === o.pick.size;
      return { cart: s.cart.some(same) ? s.cart.map((l) => (same(l) ? { ...l, qty: l.qty + o.pick.qty } : l)) : [...s.cart, { id: p.id, ...o.pick }] };
    });
    return app.say('U shtua në shportë');
  };
  return (
    <div className="options">
      <div className="seg" role="group" aria-label="Ngjyra">
        {p.colors.map((c) => <button key={c} type="button" aria-pressed={c === o.pick.color} onClick={() => o.set({ color: c })}><i style={{ background: COLORS[c][1] }} />{COLORS[c][0]}</button>)}
      </div>
      {p.sizes && (
        <div className="seg" role="group" aria-label="Madhësia">
          {p.sizes.map((z) => <button key={z} type="button" aria-pressed={z === o.pick.size} onClick={() => { o.set({ size: z }); setMissing(false); }}>{z}</button>)}
        </div>
      )}
      {missing && <em role="alert">Zgjidh madhësinë.</em>}
      <div className="buy"><Qty n={o.pick.qty} name={p.name} onChange={(qty) => o.set({ qty: Math.max(1, qty) })} /><button type="button" className="btn" onClick={add}>Shto · {euro(p.price * o.pick.qty)}</button></div>
    </div>
  );
}
function Qty({ n, name, onChange }) {
  return (
    <div className="qty" role="group" aria-label={`Sasia, ${name}`}>
      <button type="button" aria-label="Më pak" onClick={() => onChange(n - 1)}>−</button><b>{n}</b><button type="button" aria-label="Më shumë" onClick={() => onChange(n + 1)}>+</button>
    </div>
  );
}

export const cartCount = (app) => app.cart.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (app) => app.cart.reduce((n, l) => n + l.qty * productById(l.id).price, 0);
export function CartLink({ children }) {
  const n = cartCount(useApp());
  return <Go to="cart" className="cartlink" aria-label={`Shporta, ${n} artikuj`}>{children ?? 'Shporta'}{n > 0 && <b>{n}</b>}</Go>;
}
const lineText = (l) => [COLORS[l.color][0], l.size].filter(Boolean).join(', ');

export function Cart() {
  const app = useApp();
  if (!app.cart.length) return <main className="x-page cart"><h1>Shporta</h1><div className="state"><h3>Shporta është bosh</h3><p>Çorapet grip janë një fillim i mirë.</p><Go to="shop" className="btn">Shko te dyqani</Go></div></main>;
  const lines = (
    <ul className="lines">
      {app.cart.map((l, i) => {
        const p = productById(l.id);
        return (
          <li key={l.id + l.color + l.size}>
            <img src={photoOf(p, l.color)} alt="" />
            <div><h3>{p.name}</h3><p>{lineText(l)}</p><b>{euro(p.price * l.qty)}</b></div>
            <Qty n={l.qty} name={p.name} onChange={(qty) => app.update((o) => ({ cart: qty ? o.cart.map((x, j) => (i === j ? { ...x, qty } : x)) : o.cart.filter((_, j) => i !== j) }))} />
          </li>
        );
      })}
    </ul>
  );
  return (
    <main className="x-page cart">
      <h1>Shporta</h1>
      {lines}
      {app.wide ? <Pay /> : <div className="buybar"><p>Gjithsej <b>{euro(cartTotal(app))}</b></p><Go to="checkout" className="btn">Vazhdo te pagesa</Go></div>}
    </main>
  );
}
export function Checkout() {
  const app = useApp();
  if (!app.cart.length) return <Cart />;
  return <main className="x-page cart"><h1>Pagesa</h1><Pay summary /></main>;
}
function Pay({ summary }) {
  const app = useApp();
  const [how, setHow] = useState('online');
  const [fail, setFail] = useState(false);
  const [phase, setPhase] = useState('');
  const total = cartTotal(app);
  const pay = () => {
    setPhase('busy');
    setTimeout(() => {
      if (how === 'online' && fail) { setPhase('error'); setFail(false); return; }
      const id = String(1043 + app.orders.length);
      app.update((o) => ({ cart: [], orders: [{ id, items: o.cart, total, paid: how === 'online', step: 0 }, ...o.orders] }));
      app.go(`order/${id}`);
    }, 1400);
  };
  return (
    <section className="pay">
      {summary && <ul className="sum">{app.cart.map((l) => <li key={l.id + l.color + l.size}><span>{l.qty} × {productById(l.id).name}</span><span>{euro(l.qty * productById(l.id).price)}</span></li>)}</ul>}
      <ul className="sum"><li><span>Marrja në studio</span><span>Falas</span></li><li className="total"><span>Gjithsej</span><span>{euro(total)}</span></li></ul>
      <div className="seg wide" role="group" aria-label="Mënyra e pagesës">
        {[['online', 'Paguaj online'], ['studio', 'Paguaj në studio']].map(([id, t]) => <button key={id} type="button" aria-pressed={how === id} onClick={() => setHow(id)}>{t}</button>)}
      </div>
      {phase === 'error' && <p className="alert" role="alert"><b>Pagesa nuk kaloi.</b> Nuk të kemi marrë para. Provo përsëri.</p>}
      <button type="button" className="btn" disabled={phase === 'busy'} aria-busy={phase === 'busy'} onClick={pay}>{phase === 'busy' ? 'Një moment…' : how === 'online' ? `Paguaj ${euro(total)}` : 'Dërgo porosinë'}</button>
      {how === 'online' && <label className="demo"><input type="checkbox" checked={fail} onChange={() => setFail(!fail)} /> Demo: pagesa dështon</label>}
    </section>
  );
}
export function OrderTrack({ order }) {
  return <ol className="track" aria-label={`Gjendja: ${ORDER_STEPS[order.step]}`}>{ORDER_STEPS.map((t, i) => <li key={t} className={i <= order.step ? 'on' : ''} aria-current={i === order.step ? 'step' : undefined}>{t}</li>)}</ol>;
}
export function Order({ order }) {
  const app = useApp();
  return (
    <main className="x-page order">
      <h1>{['Faleminderit', 'Porosia të pret', 'Përdore me qejf'][order.step]}</h1>
      <p>Porosia {order.id} · {order.paid ? 'e paguar' : order.step === 2 ? 'e paguar në studio' : 'paguhet në studio'}</p>
      <OrderTrack order={order} />
      <ul className="lines">{order.items.map((l) => <li key={l.id + l.color + l.size}><img src={photoOf(productById(l.id), l.color)} alt="" /><div><h3>{productById(l.id).name}</h3><p>{l.qty} × {lineText(l)}</p></div></li>)}</ul>
      <div className="stack">
        {order.step === 1 && <button type="button" className="btn" onClick={() => app.update((o) => ({ orders: o.orders.map((x) => (x.id === order.id ? { ...x, step: 2 } : x)) }))}>E mora porosinë</button>}
        <Go to="home" className="btn ghost">Kthehu te Sot</Go>
      </div>
    </main>
  );
}

export function Barcode() {
  const bars = '31121321123112213112321121131221321131';
  let x = 0;
  return (
    <svg className="barcode" viewBox="0 0 132 56" aria-hidden="true">
      {[...bars].map((w, i) => { const at = x; x += +w * 1.95; return i % 2 ? null : <rect key={i} x={at} width={+w * 1.6} height="44" />; })}
      <text x="66" y="55" textAnchor="middle" fontSize="8" letterSpacing="4">1414</text>
    </svg>
  );
}
export function LockerActions({ l }) {
  const app = useApp();
  const [code, setCode] = useState('');
  const { phase } = l;
  const form = (
    <form className="codeform" onSubmit={(e) => { e.preventDefault(); l.submit(code); }}>
      <Field label="Kodi i dollapit" inputMode="numeric" maxLength={4} autoComplete="off" value={code} error={l.codeError} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} />
      <button type="submit" className="btn">Hap me kod</button>
      <p className="demo">Demo: 1414 hapet, 0909 është i zënë</p>
    </form>
  );
  return (
    <div className="lockeract">
      {phase === 'idle' && <button type="button" className="btn" onClick={() => l.scan()}>Hap dollapin</button>}
      {phase === 'open' && <><Go to="home" className="btn">Në rregull</Go><button type="button" className="link" onClick={() => { app.update({ locker: null }); app.say('Dollapi u lirua'); app.go('home'); }}>Liro dollapin</button></>}
      {(phase === 'occupied' || phase === 'unreadable') && <button type="button" className="btn" onClick={() => l.scan()}>Skano përsëri</button>}
      {phase === 'code' ? <>{form}<button type="button" className="link" onClick={() => l.scan()}>Kthehu te kamera</button></> : null}
      {phase !== 'code' && phase !== 'open' && phase !== 'opening' && <button type="button" className={phase === 'unreadable' ? 'btn ghost' : 'link'} onClick={l.enterCode}>Shkruaj kodin</button>}
      {phase !== 'code' && phase !== 'idle' && (
        <div className="demo" role="group" aria-label="Demo e skanimit">Demo:
          {[['opening', 'Hapet'], ['occupied', 'I zënë'], ['unreadable', 'Nuk lexohet']].map(([r, t]) => <button key={r} type="button" aria-pressed={l.result === r} onClick={() => l.scan(r)}>{t}</button>)}
        </div>
      )}
    </div>
  );
}

export function Notes() {
  const { notes, update } = useApp();
  return (
    <div className="x-notes">
      {[['klasa', 'Kujtesë para klasës'], ['porosia', 'Porosia është gati'], ['lista', 'U lirua një vend']].map(([k, t]) => (
        <label key={k}><span>{t}</span><input type="checkbox" role="switch" checked={notes[k]} onChange={() => update({ notes: { ...notes, [k]: !notes[k] } })} /></label>
      ))}
    </div>
  );
}
export function Details() {
  const { user, update, say } = useApp();
  const [edit, setEdit] = useState(false);
  if (!edit) return <div className="details"><p>{user.name}<br />{user.email}<br />{user.phone}</p><button type="button" className="link" onClick={() => setEdit(true)}>Ndrysho të dhënat</button></div>;
  return (
    <form className="stack" onSubmit={(e) => { e.preventDefault(); update({ user: Object.fromEntries(new FormData(e.currentTarget)) }); setEdit(false); say('U ruajt'); }}>
      {['name', 'email', 'phone'].map((n) => <Field key={n} name={n} label={FIELDS[n][0]} type={FIELDS[n][1]} defaultValue={user[n]} required />)}
      <button type="submit" className="btn">Ruaj</button>
    </form>
  );
}
export const upcoming = (app) => app.bookings.map((b) => ({ b, s: sessionByKey(b.key) })).sort((x, y) => x.s.key.localeCompare(y.s.key));
export function BookingList() {
  const app = useApp();
  const list = upcoming(app);
  return (
    <ul className="rows">
      {list.map(({ b, s }) => <li key={b.id}><Go to={`done/${b.id}`}><b>{s.name}</b><span>{s.when}, {s.time}</span></Go></li>)}
      {app.waitlist.map((k) => { const s = sessionByKey(k); return <li key={k}><Go to={`group/${k}`}><b>{s.name}</b><span>{s.when}, {s.time} · në pritje</span></Go></li>; })}
      {!list.length && !app.waitlist.length && <li className="none">Nuk ke rezervime. <Go to="schedule" className="link">Shiko orarin</Go></li>}
    </ul>
  );
}
export function OrderList() {
  const { orders } = useApp();
  return (
    <ul className="rows">
      {orders.map((o) => <li key={o.id}><Go to={`order/${o.id}`}><b>Porosia {o.id}</b><span>{ORDER_STEPS[o.step]} · {euro(o.total)}</span></Go></li>)}
      {!orders.length && <li className="none">Nuk ke porosi. <Go to="shop" className="link">Shiko dyqanin</Go></li>}
    </ul>
  );
}
export function Logout() {
  const app = useApp();
  return <button type="button" className="btn ghost" onClick={() => { app.reset(); app.go('start'); }}>Dil nga llogaria</button>;
}
export const attended = (app) => app.history.reduce((a, b) => a + b, 0);
export const classInfo = (s) => [['Niveli', LEVELS[s.level]], ['Grupi', `Deri në ${s.size} veta`], ['Kohëzgjatja', `${s.minutes} min`], ['Çmimi', `${euro(CLASS_PRICE)}, në studio`]];
export const Info = ({ s }) => <dl className="info">{classInfo(s).map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>;
