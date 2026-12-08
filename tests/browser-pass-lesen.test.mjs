// Sperrklinke für das Lesen des Passes in Browser-Tests (Fehlerliste „Pass gelesen, bevor die Seite ihn schrieb“, dreimal;
// Regel 6 im Kopf von tests/browser/harness.mjs). Nach einer sichtbaren Änderung schreibt die Seite den Pass erst in einem Effekt
// (app/saved-games.tsx); wer gleich einmal liest, sieht den alten Stand. Neue Stellen lesen den Pass mit `passWarten`
// (tests/browser/harness.mjs): Sie nennen den erwarteten Stand, und ein Fehlschlag zeigt, was im Pass steht.
// Die alten Stellen stehen je Datei in tests/fixtures/pass-lesen.json, und ihre Zahl darf nur sinken (wie bei
// tests/browser-tasten.test.mjs, dort auch die Grenze einer Zählung je Datei: Ein Diff dieser Liste darf nur sinken).
// Gezählt wird jedes `localStorage.getItem(`, auch in eigenen Warte-Schleifen, außer
// - in Kommentarzeilen,
// - direkt hinter `if (!` (der Pass wird vor dem ersten Laden vorgegeben, tests/browser-pass-schreiben.test.mjs),
// - mit einem anderen Schlüssel als Zeichenkette (nicht `erde-entdecken:…`),
// - in tests/browser/harness.mjs (die Hilfen selbst).
// Grenzen: Lesen über IndexedDB, `localStorage[…]`, `localStorage.key(` oder `Object.entries(localStorage)` erkennt die Regel
// nicht; ein Schlüssel in einer Variablen gilt immer als Pass.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const ORDNER = new URL('./browser/', import.meta.url);
const LISTE = new URL('./fixtures/pass-lesen.json', import.meta.url);
const LESEN = /localStorage\.getItem\(/g;
const KOMMENTAR = /^\s*\/\//;
const NUR_WENN_LEER = /if\s*\(\s*!\s*$/;
const ANDERER_SPEICHER = /^\s*(['"`])(?!erde-entdecken:)[^'"`$]+\1/;

export function lesestellen(text) {
  const stellen = [];
  for (const treffer of text.matchAll(LESEN)) {
    const zeilenAnfang = text.lastIndexOf('\n', treffer.index) + 1;
    const davor = text.slice(zeilenAnfang, treffer.index);
    const danach = text.slice(treffer.index + treffer[0].length);
    if (KOMMENTAR.test(davor) || NUR_WENN_LEER.test(davor) || ANDERER_SPEICHER.test(danach)) continue;
    stellen.push(text.slice(0, treffer.index).split('\n').length);
  }
  return stellen;
}

function zaehle() {
  const zahlen = {};
  for (const datei of fs.readdirSync(ORDNER, {recursive: true}).filter(name => name.endsWith('.mjs') && name !== 'harness.mjs').sort()) {
    const zahl = lesestellen(fs.readFileSync(new URL(datei, ORDNER), 'utf8')).length;
    if (zahl) zahlen[datei] = zahl;
  }
  return zahlen;
}

test('Pass lesen: je Datei so viele alte Lesestellen wie in der Liste, neue nehmen passWarten', () => {
  const gezaehlt = zaehle();
  const liste = JSON.parse(fs.readFileSync(LISTE, 'utf8'));
  const meldungen = [];
  for (const datei of new Set([...Object.keys(gezaehlt), ...Object.keys(liste)])) {
    const ist = gezaehlt[datei] ?? 0, soll = liste[datei] ?? 0;
    if (ist > soll) meldungen.push(`${datei}: ${ist} Stellen lesen den Pass mit localStorage.getItem, erlaubt ${soll}. Neue Stellen nehmen passWarten mit dem erwarteten Stand (tests/browser/harness.mjs, Regel 6).`);
    else if (ist < soll) meldungen.push(`${datei}: nur noch ${ist} Stellen, die Liste erlaubt ${soll}. Zahl in tests/fixtures/pass-lesen.json senken${ist ? '' : ' (Eintrag löschen)'}.`);
  }
  assert.deepEqual(meldungen, []);
  assert.deepEqual(Object.keys(liste), Object.keys(liste).sort(), 'die Liste ist nach Dateinamen sortiert');
  assert.ok(Object.values(liste).every(zahl => Number.isInteger(zahl) && zahl > 0), 'jede Zahl in der Liste ist eine ganze Zahl über 0');
});

test('Pass lesen: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "const s = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), SAVE_KEY);",
    "await p.waitForFunction(()=>JSON.parse(localStorage.getItem('erde-entdecken:save:v3')).progress.favorites.length===2);",
    "await page.waitForFunction(({key}) => {\n  const s = JSON.parse(localStorage.getItem(key)).progress.gameSessions.x;\n  return s?.index === 1;\n}, {key: SAVE_KEY});",
    "const state=p=>p.evaluate(()=>JSON.parse(localStorage.getItem(\"erde-entdecken:save:v3\")));",
    "await page.evaluate(k => localStorage.getItem(`${k}`), SAVE_KEY);",
    "await c.addInitScript(({key})=>{const alt=localStorage.getItem(key);window.alt=alt;},{key:SAVE_KEY});",
  ]) assert.equal(lesestellen(text).length, 1, text);
  for (const text of [
    "// Früher: JSON.parse(localStorage.getItem(SAVE_KEY))",
    "  // localStorage.getItem(k) liest den Pass",
    "await c.addInitScript(({key,save})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(save));},{key:SAVE_KEY,save});",
    "await context.addInitScript(({key, save}) => { if (! localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});",
    "await page.evaluate(() => localStorage.getItem('wunderkompass-discovery-day'));",
    "await page.evaluate(() => localStorage.getItem(\"earth-explorer:theme\"));",
    "const runde = await passWarten(page, (s, spiel) => s.progress.gameSessions[spiel]?.index === 1 && s.progress.gameSessions[spiel], ESSEN);",
  ]) assert.deepEqual(lesestellen(text), [], text);
});
