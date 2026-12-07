// Unterlagen gegen die Wirklichkeit (Werkzeug-PR A3, A5 baut darauf auf). Was hier steht, prüft feste Regeln, die
// sonst nur in Anleitungen stünden und darum durchrutschten.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { MODELLNAMEN } from '../.claude/hooks/befehl-teile.mjs';

const lesen = pfad => readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8');

// Regel (Systemvorgabe, CLAUDE.md „Ehrlichkeit“ und Abschlusszeilen): keine Modellnamen im CHANGELOG. Linkziele
// zählen nicht, weil alte Berichte so heißen (z. B. …-schlusspruefung-fable.md); der sichtbare Text zählt.
test('Unterlagen: CHANGELOG ohne Modellnamen (Linkziele ausgenommen)', () => {
  const funde = lesen('CHANGELOG.md').split('\n')
    .map((zeile, i) => [i + 1, zeile.replace(/\]\([^)\s]*\)/g, ']()')])
    .filter(([, zeile]) => MODELLNAMEN.test(zeile))
    .map(([nr, zeile]) => `Zeile ${nr}: ${zeile.trim().slice(0, 120)}`);
  assert.deepEqual(funde, [], 'Modellnamen im CHANGELOG umschreiben, z. B. „Schlussprüfung“ oder „Helfer-Modelle“');
});

// Modell und Stufe je Helfer stehen an drei Stellen: Kopfzeile der Anleitung (gilt beim Start), Tabelle in CLAUDE.md
// und Einsatzplan. Sie müssen gleich sein, sonst läuft ein Helfer anders als beschlossen (Modell-Prüfung der Helfer,
// 07.12.2026, Idee 2). Der Zusatz zum Phasenende („, Phasenende xhigh“) setzt der Aufruf mit `effort`.
const STUFEN = new Set(['low', 'medium', 'high', 'xhigh', 'max']);

function tabelle(text, kopfzeile, spalte, wo) {
  const zeilen = text.split('\n');
  const start = zeilen.findIndex(zeile => zeile.trim() === kopfzeile);
  assert.ok(start >= 0, `${wo}: Tabelle „${kopfzeile}“ fehlt`);
  const werte = new Map();
  for (const zeile of zeilen.slice(start + 2)) {
    if (!zeile.startsWith('|')) break;
    const zellen = zeile.split('|').slice(1, -1).map(zelle => zelle.trim());
    const name = zellen[0].match(/^`([a-z-]+)`$/)?.[1];
    assert.ok(name, `${wo}: Zeile ohne Helfernamen in Backticks: ${zeile.slice(0, 80)}`);
    assert.ok(!werte.has(name), `${wo}: ${name} steht zweimal`);
    werte.set(name, zellen[spalte].split(',')[0].trim());
  }
  return werte;
}

function kopf(name) {
  const text = lesen(`.claude/agents/${name}.md`);
  const block = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
  assert.ok(block, `${name}: Kopfzeilen (---) fehlen`);
  const wert = schluessel => block.match(new RegExp(`^${schluessel}: *(\\S+) *$`, 'm'))?.[1];
  return { model: wert('model'), effort: wert('effort') };
}

test('Helfer: Modell und Stufe in jeder Anleitung gleich der Tabelle in CLAUDE.md und dem Einsatzplan', () => {
  const helfer = readdirSync(new URL('../.claude/agents/', import.meta.url)).filter(datei => datei.endsWith('.md')).map(datei => datei.slice(0, -3)).sort();
  const claude = tabelle(lesen('CLAUDE.md'), '| Helfer | Aufgabe | Modell / Stufe |', 2, 'CLAUDE.md');
  const plan = tabelle(lesen('docs/helfer-einsatzplan.md'), '| Helfer | Modell / Stufe | Warum | Fängt an | Läuft wieder |', 1, 'Einsatzplan');
  assert.deepEqual([...claude.keys()].sort(), helfer, 'CLAUDE.md: Tabelle der Helfer und .claude/agents/ passen nicht zusammen');
  assert.deepEqual([...plan.keys()].sort(), helfer, 'Einsatzplan: Tabelle der Helfer und .claude/agents/ passen nicht zusammen');
  for (const name of helfer) {
    const { model, effort } = kopf(name);
    assert.ok(model && MODELLNAMEN.test(model), `${name}: Kopfzeile model fehlt oder ist kein Modell („${model}“)`);
    assert.ok(effort && STUFEN.has(effort), `${name}: Kopfzeile effort fehlt oder ist keine Stufe („${effort}“)`);
    assert.equal(claude.get(name), `${model} / ${effort}`, `${name}: Kopfzeile sagt ${model} / ${effort}, CLAUDE.md sagt ${claude.get(name)}`);
    assert.equal(plan.get(name), `${model} / ${effort}`, `${name}: Kopfzeile sagt ${model} / ${effort}, Einsatzplan sagt ${plan.get(name)}`);
  }
});
