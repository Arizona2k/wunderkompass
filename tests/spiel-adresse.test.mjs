import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {PLAYGROUND_GAMES, gameSaveId} from '../app/playground-catalog.ts';
import {leseSpielAdresse, spielAdresse, spielImRaum} from '../app/spiel-adresse.ts';

// Eigene Adresse fürs offene Spiel (W2): `#games/<familie>/<id>` ist ein Link wie `#world/...` und wird nie umbenannt.
test('Jedes Spiel im Spielraum hat eine Adresse, die zum selben Spiel zurückführt', () => {
  const imRaum = PLAYGROUND_GAMES.filter(g => !(g.family === 'classic' && ['quiz', 'hunt'].includes(g.id)));
  assert.equal(imRaum.length, PLAYGROUND_GAMES.length - 2);
  for (const g of imRaum) {
    const adresse = spielAdresse(g);
    assert.equal(adresse, `games/${g.family}/${g.id}`);
    assert.equal(leseSpielAdresse(adresse)?.key, g.key, adresse);
    // Auch mit der Speicher-ID (`world:food`) aus dem Pass findet sich dasselbe Spiel.
    assert.equal(spielImRaum(g.family, gameSaveId(g))?.key, g.key, g.key);
  }
  // Feste Beispiele: Diese Adressen kennen Kinder und Eltern aus dem Verlauf; sie dürfen sich nie ändern.
  assert.equal(leseSpielAdresse('games/world/food')?.key, 'world:food');
  assert.equal(leseSpielAdresse('games/extra/flags')?.key, 'extra:flags');
  assert.equal(leseSpielAdresse('games/classic/memory')?.key, 'classic:memory');
  // Gleiche IDs in zwei Familien bleiben getrennt.
  assert.equal(leseSpielAdresse('games/world/animal-detective')?.key, 'world:animal-detective');
  assert.equal(leseSpielAdresse('games/extra/animal-detective')?.key, 'extra:animal-detective');
});

test('Keine Spiel-Adresse: Quiz, Jagd, Unbekanntes und Kaputtes', () => {
  for (const pfad of ['games', 'games/', 'games/world', 'games/world/', 'games/classic/quiz', 'games/classic/hunt', 'games/world/gibtsnicht',
    'games/sport/food', 'games/world/food/mehr', 'games/World/food', 'games/world/world:food', 'world/topic/animal-lion', 'quiz']) {
    assert.equal(leseSpielAdresse(pfad), null, pfad);
  }
  assert.equal(spielImRaum('world', 'quiz'), null);
  assert.equal(spielImRaum('classic', 'quiz'), null);
  assert.equal(spielImRaum('classic', 'journey:water'), null);
});

// Jede Adresse führt in ein Spiel, das seine Familie wirklich öffnet (Code-Prüfung Spiel-Adresse, S4): Stünde ein Spiel im
// Katalog, aber nicht in der Liste seiner Familie, zeigte die Adresse eine leere Spielfläche ohne „Alle Spiele“.
// Die Listen stehen in TSX-Dateien mit Bildern und Symbolen; der Test liest darum nur die IDs aus dem Quelltext.
test('Jede Spiel-Adresse öffnet ein Spiel, das seine Familie kennt, und jedes Spiel der Familien hat eine Adresse', () => {
  const quelle = datei => fs.readFileSync(new URL('../app/' + datei, import.meta.url), 'utf8');
  const block = (text, anfang) => text.slice(text.indexOf(anfang), text.indexOf('];', text.indexOf(anfang)));
  const familien = {
    world: [...block(quelle('world-games.tsx'), 'export const WORLD_GAMES=[').matchAll(/\{id:'([^']+)'/g)].map(m => m[1]),
    extra: [...block(quelle('advanced-games.tsx'), 'export const EXTRA_GAMES=[').matchAll(/\{id:"([^"]+)"/g)].map(m => m[1]),
    classic: JSON.parse(/resume&&(\[[^\]]+\])\.includes\(resume\.id\)/.exec(quelle('learning-games.tsx'))[1]),
  };
  assert.ok(familien.world.length >= 9 && familien.extra.length >= 14 && familien.classic.length === 4, JSON.stringify(familien));
  const imRaum = PLAYGROUND_GAMES.filter(g => leseSpielAdresse(spielAdresse(g)));
  for (const g of imRaum) assert.ok(familien[g.family].includes(g.id), `${g.key}: die Familie öffnet das Spiel nicht`);
  for (const [familie, ids] of Object.entries(familien)) {
    for (const id of ids) assert.ok(imRaum.some(g => g.family === familie && g.id === id), `${familie}:${id} hat keine Adresse`);
  }
});
