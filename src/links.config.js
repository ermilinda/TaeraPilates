/* Everything you may want to change on taera.ch/links. */

// The design people see when they scan the QR code (1–5).
// Preview the others at /links?v=1 … /links?v=5.
export const LINKS_VERSION = 4;

// Texts that differ by language are written as { de: '…', en: '…' }.
// Leave a value empty ('') and that link stays hidden,
// so nobody lands on a dead button. Fill it in and the link appears.
const INSTAGRAM_HANDLE = 'taerastudio';
const EMAIL = 'info@taera.ch';
const TIKTOK_HANDLE = ''; // without the @
const WHATSAPP_NUMBER = ''; // with country code, e.g. '+41 79 123 45 67'

const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');

const ALL_LINKS = [
  { id: 'website', label: 'Website', detail: 'taera.ch', href: '/' },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: `@${INSTAGRAM_HANDLE}`,
    href: INSTAGRAM_HANDLE && `https://www.instagram.com/${INSTAGRAM_HANDLE}/`,
  },
  { id: 'email', label: { de: 'E-Mail', en: 'Email' }, detail: EMAIL, href: EMAIL && `mailto:${EMAIL}` },
  {
    id: 'tiktok',
    label: 'TikTok',
    detail: `@${TIKTOK_HANDLE}`,
    href: TIKTOK_HANDLE && `https://www.tiktok.com/@${TIKTOK_HANDLE}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: { de: 'Schreib uns', en: 'Send us a message' },
    href: whatsappDigits && `https://wa.me/${whatsappDigits}`,
  },
];

export const LINKS = ALL_LINKS.filter((link) => link.href);
