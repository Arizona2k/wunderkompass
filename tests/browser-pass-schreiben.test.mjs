// Sperrklinke für das Umschreiben des Passes in Browser-Tests (Fehlerliste „Pass gelesen, bevor die Seite ihn schrieb“,
// Absatz „Ebenso beim Schreiben“). Kurz nach jedem Laden speichert die Seite selbst und zählt die Fassung (`revision`) hoch; schreibt ein Test
// den Pass mit der alten Fassung um, hält die Seite die Änderung für veraltet und schreibt ihren Stand darüber (später Fund in
// WebKit, PR #144). Bei laufender Seite schreibt ein Test darum nur mit `passUmschreiben` (tests/browser/harness.mjs).
// Erlaubt bleibt `localStorage.setItem(` nur
// - hinter `if (!localStorage.getItem(…))` auf derselben Zeile: der Pass wird vor dem ersten Laden vorgegeben (Init-Skript),
// - in einem Init-Skript, dessen `addInitScript(` auf derselben Zeile steht und dort der letzte Aufruf in die Seite davor ist
//   (nicht `…addInitScript(…);await p.evaluate(()=>localStorage.setItem(…))`): es läuft vor der Seite, bei jedem Laden;
//   ohne Bedingung nur in einem frischen Kontext vor dem ersten Laden, denn danach gewinnt beim Start die neuere Datenbank
//   (`app/local-progress-store.ts`, `start`). Ein Init-Skript mitten im Test mit `reload` danach erkennt die Regel nicht
//   (Code-Prüfung der Korrekturen, PR #144, K3; heute kommt es nicht vor),
// - mit einem anderen Schlüssel als Zeichenkette (nicht `erde-entdecken:…`),
// - in der Hilfe selbst.
// Grenzen: Ein Schlüssel in einer Variablen gilt immer als Pass. Andere Wege an den Speicher (IndexedDB, `storage`-Ereignis)
// erkennt die Regel nicht.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const ORDNER = new URL('./browser/', import.meta.url);
const SCHREIBEN = /localStorage\.setItem\(/g;
const NUR_WENN_LEER = /if\s*\(\s*!localStorage\.getItem\(.*\)\)\s*$/;
// Der letzte Aufruf in die Seite vor der Stelle auf derselben Zeile.
const IN_DIE_SEITE = /(addInitScript|evaluate|evaluateHandle|waitForFunction)\(/g;
const imInitSkript = davor => [...davor.matchAll(IN_DIE_SEITE)].at(-1)?.[1] === 'addInitScript';
const ANDERER_SPEICHER = /^\s*(['"])(?!erde-entdecken:)[^'"]+\1/;
const DIE_HILFE = /^\$\{schluessel\}/;

export function ungeschuetzteStellen(text, datei = '') {
  const stellen = [];
  for (const treffer of text.matchAll(SCHREIBEN)) {
    const zeilenAnfang = text.lastIndexOf('\n', treffer.index) + 1;
    const davor = text.slice(zeilenAnfang, treffer.index);
    const danach = text.slice(treffer.index + treffer[0].length);
    if (NUR_WENN_LEER.test(davor) || imInitSkript(davor) || ANDERER_SPEICHER.test(danach)) continue;
    if (datei === 'harness.mjs' && DIE_HILFE.test(danach)) continue;
    stellen.push(text.slice(0, treffer.index).split('\n').length);
  }
  return stellen;
}

test('Pass umschreiben: Browser-Tests schreiben den Pass bei laufender Seite nur mit passUmschreiben', () => {
  const meldungen = [];
  for (const datei of fs.readdirSync(ORDNER, {recursive: true}).filter(name => name.endsWith('.mjs')).sort()) {
    for (const zeile of ungeschuetzteStellen(fs.readFileSync(new URL(datei, ORDNER), 'utf8'), datei)) {
      meldungen.push(`${datei}:${zeile}: localStorage.setItem bei laufender Seite. Den Pass mit passUmschreiben (tests/browser/harness.mjs) umschreiben, vor dem ersten Laden nur hinter if (!localStorage.getItem(…)).`);
    }
  }
  assert.deepEqual(meldungen, []);
});

test('Pass umschreiben: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await page.evaluate(({key, s}) => { localStorage.setItem(key, JSON.stringify(s)); }, {key: SAVE_KEY, s});",
    "await p.evaluate(()=>{const save=JSON.parse(localStorage.getItem('erde-entdecken:save:v3'));localStorage.setItem('erde-entdecken:save:v3',JSON.stringify(save));});",
    "await page.evaluate(k => {\n  const s = JSON.parse(localStorage.getItem(k));\n  localStorage.setItem(k, JSON.stringify(s));\n}, SAVE_KEY);",
    "await page.evaluate(() => localStorage.setItem(\"erde-entdecken:forscherpass:v2\", '{}'));",
    "await c.addInitScript(()=>{window.x=1;});await p.goto(u);await p.evaluate(s=>localStorage.setItem('erde-entdecken:save:v3',JSON.stringify(s)),save);",
  ]) assert.equal(ungeschuetzteStellen(text).length, 1, text);
  for (const text of [
    "await c.addInitScript(({key,save})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(save));},{key:SAVE_KEY,save});",
    "await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});",
    "const passVorgeben = save => `if (!localStorage.getItem(${JSON.stringify(SAVE_KEY)})) localStorage.setItem(${JSON.stringify(SAVE_KEY)}, ${JSON.stringify(JSON.stringify(save))});`;",
    "await c.addInitScript(({key,save})=>localStorage.setItem(key,JSON.stringify(save)),{key:SAVE_KEY,save:pass});",
    "try { localStorage.setItem('wunderkompass-discovery-day', JSON.stringify({day: tag, id})); } catch {}",
    "await passUmschreiben(page, (s, eintrag) => { Object.assign(s.progress.gameSessions, eintrag); }, eintrag);",
  ]) assert.deepEqual(ungeschuetzteStellen(text), [], text);
  assert.deepEqual(ungeschuetzteStellen('localStorage.setItem(${schluessel}, JSON.stringify(save));', 'harness.mjs'), []);
  assert.equal(ungeschuetzteStellen('localStorage.setItem(${schluessel}, JSON.stringify(save));', 'andere.mjs').length, 1);
});
