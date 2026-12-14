'use client';

import {createContext, useContext, useEffect, useRef, type RefObject} from 'react';
import {Check, Trophy} from 'lucide-react';
import {zurRueckmeldung} from './spiel-fokus';

// Die Endkarte „Abenteuer geschafft!“ aller Spiele im Spielraum (vorher zwei gleiche Bausteine, GameWin und Finish mit
// verschiedenem Stempelsatz; Memory-PR, 14.12.2026).
// Gewinnt ein Kind im Spiel, rollt die Karte ins Bild und der Fokus geht auf ihre Überschrift: Im Memory lag sie am
// Handy unter dem Feld und hinter der unteren Leiste, das Kind sah vom Sieg nichts (Spieltest zu 3a, F9).
// Beim Öffnen eines schon gewonnenen Spiels (Neuladen, Fortsetzen) rollt nichts: GameShell öffnet oben. Dazu meldet
// GameShell über `SpielLaeuft`, dass der Raum schon steht. Effekte laufen von innen nach außen, beim ersten Zeigen
// sieht die Karte darum noch `false`; ebenso nach einem Wechsel des Spiels, weil GameShell den Wert dann erst
// zurücksetzt (Aufräumen vor allen neuen Effekten). Ohne GameShell (kein Spielraum) rollt nichts.
// Den weißen Kasten gibt `.game-win` selbst (app/globals.css); steht die Karte im Kasten `.game-feedback` (Memory,
// „Bring’s in die Reihenfolge“), fällt ihr eigener weg. Vorher stand sie dort im Kasten, sonst ohne (Design-Prüfung D1).
export const SpielLaeuft = createContext<RefObject<boolean> | null>(null);

export function useSpielLaeuftMelden(schluessel: string) {
  const laeuft = useRef(false);
  useEffect(() => {
    laeuft.current = true;
    return () => { laeuft.current = false; };
  }, [schluessel]);
  return laeuft;
}

export function SpielGeschafft({text}: {text: string}) {
  const laeuft = useContext(SpielLaeuft);
  const kasten = useRef<HTMLDivElement>(null), titel = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (laeuft?.current) zurRueckmeldung(kasten, titel);
  }, [laeuft]);
  return <div ref={kasten} className="game-win" role="status">
    <Trophy size={42} aria-hidden="true"/>
    <h3 ref={titel} tabIndex={-1}>Abenteuer geschafft!</h3>
    <p>{text}</p>
    <span><Check size={17} aria-hidden="true"/> Dein Stempel ist im Entdeckerpass.</span>
  </div>;
}
