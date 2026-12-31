import { createContext, useContext, useEffect, useState } from 'react';
import base from '../../assets/class-reformer.jpg';
import flow from '../../assets/class-reformer-studio.jpg';
import force from '../../assets/hero.jpg';
import mat from '../../assets/class-sculpt-mat.jpg';
import stretch from '../../assets/class-sculpt.jpg';
import prenatal from '../../assets/class-prenatal-studio.jpg';
import top from './assets/top.jpg';
import leggings from './assets/leggings.jpg';
import shorts from './assets/shorts.jpg';

const renders = import.meta.glob('./assets/*-*.jpg', { eager: true, import: 'default' });
const render = (name) => Object.fromEntries(['espresso', 'sand', 'ivory'].map((c) => [c, renders[`./assets/${name}-${c}.jpg`]]));

/* Sample content. Replace with the studio's real classes, people, stock and prices. */
export const CLASSES = {
  base: { name: 'Reformer Bazë', level: 1, minutes: 50, size: 8, photo: base, text: 'Mëson sustat, rripat dhe frymëmarrjen. Fillimi i duhur.' },
  flow: { name: 'Reformer Flow', level: 2, minutes: 50, size: 8, photo: flow, text: 'Lëvizje pa ndërprerje, me ritëm të qetë.' },
  force: { name: 'Reformer Forcë', level: 3, minutes: 45, size: 8, photo: force, text: 'Susta të forta dhe kontroll i plotë.' },
  mat: { name: 'Mat & Frymë', level: 1, minutes: 45, size: 12, photo: mat, text: 'Në tapet, me frymëmarrje dhe shtrirje.' },
  stretch: { name: 'Stretch & Kontroll', level: 2, minutes: 50, size: 10, photo: stretch, text: 'Hapje e thellë për shpinën dhe ijet.' },
  prenatal: { name: 'Prenatal', level: 1, minutes: 45, size: 6, photo: prenatal, text: 'Lëvizje e butë gjatë shtatzënisë.' },
};
export const LEVELS = ['', 'Fillestar', 'Mesatar', 'I avancuar'];
export const INSTRUCTORS = {
  elira: { name: 'Elira Hoxha', focus: 'Teknikë dhe hapat e parë' },
  dren: { name: 'Dren Berisha', focus: 'Forcë dhe kontroll' },
  sara: { name: 'Sara Meier', focus: 'Rrjedhë dhe frymëmarrje' },
  noemi: { name: 'Noemi Caduff', focus: 'Shtatzëni dhe rikuperim' },
};
export const CLASS_PRICE = 28;
const WEEK = [
  [['0730', 'flow', 'sara', 6], ['0930', 'base', 'elira', 5], ['1215', 'force', 'dren', 8], ['1700', 'mat', 'sara', 7], ['1830', 'flow', 'dren', 5]],
  [['0800', 'mat', 'sara', 4], ['1000', 'prenatal', 'noemi', 3], ['1215', 'flow', 'elira', 8], ['1800', 'base', 'elira', 6], ['1915', 'force', 'dren', 4]],
  [['0730', 'force', 'dren', 3], ['0930', 'stretch', 'sara', 6], ['1700', 'base', 'elira', 8], ['1830', 'flow', 'sara', 7]],
  [['0800', 'base', 'elira', 2], ['1000', 'prenatal', 'noemi', 6], ['1215', 'stretch', 'sara', 5], ['1800', 'force', 'dren', 7], ['1915', 'mat', 'sara', 9]],
  [['0730', 'flow', 'dren', 5], ['0930', 'base', 'elira', 4], ['1215', 'mat', 'sara', 6], ['1700', 'stretch', 'noemi', 10]],
  [['0900', 'flow', 'sara', 8], ['1030', 'base', 'elira', 7], ['1200', 'force', 'dren', 2]],
  [],
];
export const PRODUCTS = [
  { id: 'socks', group: 'Çorape', name: 'Çorape Grip', price: 16, sizes: ['36–38', '39–41', '42–44'], colors: ['sand', 'ivory', 'espresso'], photos: render('socks'), text: 'Pambuk me pika silikoni. Nuk rrëshqasin në reformer.' },
  { id: 'thermos', group: 'Termose', name: 'Termos Calm 600 ml', price: 34, colors: ['espresso', 'sand', 'ivory'], photos: render('thermos'), text: 'Çelik me dy shtresa. E mban ujin të ftohtë gjithë ditën.' },
  { id: 'top', group: 'Veshje', name: 'Top Linea', price: 48, sizes: ['XS', 'S', 'M', 'L'], colors: ['ivory'], photo: top, text: 'Mbështetje e lehtë, pa qepje anash.' },
  { id: 'leggings', group: 'Veshje', name: 'Legging Forma', price: 72, sizes: ['XS', 'S', 'M', 'L'], colors: ['black'], photo: leggings, text: 'Bel i lartë dhe pëlhurë që nuk tejduket.' },
  { id: 'cup', group: 'Termose', name: 'Gotë Studio 450 ml', price: 26, colors: ['sand', 'espresso', 'ivory'], photos: render('cup'), text: 'Me kapak dhe pipëz. Hyn në mbajtësen e makinës.' },
  { id: 'shorts', group: 'Veshje', name: 'Shorts Terra', price: 44, sizes: ['XS', 'S', 'M', 'L'], colors: ['sand'], photo: shorts, text: 'Të shkurtra, të buta dhe të lira në lëvizje.' },
];
export const COLORS = { espresso: ['Espresso', '#3a261f'], sand: ['Rërë', '#d3bfaf'], ivory: ['Fildish', '#f5ece4'], black: ['E zezë', '#1c1512'] };
export const productById = (id) => PRODUCTS.find((p) => p.id === id);
export const photoOf = (p, color = p.colors[0]) => p.photo ?? p.photos[color];
export const euro = (n) => `${n} €`;

