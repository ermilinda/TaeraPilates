# TÆRA Studio – Newsletter (React)

React + Vite implementation of the TÆRA "Coming Soon" newsletter.

One responsive codebase:
- **Desktop (≥ 761px):** wide web layout – nav bar, glass "Grand Opening" panel on the right, two-column letter and Founding sections.
- **Mobile (≤ 760px):** email-style layout – centered logo and headline, full-width panel, three class photos in a row, mat photo beside the Founding text.

All layout switching is done with CSS media queries in `src/styles/newsletter.css` (see the "MOBILE" block at the bottom).

## Start

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in /dist
```

## Structure

```
src/
  main.jsx                  entry – sets the opening date
  components/Newsletter.jsx all sections (hero, arch, letter, classes, founding, footer)
  components/NewsletterSignup.jsx  sign-up form in the footer
  components/Countdown.jsx  live days / hours / minutes / seconds
  hooks/useCountdown.js     countdown logic
  styles/newsletter.css     brand colors (CSS variables) + layout
  assets/                   photos and logos
```

## Links page (QR code)

`/links` is a separate, lightweight page (`links.html` → `src/links.jsx`) with five designs.

- **Links, handles, WhatsApp number and which design is live:** `src/links.config.js`. A link with an empty value stays hidden on `/links`.
- **Compare the designs:** `/links?v=1` … `/links?v=5`.
- **Markup and styles:** `src/components/Links.jsx`, `src/styles/links.css`.

## Newsletter sign-up

The form in the footer (`src/components/NewsletterSignup.jsx`) sends to `/api/newsletter`, a Cloudflare Pages Function (`functions/api/newsletter.js`). The function emails each sign-up to `info@taerastudio.ch` through [Resend](https://resend.com). Replying to that email answers the person who signed up.

Setup, once:

1. Create a Resend account and verify the domain `taerastudio.ch` there (Resend shows the DNS records to add).
2. Create a Resend API key with "Sending access".
3. In Cloudflare Pages → the project → Settings → Variables and Secrets, add `RESEND_API_KEY` as a secret, then redeploy.

Optional variables: `NEWSLETTER_TO` (who receives the sign-ups) and `NEWSLETTER_FROM` (the sender, on a domain verified in Resend).

`npm run dev` does not run the function, so the form shows its error message there. To try the real thing, put `RESEND_API_KEY=…` in a file called `.dev.vars` (ignored by git) and run `npm run build && npx wrangler pages dev dist`.

## Changing content

- **Opening date:** `src/main.jsx` → `openingDate="2027-01-01T09:00:00"` (the date label and countdown update automatically).
- **Links / address / email:** props on `<Newsletter />`: `ctaUrl`, `address`, `email`, `instagramUrl`, `websiteUrl`.
- **Classes and Founding perks:** the `CLASSES` and `FOUNDING_PERKS` arrays at the top of `Newsletter.jsx`.
- **Colors:** CSS variables at the top of `newsletter.css`.

## Note on email clients

This is a web version (for the website or "View in browser"). Email clients such as Gmail and Outlook do not run React or JavaScript, so a real send needs static HTML with inline styles, and the live countdown needs a timer service (e.g. a countdown GIF from Mailchimp, Klaviyo or Sendtric).
