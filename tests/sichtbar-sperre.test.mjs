// Sperrklinke für „steht es im Bild?“ (Rollwege W3, 15.12.2026). Am Handy liegt unten eine feste Leiste; wer nur gegen
// innerHeight prüft, hält einen Knopf oder Titel hinter der Leiste für sichtbar (Spielrunden 25.11.2026, heikle Karte in
// PR #159, Bericht docs/entwurf/2026-12-15-titel-handy-rollwege.md). Die Prüfung steht darum nur in app/kern/sichtbar.ts.
// Hier fällt jede andere Datei in app/, components/ oder lib/ auf, die ein Rechteck misst (getBoundingClientRect) und
// dazu die Fensterhöhe liest. Wer das braucht, nimmt sichtbarerBereich(), stehtImBild() oder fokusInsBild().
// Grenze: Erkannt wird nur, was in derselben Datei steht. Eine Höhe, die eine andere Datei liest und weitergibt, fällt nicht auf.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const WURZEL = new URL('..', import.meta.url).pathname;
const ORDNER = ['app', 'components', 'lib'];
const ERLAUBT = 'app/kern/sichtbar.ts';
export const FENSTERHOEHE = /\binnerHeight\b|documentElement\.clientHeight|visualViewport[?!]?\.height/;
export const RECHTECK = /getBoundingClientRect\s*\(/;

function* dateien(ordner) {
  for (const eintrag of fs.readdirSync(path.join(WURZEL, ordner), {withFileTypes: true})) {
    const relativ = path.posix.join(ordner, eintrag.name);
    if (eintrag.isDirectory()) yield* dateien(relativ);
    else if (/\.(ts|tsx|js|mjs)$/.test(eintrag.name)) yield relativ;
  }
}

export const misstGegenFenster = text => RECHTECK.test(text) && FENSTERHOEHE.test(text);

test('only app/kern/sichtbar.ts checks rectangles against the window height', () => {
  const funde = ORDNER.flatMap(ordner => [...dateien(ordner)])
    .filter(datei => datei !== ERLAUBT && misstGegenFenster(fs.readFileSync(path.join(WURZEL, datei), 'utf8')));
  assert.deepEqual(funde, [], 'Diese Dateien prüfen selbst, ob etwas im Bild steht. Bitte app/kern/sichtbar.ts benutzen (Leiste unten).');
});

test('the lock recognises the patterns it is meant to stop', () => {
  assert.ok(misstGegenFenster('const r=el.getBoundingClientRect();if(r.bottom>innerHeight)el.scrollIntoView();'));
  assert.ok(misstGegenFenster('const r = el.getBoundingClientRect (); const h = document.documentElement.clientHeight;'));
  assert.ok(misstGegenFenster('el.getBoundingClientRect().top < window.visualViewport?.height'));
  assert.ok(!misstGegenFenster('const r=el.getBoundingClientRect();canvas.width=r.width;'), 'measuring alone is fine');
  assert.ok(misstGegenFenster(fs.readFileSync(path.join(WURZEL, ERLAUBT), 'utf8')), 'the helper itself matches, so the lock is not blind');
});