/* The demo always opens on the studio's first Monday. */
const LONG = ['E hënë', 'E martë', 'E mërkurë', 'E enjte', 'E premte', 'E shtunë', 'E diel'];
export const weekDays = (offset) =>
  LONG.map((long, i) => {
    const date = 4 + offset * 7 + i;
    return { iso: `2027-01-${String(date).padStart(2, '0')}`, long, short: long.replace('E ', '').slice(0, 3), date, i };
  });
export const TODAY = '2027-01-04';
const build = (iso, [t, classId, teacher, taken]) => {
  const c = CLASSES[classId];
  const start = +t.slice(0, 2) * 60 + +t.slice(2);
  const end = start + c.minutes;
  const day = weekDays(Math.floor((+iso.slice(8) - 4) / 7))[(+iso.slice(8) - 4) % 7];
  const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  return {
    ...c, classId, teacherId: teacher, teacher: INSTRUCTORS[teacher].name, first: INSTRUCTORS[teacher].name.split(' ')[0],
    key: `${iso}_${t}_${classId}`, iso, day, start, end, time: clock(start), until: clock(end), taken, free: c.size - taken,
    when: iso === TODAY ? 'Sot' : `${day.long}, ${day.date} janar`,
  };
};
export const sessionsOn = (iso) => WEEK[(+iso.slice(8) - 4) % 7].map((row) => build(iso, row));
export const sessionByKey = (key = '') => {
  const iso = key.slice(0, 10);
  return /^2027-01-(0[4-9]|1\d|2[0-4])$/.test(iso) ? sessionsOn(iso).find((s) => s.key === key) : undefined;
};
export const places = (n) => (n < 1 ? 'Plot' : n === 1 ? '1 vend i lirë' : `${n} vende të lira`);
export const NAV = [['home', 'Sot'], ['schedule', 'Orari'], ['locker', 'Dollapi'], ['shop', 'Dyqani'], ['profile', 'Profili']];
export const ORDER_STEPS = ['U pranua', 'Gati për marrje', 'U mor'];

