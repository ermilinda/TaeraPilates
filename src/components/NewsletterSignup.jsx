import React, { useEffect, useRef, useState } from 'react';

// Get the key at https://web3forms.com – sign-ups go to the email address you enter there.
// The key is meant to be public, so it can live here. Without it the form can't send.
const WEB3FORMS_ACCESS_KEY = 'ba0f61f2-cd02-40f8-82d8-415cc2bc8f86';

const NOT_BLANK = { pattern: '.*\\S.*', title: 'Please fill in your name' };
const FIELDS = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', maxLength: 80, required: true, ...NOT_BLANK },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', maxLength: 80, required: true, ...NOT_BLANK },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    maxLength: 254,
    required: true,
    pattern: '.+@.+\\..+',
    title: 'An email address, for example anna@example.com',
  },
  {
    name: 'phone',
    label: 'Phone (optional)',
    type: 'tel',
    autoComplete: 'tel',
    maxLength: 40,
    pattern: '[+\\d\\(][\\d\\s\\(\\)\\.\\/\\-]{5,}',
    title: 'A phone number, for example +41 79 123 45 67',
  },
];

/**
 * Newsletter sign-up in the footer.
 * Web3Forms emails each sign-up to the studio; "Reply" answers the person directly.
 */
export default function NewsletterSignup({ email }) {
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
        <p className="signup__title">Thank you, {firstName}.</p>
        <p className="signup__note">You’re on the list. We’ll be in touch with news from the studio.</p>
      </div>
    );
  }

  return (
    <form className="signup" onSubmit={handleSubmit} aria-labelledby="signup-title">
      <h3 className="signup__title" id="signup-title">Join our newsletter</h3>
      <div className="signup__fields">
        {FIELDS.map(({ name, label, type = 'text', ...input }) => (
          <div className="signup__field" key={name}>
            {/* the blank placeholder lets CSS tell an empty field from a filled one */}
            <input id={`signup-${name}`} name={name} type={type} placeholder=" " {...input} />
            <label htmlFor={`signup-${name}`}>{label}</label>
          </div>
        ))}
      </div>
      {/* Spam trap: hidden from people, bots tick it and Web3Forms drops the message */}
      <input name="botcheck" type="checkbox" tabIndex={-1} style={{ display: 'none' }} />
      <div className="signup__send">
        <p className="signup__note" role="status">
          {status === 'failed' && (
            <>That didn’t go through. Please try again or write to <a href={`mailto:${email}`}>{email}</a>.</>
          )}
          {status !== 'failed' && 'By signing up, you agree to receive our news by email. Unsubscribe anytime.'}
        </p>
        <button type="submit" aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Sign up'} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
