// Stilvergleich der Seiten (scripts/stilvergleich.mjs, Bauplan Hülle W.3): Vergleich und Bericht mit festen Lesungen.
// Das Lesen im Browser prüft die Selbstprüfung im Kopf des Werkzeugs (derselbe Build gegen sich selbst: 0 Unterschiede).
import assert from 'node:assert/strict';
import test from 'node:test';
import {berichtZeilen, USE_ID, USE_ID_ERSATZ, vergleiche, wegKurz} from '../scripts/stilvergleich.mjs';

const T = '\u0001';
// Eine Lesung wie aus der Seite: Eigenschaften und je Weg die Werte in dieser Reihenfolge.
const lesung = (eigenschaften, elemente) => ({eigenschaften, elemente: Object.entries(elemente).map(([weg, werte]) => [weg, werte.join(T)])});
const E = ['border-top-left-radius', 'border-top-right-radius', 'color'];

test('Stilvergleich: gleiche Lesungen ergeben keinen Unterschied', () => {
  const a = lesung(E, {'main': ['0px', '0px', 'red'], 'main > p': ['0px', '0px', 'red']});
  assert.deepEqual(vergleiche(a, a), {elemente: 2, stil: [], nurAlt: [], nurNeu: [], anzahl: 0});
});

test('Stilvergleich: dieselbe Änderung an mehreren Elementen ist eine Gruppe mit allen Wegen', () => {
  const alt = lesung(E, {'main': ['0px', '0px', 'red'], 'main > p': ['0px', '0px', 'red'], 'main > p:2': ['0px', '0px', 'red']});
  const neu = lesung(E, {'main': ['0px', '0px', 'red'], 'main > p': ['0px', '0px', 'blue'], 'main > p:2': ['0px', '0px', 'blue']});
  const {stil, anzahl} = vergleiche(alt, neu);
  assert.deepEqual(stil, [{eigenschaften: ['color'], alt: 'red', neu: 'blue', wege: ['main > p', 'main > p:2']}]);
  assert.equal(anzahl, 1);
});

test('Stilvergleich: Langformen einer Änderung an denselben Elementen werden eine Zeile, sonst nicht', () => {
  const alt = lesung(E, {'main > a': ['14px', '14px', 'red'], 'main > b': ['14px', '14px', 'red']});
  // a: beide Ecken gleich geändert (eine Gruppe); b: nur eine Ecke, also andere Elemente (eigene Gruppe).
  const neu = lesung(E, {'main > a': ['24px', '24px', 'red'], 'main > b': ['24px', '14px', 'red']});
  assert.deepEqual(vergleiche(alt, neu).stil, [
    {eigenschaften: ['border-top-left-radius'], alt: '14px', neu: '24px', wege: ['main > a', 'main > b']},
    {eigenschaften: ['border-top-right-radius'], alt: '14px', neu: '24px', wege: ['main > a']},
  ]);
  // Gleiche Eigenschaften und Elemente, aber andere Werte: zwei Gruppen.
  const anders = lesung(E, {'main > a': ['24px', '30px', 'red'], 'main > b': ['14px', '14px', 'red']});
  assert.equal(vergleiche(alt, anders).stil.length, 2);
  const beide = lesung(E, {'main > a': ['24px', '24px', 'red'], 'main > b': ['14px', '14px', 'red']});
  assert.deepEqual(vergleiche(alt, beide).stil, [{eigenschaften: ['border-top-left-radius', 'border-top-right-radius'], alt: '14px', neu: '24px', wege: ['main > a']}]);
});

test('Stilvergleich: Elemente nur auf einer Seite zählen eigens, nicht als Stilunterschied', () => {
  const alt = lesung(E, {'main': ['0px', '0px', 'red'], 'main > p': ['0px', '0px', 'red']});
  const neu = lesung(E, {'main': ['0px', '0px', 'red'], 'main > div': ['0px', '0px', 'blue'], 'main > div::before': ['0px', '0px', 'blue']});
  assert.deepEqual(vergleiche(alt, neu), {elemente: 2, stil: [], nurAlt: ['main > p'], nurNeu: ['main > div', 'main > div::before'], anzahl: 3});
});

test('Stilvergleich: Werte werden nach dem Namen der Eigenschaft zugeordnet, nicht nach der Stelle', () => {
  const alt = lesung(['color', 'margin-top'], {'main': ['red', '4px']});
  const gleich = lesung(['margin-top', 'color'], {'main': ['4px', 'red']});
  assert.equal(vergleiche(alt, gleich).anzahl, 0);
  // Eine Eigenschaft, die eine Seite nicht kennt, ist ein Unterschied.
  const mehr = lesung(['color', 'margin-top', 'zoom'], {'main': ['red', '4px', '1']});
  assert.deepEqual(vergleiche(alt, mehr).stil, [{eigenschaften: ['zoom'], alt: '(fehlt)', neu: '1', wege: ['main']}]);
});

test('Stilvergleich: Kennungen aus useId werden gleich, eigene Kennungen nicht', () => {
  const ersetzt = wert => wert.replace(new RegExp(USE_ID.source, 'g'), USE_ID_ERSATZ);
  assert.equal(ersetzt('url("#_r_16_-light-arrow")'), ersetzt('url("#_r_1b_-light-arrow")'));
  assert.equal(ersetzt('url("#«r3»-pfeil")'), 'url("#(useId)-pfeil")');
  assert.equal(ersetzt('url("#:r3:-pfeil")'), 'url("#(useId)-pfeil")');
  assert.equal(ersetzt('url("#pfeil")'), 'url("#pfeil")');
  assert.equal(ersetzt('url("#_r_pfeil")'), 'url("#_r_pfeil")');
});

test('Stilvergleich: Bericht mit Einzahl, kurzen Wegen und Deckel', () => {
  const weg = 'main > div.learning-tabs > div.learning-panel > div.stufen-wahl > div.stufen-zeile > button.kern-knopf';
  assert.equal(wegKurz(weg), '… > div.stufen-wahl > div.stufen-zeile > button.kern-knopf');
  assert.equal(wegKurz('main > p'), 'main > p');
  const eins = {elemente: 9, stil: [{eigenschaften: ['a', 'b', 'c', 'd'], alt: '1px', neu: '2px', wege: [weg]}], nurAlt: [], nurNeu: ['main > i'], anzahl: 2};
  assert.deepEqual(berichtZeilen('Spiel', 390, eins), [
    'Spiel 390 px: 2 Unterschiede (9 Elemente)',
    '  a, b und 2 weitere: 1px → 2px an 1 Element, z. B. … > div.stufen-wahl > div.stufen-zeile > button.kern-knopf',
    '  nur neu: 1, z. B. main > i',
  ]);
  assert.equal(berichtZeilen('Start', 1440, {...eins, stil: [], nurNeu: [], anzahl: 0})[0], 'Start 1440 px: gleich (9 Elemente)');
  assert.equal(berichtZeilen('Start', 1440, {...eins, stil: [], anzahl: 1})[0], 'Start 1440 px: 1 Unterschied (9 Elemente)');
  const viele = {...eins, stil: Array.from({length: 5}, (_, i) => ({eigenschaften: ['color'], alt: String(i), neu: 'x', wege: ['main', 'main > p']})), nurNeu: []};
  const zeilen = berichtZeilen('Start', 390, viele, {hoechstens: 3});
  assert.equal(zeilen.length, 5);
  assert.equal(zeilen[1], '  color: 0 → x an 2 Elementen, z. B. main');
  assert.equal(zeilen.at(-1), '  … und 2 weitere (bericht.json)');
});
