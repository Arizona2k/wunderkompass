#!/usr/bin/env node
// Wächter für lange Prüfungen (PreToolUse, Bash). Lange Läufe gehen nur im Hintergrund und mit langer Frist:
// Im Vordergrund ist nach 10 Minuten Schluss, im Hintergrund ohne Frist nach 30 Minuten. Beides hat schon
// Prüfungen mittendrin beendet (docs/fehler-nicht-wiederholen.md).
// Lang sind: pnpm run check (rund 10 bis 25 Minuten), pnpm run test:full, pnpm run test:browser (der ganze CI-Satz),
// node tests/browser/run.mjs --suite full …, und --suite ci ohne Suitennamen. Kurz bleiben: --suite smoke,
// --suite ci mit Namen, test:browser:webkit, Unit-Tests, Build. Gleich zählen corepack pnpm …, node --run check und
// node run.mjs nach cd tests/browser (Werkzeug-PR E, Schritt 3e), bun und bunx wie pnpm und npx.
// Den Befehl zerlegt befehl-teile.mjs: Text in Anführungszeichen und Heredocs zählt nicht (z. B. „pnpm run check grün“
// in einer Commit-Nachricht), env, nice, timeout, bash -c und if … then werden durchschaut. Ausnahme: Steht ein Programm
// erst zur Laufzeit fest ($(…), "$EDITOR"), zählt eine lange Prüfung irgendwo im Befehl, auch in Anführungszeichen
// (Schlussprüfung E, K5; der Rest steht im BACKLOG).
// Exit 2 hält den Aufruf an, der Grund geht an Claude. Die Prüfung steckt in `pruefen` (Tests rufen sie direkt auf).
import { anhalten, befehlLesen, DURCH, hakenStarten, SKRIPT_HINWEIS, skriptMit, skriptStelle, suchText } from './befehl-teile.mjs';

const MINDESTFRIST = 3_600_000; // 1 Stunde
const EMPFOHLEN = 7_200_000;
const LANGE_SKRIPTE = new Set(['check', 'test:full', 'test:browser']);
// Schalter von pnpm, npm, yarn und bun mit Wert im nächsten Wort (pnpm --reporter ndjson run check; Code-Prüfung E,
// Paket A, S2). -w heißt bei npm --workspace (mit Wert), bei pnpm --workspace-root (ohne): beide Lesarten zählen.
const PAKET_OPTIONEN_MIT_WERT = new Set(['-C', '--dir', '--filter', '-F', '--prefix', '--workspace', '--loglevel', '--reporter', '--cwd', '-w']);
const PAKET_OPTIONEN_OHNE_W = new Set([...PAKET_OPTIONEN_MIT_WERT].filter(schalter => schalter !== '-w'));
const RUNNER_OPTIONEN_MIT_WERT = new Set(['--suite', '--browser', '--jobs', '--base', '--shard']);
// Schalter von npx, pnpm exec und dlx mit Wert im nächsten Wort (npx -p playwright node …).
const AUSFUEHREN_OPTIONEN_MIT_WERT = new Set([...PAKET_OPTIONEN_MIT_WERT, '-p', '--package']);
// Node-Schalter mit Wert im nächsten Wort (node --import ./x.mjs tests/browser/run.mjs …). Ein unbekannter Schalter
// darf auch einen Wert haben: Steht dahinter nicht run.mjs, zählt erst das Wort danach als Skript.
const NODE_OPTIONEN_MIT_WERT = new Set(['-r', '--require', '--import', '--loader', '--experimental-loader', '--env-file',
  '--env-file-if-exists', '--input-type', '-C', '--conditions', '--title', '--inspect-port', '--watch-path',
  '--disable-warning', '--redirect-warnings', '--experimental-config-file', '--localstorage-file']);
