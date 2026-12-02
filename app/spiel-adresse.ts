// Eigene Adresse fürs offene Spiel (Umbau-Schritt 3, Spieltest Fleisch-Paket 2, W2): „#games/<familie>/<id>“,
// zum Beispiel `#games/world/food`. So führt die Zurück-Geste im Spiel zum Spielplatz statt aus dem Bereich, und
// Neuladen zeigt dasselbe Spiel mit seinem Stand. Die Adresse ist ein Link wie „#world/…“: nie umbenennen.
// Der Linkwächter (tests/linkwaechter.test.mjs) prüft Spiel-Adressen mit leseSpielAdresse.
// Nur Spiele im Spielraum haben eine: Das Quiz hat `#quiz`, die Weltkugel-Jagd läuft auf dem Globus.
import {PLAYGROUND_GAMES, type GameFamily, type PlaygroundGame} from './playground-catalog';

const IM_SPIELRAUM = PLAYGROUND_GAMES.filter(g => !(g.family === 'classic' && (g.id === 'quiz' || g.id === 'hunt')));

// Findet das Spiel zu Familie und ID; die ID darf die Speicher-ID sein (`world:food`, gameSaveId).
export function spielImRaum(familie: string, id: string): PlaygroundGame | null {
  const rein = familie === 'world' ? id.replace(/^world:/, '') : id;
  return IM_SPIELRAUM.find(g => g.family === familie && g.id === rein) ?? null;
}

export function spielAdresse(spiel: Pick<PlaygroundGame, 'family' | 'id'>): string {
  return 'games/' + spiel.family + '/' + spiel.id;
}

// Liest eine Spiel-Adresse (ohne `#`). Gibt null bei allem, was keine gültige Spiel-Adresse ist.
export function leseSpielAdresse(pfad: string): PlaygroundGame | null {
  const teile = /^games\/(classic|extra|world)\/([a-z0-9-]+)$/.exec(pfad);
  return teile ? spielImRaum(teile[1] as GameFamily, teile[2]) : null;
}
