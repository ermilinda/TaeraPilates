import React, { useEffect, useMemo, useRef, useState } from 'react';
import useCountdown from '../hooks/useCountdown.js';
import ReformerLineArt from './ReformerLineArt.jsx';
// The empty-studio clip: no people in frame, so no warped bodies from the AI generation.
import heroVideo from '../assets/studio-teaser.mp4';
import heroPoster from '../assets/studio-teaser-poster.jpg';
import logoTaera from '../assets/logo-taera.png';
import logoIcon from '../assets/logo-icon-ivory.png';
import reformerImage from '../assets/class-reformer-studio.jpg';
import sculptImage from '../assets/class-sculpt-mat.jpg';
import prenatalImage from '../assets/class-prenatal-studio.jpg';
import studioImage from '../assets/class-reformer.jpg';
import '../styles/newsletter-v13.css';

/* =========================================================
   V13 – launch page
   German first (EN switch), built to collect founding-member
   sign-ups and answer what Chur's other studios leave open:
   price, group size, class times, how beginners start.
   ========================================================= */

// Launch facts used everywhere on the page.
// EXAMPLE VALUES – confirm or replace every one before going live.
const LAUNCH = {
  address: { de: '[Strasse & Nr.]', en: '[Street & No.]' },
  town: '7000 Chur',
  email: 'hello@[YOUR-DOMAIN].ch',
  instagramHandle: 'taerastudio',
  founderName: '[Name]',
  founderCredentials: { de: '[Zertifizierungen]', en: '[Certifications]' },
  gettingThere: { de: '[z. B. 5 Minuten zu Fuss vom Bahnhof Chur]', en: '[e.g. a 5-minute walk from Chur station]' },
  openHouseDate: { de: '[Datum]', en: '[date]' },
  classMinutes: 50,
  groupSize: { reformer: 8, mat: 12, natal: 6 },
  schedule: {
    weekdays: ['06:45', '08:00', '09:15', '12:15', '17:30', '18:45', '20:00'],
    weekend: ['08:30', '09:45', '11:00'],
  },
  founding: { spots: 50, price: 38, regularPrice: 44, months: 12, earlyBookingHours: 48 },
  matPrice: 30,
  intro: { classes: 3, price: 99 },
  freeCancelHours: 12,
};

const { groupSize, founding, intro, schedule, classMinutes } = LAUNCH;
const FIRST_CLASS = schedule.weekdays[0];
const LAST_CLASS = schedule.weekdays[schedule.weekdays.length - 1];
const INSTAGRAM_URL = `https://www.instagram.com/${LAUNCH.instagramHandle}/`;
const VERSIONS = Array.from({ length: 13 }, (_, index) => index + 1);
const LANG_KEY = 'taera-v13-lang';

