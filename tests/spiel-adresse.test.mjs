import assert from 'node:assert/strict';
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
