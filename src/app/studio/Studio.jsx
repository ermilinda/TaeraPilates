import React, { useEffect, useState } from 'react';
import { navigate } from '../router.js';
import useMediaQuery from '../useMediaQuery.js';
import { Ctx, EMPTY, load, productById, save, sessionByKey } from './core.js';
import './base.css';
import { AUTH_TITLES, AuthForm, Cart, Checkout, Order } from './parts.jsx';
import Overview from './Overview.jsx';
import * as A from './A.jsx';
import * as B from './B.jsx';
import * as C from './C.jsx';
import * as D from './D.jsx';
import * as E from './E.jsx';

const VERSIONS = { 1: A, 2: B, 3: C, 4: D, 5: E };
const LETTERS = ' abcde'; // Class names in the stylesheets, and the first links that were shared.
const FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..800&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist:wght@400..700&family=Hanken+Grotesk:wght@200..600&family=Instrument+Sans:wght@400..600&display=swap';

export default function Studio({ path }) {
  useEffect(() => {
    if (document.getElementById('studio-fonts')) return;
    document.head.append(Object.assign(document.createElement('link'), { id: 'studio-fonts', rel: 'stylesheet', href: FONTS }));
  }, []);
  const [, , id, page = 'start', param] = path.split('/');
  const v = /^[a-e]$/.test(id) ? String(LETTERS.indexOf(id)) : id;
  if (!VERSIONS[v]) return <Overview />;
  return <Version key={v} v={v} page={page} param={param} />;
}

function Version({ v, page, param }) {
  const V = VERSIONS[v];
  const wide = useMediaQuery('(min-width: 1000px)');
  const [state, setState] = useState(() => load(v));
  const [cal, setCal] = useState({ week: 0, day: 0 });
  const [pending, setPending] = useState(null);
  const [moving, setMoving] = useState(null);
  const [toast, setToast] = useState(null);
  useEffect(() => save(v, state), [v, state]);
  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const go = (to) => navigate(`/studio/${v}/${to}`);
  const update = (c) => setState((o) => ({ ...o, ...(typeof c === 'function' ? c(o) : c) }));
  const say = (text) => setToast({ text, id: Date.now() });
  const app = {
    v, wide, page, param, go, update, say, cal, setCal, pending, setPending, moving, setMoving, ...state,
    reset: () => { setState(EMPTY); setMoving(null); },
    book(s) {
      const id = moving ?? `R${Date.now().toString().slice(-4)}`;
      update((o) => ({ bookings: [...o.bookings.filter((b) => b.id !== id), { id, key: s.key }], waitlist: o.waitlist.filter((k) => k !== s.key) }));
      say(moving ? 'Orari u ndryshua' : 'Vendi është yti');
      setMoving(null);
      go(`done/${id}`);
    },
  };

  /* Simulated studio: a new order becomes ready a few seconds later. */
  const packing = state.orders.find((o) => o.step === 0)?.id;
  useEffect(() => {
    if (!packing) return undefined;
    const id = setTimeout(() => {
      update((o) => ({ orders: o.orders.map((x) => (x.id === packing ? { ...x, step: 1 } : x)) }));
      say(`Porosia ${packing} është gati`);
    }, 7000);
    return () => clearTimeout(id);
  }, [packing]);

  const isAuth = page in AUTH_TITLES;
  const lost = state.user ? page === 'start' : !isAuth || (page === 'code' && !pending);
  useEffect(() => {
    if (lost) go(state.user ? 'home' : 'start');
  }, [lost]);
  if (lost) return <div className="st" />;

  const booking = page === 'done' && state.bookings.find((x) => x.id === param);
  const order = page === 'order' && state.orders.find((x) => x.id === param);
  let view = <V.Home />;
  if (page === 'schedule') view = <V.Schedule />;
  else if (page === 'group' && sessionByKey(param)) view = <V.Schedule param={param} />;
  else if (booking) view = <V.Done b={booking} s={sessionByKey(booking.key)} />;
  else if (page === 'shop') view = <V.Shop />;
  else if (page === 'product' && productById(param)) view = <V.Product key={param} p={productById(param)} />;
  else if (page === 'cart') view = <Cart />;
  else if (page === 'checkout') view = <Checkout />;
  else if (order) view = <Order order={order} />;
  else if (page === 'locker') view = <V.Locker />;
  else if (page === 'profile') view = <V.Profile />;

  return (
    <Ctx.Provider value={app}>
      <div className={`st v-${LETTERS[v]} p-${page}`}>
        {isAuth ? <V.Auth page={page} title={AUTH_TITLES[page]}><AuthForm page={page} /></V.Auth> : <V.Frame>{view}</V.Frame>}
        {toast && <p key={toast.id} className="toast" role="status">{toast.text}</p>}
      </div>
    </Ctx.Provider>
  );
}