const COPY = {
  de: {
    locale: 'de-CH',
    meta: {
      title: 'TÆRA Pilates Studio Chur – Reformer Pilates ab Januar 2027',
      description: `Reformer Pilates in Chur: kleine Gruppen, Kurse von ${FIRST_CLASS} bis ${LAST_CLASS} Uhr und ein einfacher Einstieg. Jetzt Founding-Platz sichern.`,
    },
    nav: { label: 'Hauptnavigation', classes: 'Kurse', founding: 'Founding', schedule: 'Stundenplan', faq: 'FAQ', cta: 'Platz sichern', language: 'Sprache' },
    hero: {
      eyebrow: (date) => `Reformer Pilates · Chur · ab ${date}`,
      titleA: 'Reformer Pilates,',
      titleB: 'mitten in Chur.',
      lead: `Kleine Gruppen mit maximal ${groupSize.reformer} Personen, Kurse von ${FIRST_CLASS} bis ${LAST_CLASS} Uhr und ein Einstieg, der auch ohne Vorkenntnisse leichtfällt.`,
      countdown: 'Bis zur Eröffnung',
    },
    units: ['Tage', 'Std.', 'Min.', 'Sek.'],
    form: {
      label: 'E-Mail-Adresse',
      placeholder: 'deine@email.ch',
      submit: 'Founding-Platz sichern',
      sending: 'Einen Moment …',
      note: 'Kostenlos und unverbindlich. Nur Eröffnungs-News, kein Spam.',
      privacy: 'Datenschutz',
      invalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      failed: 'Das hat nicht geklappt. Bitte versuch es nochmals.',
      doneTitle: 'Du bist auf der Liste.',
      doneText: 'Wir melden uns vor der Eröffnung mit allen Details zu deinem Founding-Platz.',
    },
    factsLabel: 'Das Wichtigste auf einen Blick',
    facts: [
      [`max. ${groupSize.reformer}`, 'Personen pro Reformer-Kurs'],
      [`${classMinutes} Min.`, 'pro Kurs'],
      [FIRST_CLASS, 'erster Kurs am Morgen'],
      ['DE · EN', 'Unterricht auf Deutsch & Englisch'],
    ],
    founding: {
      eyebrow: 'Founding Membership',
      title: `Für die ersten ${founding.spots}.`,
      lead: `Wer von Anfang an dabei ist, trainiert zum Gründungspreis – ${founding.months} Monate lang fixiert.`,
      perks: [
        `Gründungspreis ${founding.months} Monate garantiert`,
        'Gratis Reformer-Einführung vor deinem ersten Kurs',
        `${founding.earlyBookingHours} Stunden früher buchen als alle anderen`,
        'TÆRA Grip Socks als Willkommensgeschenk',
      ],
      spots: `${founding.spots} Plätze`,
      perClass: 'pro Kurs',
      instead: 'statt',
      cta: 'Founding-Platz sichern',
      note: 'Noch keine Zahlung – du sicherst dir nur den Platz.',
    },
    classes: {
      eyebrow: 'Kurse',
      titleA: 'Finde deine',
      titleB: 'Klasse.',
      lead: 'Drei Formate, ein Anspruch: präzise Anleitung in kleinen Gruppen, in denen du wirklich gesehen wirst.',
      items: [
        {
          key: 'reformer',
          image: reformerImage,
          alt: 'Frau trainiert auf dem Reformer im Studio',
          name: 'Reformer Pilates',
          tag: 'Signature',
          text: 'Federwiderstand für tiefe Rumpfkraft, Haltung und Kontrolle – unsere Signature-Klasse.',
          meta: [`${classMinutes} Min.`, `max. ${groupSize.reformer}`, 'Alle Levels'],
          price: `ab CHF ${founding.price}`,
        },
        {
          key: 'sculpt',
          image: sculptImage,
          alt: 'Frau dehnt sich seitlich auf der Matte',
          name: 'Sculpt & Tone',
          tag: 'Matte',
          text: 'Matten-Pilates mit Kleingeräten: langsam, kontrolliert und überraschend kräftigend.',
          meta: [`${classMinutes} Min.`, `max. ${groupSize.mat}`, 'Alle Levels'],
          price: `ab CHF ${LAUNCH.matPrice}`,
        },
        {
          key: 'natal',
          image: prenatalImage,
          alt: 'Schwangere Frau kniet ruhig auf der Matte',
          name: 'Pre & Postnatal',
          tag: 'Schwangerschaft & Rückbildung',
          text: 'Angepasstes Training für die Schwangerschaft und die Monate danach – Atmung, Rumpf und Beckenboden in deinem Tempo.',
          meta: [`${classMinutes} Min.`, `max. ${groupSize.natal}`, 'Mit ärztlicher Freigabe'],
          price: `ab CHF ${founding.price}`,
        },
      ],
      introEyebrow: 'Neu am Reformer?',
      introTitle: 'Starte mit dem Intro-Paket.',
      introText: `${intro.classes} Einsteigerkurse in kleiner Gruppe für CHF ${intro.price}. Du lernst den Reformer Schritt für Schritt kennen – ohne teure Privatstunde vorab.`,
      introCta: 'Intro vormerken',
    },
    schedule: {
      eyebrow: 'Stundenplan · Vorschau',
      titleA: 'Vor der Arbeit, über Mittag,',
      titleB: 'nach Feierabend.',
      rows: [['Mo – Fr', schedule.weekdays], ['Sa – So', schedule.weekend]],
      note: `Der definitive Stundenplan und die Online-Buchung öffnen vor der Eröffnung – für Founding Members ${founding.earlyBookingHours} Stunden früher.`,
    },
    letter: {
      eyebrow: 'Newsletter No. 01',
      greetingA: 'Liebe TÆRA',
      greetingB: 'Community,',
      body: [
        'danke, dass du von Anfang an dabei bist. In Chur entsteht ein Ort, an dem sich Bewegung gut anfühlt: helle Räume, hochwertige Reformer und kleine Gruppen, in denen du wirklich gesehen wirst.',
        'Bevor wir öffnen, möchten wir dich kennenlernen. Antworte einfach auf unsere E-Mail und erzähl uns, was du dir wünschst – wir lesen jede Nachricht.',
      ],
      role: 'Gründung & Leitung',
      imageAlt: 'Heller Studioraum mit Reformer',
    },
    opening: {
      eyebrow: 'Eröffnung',
      doors: (time) => `Türen offen ab ${time} Uhr`,
      openHouse: `Open House am ${LAUNCH.openHouseDate.de}: Schnupperkurse kostenlos.`,
      visitTitle: 'So findest du uns',
      addressLabel: 'Adresse',
      gettingThereLabel: 'Anreise',
      bookingLabel: 'Buchung',
      bookingText: 'Online und per App – öffnet vor der Eröffnung.',
      maps: 'In Google Maps öffnen',
    },
    faq: {
      eyebrow: 'FAQ',
      titleA: 'Gut',
      titleB: 'zu wissen.',
      items: [
        ['Ich habe noch nie Pilates gemacht – geht das?', 'Ja. Starte mit dem Intro-Paket: In kleiner Gruppe zeigen dir unsere Coaches Schritt für Schritt, wie der Reformer funktioniert.'],
        ['Was muss ich mitbringen?', 'Bequeme, eng anliegende Kleidung und Socken mit Grip (gibt es auch bei uns). Matten und Handtücher sind da.'],
        ['Kann ich in der Schwangerschaft trainieren?', 'Ja, in unserer Pre & Postnatal Klasse – mit Freigabe deiner Ärztin, deines Arztes oder deiner Hebamme.'],
        ['Zahlt meine Krankenkasse mit?', 'Viele Zusatzversicherungen beteiligen sich an Pilates-Kursen. Wir klären die Anerkennung vor der Eröffnung und sagen dir im Newsletter, welche Kassen mitmachen.'],
        ['Was ist die Founding Membership?', `Die ersten ${founding.spots} Anmeldungen trainieren ${founding.months} Monate zum Gründungspreis von CHF ${founding.price} pro Kurs und buchen ${founding.earlyBookingHours} Stunden früher. Die Anmeldung ist unverbindlich – bezahlt wird erst ab der Eröffnung.`],
        ['Kann ich einen Kurs absagen?', `Ja, bis ${LAUNCH.freeCancelHours} Stunden vor Kursbeginn kostenlos.`],
      ],
    },
    join: {
      titleA: 'Sei dabei, wenn sich',
      titleB: 'die Türen öffnen.',
      lead: `Trag dich ein und sichere dir einen der ${founding.spots} Founding-Plätze.`,
    },
    footer: { legal: ['Impressum', 'Datenschutz'], top: 'Nach oben', rights: (year) => `© ${year} TÆRA Pilates Studio · Chur` },
    sticky: { cta: 'Founding-Platz sichern', sub: `${founding.spots} Plätze · unverbindlich` },
    versions: 'Design-Version wählen',
  },
  en: {
    locale: 'en-GB',
    meta: {
      title: 'TÆRA Pilates Studio Chur – Reformer Pilates from January 2027',
      description: `Reformer Pilates in Chur: small groups, classes from ${FIRST_CLASS} to ${LAST_CLASS} and an easy start for beginners. Claim your founding spot.`,
    },
    nav: { label: 'Main navigation', classes: 'Classes', founding: 'Founding', schedule: 'Schedule', faq: 'FAQ', cta: 'Save my spot', language: 'Language' },
    hero: {
      eyebrow: (date) => `Reformer Pilates · Chur · opening ${date}`,
      titleA: 'Reformer Pilates,',
      titleB: 'right here in Chur.',
      lead: `Small groups of up to ${groupSize.reformer}, classes from ${FIRST_CLASS} to ${LAST_CLASS}, and a start that’s easy even if you’ve never tried Pilates.`,
      countdown: 'Until opening',
    },
    units: ['Days', 'Hrs', 'Min', 'Sec'],
    form: {
      label: 'Email address',
      placeholder: 'you@email.ch',
      submit: 'Claim a founding spot',
      sending: 'One moment …',
      note: 'Free and non-binding. Opening news only, no spam.',
      privacy: 'Privacy',
      invalid: 'Please enter a valid email address.',
      failed: 'That didn’t work. Please try again.',
      doneTitle: 'You’re on the list.',
      doneText: 'We’ll be in touch before opening with everything about your founding spot.',
    },
    factsLabel: 'Key facts at a glance',
    facts: [
      [`max. ${groupSize.reformer}`, 'people per reformer class'],
      [`${classMinutes} min`, 'per class'],
      [FIRST_CLASS, 'first class of the day'],
      ['DE · EN', 'taught in German & English'],
    ],
    founding: {
      eyebrow: 'Founding Membership',
      title: `For the first ${founding.spots}.`,
      lead: `Join from day one and train at the founding rate – locked in for ${founding.months} months.`,
      perks: [
        `Founding rate guaranteed for ${founding.months} months`,
        'A free reformer intro before your first class',
        `Book ${founding.earlyBookingHours} hours before everyone else`,
        'TÆRA grip socks as a welcome gift',
      ],
      spots: `${founding.spots} spots`,
      perClass: 'per class',
      instead: 'instead of',
      cta: 'Claim a founding spot',
      note: 'No payment yet – you are only reserving your spot.',
    },
    classes: {
      eyebrow: 'Classes',
      titleA: 'Find your',
      titleB: 'class.',
      lead: 'Three formats, one standard: precise coaching in small groups where you are truly seen.',
      items: [
        {
          key: 'reformer',
          image: reformerImage,
          alt: 'Woman training on a reformer in the studio',
          name: 'Reformer Pilates',
          tag: 'Signature',
          text: 'Spring resistance for deep core strength, posture and control – our signature class.',
          meta: [`${classMinutes} min`, `max. ${groupSize.reformer}`, 'All levels'],
          price: `from CHF ${founding.price}`,
        },
        {
          key: 'sculpt',
          image: sculptImage,
          alt: 'Woman doing a side stretch on the mat',
          name: 'Sculpt & Tone',
          tag: 'Mat',
          text: 'Mat Pilates with small props: slow, controlled and surprisingly strong.',
          meta: [`${classMinutes} min`, `max. ${groupSize.mat}`, 'All levels'],
          price: `from CHF ${LAUNCH.matPrice}`,
        },
        {
          key: 'natal',
          image: prenatalImage,
          alt: 'Pregnant woman kneeling calmly on the mat',
          name: 'Pre & Postnatal',
          tag: 'Pregnancy & postnatal',
          text: 'Adapted training for pregnancy and the months after – breath, core and pelvic floor at your pace.',
          meta: [`${classMinutes} min`, `max. ${groupSize.natal}`, 'With medical clearance'],
          price: `from CHF ${founding.price}`,
        },
      ],
      introEyebrow: 'New to the reformer?',
      introTitle: 'Start with the intro pack.',
      introText: `${intro.classes} beginner classes in a small group for CHF ${intro.price}. Learn the reformer step by step – no expensive private session first.`,
      introCta: 'Reserve the intro',
    },
    schedule: {
      eyebrow: 'Schedule · preview',
      titleA: 'Before work, at lunch,',
      titleB: 'after hours.',
      rows: [['Mon – Fri', schedule.weekdays], ['Sat – Sun', schedule.weekend]],
      note: `The final timetable and online booking open before launch – ${founding.earlyBookingHours} hours early for founding members.`,
    },
    letter: {
      eyebrow: 'Newsletter No. 01',
      greetingA: 'Dear TÆRA',
      greetingB: 'community,',
      body: [
        'thank you for being with us from the very beginning. In Chur, we’re creating a place where movement feels good: bright rooms, premium reformers and small groups where you are truly seen.',
        'Before we open, we’d love to get to know you. Just reply to our email and tell us what you’re hoping for – we read every message.',
      ],
      role: 'Founder',
      imageAlt: 'Bright studio room with a reformer',
    },
    opening: {
      eyebrow: 'Opening',
      doors: (time) => `Doors open at ${time}`,
      openHouse: `Open house on ${LAUNCH.openHouseDate.en}: free taster classes.`,
      visitTitle: 'Find us',
      addressLabel: 'Address',
      gettingThereLabel: 'Getting here',
      bookingLabel: 'Booking',
      bookingText: 'Online and in the app – opens before launch.',
      maps: 'Open in Google Maps',
    },
    faq: {
      eyebrow: 'FAQ',
      titleA: 'Good',
      titleB: 'to know.',
      items: [
        ['I’ve never done Pilates – can I join?', 'Yes. Start with the intro pack: in a small group, our coaches show you step by step how the reformer works.'],
        ['What should I bring?', 'Comfortable, fitted clothes and grip socks (available at the studio). Mats and towels are provided.'],
        ['Can I train while pregnant?', 'Yes, in our Pre & Postnatal class – with clearance from your doctor or midwife.'],
        ['Does my health insurance contribute?', 'Many Swiss supplementary insurance plans contribute to Pilates classes. We’re clarifying recognition before opening and will tell you in the newsletter which insurers take part.'],
        ['What is the Founding Membership?', `The first ${founding.spots} sign-ups train at the founding rate of CHF ${founding.price} per class for ${founding.months} months and book ${founding.earlyBookingHours} hours early. Signing up is non-binding – you only pay once we open.`],
        ['Can I cancel a class?', `Yes, free of charge up to ${LAUNCH.freeCancelHours} hours before class starts.`],
      ],
    },
    join: {
      titleA: 'Be there when',
      titleB: 'the doors open.',
      lead: `Sign up and claim one of ${founding.spots} founding spots.`,
    },
    footer: { legal: ['Imprint', 'Privacy'], top: 'Back to top', rights: (year) => `© ${year} TÆRA Pilates Studio · Chur` },
    sticky: { cta: 'Claim a founding spot', sub: `${founding.spots} spots · non-binding` },
    versions: 'Choose a design version',
  },
};

