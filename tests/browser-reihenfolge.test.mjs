// Reihenfolge der parallelen Suiten bei --jobs > 1 (tests/browser/reihenfolge.mjs): längste zuerst, Dauern aus
// zeiten-verlauf.jsonl, sonst aus ERSATZ. Eine falsche Reihenfolge macht keinen Test rot, nur jeden großen Lauf langsamer.
import assert from 'node:assert/strict';
import test from 'node:test';
import {SUITES} from './browser/suites.mjs';
import {dauernAusVerlauf, ERSATZ, laengsteZuerst, mitErsatz, ordne, UNBEKANNT_S} from './browser/reihenfolge.mjs';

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

test('Reihenfolge: längste zuerst, eine Suite ohne Dauer zählt als UNBEKANNT_S', () => {
  const suites = ['kurz', 'neu-a', 'lang', 'mittel', 'neu-b'].map(name => ({name}));
  const dauern = new Map([['kurz', 10], ['lang', UNBEKANNT_S + 1], ['mittel', UNBEKANNT_S - 1]]);
  assert.deepEqual(namen(laengsteZuerst(suites, dauern)), ['lang', 'neu-a', 'neu-b', 'mittel', 'kurz']);
});

test('Ersatz: der Verlauf geht vor, fehlende lange Suiten kommen aus CI-Lauf 262', () => {
  const dauern = mitErsatz(new Map([['core', 300], ['kontrast', 30]]), 'chromium');
  assert.equal(dauern.get('core'), 300, 'gemessene Dauer statt Ersatz');
  assert.equal(dauern.get('journeys'), ERSATZ.chromium.journeys);
  assert.equal(dauern.get('kontrast'), 30);
  assert.deepEqual(Object.fromEntries(mitErsatz(new Map([['a', 1]]), 'unbekannt')), {a: 1}, 'ohne Ersatz nur der Verlauf');
});

test('Ersatz: jeder Name ist eine Suite der Vollprüfung, die in diesem Browser parallel läuft', () => {
  for (const [engine, dauern] of Object.entries(ERSATZ)) {
    for (const name of Object.keys(dauern)) {
      const suite = SUITES.find(suite => suite.name === name);
      assert.ok(suite, `${engine}: ${name} gibt es nicht (umbenannt?)`);
      assert.ok(!suite.solo, `${engine}: ${name} läuft allein, ihre Dauer ändert die Reihenfolge nicht`);
      assert.ok(engine === 'chromium' || !suite.chromiumOnly, `${engine}: ${name} läuft nur in Chromium`);
    }
  }
});

test('Ordnen: im frischen Container startet die längste Suite der Vollprüfung zuerst, der CI-Satz bleibt', () => {
  const voll = ['smoke', 'kontrast', 'neu', 'core', 'journeys'].map(name => ({name}));
  const {liste, dauern} = ordne(voll, '', 'chromium');
  assert.deepEqual(namen(liste), ['journeys', 'core', 'smoke', 'kontrast', 'neu']);
  assert.ok(dauern.has('journeys'));
  const ci = ['smoke', 'kontrast'].map(name => ({name}));
  const ohne = ordne(ci, '', 'chromium');
  assert.equal(ohne.dauern, null, 'keine Dauer bekannt');
  assert.equal(ohne.liste, ci, 'Reihenfolge aus suites.mjs');
  const gemessen = ordne(voll, lauf([s('core', 2500)]), 'chromium');
  assert.deepEqual(namen(gemessen.liste), ['core', 'journeys', 'smoke', 'kontrast', 'neu'], 'gemessene Dauer geht vor');
  assert.ok(gemessen.ausVerlauf.has('core') && !gemessen.ausVerlauf.has('journeys'));
});

test('Reihenfolge: gleich lange behalten ihre Reihenfolge, die Liste bleibt unverändert', () => {
  const suites = ['a', 'b', 'c', 'd'].map(name => ({name}));
  const kopie = [...suites];
  const dauern = new Map([['a', 50], ['b', 80], ['c', 50], ['d', 80]]);
  assert.deepEqual(namen(laengsteZuerst(suites, dauern)), ['b', 'd', 'a', 'c']);
  assert.deepEqual(suites, kopie, 'die Eingabe bleibt wie sie war');
  assert.deepEqual(namen(laengsteZuerst(suites, new Map())), ['a', 'b', 'c', 'd'], 'ohne Dauern wie aus suites.mjs');
});
