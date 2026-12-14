'use client';

import {useRef, type ReactNode} from 'react';
import {Check, Compass} from 'lucide-react';
import {Progress} from '@/components/ui/progress';
import {useSavedGame} from '../saved-games';
import {SpielGeschafft} from './spiel-geschafft';

// Ein Baustein für beide Memorys (Länder-Memory in app/learning-games.tsx, Flaggen-Memory in app/advanced-games.tsx;
// Memory-PR, 14.12.2026): gleiche Statuszeile, gleicher Fortschritt, gleiche Karten, gleiche Rückmeldung.
// Gespeichert bleibt alles wie bisher: Jedes Spiel behält seine Karten unter „cards“ (mit seinen eigenen Feldnamen),
// die offenen Karten unter „open“ und die gefundenen Paare unter seinem alten Schlüssel („matched“ im Länder-Memory,
// „found“ im Flaggen-Memory); sanitizeMemorySession in app/game-state.ts prüft beide.
// Nach einem falschen Paar deckt das Tippen auf eine verdeckte Karte die zwei zu und deckt die neue auf; vorher waren
// alle Karten gesperrt und der Knopf „Karten wieder zudecken“ lag am Handy hinter der unteren Leiste (Design-Prüfung,
// docs/entwurf/2026-12-14-memory-raster-design.md, Befund 2). Der Knopf bleibt als zweiter Weg.
// Gesperrte Karten tragen aria-disabled statt disabled: So bleibt der Fokus nach dem Tippen auf der Karte, und offene
// Karten werden nicht blass (button:disabled in app/globals.css; Befund 1).
// Nach „Karten wieder zudecken“ verschwindet der Knopf; der Fokus geht darum auf die zuletzt aufgedeckte Karte, sonst
// fiele er auf die Seite, und das nächste Tab führte aus dem Spiel (Code-Prüfung K2, Design-Prüfung D2, 14.12.2026).
// Nach dem Sieg bleibt die zweite Angabe der Statuszeile leer, statt „Lass dir Zeit“ (Code-Prüfung K5, Spieltest S4).
export type MemoryKarte = {id: number; pair: number; art: string; name: string; inhalt?: ReactNode; ansage?: string};

export function MemorySpiel({karten, paareSchluessel, sieg, onWin}: {
  karten: MemoryKarte[];
  paareSchluessel: 'matched' | 'found';
  sieg: string;
  onWin: () => void;
}) {
  const [offen, setOffen] = useSavedGame<number[]>('open', []);
  const [paare, setPaare] = useSavedGame<number[]>(paareSchluessel, []);
  const raster = useRef<HTMLDivElement>(null);
  const fehlpaar = offen.length === 2, geschafft = paare.length === 6;
  // Der Hinweis richtet sich nach dem, was gerade offen ist, nicht nur nach der Zahl der Paare: So lobt er nicht nach
  // einem Fehlpaar (Kinder-Redaktion, docs/entwurf/2026-12-14-memory-texte-kinder-redaktion.md, Befund 3).
  const hinweis = offen.length === 1 ? 'Welche Karte passt dazu?' : paare.length ? 'Such dir die nächste Karte aus.' : 'Tippe eine Karte an. Merk dir, wo sie liegt.';
  function tippen(karte: MemoryKarte) {
    if (geschafft || paare.includes(karte.pair) || offen.includes(karte.id)) return;
    const erste = offen.length === 1 ? karten.find(k => k.id === offen[0]) : undefined;
    if (!erste) return setOffen([karte.id]);
    if (erste.pair !== karte.pair) return setOffen([erste.id, karte.id]);
    const naechste = [...paare, karte.pair];
    setPaare(naechste);
    setOffen([]);
    if (naechste.length === 6) onWin();
  }
  function zudecken() {
    const zuletzt = karten.findIndex(k => k.id === offen[1]);
    setOffen([]);
    raster.current?.querySelectorAll<HTMLButtonElement>('.memory-card')[zuletzt]?.focus();
  }
  return <>
    <div className="game-status"><span>{paare.length} von 6 Paaren</span><span>{geschafft ? '' : fehlpaar ? 'Kein Paar. Tippe weiter!' : 'Lass dir Zeit'}</span></div>
    <Progress value={paare.length / 6 * 100} aria-label="Gefundene Memory-Paare" className="journey-progress"/>
    <div ref={raster} className="memory-grid">{karten.map((karte, i) => {
      const gefunden = paare.includes(karte.pair), sichtbar = gefunden || offen.includes(karte.id);
      return <button key={karte.id} className={`memory-card ${sichtbar ? 'flipped' : ''} ${gefunden ? 'matched' : ''}`} onClick={() => tippen(karte)}
        aria-disabled={geschafft || sichtbar || undefined}
        aria-label={sichtbar ? `${karte.art}: ${karte.ansage ?? karte.name}${gefunden ? ', Paar gefunden' : ''}` : `Karte ${i + 1} aufdecken`}>
        <span className="memory-card-front" aria-hidden="true"><Compass size={30}/><small>{i + 1}</small></span>
        <span className="memory-card-back" aria-hidden="true">{sichtbar && <>
          {karte.inhalt ?? <><small>{karte.art}</small><strong>{karte.name}</strong></>}
          {gefunden && <span className="memory-haken"><Check size={14} strokeWidth={3}/></span>}
        </>}</span>
      </button>;
    })}</div>
    <div className="game-feedback" aria-live="polite">{geschafft ? <SpielGeschafft text={sieg}/> : fehlpaar ? <>
      <strong>Diese zwei passen nicht zusammen.</strong>
      <p>Merk dir beide Karten. Dann tippe eine zugedeckte Karte an.</p>
      <button className="secondary-button" onClick={zudecken}>Karten wieder zudecken</button>
    </> : <p>{hinweis}</p>}</div>
  </>;
}