const pad = (n) => String(n).padStart(2, '0');

function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === 'de' || stored === 'en') return stored;
  } catch {
    // storage blocked – fall back to German
  }
  return 'de';
}

function formatLongDate(date, locale) {
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function formatShortDate(date) {
  return Number.isNaN(date.getTime()) ? '' : `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
}

function formatTime(date) {
  return Number.isNaN(date.getTime()) ? '' : `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/* ---------- Small icons ---------- */
function ArrowIcon() {
  return (
    <svg className="v13-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="v13-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="v13-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M19.5 10c0 5.6-7.5 11-7.5 11s-7.5-5.4-7.5-11a7.5 7.5 0 0 1 15 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

/* ---------- Pieces ---------- */
function CountdownTiles({ target, units }) {
  const values = useCountdown(target);
  return (
    <div className="v13-count" role="timer" aria-live="off">
      {values.map((unit, index) => (
        <span className="v13-count__tile" key={unit.label}>
          <strong>{unit.value}</strong>
          <span>{units[index]}</span>
        </span>
      ))}
    </div>
  );
}

function LangSwitch({ lang, onChange, label }) {
  return (
    <div className="v13-lang" role="group" aria-label={label}>
      {['de', 'en'].map((code) => (
        <button key={code} type="button" aria-pressed={lang === code} onClick={() => onChange(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function VersionMenu({ label }) {
  const menuRef = useRef(null);
  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (menuRef.current?.open && !menuRef.current.contains(event.target)) menuRef.current.open = false;
    };
    document.addEventListener('click', closeOnOutsideClick);
    return () => document.removeEventListener('click', closeOnOutsideClick);
  }, []);

  return (
    <details className="v13-versions" ref={menuRef}>
      <summary aria-label={label}>V13</summary>
      <div className="v13-versions__list">
        {VERSIONS.map((version) => (
          <a key={version} href={version === 1 ? '/' : `/v${version}`} aria-current={version === 13 ? 'page' : undefined}>
            V{version}
          </a>
        ))}
      </div>
    </details>
  );
}

function SignupForm({ id, t, lang, signedUp, onSignedUp, endpoint }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const inputId = `${id}-email`;
  const errorId = `${id}-error`;

  if (signedUp) {
    return (
      <div className="v13-form v13-form--done" role="status">
        <span className="v13-form__check" aria-hidden="true"><CheckIcon /></span>
        <div>
          <strong>{t.doneTitle}</strong>
          <p>{t.doneText}</p>
        </div>
      </div>
    );
  }

  const submit = async (event) => {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('email');
    if (!input.checkValidity()) {
      setStatus('error');
      setError(t.invalid);
      input.focus();
      return;
    }
    setStatus('sending');
    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, lang, source: 'v13-founding' }),
        });
        if (!response.ok) throw new Error(`Sign-up failed with ${response.status}`);
      } else {
        // No backend yet: nothing is stored. Pass `signupEndpoint` to NewsletterV13 to save sign-ups.
        console.info('[TÆRA V13] No signupEndpoint set – this sign-up was not saved.');
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
      onSignedUp();
    } catch {
      setStatus('error');
      setError(t.failed);
    }
  };

  return (
    <form className="v13-form" onSubmit={submit} noValidate>
      <label className="v13-sr" htmlFor={inputId}>{t.label}</label>
      <div className="v13-form__row">
        <input
          id={inputId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder={t.placeholder}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === 'error') setStatus('idle');
          }}
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? errorId : undefined}
        />
        <button className="v13-btn v13-btn--sand" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.submit}
          {status !== 'sending' && <ArrowIcon />}
        </button>
      </div>
      {status === 'error' ? (
        <p className="v13-form__error" id={errorId} role="alert">{error}</p>
      ) : (
        <p className="v13-form__note">
          {t.note} <a href="#privacy">{t.privacy}</a>
        </p>
      )}
    </form>
  );
}

