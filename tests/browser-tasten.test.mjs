// Sperrklinke für Tastendrücke in Browser-Tests (BACKLOG „Tastendruck nur auf ein ruhiges Ziel“, Fehlerliste „Tastendruck,
// während die Seite den Fokus noch verschiebt“). `focus()` und gleich danach `press(` trifft ein anderes Ziel, wenn die Seite
// den Fokus im nächsten Bild verschiebt (später Fund PR #135). Neue Stellen nehmen `tasteAuf` (tests/browser/harness.mjs).
// Die alten Stellen stehen je Datei in tests/fixtures/fokus-und-taste.json, und ihre Zahl darf nur sinken: Wer eine Stelle
// umstellt, senkt dort die Zahl; eine Datei ohne Stellen fällt aus der Liste. Gezählt wird je Datei, nicht als Summe,
// damit eine umgestellte Stelle eine neue in einer anderen Datei nicht verdeckt.
// Zwischen `focus()` und `press(` darf Leerraum, `;`, `}` (Ende eines Blocks) oder ein Kommentar stehen.
// Grenzen (Code-Prüfung B1, S2 und S3):
// - Die Liste hält je Datei nur eine Zahl fest, keine Stelle. Eine umgestellte und eine neue Stelle in derselben Datei
//   heben sich auf, und eine erhöhte Zahl in der Liste bleibt grün. Darum gilt für Prüfer: Ein Diff dieser Liste darf nur sinken.
// - Nicht erkannt: `press(` an einem Locator mit Argumenten (`page.locator('x').press(`), `el.evaluate(e=>e.focus())` mit
//   anschließendem `press(`, `focus()` mit anschließendem `keyboard.type(`, und `locator.press(…)` ohne eigenes `focus()`
//   (Playwright fokussiert dann selbst und drückt im nächsten Schritt; kommt vor allem an Eingabefeldern und Schiebereglern vor).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {tastenPauseMs} from './browser/harness.mjs';

const ORDNER = new URL('./browser/', import.meta.url);
const LISTE = new URL('./fixtures/fokus-und-taste.json', import.meta.url);
export const FOKUS_UND_TASTE = /\.focus\((?:\{[^()]*\})?\)(?:\s|;|\}|\/\/[^\n]*|\/\*[\s\S]*?\*\/)*(?:await\s+)?(?:[\w$]+(?:\(\))?\.)+press\(/g;

const stellen = text => (text.match(FOKUS_UND_TASTE) ?? []).length;

function zaehle() {
  const zahlen = {};
  for (const datei of fs.readdirSync(ORDNER, {recursive: true}).filter(name => name.endsWith('.mjs')).sort()) {
    const zahl = stellen(fs.readFileSync(new URL(datei, ORDNER), 'utf8'));
    if (zahl) zahlen[datei] = zahl;
  }
  return zahlen;
}

test('Tastendruck: je Datei so viele alte Stellen mit focus() und press( wie in der Liste, neue nehmen tasteAuf', () => {
  const gezaehlt = zaehle();
  const liste = JSON.parse(fs.readFileSync(LISTE, 'utf8'));
  const meldungen = [];
  for (const datei of new Set([...Object.keys(gezaehlt), ...Object.keys(liste)])) {
    const ist = gezaehlt[datei] ?? 0, soll = liste[datei] ?? 0;
    if (ist > soll) meldungen.push(`${datei}: ${ist} Stellen mit focus() und gleich danach press(, erlaubt ${soll}. Neue Stellen nehmen tasteAuf (tests/browser/harness.mjs).`);
    else if (ist < soll) meldungen.push(`${datei}: nur noch ${ist} Stellen, die Liste erlaubt ${soll}. Zahl in tests/fixtures/fokus-und-taste.json senken${ist ? '' : ' (Eintrag löschen)'}.`);
  }
  assert.deepEqual(meldungen, []);
  assert.deepEqual(Object.keys(liste), Object.keys(liste).sort(), 'die Liste ist nach Dateinamen sortiert');
  assert.ok(Object.values(liste).every(zahl => Number.isInteger(zahl) && zahl > 0), 'jede Zahl in der Liste ist eine ganze Zahl über 0');
});

test('Tastendruck: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await knopf.focus(); await page.keyboard.press('Enter');",
    "await control.focus();await page.keyboard.press('Enter');",
    "await knopf.focus()\n    await page.keyboard.press('Space');",
    "await el.focus({preventScroll: true}); await el.press('Enter');",
    "await page.getByRole('button').focus();\n  await page.keyboard.press('ArrowDown');",
    "if (tippen) {await knopf.focus();}await page.keyboard.press('Enter');",
    "await knopf.focus(); // gleich bestätigen\n  await page.keyboard.press('Enter');",
    "await knopf.focus(); /* bestätigen */ await page.keyboard.press('Enter');",
  ]) assert.equal(stellen(text), 1, text);
  for (const text of [
    'await tasteAuf(knopf);',
    "await knopf.focus(); await fokusNachAntwort(page); await page.keyboard.press('Enter');",
    "await knopf.click(); await page.keyboard.press('Tab');",
  ]) assert.equal(stellen(text), 0, text);
});

test('Tastenpause: nur ganze Zahlen ab 0, sonst eine klare Meldung', () => {
  assert.equal(tastenPauseMs(undefined), 0);
  assert.equal(tastenPauseMs('0'), 0);
  assert.equal(tastenPauseMs('300'), 300);
  for (const falsch of ['', ' ', '150ms', '-1', '1.5', 'abc', ' 300']) {
    assert.throws(() => tastenPauseMs(falsch), /QA_TASTEN_PAUSE_MS muss eine ganze Zahl ab 0 sein/, JSON.stringify(falsch));
  }
});
