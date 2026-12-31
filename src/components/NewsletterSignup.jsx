import React, { useEffect, useRef, useState } from 'react';

const FIELDS = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', maxLength: 80, required: true },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', maxLength: 80, required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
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
 * Sends to /api/newsletter (functions/api/newsletter.js), which emails the studio.
 */
export default function NewsletterSignup({ email }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | invalid | failed
  const [firstName, setFirstName] = useState('');
  const thanksRef = useRef(null);

  // The form is gone after sending, so move the focus to the thank-you text.
  useEffect(() => {
    if (status === 'sent') thanksRef.current?.focus({ preventScroll: true });
  }, [status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus('sending');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (result.ok === true) {
        setFirstName(data.firstName.trim());
        setStatus('sent');
      } else {
        setStatus(result.error === 'invalid' ? 'invalid' : 'failed');
      }
    } catch {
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
      {/* Spam trap: hidden from people, bots fill it in */}
      <div className="signup__trap" aria-hidden="true">
        <input name="trap" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="signup__send">
        <p className="signup__note" role="status">
          {status === 'invalid' && 'Please check your details and try again.'}
          {status === 'failed' && (
            <>That didn’t go through. Please try again or write to <a href={`mailto:${email}`}>{email}</a>.</>
          )}
          {(status === 'idle' || status === 'sending') && 'By signing up, you agree to receive our news by email. Unsubscribe anytime.'}
        </p>
        <button type="submit" aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Sign up'} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
