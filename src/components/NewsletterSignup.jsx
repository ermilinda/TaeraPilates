import React, { useEffect, useRef, useState } from 'react';

// Get the key at https://web3forms.com – sign-ups go to the email address you enter there.
// The key is meant to be public, so it can live here. Without it the form can't send.
const WEB3FORMS_ACCESS_KEY = 'ba0f61f2-cd02-40f8-82d8-415cc2bc8f86';

const NOT_BLANK = { pattern: '.*\\S.*', hint: 'nameHint' };
// `name` is also the label's entry in texts.js, `hint` the entry for what to fill in.
const FIELDS = [
  { name: 'firstName', autoComplete: 'given-name', maxLength: 80, required: true, ...NOT_BLANK },
  { name: 'lastName', autoComplete: 'family-name', maxLength: 80, required: true, ...NOT_BLANK },
  {
    name: 'email',
    type: 'email',
    autoComplete: 'email',
    maxLength: 254,
    required: true,
    pattern: '.+@.+\\..+',
    hint: 'emailHint',
  },
  {
    name: 'phone',
    type: 'tel',
    autoComplete: 'tel',
    maxLength: 40,
    pattern: '[+\\d\\(][\\d\\s\\(\\)\\.\\/\\-]{5,}',
    hint: 'phoneHint',
  },
];

/**
 * Newsletter sign-up in the footer.
 * Web3Forms emails each sign-up to the studio; "Reply" answers the person directly.
 */
export default function NewsletterSignup({ email, language, texts }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [firstName, setFirstName] = useState('');
  const thanksRef = useRef(null);

  // The form is gone after sending, so move the focus to the thank-you text.
  useEffect(() => {
    if (status === 'sent') thanksRef.current?.focus({ preventScroll: true });
  }, [status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const form = new FormData(event.currentTarget);
    const value = (name) => form.get(name).trim();
    setStatus('sending');
    try {
      if (!WEB3FORMS_ACCESS_KEY) throw new Error('WEB3FORMS_ACCESS_KEY is missing in NewsletterSignup.jsx');
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New newsletter sign-up: ${value('firstName')} ${value('lastName')}`,
          from_name: 'TÆRA website',
          first_name: value('firstName'),
          last_name: value('lastName'),
          email: value('email'), // also becomes the reply-to address
          phone: value('phone') || '–',
          language: language === 'de' ? 'Deutsch' : 'English', // which newsletter this person should get
          botcheck: form.has('botcheck'),
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (result.success !== true) throw new Error(`Web3Forms answered ${response.status}`);
      setFirstName(value('firstName'));
      setStatus('sent');
    } catch (error) {
      console.error('Newsletter sign-up failed:', error);
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="signup signup--sent" ref={thanksRef} tabIndex={-1} role="status">
        <p className="signup__title">{texts.thanks(firstName)}</p>
        <p className="signup__note">{texts.thanksNote}</p>
      </div>
    );
  }

  return (
    <form className="signup" onSubmit={handleSubmit} aria-labelledby="signup-title">
      <h3 className="signup__title" id="signup-title">{texts.title}</h3>
      <div className="signup__fields">
        {FIELDS.map(({ name, hint, type = 'text', ...input }) => (
          <div className="signup__field" key={name}>
            {/* the blank placeholder lets CSS tell an empty field from a filled one */}
            <input id={`signup-${name}`} name={name} type={type} title={texts[hint]} placeholder=" " {...input} />
            <label htmlFor={`signup-${name}`}>{texts[name]}</label>
          </div>
        ))}
      </div>
      {/* Spam trap: hidden from people, bots tick it and Web3Forms drops the message */}
      <input name="botcheck" type="checkbox" tabIndex={-1} style={{ display: 'none' }} />
      <div className="signup__send">
        <p className="signup__note" role="status">
          {status === 'failed' && (
            <>{texts.failed} <a href={`mailto:${email}`}>{email}</a>.</>
          )}
          {status !== 'failed' && texts.consent}
        </p>
        <button type="submit" aria-disabled={status === 'sending'}>
          {status === 'sending' ? texts.sending : texts.send} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
