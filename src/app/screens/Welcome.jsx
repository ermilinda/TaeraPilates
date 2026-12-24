import React from 'react';
import studioPhoto from '../assets/welcome-studio.jpg';
import '../styles/welcome.css';

export default function Welcome({ onCreateAccount, onSignIn }) {
  return (
    <main className="welcome">
      <header className="welcome-brand">
        <p className="welcome-wordmark">TÆRA</p>
        <p className="welcome-tagline">Pilates Studio</p>
      </header>

      <div className="welcome-photo">
        <img src={studioPhoto} alt="Sunlit TÆRA studio with reformers" />
      </div>

      <section className="welcome-intro">
        <p className="welcome-eyebrow">Body · Mind · Soul</p>
        <h1 className="welcome-title">it's time, Chur.</h1>
        <p className="welcome-text">
          Book reformer classes, pick your spot in the room and keep your credits in one calm place.
        </p>
      </section>

      <div className="welcome-actions">
        <button type="button" className="btn btn-primary" onClick={onCreateAccount}>
          Create account
        </button>
        <button type="button" className="btn btn-outline" onClick={onSignIn}>
          I already have an account
        </button>
      </div>

      <p className="welcome-note">
        <strong>Founding</strong> memberships are open
      </p>
    </main>
  );
}
