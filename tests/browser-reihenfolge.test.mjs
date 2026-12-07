// Reihenfolge der parallelen Suiten bei --jobs > 1 (tests/browser/reihenfolge.mjs): längste zuerst, Dauern aus
// zeiten-verlauf.jsonl. Eine falsche Reihenfolge macht keinen Test rot, nur jeden großen Lauf langsamer.
import assert from 'node:assert/strict';
import test from 'node:test';
import {dauernAusVerlauf, laengsteZuerst} from './browser/reihenfolge.mjs';

const lauf = (suiten, extra = {}) => JSON.stringify({stufe: 'full', browser: 'chromium', jobs: 2, ...extra, suiten});
const s = (name, sekunden, browser = 'chromium', bestanden = true) => ({name, browser, sekunden, bestanden});
const namen = liste => liste.map(suite => suite.name);

test('Dauern: jüngste bestandene Dauer je Suite, nur der gefragte Browser', () => {
  const text = [
    lauf([s('core', 700), s('animals', 400), s('kontrast', 30)]),
    'kaputte Zeile {',
    '',
    lauf([s('core', 650), s('animals', 900, 'chromium', false), s('kontrast', 99, 'firefox')]),
  ].join('\n');
  const dauern = dauernAusVerlauf(text, 'chromium');
  assert.deepEqual(Object.fromEntries(dauern), {core: 650, animals: 400, kontrast: 30});
  assert.deepEqual(Object.fromEntries(dauernAusVerlauf(text, 'firefox')), {kontrast: 99});
});

test('Dauern: Stresslauf, Tastenpause und Lauf gegen eine Adresse zählen nicht', () => {
  const text = [
    lauf([s('core', 700)]),
    lauf([s('core', 2000)], {stresslaufMs: 150}),
    lauf([s('core', 1500)], {tastenPauseMs: 300}),
    lauf([s('core', 10)], {adresse: 'https://beispiel.invalid/'}),
  ].join('\n');
  assert.deepEqual(Object.fromEntries(dauernAusVerlauf(text, 'chromium')), {core: 700});
});

test('Dauern: kein Verlauf, keine Dauern', () => {
  assert.equal(dauernAusVerlauf('', 'chromium').size, 0);
  assert.equal(dauernAusVerlauf(undefined, 'chromium').size, 0);
  assert.equal(dauernAusVerlauf('{"suiten": 5}\nnull\n[]', 'chromium').size, 0);
});

test('Reihenfolge: unbekannte zuerst in ihrer Reihenfolge, dann die längste zuerst', () => {
  const suites = ['kurz', 'neu-a', 'lang', 'mittel', 'neu-b'].map(name => ({name}));
  const dauern = new Map([['kurz', 10], ['lang', 500], ['mittel', 120]]);
  assert.deepEqual(namen(laengsteZuerst(suites, dauern)), ['neu-a', 'neu-b', 'lang', 'mittel', 'kurz']);
});

test('Reihenfolge: gleich lange behalten ihre Reihenfolge, die Liste bleibt unverändert', () => {
  const suites = ['a', 'b', 'c', 'd'].map(name => ({name}));
  const kopie = [...suites];
  const dauern = new Map([['a', 50], ['b', 80], ['c', 50], ['d', 80]]);
  assert.deepEqual(namen(laengsteZuerst(suites, dauern)), ['b', 'd', 'a', 'c']);
  assert.deepEqual(suites, kopie, 'die Eingabe bleibt wie sie war');
  assert.deepEqual(namen(laengsteZuerst(suites, new Map())), ['a', 'b', 'c', 'd'], 'ohne Dauern wie aus suites.mjs');
});
