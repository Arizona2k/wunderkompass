#!/usr/bin/env node
// Wächter für lange Prüfungen (PreToolUse, Bash). Lange Läufe gehen nur im Hintergrund und mit langer Frist:
// Im Vordergrund ist nach 10 Minuten Schluss, im Hintergrund ohne Frist nach 30 Minuten. Beides hat schon
// Prüfungen mittendrin beendet (docs/fehler-nicht-wiederholen.md).
// Lang sind: pnpm run check (rund 10 bis 25 Minuten), pnpm run test:full, pnpm run test:browser (der ganze CI-Satz),
// node tests/browser/run.mjs --suite full …, und --suite ci ohne Suitennamen. Kurz bleiben: --suite smoke,
// --suite ci mit Namen, test:browser:webkit, Unit-Tests, Build.
// Den Befehl zerlegt befehl-teile.mjs: Text in Anführungszeichen und Heredocs zählt nicht (z. B. „pnpm run check grün“
// in einer Commit-Nachricht), env, nice, timeout, bash -c und if … then werden durchschaut.
// Exit 2 hält den Aufruf an, der Grund geht an Claude. Die Prüfung steckt in `pruefen` (Tests rufen sie direkt auf).
import { anhalten, befehlLesen, DURCH, hakenStarten, SKRIPT_HINWEIS, skriptMit, skriptStelle } from './befehl-teile.mjs';

const MINDESTFRIST = 3_600_000; // 1 Stunde
const EMPFOHLEN = 7_200_000;
const LANGE_SKRIPTE = new Set(['check', 'test:full', 'test:browser']);
const PAKET_OPTIONEN_MIT_WERT = new Set(['-C', '--dir', '--filter', '-F', '--prefix', '--workspace']);
const RUNNER_OPTIONEN_MIT_WERT = new Set(['--suite', '--browser', '--jobs', '--base', '--shard']);
const SKRIPT_LANG = /\b(pnpm|npm|yarn)\b[^\n]*?\b(check|test:full|test:browser)\b(?!:)|(?:^|[\s'"[(,])node['"\s,][^\n]*\brun\.mjs\b(?![^\n]*--liste)/;

function langerAufruf(woerter) {
  const [programm] = woerter;
  if (programm === 'npx') return langerAufruf(woerter.slice(1));
  if (programm === 'pnpm' || programm === 'npm' || programm === 'yarn') {
    let i = 1;
    while (woerter[i]?.startsWith('-')) i += PAKET_OPTIONEN_MIT_WERT.has(woerter[i]) ? 2 : 1;
    let skript = woerter[i];
    if (skript === 'exec' || skript === 'dlx') return langerAufruf(woerter.slice(i + 1));
    if (skript === 'run' || skript === 'run-script') {
      i++;
      while (woerter[i]?.startsWith('-')) i++;
      skript = woerter[i];
    }
    return LANGE_SKRIPTE.has(skript) ? `pnpm run ${skript}` : '';
  }
  if (programm !== 'node') return '';
  // node --check / -c prüft nur die Schreibweise und führt nichts aus (Fehlalarm, Tier-PR 30.11.2026);
  // run.mjs --liste prüft nur Suitennamen (02.12.2026).
  if (woerter.includes('--check') || woerter.includes('-c') || woerter.includes('--liste')) return '';
  let i = 1;
  while (woerter[i]?.startsWith('-')) i++;
  if (!/(^|\/)tests\/browser\/run\.mjs$/.test(woerter[i] ?? '')) return '';
  let suite = 'ci';
  const namen = [];
  for (let j = i + 1; j < woerter.length; j++) {
    if (RUNNER_OPTIONEN_MIT_WERT.has(woerter[j])) {
      if (woerter[j] === '--suite') suite = woerter[j + 1];
      j++;
    } else if (!woerter[j].startsWith('-')) {
      namen.push(woerter[j]);
    }
  }
  if (suite === 'full') return `run.mjs --suite full${namen.length ? ' ' + namen.join(' ') : ''}`;
  if (suite === 'ci' && namen.length === 0) return 'run.mjs --suite ci (ganzer CI-Satz)';
  return '';
}

export function pruefen(eingabe) {
  const befehl = eingabe?.tool_input?.command;
  if (typeof befehl !== 'string' || !/\b(pnpm|npm|npx|yarn|node)\b/.test(befehl)) return DURCH;
  let lang;
  try {
    const { teile, skripte } = befehlLesen(befehl);
    lang = teile.map(langerAufruf).filter(Boolean);
    // Eine lange Prüfung, die ein Skript startet (subprocess.run(['pnpm', 'run', 'check']); Werkzeug-PR E, Schritt 3c),
    // gilt als lang. run.mjs zählt nur hinter node und ohne --liste; test:browser:webkit ist kurz.
    const skript = skriptMit(skripte, befehl, text => SKRIPT_LANG.test(text));
    if (skript) lang.push(`eine lange Prüfung ${skriptStelle(skript).replace(/^Im/, 'im')} (${SKRIPT_HINWEIS.replace(/\.$/, '')})`);
  } catch {
    return DURCH; // Zerlegung gescheitert: dieser Wächter schützt nur vor Abbrüchen, nicht vor Datenverlust
  }
  if (lang.length === 0) return DURCH;
  const hintergrund = eingabe.tool_input.run_in_background === true;
  const frist = Number(eingabe.tool_input.timeout) || 0;
  const was = [...new Set(lang)].join(', ');
  if (!hintergrund) {
    return anhalten(`Wächter für lange Prüfungen: ${was} dauert lange. Bitte im Hintergrund starten: run_in_background: true und timeout: ${EMPFOHLEN}. Im Vordergrund bricht der Lauf nach 10 Minuten ab. Laufende Prüfungen nie abbrechen; auf die Meldung warten.`);
  }
  if (frist < MINDESTFRIST) {
    return anhalten(`Wächter für lange Prüfungen: ${was} läuft im Hintergrund ohne lange Frist (${frist ? frist + ' ms' : 'Standard 30 Minuten'}). Bitte timeout: ${EMPFOHLEN} setzen, sonst endet der Lauf mittendrin.`);
  }
  return DURCH;
}

// Ein Absturz dieses Wächters hält nichts an: Er schützt nur vor Abbrüchen langer Läufe, nicht vor Datenverlust.
export const haken = { name: 'Wächter für lange Prüfungen', pruefen, beiFehler: 0 };
await hakenStarten(import.meta.url, haken);
