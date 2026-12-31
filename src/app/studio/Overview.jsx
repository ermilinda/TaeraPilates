import React, { useEffect, useRef, useState } from 'react';
import { EMPTY, MEMBER, save } from './core.js';
import './overview.css';

const LIST = [
  ['1', 'Quiet Minimal', 'Çdo ekran ka një veprim të qartë, prandaj rezervimi bëhet pa u menduar. I shkon një studioje të vogël me klientë që duan qetësi dhe shpejtësi.'],
  ['2', 'Editorial', 'Fotot e mëdha dhe titujt e fortë e bëjnë studion të paharrueshme. I shkon një marke që tërheq klientë të rinj nga rrjetet sociale dhe shet edhe veshje.'],
  ['3', 'Motion', 'Shkronjat dhe format zgjaten si trupi në reformer, prandaj aplikacioni ndihet i gjallë. I shkon një audience më të re dhe një studioje që do të duket ndryshe.'],
  ['4', 'Smart Dashboard', 'Dollapi hapet, klasa rezervohet dhe porosia ndiqet nga ekrani i parë. I shkon klientëve të rregullt që vijnë disa herë në javë.'],
  ['5', 'Community', 'Grupi, instruktori dhe ritmi personal e bëjnë klientin të kthehet. I shkon një studioje që jeton nga anëtarësimet dhe grupet e përhershme.'],
];
const PALETTE = [
  ['#241713', 'Sfondi', 'Teksti dhe veprimi mbi të çelëta'], ['#392721', 'Sipërfaqja', 'Panele'], ['#503f39', 'Vija', 'Kufij dhe vende të zëna'], ['#f5ece4', 'Teksti', 'Sfondi i çelët'],
  ['#bfb5ae', 'Teksti dytësor', 'Shënime'], ['#d3bfaf', 'Veprimi kryesor', 'Butona mbi të errëta'], ['#af8e6d', 'Theksi', 'Grupi dhe ritmi'],
];

export default function Overview() {
  const [v, setV] = useState('1');
  const [web, setWeb] = useState(true);
  const [open, setOpen] = useState(true);
  const [run, setRun] = useState(0);
  const box = useRef(null);
  const [scale, setScale] = useState(0.5);
  const [w, h] = web ? [1440, 900] : [390, 844];
  useEffect(() => {
    const fit = () => setScale(Math.min(1, box.current.clientWidth / w, (window.innerHeight - 40) / h));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [w, h, open]);
  const begin = (state) => { save(v, state); setRun(run + 1); };
  const [, name, why] = LIST.find(([id]) => id === v);
  return (
    <main className={`ov${open ? '' : ' is-shut'}`}>
      <aside>
        <header>{open && <h1>TÆRA</h1>}<button type="button" className="ov-arrow" aria-expanded={open} aria-label={open ? 'Mbyll panelin' : 'Hap panelin'} onClick={() => setOpen(!open)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button></header>
        <div className="ov-list" role="group" aria-label="Versionet">{LIST.map(([id, t]) => <button key={id} type="button" aria-pressed={id === v} aria-label={`Version ${id}, ${t}`} onClick={() => setV(id)}>{open ? <>Version {id}<small>{t}</small></> : id}</button>)}</div>
        {open && <><p>{why}</p>
        <div className="ov-row" role="group" aria-label="Madhësia"><button type="button" aria-pressed={!web} onClick={() => setWeb(false)}>Mobile 390</button><button type="button" aria-pressed={web} onClick={() => setWeb(true)}>Web 1440</button></div>
        <div className="ov-row"><button type="button" onClick={() => begin(EMPTY)}>Nis nga regjistrimi</button><button type="button" onClick={() => begin(MEMBER)}>Hyr si klient</button></div>
        <a href={`/studio/${v}`} target="_blank" rel="noreferrer">Hap Version {v} në faqe të plotë</a>
        <ul>{PALETTE.map(([c, role, use]) => <li key={c}><i style={{ background: c }} /><span>{role}<small>{use}</small></span><code>{c}</code></li>)}</ul></>}
      </aside>
      <div className="ov-stage" ref={box}><div style={{ width: w * scale, height: h * scale }}><iframe key={`${v}${web}${run}`} title={`${name}, ${web ? 'web' : 'mobile'}`} src={`/studio/${v}`} width={w} height={h} style={{ transform: `scale(${scale})` }} /></div></div>
    </main>
  );
}
