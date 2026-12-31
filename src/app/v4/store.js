import { useEffect, useState } from 'react';
import { CLASSES, REFORMERS, dayById } from '../data.js';
import { SESSIONS } from '../screens/V2.jsx';

export const CLASS_LIST = SESSIONS.map((session) => ({ ...CLASSES[session.id], ...session }));
export const classById = (id) => CLASS_LIST.find((item) => item.id === id);

// Sample timetable: [class, time, free reformers]. Replace with the studio's real one.
export const TIMETABLE = {
  mon: [['wakeup', '07:00', 2], ['flow', '12:15', 3], ['sculpt', '18:00', 0]],
  tue: [['wakeup', '07:00', 0], ['foundations', '09:30', 4], ['flow', '12:15', 3], ['sculpt', '18:00', 0]],
  wed: [['foundations', '09:30', 6], ['sculpt', '12:15', 5], ['flow', '18:00', 1]],
  thu: [['wakeup', '07:00', 4], ['foundations', '12:15', 2], ['sculpt', '18:00', 3]],
  fri: [['flow', '09:30', 5], ['foundations', '18:00', 4]],
  sat: [['foundations', '09:30', 0], ['flow', '11:00', 6]],
  sun: [['sculpt', '10:00', 7]],
};
export const slotsOf = (classId, day) =>
  TIMETABLE[day].filter(([id]) => id === classId).map(([, time, free]) => ({ time, free }));

const FILL_ORDER = [2, 6, 7, 3, 1, 8, 4, 5];
export const takenIn = ({ classId, day, time }) => {
  const free = slotsOf(classId, day).find((slot) => slot.time === time)?.free ?? 0;
  return FILL_ORDER.slice(0, REFORMERS.length - free);
};

export const PLANS = [
  { id: 'member', name: 'Founding Membership', price: 'CHF [PRICE] / month', text: '[Classes per week], booking before everyone else and the founding rate for [X] months.', credits: 0 },
  { id: 'ten', name: '10-class pack', price: 'CHF [PRICE]', text: 'Ten classes, valid [X] months.', credits: 10 },
  { id: 'five', name: '5-class pack', price: 'CHF [PRICE]', text: 'Five classes, valid [X] months.', credits: 5 },
  { id: 'single', name: 'Single class', price: 'CHF [PRICE]', text: 'One group class. A good way to try your first session.', credits: 1 },
];
export const planById = (id) => PLANS.find((plan) => plan.id === id);

export const when = ({ day, time }) => {
  const info = dayById(day);
  return `${info.long}, ${info.date} January, ${time}`;
};

const KEY = 'taera-v4';
const EMPTY = { profile: null, healthDone: false, credits: 0, member: null, bookings: [], waitlist: [], draft: null };
const load = () => {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return EMPTY;
  }
};

/* Demo data lives in this browser only. Health answers are never stored, just that the step is done. */
export function useStudio() {
  const [state, setState] = useState(load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Private mode: the visit still works, it is just not remembered.
    }
  }, [state]);
  const update = (change) => setState((old) => ({ ...old, ...(typeof change === 'function' ? change(old) : change) }));

  return {
    ...state,
    update,
    reset: () => setState(EMPTY),
    /* The steps are fixed when a booking starts, so returning clients skip what they already did. */
    start(preset = {}) {
      update((old) => {
        const paid = preset.moving || (!preset.plan && (old.credits > 0 || old.member === 'active'));
        const steps = [
          'class', 'time', 'reformer',
          ...(old.profile ? [] : ['you']),
          ...(old.healthDone ? [] : ['health']),
          ...(paid ? [] : ['plan']),
          'review',
        ];
        return { draft: { steps, ...preset } };
      });
    },
    setDraft: (change) => update((old) => ({ draft: { ...old.draft, ...change } })),
    confirm() {
      const { draft } = state;
      const id = draft.moving ?? `T${Date.now().toString().slice(-5)}`;
      const booking = { id, classId: draft.classId, day: draft.day, time: draft.time, spot: draft.spot, status: 'booked' };
      const plan = draft.steps.includes('plan') ? planById(draft.plan) : null;
      const member = plan?.id === 'member' ? 'active' : state.member;
      const usesCredit = !draft.moving && member !== 'active';
      update({
        draft: null,
        member,
        credits: state.credits + (plan?.credits ?? 0) - (usesCredit ? 1 : 0),
        bookings: [...state.bookings.filter((item) => item.id !== id), { ...booking, credit: draft.moving ? state.bookings.find((item) => item.id === id)?.credit : usesCredit }],
        waitlist: state.waitlist.filter((item) => !(item.classId === draft.classId && item.day === draft.day && item.time === draft.time)),
      });
      return id;
    },
    cancel(id) {
      update((old) => {
        const booking = old.bookings.find((item) => item.id === id);
        return { bookings: old.bookings.filter((item) => item.id !== id), credits: old.credits + (booking?.credit ? 1 : 0) };
      });
    },
    change: (id, change) => update((old) => ({ bookings: old.bookings.map((item) => (item.id === id ? { ...item, ...change } : item)) })),
  };
}

export function downloadCalendar(booking) {
  const item = classById(booking.classId);
  const date = `202701${String(dayById(booking.day).date).padStart(2, '0')}`;
  const [hours, minutes] = booking.time.split(':').map(Number);
  const stamp = (total) => `${date}T${String(Math.floor(total / 60)).padStart(2, '0')}${String(total % 60).padStart(2, '0')}00`;
  const start = hours * 60 + minutes;
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TAERA//Booking//EN', 'BEGIN:VEVENT',
    `UID:${booking.id}@taera`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;TZID=Europe/Zurich:${stamp(start)}`, `DTEND;TZID=Europe/Zurich:${stamp(start + item.minutes)}`,
    `SUMMARY:${item.name} at TÆRA`, `DESCRIPTION:Reformer ${booking.spot}. Bring grip socks.`, 'LOCATION:TÆRA Pilates Studio\\, Chur',
    'END:VEVENT', 'END:VCALENDAR',
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: 'taera-class.ics' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
