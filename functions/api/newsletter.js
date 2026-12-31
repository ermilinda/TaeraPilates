/**
 * POST /api/newsletter – Cloudflare Pages Function.
 * Emails each footer sign-up to the studio through Resend (https://resend.com).
 *
 * Settings (Cloudflare Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY    secret, required
 *   NEWSLETTER_TO     optional, who receives the sign-ups
 *   NEWSLETTER_FROM   optional, sender – its domain must be verified in Resend
 */
const DEFAULT_TO = 'info@taerastudio.ch';
const DEFAULT_FROM = 'TAERA Website <website@taerastudio.ch>';

const MAX_LENGTH = { firstName: 80, lastName: 80, email: 254, phone: 40 };
const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const PHONE = /^[+\d(][\d\s()./-]{5,}$/;

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// One line of plain text: no line breaks or control characters.
const clean = (value) => (typeof value === 'string' ? value.replace(/[\p{Cc}\s]+/gu, ' ').trim() : '');

function readSignup(data) {
  const signup = Object.fromEntries(Object.keys(MAX_LENGTH).map((key) => [key, clean(data[key])]));
  const fits = Object.entries(MAX_LENGTH).every(([key, max]) => signup[key].length <= max);
  const valid = fits
    && signup.firstName
    && signup.lastName
    && EMAIL.test(signup.email)
    && (!signup.phone || PHONE.test(signup.phone));
  return valid ? signup : null;
}

// The same sign-up sent twice (double click, retry) gets the same key, so Resend emails it once.
async function idempotencyKey(text) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return `newsletter/${Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
}

export async function onRequestPost({ request, env }) {
  // Forms on other websites can't send JSON here without the browser blocking them.
  if (!request.headers.get('Content-Type')?.includes('application/json')) {
    return reply(415, { ok: false, error: 'invalid' });
  }

  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object') return reply(400, { ok: false, error: 'invalid' });

  // Hidden field that people never see: only bots fill it in. Pretend it worked.
  if (data.trap) return reply(200, { ok: true });

  const signup = readSignup(data);
  if (!signup) return reply(400, { ok: false, error: 'invalid' });

  if (!env.RESEND_API_KEY) {
    console.error('Newsletter: RESEND_API_KEY is not set');
    return reply(503, { ok: false, error: 'unavailable' });
  }

  const name = `${signup.firstName} ${signup.lastName}`;
  const body = JSON.stringify({
    from: env.NEWSLETTER_FROM || DEFAULT_FROM,
    to: [env.NEWSLETTER_TO || DEFAULT_TO],
    reply_to: signup.email, // "Reply" in the inbox answers the person directly
    subject: `New newsletter sign-up: ${name}`,
    text: [
      'Someone signed up for the newsletter on the website.',
      '',
      `First name: ${signup.firstName}`,
      `Last name: ${signup.lastName}`,
      `Email: ${signup.email}`,
      `Phone: ${signup.phone || '–'}`,
    ].join('\n'),
  });

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': await idempotencyKey(body),
      },
      body,
    });
    if (response.ok) return reply(200, { ok: true });
    console.error('Newsletter: Resend refused the email', response.status, await response.text());
  } catch (error) {
    console.error('Newsletter: could not reach Resend', error);
  }
  return reply(502, { ok: false, error: 'unavailable' });
}
