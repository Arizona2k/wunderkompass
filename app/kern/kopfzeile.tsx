"use client";
import type {MouseEvent} from 'react';
import {IdCard, Search} from 'lucide-react';
import Bereichsleiste from './bereichsleiste';
import type {BereichId} from './bereiche';
import {ROSE_ANSICHT, ROSE_MITTE, ROSE_NADEL_NORD, ROSE_NADEL_SUED, ROSE_PEILUNG, ROSE_RING, ROSE_STRICHE, ROSE_STRICH_BREITE} from './kompass-rose';

type Props = {
  passBereit: boolean;
  bereich: BereichId | null;
  onStart: () => void;
  onSuche: () => void;
  onPass: (e: MouseEvent<HTMLButtonElement>) => void;
  onBereich: (ziel: string) => void;
};

// Kopf: Marke, Bereichsleiste, Suche und Pass. Keine Zähler, kein Hilfe-Knopf.
export default function Kopfzeile({passBereit, bereich, onStart, onSuche, onPass, onBereich}: Props) {
  return <header className="kern-kopf">
    <a className="kern-marke" href="#home" aria-label="WunderKompass – Startseite" onClick={event => { event.preventDefault(); onStart(); }}>
      <KompassRose/>
      <span className="kern-marke-wort">WunderKompass</span>
    </a>
    <Bereichsleiste bereich={bereich} onBereich={onBereich}/>
    <div className="kern-knoepfe">
      <button type="button" className="kern-knopf" aria-label="Suchen" title="Suchen" onClick={onSuche}>
        <Search size={22} aria-hidden="true"/>
      </button>
      <button type="button" className="kern-knopf kern-pass" aria-label="Entdeckerpass öffnen" disabled={!passBereit} onClick={onPass}>
        <IdCard size={22} aria-hidden="true"/>
        <span>Entdeckerpass</span>
      </button>
    </div>
  </header>;
}

// Die Marke: Kompass-Rose aus app/kern/kompass-rose.ts in den Kern-Farben (kern.css, „.kern-rose“).
function KompassRose() {
  return <svg className="kern-rose" viewBox={ROSE_ANSICHT} aria-hidden="true" focusable="false">
    <circle className="kern-rose-flaeche" r={ROSE_RING.r} strokeWidth={ROSE_RING.breite}/>
    <g className="kern-rose-striche" strokeWidth={ROSE_STRICH_BREITE} strokeLinecap="round">
      {ROSE_STRICHE.map(([x1, y1, x2, y2]) => <line key={`${x1} ${y1}`} x1={x1} y1={y1} x2={x2} y2={y2}/>)}
    </g>
    <g transform={`rotate(${ROSE_PEILUNG})`}>
      <path className="kern-rose-nord" d={ROSE_NADEL_NORD}/>
      <path className="kern-rose-sued" d={ROSE_NADEL_SUED}/>
      <circle className="kern-rose-flaeche" r={ROSE_MITTE.r} strokeWidth={ROSE_MITTE.breite}/>
    </g>
  </svg>;
}
