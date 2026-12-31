import React from 'react';
import { LINKS, LINKS_VERSION } from '../links.config.js';
import logoTaera from '../assets/logo-taera-pilates-studio.svg';
import studioMirror from '../assets/links-studio-mirror.jpg';
import studioPortrait from '../assets/links-studio-portrait.jpg';
import studioWide from '../assets/links-studio-wide.jpg';
import letterT from '../assets/logo-letter-t.svg';
import letterAe from '../assets/logo-letter-ae.svg';
import letterR from '../assets/logo-letter-r.svg';
import letterA from '../assets/logo-letter-a.svg';
import '../styles/links.css';

/* =========================================================
   /links – the page behind the QR code, in five designs.
   Links, handles and the live design: src/links.config.js
   ========================================================= */

const ICONS = {
  website: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9.2" />
      <path d="M2.8 12h18.4M12 2.8c2.6 2.7 3.9 5.8 3.9 9.2s-1.3 6.5-3.9 9.2c-2.6-2.7-3.9-5.8-3.9-9.2S9.4 5.5 12 2.8Z" />
    </g>
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  tiktok: (
    <path
      fill="currentColor"
      transform="translate(1.6 1.4) scale(.87)"
      d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      transform="translate(1.5 1.5) scale(.875)"
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
    />
  ),
};

function Icon({ id }) {
  return <svg className="lk-icon" viewBox="0 0 24 24" aria-hidden="true">{ICONS[id]}</svg>;
}

