'use client';

import {useLayoutEffect,useRef,type ReactNode} from 'react';
import {ArrowLeft,RotateCcw} from 'lucide-react';
import {SpielLaeuft,useSpielLaeuftMelden} from './kern/spiel-geschafft';

/** Shared room orientation; individual games keep their own learning surface. */
export default function GameShell({title,onExit,onNewRound,newRoundLabel='Neue Runde',boardKey,className='',children}:{title:string;onExit:()=>void;onNewRound:()=>void;newRoundLabel?:string;boardKey:string;className?:string;children:ReactNode}){
 const raum=useRef<HTMLElement>(null);
 // Ein Spiel öffnet oben, nicht mitten in der Spieleliste, für alle Spiele gleich (Spieltest Welt-Spiele, G; Spieltest PR 2,
 // Befund 1). „Neue Runde“ wechselt nur das Brett und rollt nicht.
 useLayoutEffect(()=>{raum.current?.scrollIntoView({block:'start'});},[title]);
 // Erst wenn der Raum steht, rollt die Endkarte nach einem Sieg ins Bild (app/kern/spiel-geschafft.tsx).
 const laeuft=useSpielLaeuftMelden(title);
 return <section ref={raum} className={'game-room '+className}>
  <header className="reader-toolbar game-room-header"><h1>{title}</h1><div className="game-room-actions">
   <button className="secondary-button" onClick={onExit}><ArrowLeft size={17} aria-hidden="true"/> Alle Spiele</button>
   <button className="secondary-button" onClick={onNewRound}><RotateCcw size={17} aria-hidden="true"/> {newRoundLabel}</button>
  </div></header>
  <SpielLaeuft.Provider value={laeuft}><article className="game-board" key={boardKey}>{children}</article></SpielLaeuft.Provider>
 </section>;
}
