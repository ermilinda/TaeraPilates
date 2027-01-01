/* Every text on the newsletter page, in German (Swiss spelling: ss, no ß) and English.
   Both languages need the same entries. The links page has its texts in links.config.js. */

const de = {
  pageTitle: 'TÆRA Studio – Newsletter Nr. 01',
  languageSwitch: 'Sprache',
  country: 'Schweiz',
  saveSpot: 'Platz sichern',

  nav: { label: 'Bereiche des Newsletters', classes: 'Kurse', opening: 'Eröffnung' },

  hero: {
    photoAlt: 'Sonniges Studio mit Reformern vor hohen Fenstern mit Vorhängen',
    title: 'Bald in Chur',
    opening: (month, year) => `Eröffnung im ${month} ${year}`,
  },

  opening: {
    title: ['Körper', 'Geist', 'Seele'],
    sub: 'wie wir unsere Lebensqualität gestalten',
  },

  // One or two lines per label: there is little room around the drawing.
  reformer: {
    alt: 'Reformer mit seinen Teilen: Schlaufen, Schulterpolster, Fussbügel, Federn, Träger, Schienen, Kopfstütze, Schlitten und Plattform',
    straps: ['Schlaufen'],
    shoulderPads: ['Schulter-', 'polster'],
    footbar: ['Fuss-', 'bügel'],
    springs: ['Federn'],
    risers: ['Träger'],
    rails: ['Schienen'],
    headrest: ['Kopfstütze'],
    carriage: ['Schlitten'],
    platform: ['Plattform'],
  },

  letter: {
    pill: 'Newsletter Nr. 01',
    greeting: ['Liebe TÆRA', 'Community,'],
    paragraphs: [
      'danke, dass du von Anfang an dabei bist. In Chur entsteht ein Ort, an dem sich Bewegung gut anfühlt: helle Räume, hochwertige Reformer und Kurse in kleinen Gruppen, in denen du wirklich gesehen wirst.',
      'In diesem ersten Newsletter erfährst du, was dich erwartet – und wie du dir deinen Platz als Founding Member sicherst, bevor wir offiziell eröffnen.',
    ],
    mail: 'E-Mail an TÆRA Studio',
    features: 'helle Räume · hochwertige Reformer · kleine Gruppen',
    cta: 'Founding Member werden',
  },

  classes: {
    tag: 'Matte · Reformer · Chair · Tower',
    title: 'Kurse',
    // The little star sits between the first two parts; the last part is softer.
    lead: [
      'Auf der Matte, auf dem Reformer, am Chair oder am Tower: Entdecke',
      'Kraft, Beweglichkeit und achtsame Bewegung',
      'in jeder Lebensphase.',
    ],
    mat: {
      title: 'Mat Pilates',
      alt: 'Ausgerollte Matte mit Gymnastikball und Korkblock',
      text: 'Mattentraining, das dehnt und kräftigt – lange, schlanke Linien durch langsame, kontrollierte Bewegungen.',
    },
    reformer: {
      title: 'Reformer Pilates',
      alt: 'Elfenbeinfarbener Reformer mit braunem Lederschlitten',
      text: 'Unser Signature-Kurs auf dem Reformer – Federwiderstand für eine starke Körpermitte, Haltung und Kontrolle.',
    },
    chair: {
      title: 'Chair',
      alt: 'Elfenbeinfarbener Pilates Chair mit gefedertem Pedal und zwei Haltegriffen',
      text: 'Kleines Gerät, grosse Wirkung – das Drücken gegen das gefederte Pedal stärkt Beine, Balance und Körpermitte.',
    },
    tower: {
      title: 'Tower',
      alt: 'Reformer mit Tower-Rahmen, Federn, Holzstange und Schlaufen',
      text: 'Federn, Schlaufen und Stange am hohen Rahmen – unterstützte Dehnungen und präzise Kraft für den ganzen Körper.',
    },
  },

  facts: { opening: 'Eröffnung', location: 'Standort' },

  footer: {
    backToTop: 'zurück nach oben',
    headline: ['Am Anfang steht', 'der Atem.'],
    bookCall: 'Anruf vereinbaren',
    call: 'TÆRA Studio anrufen:',
    instagram: 'TÆRA Studio auf Instagram,',
  },

  signup: {
    title: 'Newsletter abonnieren',
    firstName: 'Vorname',
    lastName: 'Nachname',
    email: 'E-Mail',
    phone: 'Telefon (optional)',
    nameHint: 'Bitte gib deinen Namen ein',
    emailHint: 'Eine E-Mail-Adresse, zum Beispiel anna@example.com',
    phoneHint: 'Eine Telefonnummer, zum Beispiel +41 79 123 45 67',
    consent: 'Mit der Anmeldung stimmst du zu, unsere News per E-Mail zu erhalten. Abmeldung jederzeit möglich.',
    send: 'Anmelden',
    sending: 'Sendet…',
    failed: 'Das hat nicht geklappt. Bitte versuche es nochmals oder schreib an', // the email address follows
    thanks: (name) => `Danke, ${name}.`,
    thanksNote: 'Du stehst auf der Liste. Wir melden uns mit Neuigkeiten aus dem Studio.',
  },
};