// A link without an address yet (previews only) renders without href, so it can't be tapped.
function LinkItem({ link, className, style, children }) {
  const external = link.href?.startsWith('http');
  return (
    <a
      className={className}
      style={style}
      href={link.href || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      aria-disabled={link.href ? undefined : true}
    >
      {children}
    </a>
  );
}

/* 1 – Arch: a brass arched mirror on a dark wall, the studio in it, the name lettered on the glass */
function ArchLinks({ links }) {
  return (
    <main className="lk lk-arch">
      <div className="lk-arch__mirror">
        <div className="lk-arch__glass">
          <img className="lk-arch__view" src={studioMirror} alt="Sunlit studio with three reformers in front of tall windows" />
          <h1><img className="lk-logo-light" src={logoTaera} alt="TÆRA Pilates Studio" /></h1>
        </div>
      </div>
      <nav aria-label="Links">
        {links.map((link) => (
          <LinkItem key={link.id} link={link} className="lk-arch__link">
            <Icon id={link.id} />
            <span>{link.label}</span>
          </LinkItem>
        ))}
      </nav>
    </main>
  );
}

/* 2 – Studio: the room fills the screen, the links sit on its floor */
function StudioLinks({ links }) {
  return (
    <main className="lk lk-studio">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={studioWide} />
        <img className="lk-studio__photo" src={studioPortrait} alt="" />
      </picture>
      <h1><img className="lk-logo-light" src={logoTaera} alt="TÆRA Pilates Studio" /></h1>
      <nav aria-label="Links">
        {links.map((link) => (
          <LinkItem key={link.id} link={link} className="lk-studio__row">
            <span className="lk-studio__label">{link.label}</span>
            <span className="lk-studio__detail">{link.detail}</span>
          </LinkItem>
        ))}
      </nav>
    </main>
  );
}

/* 3 – Springs: every link is a carriage on a reformer spring; pressing it loads the spring */
const COILS = 15;
const SPRING_PATH = `M0 20 H8 ${Array.from({ length: COILS }, (_, i) => {
  const x = 8 + i * 12;
  return `C${x + 1} 2 ${x + 14} 2 ${x + 14} 20 C${x + 14} 38 ${x + 8} 38 ${x + 10} 20 L${x + 12} 20`;
}).join(' ')} H200`;

function SpringLinks({ links }) {
  return (
    <main className="lk lk-springs">
      <h1><img className="lk-logo-light" src={logoTaera} alt="TÆRA Pilates Studio" /></h1>
      <nav aria-label="Links">
        {links.map((link, index) => (
          <LinkItem key={link.id} link={link} className="lk-springs__row" style={{ '--i': index }}>
            <span className="lk-springs__track" aria-hidden="true">
              <svg viewBox="0 0 200 40" preserveAspectRatio="none"><path d={SPRING_PATH} /></svg>
            </span>
            <span className="lk-springs__pad">
              <Icon id={link.id} />
              <span>{link.label}</span>
            </span>
          </LinkItem>
        ))}
      </nav>
      <p>7000 Chur, Switzerland</p>
    </main>
  );
}

/* 4 – Tiles: big thumb-sized blocks in the studio colours */
function TileLinks({ links }) {
  return (
    <main className="lk lk-tiles">
      <h1><img src={logoTaera} alt="TÆRA Pilates Studio" /></h1>
      <nav aria-label="Links">
        {links.map((link) => (
          <LinkItem key={link.id} link={link} className={`lk-tiles__tile lk-tiles__tile--${link.id}`}>
            {link.id === 'website' && <img src={studioWide} alt="" />}
            <Icon id={link.id} />
            <span className="lk-tiles__text">
              <strong>{link.label}</strong>
              <span>{link.detail}</span>
            </span>
          </LinkItem>
        ))}
      </nav>
    </main>
  );
}

/* 5 – Letters: four letters in the name, four links */
const LETTERS = [
  { letter: 'T', src: letterT, ratio: 0.8994 },
  { letter: 'Æ', src: letterAe, ratio: 1.284 },
  { letter: 'R', src: letterR, ratio: 0.8018 },
  { letter: 'A', src: letterA, ratio: 1.0503 },
];

function LetterLinks({ links }) {
  return (
    <main className="lk lk-letters">
      <h1 className="lk-sr">TÆRA Pilates Studio</h1>
      <nav aria-label="Links">
        {LETTERS.map(({ letter, src, ratio }, index) => {
          const link = links[index];
          const glyph = (
            <span
              className="lk-letters__glyph"
              aria-hidden="true"
              style={{ '--mask': `url("${src}")`, '--ratio': ratio, '--i': index }}
            />
          );
          if (!link) return <div key={letter} className="lk-letters__row">{glyph}</div>;
          return (
            <LinkItem key={letter} link={link} className="lk-letters__row">
              {glyph}
              <span className="lk-letters__text">
                <strong>{link.label}</strong>
                <span>{link.detail}</span>
              </span>
            </LinkItem>
          );
        })}
      </nav>
      <p className="lk-letters__sub" aria-hidden="true">Pilates Studio</p>
    </main>
  );
}

const VERSIONS = [
  { name: 'Arch', Page: ArchLinks },
  { name: 'Studio', Page: StudioLinks },
  { name: 'Springs', Page: SpringLinks },
  { name: 'Tiles', Page: TileLinks },
  { name: 'Letters', Page: LetterLinks },
];

function PreviewBar({ current }) {
  return (
    <nav className="lk-preview" aria-label="Design versions">
      {VERSIONS.map(({ name }, index) => (
        <a key={name} href={`?v=${index + 1}`} aria-current={current === index + 1 ? 'page' : undefined}>
          {index + 1}<span> {name}</span>
        </a>
      ))}
    </nav>
  );
}

export default function Links() {
  const requested = Number(new URLSearchParams(window.location.search).get('v'));
  const isPreview = Boolean(VERSIONS[requested - 1]);
  const version = isPreview ? requested : LINKS_VERSION;
  const { Page } = VERSIONS[version - 1];

  return (
    <div className={isPreview ? 'lk-root is-preview' : 'lk-root'}>
      {isPreview && <PreviewBar current={version} />}
      <Page links={isPreview ? LINKS : LINKS.filter((link) => link.href)} />
    </div>
  );
}
