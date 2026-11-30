"use client";
// Vorschläge statt Automatik (Teilschritt 3, E8): ein kleiner Hinweis in der Rückmeldung, kein Fenster.
// Die Folge der ersten Antworten lebt nur, solange die Seite offen ist (Modul-Variable), nie im Pass.
// Höchstens ein Vorschlag je Runde (Karte); die Seite stellt nie selbst um.
// Karten und Spiele haben je eine eigene Folge. Karten zählen über mehrere Karten, Spiele je Runde (folgeFuerRunde).
import {useCallback, useState} from 'react';
import {folgeFuerRunde, leereFolge, nachAntwort, STUFEN_NAME, vorschlagPasst, type Folge, type Stufe, type StufenVorschlag} from './stufe';

const folgen: Record<'karte' | 'spiel', Folge> = {karte: leereFolge(), spiel: leereFolge()};

function useVorschlag(art: 'karte' | 'spiel', runde: string, stufe: Stufe, erlaubt?: (ziel: Stufe) => boolean) {
  const [vorschlag, setVorschlag] = useState<StufenVorschlag | null>(null);
  // Jede Antwort melden; nur die erste je Frage und nur Fragen der gemessenen Stufe zählen (mitErsterAntwort).
  const merke = useCallback((frage: string, richtig: boolean, frageStufe: Stufe) => {
    const bisher = art === 'spiel' ? folgeFuerRunde(folgen.spiel, runde) : folgen.karte;
    const neu = nachAntwort(bisher, frage, richtig, stufe, frageStufe, runde, erlaubt);
    folgen[art] = neu.folge;
    if (neu.vorschlag) setVorschlag(neu.vorschlag);
  }, [art, runde, stufe, erlaubt]);
  const schliessen = useCallback(() => setVorschlag(null), []);
  return {vorschlag, merke, schliessen};
}

// Karte: `stufe` ist die gewählte Stufe, `runde` die Karten-ID.
export const useStufenVorschlag = (runde: string, stufe: Stufe) => useVorschlag('karte', runde, stufe);

// Spiele: `stufe` ist die Stufe, die die Runde wirklich spielt; `runde` nennt Spiel und Aufgaben der Runde.
// `erlaubt`: nur Vorschläge zu diesen Zielen zeigen (Spiele, in denen Experte noch Profi spielt).
export const useSpielVorschlag = (runde: string, stufe: Stufe, erlaubt: (ziel: Stufe) => boolean) => useVorschlag('spiel', runde, stufe, erlaubt);

export function StufenVorschlagHinweis({vorschlag, richtig, onJa, onNein}: {vorschlag: StufenVorschlag; richtig: boolean; onJa: () => void; onNein: () => void}) {
  if (!vorschlagPasst(vorschlag, richtig)) return null;
  // Kein eigenes role="status": Der Hinweis steht in der Rückmeldung, und die meldet sich schon selbst an.
  return <div className="stufen-vorschlag">
    <p>{vorschlag.text}</p>
    <div className="stufen-vorschlag-knoepfe">
      <button type="button" className="kern-knopf stufen-vorschlag-ja" onClick={onJa}>{vorschlag.richtung === 'schwerer' ? `Ja, ${STUFEN_NAME[vorschlag.ziel]} probieren` : 'Ja, leichter spielen'}</button>
      <button type="button" className="kern-knopf" onClick={onNein}>Nein, ich bleibe</button>
    </div>
  </div>;
}