/* ---------- Page ---------- */
export default function NewsletterV13({ openingDate = '2027-01-01T09:00:00', signupEndpoint = null }) {
  const rootRef = useRef(null);
  const [lang, setLang] = useState(readStoredLang);
  const [signedUp, setSignedUp] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const reduceMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const t = COPY[lang];

  const opening = new Date(openingDate);
  const dateLong = formatLongDate(opening, t.locale);
  const dateShort = formatShortDate(opening);
  const doorsTime = formatTime(opening);
  const address = LAUNCH.address[lang];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${LAUNCH.address.de}, ${LAUNCH.town}`)}`;
  const year = new Date().getFullYear();

  // Language, tab title and description follow the chosen language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = t.meta.description;
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // storage blocked – the choice just isn't remembered
    }
  }, [lang, t]);

  // Nav gets a solid background once the page scrolls.
  useEffect(() => {
    const update = () => setNavSolid(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Reveal-on-scroll, and the phone sticky button (hidden while a sign-up form is on screen).
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;

    let revealObserver = null;
    if (!reduceMotion) {
      root.classList.add('v13--motion');
      revealObserver = new IntersectionObserver(
        (entries) => entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.in = 'true';
          revealObserver.unobserve(entry.target);
        }),
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      root.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));
    }

    const onScreen = new Map();
    const stickyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => onScreen.set(entry.target, entry.isIntersecting));
      setStickyVisible(![...onScreen.values()].some(Boolean));
    });
    root.querySelectorAll('[data-hides-sticky]').forEach((element) => {
      onScreen.set(element, true);
      stickyObserver.observe(element);
    });

    return () => {
      revealObserver?.disconnect();
      stickyObserver.disconnect();
      root.classList.remove('v13--motion');
    };
  }, [reduceMotion]);

  const formProps = { t: t.form, lang, signedUp, onSignedUp: () => setSignedUp(true), endpoint: signupEndpoint };

  return (
    <main className="v13" ref={rootRef}>
      {/* ---------- Nav ---------- */}
      <header className={`v13-nav ${navSolid ? 'is-solid' : ''}`}>
        <div className="v13-wrap v13-nav__inner">
          <a className="v13-nav__logo" href="#top" aria-label="TÆRA Pilates Studio">
            <img src={logoTaera} alt="" />
          </a>
          <nav className="v13-nav__links" aria-label={t.nav.label}>
            <a href="#classes">{t.nav.classes}</a>
            <a href="#founding">{t.nav.founding}</a>
            <a href="#schedule">{t.nav.schedule}</a>
            <a href="#faq">{t.nav.faq}</a>
          </nav>
          <div className="v13-nav__tools">
            <LangSwitch lang={lang} onChange={setLang} label={t.nav.language} />
            <VersionMenu label={t.versions} />
            <a className="v13-btn v13-btn--nav" href="#join">{t.nav.cta}</a>
          </div>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="v13-hero" id="top" data-hides-sticky>
        <video
          className="v13-hero__video"
          src={heroVideo}
          poster={heroPoster}
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="v13-wrap v13-hero__inner">
          <div className="v13-hero__copy" data-reveal>
            <p className="v13-eyebrow">{t.hero.eyebrow(dateLong)}</p>
            <h1 className="v13-hero__title">
              {t.hero.titleA}
              <br />
              <em>{t.hero.titleB}</em>
            </h1>
            <p className="v13-hero__lead">{t.hero.lead}</p>
            <SignupForm id="v13-hero" {...formProps} />
          </div>
          <div className="v13-hero__count" data-reveal>
            <span className="v13-eyebrow">{t.hero.countdown}</span>
            <CountdownTiles target={openingDate} units={t.units} />
          </div>
        </div>
      </section>

      {/* ---------- Key facts ---------- */}
      <section className="v13-facts" aria-label={t.factsLabel}>
        <ul className="v13-wrap v13-facts__list">
          {t.facts.map(([value, label]) => (
            <li key={label} data-reveal>
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Founding Membership ---------- */}
      <section className="v13-founding" id="founding">
        <div className="v13-wrap v13-founding__grid">
          <div className="v13-founding__copy" data-reveal>
            <p className="v13-eyebrow">{t.founding.eyebrow}</p>
            <h2 className="v13-h2">{t.founding.title}</h2>
            <p className="v13-lead">{t.founding.lead}</p>
            <ul className="v13-perks">
              {t.founding.perks.map((perk) => (
                <li key={perk}>
                  <CheckIcon />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="v13-price" data-reveal>
            <span className="v13-price__spots">{t.founding.spots}</span>
            <p className="v13-price__amount">
              <small>CHF</small>
              {founding.price}
            </p>
            <p className="v13-price__per">
              {t.founding.perClass} · {t.founding.instead} <s>CHF {founding.regularPrice}</s>
            </p>
            <a className="v13-btn v13-btn--dark v13-btn--block" href="#join">
              {t.founding.cta}
              <ArrowIcon />
            </a>
            <p className="v13-price__note">{t.founding.note}</p>
          </aside>
        </div>
      </section>

      {/* ---------- Classes ---------- */}
      <section className="v13-classes" id="classes">
        <div className="v13-wrap">
          <header className="v13-section-head" data-reveal>
            <div>
              <p className="v13-eyebrow">{t.classes.eyebrow}</p>
              <h2 className="v13-h2">
                {t.classes.titleA} <em>{t.classes.titleB}</em>
              </h2>
            </div>
            <p className="v13-lead">{t.classes.lead}</p>
          </header>

          <div className="v13-classes__grid">
            {t.classes.items.map((item) => (
              <article className="v13-class" key={item.key} data-reveal>
                <div className="v13-class__media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="v13-class__tag">{item.tag}</span>
                </div>
                <div className="v13-class__body">
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                  <ul className="v13-class__meta">
                    {item.meta.map((value) => <li key={value}>{value}</li>)}
                  </ul>
                  <p className="v13-class__price">{item.price}</p>
                </div>
              </article>
            ))}
          </div>

          <article className="v13-intro" data-reveal>
            <div className="v13-intro__copy">
              <p className="v13-eyebrow">{t.classes.introEyebrow}</p>
              <h3>{t.classes.introTitle}</h3>
              <p>{t.classes.introText}</p>
              <a className="v13-btn v13-btn--sand" href="#join">
                {t.classes.introCta}
                <ArrowIcon />
              </a>
            </div>
            <div className="v13-intro__price" aria-hidden="true">
              <span>{intro.classes}×</span>
              <strong>CHF {intro.price}</strong>
            </div>
            <ReformerLineArt className="v13-intro__art" />
          </article>
        </div>
      </section>

      {/* ---------- Schedule preview ---------- */}
      <section className="v13-schedule" id="schedule">
        <div className="v13-wrap">
          <header className="v13-section-head" data-reveal>
            <div>
              <p className="v13-eyebrow">{t.schedule.eyebrow}</p>
              <h2 className="v13-h2">
                {t.schedule.titleA} <em>{t.schedule.titleB}</em>
              </h2>
            </div>
          </header>
          <dl className="v13-schedule__rows" data-reveal>
            {t.schedule.rows.map(([days, times]) => (
              <div className="v13-schedule__row" key={days}>
                <dt>{days}</dt>
                <dd>
                  {times.map((time) => (
                    <span className={`v13-time ${time === FIRST_CLASS || time === LAST_CLASS ? 'is-key' : ''}`} key={time}>
                      {time}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="v13-schedule__note" data-reveal>{t.schedule.note}</p>
        </div>
      </section>

      {/* ---------- Letter from the founder ---------- */}
      <section className="v13-letter" id="letter">
        <div className="v13-wrap v13-letter__grid">
          <figure className="v13-letter__media" data-reveal>
            <img src={studioImage} alt={t.letter.imageAlt} loading="lazy" />
          </figure>
          <div className="v13-letter__copy" data-reveal>
            <p className="v13-eyebrow">{t.letter.eyebrow}</p>
            <h2 className="v13-letter__greeting">
              {t.letter.greetingA} <em>{t.letter.greetingB}</em>
            </h2>
            {t.letter.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="v13-signature">
              <span className="v13-signature__mark">
                <img src={logoIcon} alt="" />
              </span>
              <div>
                <strong>{LAUNCH.founderName}</strong>
                <span>{t.letter.role} · {LAUNCH.founderCredentials[lang]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Opening + visit ---------- */}
      <section className="v13-opening" id="opening">
        <div className="v13-wrap v13-opening__grid">
          <div className="v13-opening__date" data-reveal>
            <p className="v13-eyebrow">{t.opening.eyebrow}</p>
            <p className="v13-opening__day">
              <time dateTime={openingDate}>{dateShort}</time>
            </p>
            <p className="v13-opening__doors">{t.opening.doors(doorsTime)}</p>
            <CountdownTiles target={openingDate} units={t.units} />
            <p className="v13-opening__house">{t.opening.openHouse}</p>
          </div>
          <div className="v13-visit" data-reveal>
            <h2>{t.opening.visitTitle}</h2>
            <dl>
              <div>
                <dt>{t.opening.addressLabel}</dt>
                <dd>
                  {address}
                  <br />
                  {LAUNCH.town}
                </dd>
              </div>
              <div>
                <dt>{t.opening.gettingThereLabel}</dt>
                <dd>{LAUNCH.gettingThere[lang]}</dd>
              </div>
              <div>
                <dt>{t.opening.bookingLabel}</dt>
                <dd>{t.opening.bookingText}</dd>
              </div>
            </dl>
            <a className="v13-btn v13-btn--line" href={mapsUrl} target="_blank" rel="noreferrer">
              <PinIcon />
              {t.opening.maps}
            </a>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="v13-faq" id="faq">
        <div className="v13-wrap v13-faq__grid">
          <header data-reveal>
            <p className="v13-eyebrow">{t.faq.eyebrow}</p>
            <h2 className="v13-h2">
              {t.faq.titleA} <em>{t.faq.titleB}</em>
            </h2>
          </header>
          <div className="v13-faq__list" data-reveal>
            {t.faq.items.map(([question, answer]) => (
              <details className="v13-faq__item" key={question} name="v13-faq">
                <summary>
                  <span>{question}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Final sign-up ---------- */}
      <section className="v13-join" id="join" data-hides-sticky>
        <div className="v13-wrap v13-join__inner" data-reveal>
          <h2 className="v13-h2">
            {t.join.titleA}
            <br />
            <em>{t.join.titleB}</em>
          </h2>
          <p className="v13-lead">{t.join.lead}</p>
          <SignupForm id="v13-join" {...formProps} />
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="v13-footer" data-hides-sticky>
        <div className="v13-wrap v13-footer__grid">
          <a className="v13-footer__logo" href="#top" aria-label={`TÆRA Pilates Studio – ${t.footer.top}`}>
            <img src={logoTaera} alt="" />
          </a>
          <address>
            {address}, {LAUNCH.town}
            <br />
            <a href={`mailto:${LAUNCH.email}`}>{LAUNCH.email}</a>
          </address>
          <nav className="v13-footer__links" aria-label="Social">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram · @{LAUNCH.instagramHandle}</a>
          </nav>
        </div>
        <div className="v13-wrap v13-footer__bottom" id="privacy">
          <span>{t.footer.rights(year)}</span>
          <span>
            <a href="#imprint">{t.footer.legal[0]}</a> · <a href="#privacy">{t.footer.legal[1]}</a>
          </span>
        </div>
      </footer>

      {/* ---------- Phone: sticky sign-up button ---------- */}
      <div className={`v13-sticky ${stickyVisible && !signedUp ? 'is-visible' : ''}`} aria-hidden={!stickyVisible || signedUp}>
        <span>{t.sticky.sub}</span>
        <a className="v13-btn v13-btn--sand" href="#join" tabIndex={stickyVisible && !signedUp ? 0 : -1}>
          {t.sticky.cta}
          <ArrowIcon />
        </a>
      </div>
    </main>
  );
}