// Mit -e oder -p führt node Code aus, die Wörter danach sind nur Werte für ihn (den Code prüft die Skript-Suche).
const NODE_CODE = /^(-e|-p|--eval|--print)(=|$)/;
// Der Browser-Runner, auch nach cd tests/browser als run.mjs (es gibt nur diese run.mjs im Repository).
const RUNNER = /(^|\/)run\.mjs$/;
const SKRIPT_LANG = new RegExp([
  /\b(pnpm|npm|yarn|bun)\b[^\n]*?\b(check|test:full|test:browser)\b(?!:)/.source,
  /(?:^|[\s'"[(,])node['"\s,][^\n]*\brun\.mjs\b(?![^\n]*--liste)/.source,
  /(?:^|[\s'"[(,])node['"\s,][^\n]*?--run(?:=|['"\s,]+)(?:check|test:full|test:browser)\b(?!:)/.source,
].join('|'));

// Erstes Wort ab i, das kein Schalter ist (Schalter aus mitWert nehmen das Wort danach mit).
function nachSchaltern(woerter, i, mitWert) {
  while (woerter[i]?.startsWith('-')) i += mitWert.has(woerter[i]) ? 2 : 1;
  return i;
}

// pnpm [schalter] [run] <skript>: das Skript, wenn es lang ist, sonst ''.
function paketSkript(woerter, mitWert) {
  let i = nachSchaltern(woerter, 1, mitWert);
  let skript = woerter[i];
  if (skript === 'exec' || skript === 'dlx' || skript === 'x') {
    return langerAufruf(woerter.slice(nachSchaltern(woerter, i + 1, AUSFUEHREN_OPTIONEN_MIT_WERT)));
  }
  if (skript === 'run' || skript === 'run-script') {
    i = nachSchaltern(woerter, i + 1, mitWert);
    skript = woerter[i];
  }
  return LANGE_SKRIPTE.has(skript) ? `pnpm run ${skript}` : '';
}

function langerAufruf(woerter) {
  const programm = woerter[0]?.replace(/@[^/]*$/, ''); // corepack pnpm@11.25.0 run check
  if (programm === 'corepack') return langerAufruf(woerter.slice(1));
  if (programm === 'npx' || programm === 'pnpx' || programm === 'bunx') return langerAufruf(woerter.slice(nachSchaltern(woerter, 1, AUSFUEHREN_OPTIONEN_MIT_WERT)));
  if (programm === 'pnpm' || programm === 'npm' || programm === 'yarn' || programm === 'bun') {
    return paketSkript(woerter, PAKET_OPTIONEN_MIT_WERT) || paketSkript(woerter, PAKET_OPTIONEN_OHNE_W);
  }
  if (programm !== 'node') return '';
  // node --check / -c prüft nur die Schreibweise und führt nichts aus (Fehlalarm, Tier-PR 30.11.2026);
  // run.mjs --liste prüft nur Suitennamen (02.12.2026).
  if (woerter.includes('--check') || woerter.includes('-c') || woerter.includes('--liste')) return '';
  const i = runnerStelle(woerter);
  if (typeof i === 'string') return i;
  if (i < 0) return '';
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

// Wo in einem node-Aufruf der Browser-Runner steht (-1: nicht da). node --run <skript> startet ein Paketskript;
// ist es lang, kommt gleich die Beschreibung zurück.
function runnerStelle(woerter) {
  let vielleichtWert = false; // ein unbekannter Schalter davor kann einen Wert haben
  for (let i = 1; i < woerter.length; i++) {
    const w = woerter[i];
    if (w === '--') return RUNNER.test(woerter[i + 1] ?? '') ? i + 1 : -1;
    if (NODE_CODE.test(w)) return -1;
    const paketSkript = w === '--run' ? woerter[i + 1] : w.startsWith('--run=') ? w.slice(6) : undefined;
    if (paketSkript !== undefined) return LANGE_SKRIPTE.has(paketSkript) ? `node --run ${paketSkript}` : -1;
    if (w.startsWith('-')) {
      const mitWert = NODE_OPTIONEN_MIT_WERT.has(w);
      if (mitWert) i++;
      vielleichtWert = !mitWert && !w.includes('=');
      continue;
    }
    if (RUNNER.test(w)) return i;
    if (!vielleichtWert) return -1;
    vielleichtWert = false;
  }
  return -1;
}

export function pruefen(eingabe) {
  const befehl = eingabe?.tool_input?.command;
  if (typeof befehl !== 'string' || !/\b(pnpm|npm|npx|yarn|node|bunx?)\b/.test(suchText(befehl))) return DURCH;
  let lang;
  try {
    const { teile, skripte } = befehlLesen(befehl);
    lang = teile.map(langerAufruf).filter(Boolean);
    // Das Programm steht erst zur Laufzeit fest ($(echo 'pnpm run check'), $(echo pnpm) run check), und im Befehl steht
    // eine lange Prüfung: dann gilt der Aufruf als lang, wie bei den anderen Wächtern (Code-Prüfung E, Paket A, S2).
    // Feste Werte wie C='pnpm run check'; $C setzt befehlLesen schon ein.
    const offen = teile.find(woerter => woerter[0]?.includes('$'));
    if (offen && SKRIPT_LANG.test(befehl)) lang.push(`ein Programm aus „${offen[0]}“ mit einer langen Prüfung im Befehl`);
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
