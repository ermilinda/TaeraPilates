// Demo content from the designs. Values in [brackets] are still to be filled in.
export const DAYS = [
  { id: 'mon', short: 'Mon', long: 'Monday', date: 4 },
  { id: 'tue', short: 'Tue', long: 'Tuesday', date: 5 },
  { id: 'wed', short: 'Wed', long: 'Wednesday', date: 6 },
  { id: 'thu', short: 'Thu', long: 'Thursday', date: 7 },
  { id: 'fri', short: 'Fri', long: 'Friday', date: 8 },
  { id: 'sat', short: 'Sat', long: 'Saturday', date: 9 },
  { id: 'sun', short: 'Sun', long: 'Sunday', date: 10 },
];
export const dayById = (id) => DAYS.find((day) => day.id === id);

export const CLASSES = {
  wakeup: { name: 'Reformer Wake-up', level: 'Intermediate', minutes: 50, format: 'Reformer' },
  foundations: {
    name: 'Reformer Foundations',
    level: 'Beginner',
    minutes: 50,
    format: 'Reformer',
    description:
      'A slow, precise start on the reformer: springs, straps and breath. Made for your first classes at TÆRA.',
    times: [
      { time: '07:00', spots: 0 },
      { time: '09:30', spots: 4 },
      { time: '12:15', spots: 3 },
      { time: '18:00', spots: 6 },
    ],
  },
  flow: { name: 'Reformer Flow', level: 'Intermediate', minutes: 45, format: 'Reformer' },
  sculpt: { name: 'Reformer Sculpt', level: 'All levels', minutes: 50, format: 'Reformer' },
};

export const SCHEDULE = {
  mon: [
    { classId: 'flow', time: '12:15', spots: 3 },
    { classId: 'sculpt', time: '18:00', spots: 0, waitlist: true },
  ],
  tue: [
    { classId: 'wakeup', time: '07:00', spots: 0 },
    { classId: 'foundations', time: '09:30', spots: 4 },
    { classId: 'flow', time: '12:15', spots: 3 },
    { classId: 'sculpt', time: '18:00', spots: 0, waitlist: true },
  ],
};

export const CREDITS = { left: 6, total: 10 };

export const REFORMERS = [1, 2, 3, 4, 5, 6, 7, 8];
export const TAKEN = [2, 6, 7];
export const reformerPlace = (n) =>
  `${n <= 4 ? 'Front row' : 'Back row'}${n % 4 === 1 ? ', by the window' : ''}`;

export const PACKS = [
  { name: '10-class pack', detail: 'CHF [PRICE] · valid [X] months' },
  { name: '5-class pack', detail: 'CHF [PRICE] · valid [X] months' },
  { name: 'Single class', detail: 'CHF [PRICE] · any group class' },
];