const en = {
  pageTitle: 'TÆRA Studio – Newsletter No. 01',
  languageSwitch: 'Language',
  country: 'Switzerland',
  saveSpot: 'Save my spot',

  nav: { label: 'Newsletter sections', classes: 'Classes', opening: 'Opening' },

  hero: {
    photoAlt: 'Sunlit studio with reformers in front of tall curtained windows',
    title: 'Coming soon',
    opening: (month, year) => `Opening ${month} ${year} in Chur`,
  },

  opening: {
    title: ['Body', 'Mind', 'Soul'],
    sub: 'how we shape the quality of our life',
  },

  reformer: {
    alt: 'Reformer with its parts: straps, shoulder pads, footbar, springs, risers, rails, headrest, carriage and platform',
    straps: ['Straps'],
    shoulderPads: ['Shoulder', 'pads'],
    footbar: ['Footbar'],
    springs: ['Springs'],
    risers: ['Risers'],
    rails: ['Rails'],
    headrest: ['Headrest'],
    carriage: ['Carriage'],
    platform: ['Platform'],
  },

  letter: {
    pill: 'newsletter no. 01',
    greeting: ['Dear TÆRA', 'community,'],
    paragraphs: [
      'thank you for being with us from the very beginning. In Chur, we\'re creating a place where movement feels good: bright rooms, premium reformers and small-group classes where you are truly seen.',
      'In this first newsletter, you\'ll find out what\'s ahead – and how to secure your spot as a Founding Member before we officially open.',
    ],
    mail: 'Email TÆRA Studio',
    features: 'bright rooms · premium reformers · small groups',
    cta: 'Become a Founding Member',
  },

  classes: {
    tag: 'Mat · Reformer · Chair · Tower',
    title: 'Classes',
    lead: [
      'From Mat and Reformer to Chair and Tower, embrace',
      'strength, flexibility, and mindful movement',
      'at every stage of your journey.',
    ],
    mat: {
      title: 'Mat Pilates',
      alt: 'Rolled-out mat with an exercise ball and a cork block',
      text: 'Mat work that stretches and strengthens – long, lean lines built through slow, controlled flow.',
    },
    reformer: {
      title: 'Reformer Pilates',
      alt: 'Ivory reformer with a brown leather carriage',
      text: 'Our signature class on the reformer – spring resistance for deep core strength, posture and control.',
    },
    chair: {
      title: 'Chair',
      alt: 'Ivory Pilates chair with a spring-loaded pedal and two handles',
      text: 'Small in size, big in effect – pressing against the spring-loaded pedal builds leg strength, balance and a steady core.',
    },
    tower: {
      title: 'Tower',
      alt: 'Reformer with a tower frame, springs, wooden bar and straps',
      text: 'Springs, straps and a bar on a tall frame – supported stretches and precise, full-body strength.',
    },
  },

  facts: { opening: 'Opening', location: 'Location' },

  footer: {
    backToTop: 'back to top',
    headline: ['Let’s begin', 'with a breath.'],
    bookCall: 'Book a call',
    call: 'Call TÆRA Studio',
    instagram: 'TÆRA Studio on Instagram,',
  },

  signup: {
    title: 'Join our newsletter',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    phone: 'Phone (optional)',
    nameHint: 'Please fill in your name',
    emailHint: 'An email address, for example anna@example.com',
    phoneHint: 'A phone number, for example +41 79 123 45 67',
    consent: 'By signing up, you agree to receive our news by email. Unsubscribe anytime.',
    send: 'Sign up',
    sending: 'Sending…',
    failed: 'That didn’t go through. Please try again or write to',
    thanks: (name) => `Thank you, ${name}.`,
    thanksNote: 'You’re on the list. We’ll be in touch with news from the studio.',
  },
};

export const TEXTS = { de, en };
