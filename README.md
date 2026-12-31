# TÆRA Studio – Newsletter (React)

React + Vite implementation of the TÆRA "Coming Soon" newsletter.

One responsive codebase:
- **Desktop (≥ 761px):** wide web layout – nav bar, full-screen sections, sign-up form and contact details side by side.
- **Mobile (≤ 760px):** stacked layout – every section in one column.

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
  components/Newsletter.jsx all sections (hero, opening, letter, classes, details, footer)
  components/NewsletterSignup.jsx  sign-up form in the footer
  components/HeroIntro.jsx  opening screen with the countdown
  components/ReformerAnatomy.jsx  the reformer drawing
  hooks/useCountdown.js     countdown logic
  styles/newsletter.css     brand colors (CSS variables) + layout
  assets/                   photos and logos
```

## Links page (QR code)

`/links` is a separate, lightweight page (`links.html` → `src/links.jsx`) with five designs.

- **Links, handles, email, WhatsApp number and which design is live:** `src/links.config.js`. A link with an empty value stays hidden (TikTok and WhatsApp for now).
- **Compare the designs:** `/links?v=1` … `/links?v=5`.
- **Markup and styles:** `src/components/Links.jsx`, `src/styles/links.css`.

## Newsletter sign-up

The form in the footer (`src/components/NewsletterSignup.jsx`) sends through [Web3Forms](https://web3forms.com), which emails each sign-up to the studio. Replying to that email answers the person who signed up.

1. On web3forms.com, enter the email address that should receive the sign-ups. The access key arrives in that inbox.
2. Paste it into `WEB3FORMS_ACCESS_KEY` at the top of `NewsletterSignup.jsx`. The key is meant to be public.
3. After deploying, send one test sign-up from the live site: Web3Forms blocks some free subdomains.

To send the sign-ups to another address, create a new key with that address.

## Changing content

- **Opening date:** `src/main.jsx` → `openingDate="2027-03-01T09:00:00"` (the date label and countdown update automatically).
- **Links / email / phone:** props on `<Newsletter />`: `ctaUrl`, `email`, `phone`, `instagramHandle`.
- **Letter ("Dear TÆRA community"):** hidden for now; set `SHOW_LETTER` to `true` at the top of `Newsletter.jsx` to show it.
- **Classes:** the `CLASSES` array at the top of `Newsletter.jsx`.
- **Colors:** CSS variables at the top of `newsletter.css`.

## Note on email clients

This is a web version (for the website or "View in browser"). Email clients such as Gmail and Outlook do not run React or JavaScript, so a real send needs static HTML with inline styles, and the live countdown needs a timer service (e.g. a countdown GIF from Mailchimp, Klaviyo or Sendtric).
