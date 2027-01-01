import React from 'react';
import '../styles/logo.css';

/** The TÆRA Pilates Studio logo in the current text colour. Why it is text: styles/logo.css. */
export default function TaeraLogo({ className = '' }) {
  return <span className={`taera-logo ${className}`} role="img" aria-label="TÆRA Pilates Studio">TÆRA</span>;
}

/** The monogram from the round badge. Decorative: label the link around it. */
export function TaeraMark() {
  return <span className="taera-logo taera-logo--mark" aria-hidden="true">t</span>;
}
