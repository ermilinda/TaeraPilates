import React from 'react';
import Shell from '../components/Shell.jsx';
import Icon from '../components/Icon.jsx';
import { PACKS } from '../data.js';

const PERKS = ['[Classes per week]', 'Book before everyone else', 'Founding rate for [X] months'];

export default function Packages() {
  return (
    <Shell active="/packages" className="packages">
      <header className="page-head">
        <div>
          <h1>Packages</h1>
          <p className="muted">Memberships and class packs</p>
        </div>
      </header>

      <section className="feature membership">
        <div className="membership-top">
          <p className="eyebrow">Membership</p>
          <span className="badge">Limited spots</span>
        </div>
        <h2 className="feature-title">Founding Membership</h2>
        <p className="price">CHF [PRICE] <small>/ month</small></p>
        <ul className="perks muted">
          {PERKS.map((perk) => (
            <li key={perk}><Icon name="check" size={16} /> {perk}</li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary">Become a founding member</button>
      </section>

      <section className="packs">
        <h2 className="eyebrow">Class packs</h2>
        <ul>
          {PACKS.map((pack) => (
            <li key={pack.name}>
              <div className="grow">
                <h3 className="item-title">{pack.name}</h3>
                <p className="muted small">{pack.detail}</p>
              </div>
              <button type="button" className="pill pill-sand" aria-label={`Buy ${pack.name}`}>Buy</button>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
