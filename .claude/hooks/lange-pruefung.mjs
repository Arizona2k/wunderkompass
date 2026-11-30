#!/usr/bin/env node
// Wächter für lange Prüfungen (PreToolUse, Bash). Lange Läufe gehen nur im Hintergrund und mit langer Frist:
// Im Vordergrund ist nach 10 Minuten Schluss, im Hintergrund ohne Frist nach 30 Minuten. Beides hat schon
// Prüfungen mittendrin beendet (docs/fehler-nicht-wiederholen.md).
// Lang sind: pnpm run check (rund 10 bis 25 Minuten), pnpm run test:full, pnpm run test:browser (der ganze CI-Satz),
// node tests/browser/run.mjs --suite full …, und --suite ci ohne Suitennamen. Kurz bleiben: --suite smoke,
// --suite ci mit Namen, test:browser:webkit, Unit-Tests, Build.
// Exit 2 hält den Aufruf an, der Grund geht an Claude.
import { readFileSync } from 'node:fs';

const MINDESTFRIST = 3_600_000; // 1 Stunde
const EMPFOHLEN = 7_200_000;

let eingabe;
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const befehl = eingabe?.tool_input?.command;
if (typeof befehl !== 'string' || !/\b(pnpm|npm|node)\b/.test(befehl)) process.exit(0);

// Teile des Befehls einzeln ansehen. Vorn stehende Hilfen wie `cd x`, `{`, `(`, `time`, `nohup`, `timeout 600`,
// `export X=y` und Variablen (`QA_DIST=x node …`) werden übersprungen, damit nur echte Aufrufe zählen und nicht
// etwa ein `grep "suite full" CLAUDE.md`.
function langerAufruf(teil) {
  let rest = teil.trim().replace(/^[({\s]+/, '');
  for (;;) {
    const vorher = rest;
    rest = rest.replace(/^(time|nohup|exec)\s+/, '').replace(/^timeout\s+\S+\s+/, '').replace(/^[A-Za-z_][A-Za-z0-9_]*=\S*\s+/, '');
    if (rest === vorher) break;
  }
  const skript = rest.match(/^(?:pnpm|npm)\s+(?:run\s+)?([\w:-]+)/);
  if (skript) {
    if (['check', 'test:full', 'test:browser'].includes(skript[1])) return `pnpm run ${skript[1]}`;
    return '';
  }
  const runner = rest.match(/^node\s+(?:\S*\/)?tests\/browser\/run\.mjs\b(.*)$/);
  if (!runner) return '';
  const woerter = runner[1].trim().split(/\s+/).filter(Boolean);
  let suite = 'ci';
  const namen = [];
  for (let i = 0; i < woerter.length; i++) {
    const wort = woerter[i];
    if (['--suite', '--browser', '--jobs', '--base', '--shard'].includes(wort)) {
      if (wort === '--suite') suite = woerter[i + 1];
      i++;
    } else if (/^[>|&<]|^\d?>/.test(wort)) {
      break; // Umleitung: danach kommen keine Suitennamen mehr
    } else if (!wort.startsWith('-')) {
      namen.push(wort);
    }
  }
  if (suite === 'full') return `run.mjs --suite full${namen.length ? ' ' + namen.join(' ') : ''}`;
  if (suite === 'ci' && namen.length === 0) return 'run.mjs --suite ci (ganzer CI-Satz)';
  return '';
}

const lang = befehl.split(/&&|\|\||;|\||\n/).map(langerAufruf).filter(Boolean);
if (lang.length === 0) process.exit(0);

const hintergrund = eingabe.tool_input.run_in_background === true;
const frist = Number(eingabe.tool_input.timeout) || 0;
const was = [...new Set(lang)].join(', ');
if (!hintergrund) {
  process.stderr.write(`Wächter für lange Prüfungen: ${was} dauert lange. Bitte im Hintergrund starten: run_in_background: true und timeout: ${EMPFOHLEN}. Im Vordergrund bricht der Lauf nach 10 Minuten ab. Laufende Prüfungen nie abbrechen; auf die Meldung warten.\n`);
  process.exit(2);
}
if (frist < MINDESTFRIST) {
  process.stderr.write(`Wächter für lange Prüfungen: ${was} läuft im Hintergrund ohne lange Frist (${frist ? frist + ' ms' : 'Standard 30 Minuten'}). Bitte timeout: ${EMPFOHLEN} setzen, sonst endet der Lauf mittendrin.\n`);
  process.exit(2);
}
process.exit(0);