export const EMPTY = { user: null, bookings: [], waitlist: [], cart: [], orders: [], locker: null, history: [], notes: { klasa: true, porosia: true, lista: true } };
export const MEMBER = {
  ...EMPTY,
  user: { name: 'Anna Muster', email: 'anna@example.com', phone: '+41 79 000 00 00' },
  bookings: [{ id: 'R201', key: '2027-01-04_0930_base' }, { id: 'R202', key: '2027-01-07_1215_stretch' }],
  orders: [{ id: '1042', items: [{ id: 'socks', color: 'sand', size: '36–38', qty: 1 }], total: 16, paid: true, step: 1 }],
  history: [1, 2, 2, 3, 2, 1],
};
export const storeKey = (v) => `taera-studio-${v}`;
export const load = (v) => {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(storeKey(v))) };
  } catch {
    return EMPTY;
  }
};
export const save = (v, state) => {
  try {
    localStorage.setItem(storeKey(v), JSON.stringify(state));
  } catch {
    // Private mode: the prototype still works for this visit.
  }
};

export const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const seen = new Set();
/* First load of each week and of the shop shows a skeleton. The third week fails once, to show the error state. */
export function useLoad(key, fails) {
  const [, tick] = useState(0);
  const [failed, setFailed] = useState(null);
  const done = seen.has(key);
  useEffect(() => {
    if (done || failed === key) return undefined;
    const id = setTimeout(() => {
      if (fails && failed === null) setFailed(key);
      else seen.add(key);
      tick((n) => n + 1);
    }, 700);
    return () => clearTimeout(id);
  }, [key, done, failed, fails]);
  return { status: done ? 'ready' : failed === key ? 'error' : 'loading', retry: () => setFailed('retry') };
}

export const LOCKER_TEXT = {
  idle: ['Dollapi yt', 'Një prekje dhe kamera hapet.'],
  scan: ['Drejto kamerën te barkodi', 'Barkodi është në derën e dollapit.'],
  opening: ['Po hapet…', 'Dollapi 14'],
  open: ['Dollapi 14 u hap', 'Vendos gjërat dhe mbylle derën.'],
  occupied: ['Dollapi 9 është i zënë', 'Zgjidh një dollap tjetër dhe skanoje.'],
  unreadable: ['Barkodi nuk lexohet', 'Afro kamerën ose shkruaj kodin.'],
  code: ['Shkruaj kodin', '4 shifrat poshtë barkodit.'],
};
export function useLocker(first = 'scan') {
  const { update } = useApp();
  const [phase, setPhase] = useState(first);
  const [result, setResult] = useState('opening');
  const [codeError, setCodeError] = useState('');
  useEffect(() => {
    if (phase !== 'scan' && phase !== 'opening') return undefined;
    const id = setTimeout(() => {
      if (phase === 'scan') setPhase(result);
      else {
        update({ locker: 14 });
        setPhase('open');
      }
    }, phase === 'scan' ? 2400 : 1200);
    return () => clearTimeout(id);
  }, [phase, result]);
  return {
    phase, result, codeError, text: LOCKER_TEXT[phase],
    scan: (next = 'opening') => { setResult(next); setPhase('scan'); },
    enterCode: () => { setCodeError(''); setPhase('code'); },
    submit(code) {
      if (code === '1414') setPhase('opening');
      else if (code === '0909') setPhase('occupied');
      else setCodeError(code.length < 4 ? 'Kodi ka 4 shifra.' : 'Kodi nuk është i saktë.');
    },
  };
}

export function addToCalendar(s, id) {
  const stamp = (t) => `${s.iso.replaceAll('-', '')}T${t.replace(':', '')}00`;
  const text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TAERA//Studio//SQ', 'BEGIN:VEVENT', `UID:${id}@taera`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;TZID=Europe/Zurich:${stamp(s.time)}`, `DTEND;TZID=Europe/Zurich:${stamp(s.until)}`,
    `SUMMARY:${s.name} · TÆRA`, `DESCRIPTION:Me ${s.teacher}. Merr çorapet grip.`, 'LOCATION:TÆRA Pilates Studio\\, Chur', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar' }));
  Object.assign(document.createElement('a'), { href: url, download: 'taera.ics' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
