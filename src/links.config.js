/* Everything you may want to change on taerastudio.ch/links. */

// The design people see when they scan the QR code (1–5).
// Preview the others at /links?v=1 … /links?v=5.
export const LINKS_VERSION = 1;

// Leave a value empty ('') and that link stays hidden on /links,
// so nobody lands on a dead button. The ?v= previews still show it.
const INSTAGRAM_HANDLE = 'taerastudio';
const TIKTOK_HANDLE = ''; // without the @
const WHATSAPP_NUMBER = ''; // with country code, e.g. '+41 79 123 45 67'

const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');

export const LINKS = [
  { id: 'website', label: 'Website', detail: 'taerastudio.ch', href: '/' },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: INSTAGRAM_HANDLE ? `@${INSTAGRAM_HANDLE}` : 'Handle missing',
    href: INSTAGRAM_HANDLE && `https://www.instagram.com/${INSTAGRAM_HANDLE}/`,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    detail: TIKTOK_HANDLE ? `@${TIKTOK_HANDLE}` : 'Handle missing',
    href: TIKTOK_HANDLE && `https://www.tiktok.com/@${TIKTOK_HANDLE}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: whatsappDigits ? 'Send us a message' : 'Number missing',
    href: whatsappDigits && `https://wa.me/${whatsappDigits}`,
  },
];
