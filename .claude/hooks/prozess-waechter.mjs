#!/usr/bin/env node
// Prozess-Wächter (PreToolUse, Bash). Beenden nur mit fester PID: pkill, killall und kill ohne Zahl treffen über ein
// Namensmuster auch fremde Prozesse. Am 30.11.2026 beendete ein Spieltester mit `pkill -f server.mjs` seinen eigenen
// Treiber und dabei den Server der laufenden Prüfkette (docs/fehler-nicht-wiederholen.md, „Fremden Server beendet“).
// Erlaubt: kill 1234, kill -9 1234, kill -s TERM 1234, kill %1, kill %%, kill $!, kill -0 (prüft nur) und kill $P, wenn
// derselbe Befehl P nur auf $! oder eine feste Zahl setzt (P=$!, export P=4387) und P sonst nicht ändert (read P,
// for P in, P+=1; BACKLOG D4, Werkzeug-PR E, Schritt 3f: vorher galt jedes $P als eigene PID, auch $PPID).
// Angehalten: pkill, killall, fkill, fuser -k, kill-port, kill $(pgrep …), … | xargs kill, kill $P neben pgrep/pidof/lsof -t,
// kill 0, kill 1 und kill ohne PID, auch mit Pfad (/usr/bin/pkill). Nachgeschärft nach der Schlussprüfung (N1 bis N4).
// Hintergrundaufgaben beendet Claude mit TaskStop.
// Den Befehl zerlegt befehl-teile.mjs. Exit 2 hält den Aufruf an, der Grund geht an den Aufrufer.
// Die Prüfung steckt in `pruefen` (Tests rufen sie direkt auf); den Hauptteil macht `hakenStarten`.
import path from 'node:path';
import { anhalten, befehlLesen, DURCH, hakenStarten, SKRIPT_HINWEIS, skriptMit, skriptStelle, suchText } from './befehl-teile.mjs';

const NAMENSMUSTER = new Set(['pkill', 'killall', 'killall5', 'skill', 'fkill']);
// Wer PIDs über einen Namen oder Port sucht und dann eine Variable beendet, trifft dieselben fremden Prozesse wie pkill:
// P=$(pgrep -f server.mjs); kill $P, for p in $(pgrep …); do kill $p; done, pgrep … | while read p; do kill $p; done.
const PID_SUCHE = woerter => {
  const programm = path.basename(woerter[0] ?? '');
  return programm === 'pgrep' || programm === 'pidof' || (programm === 'lsof' && woerter.some(w => /^-[a-zA-Z]*t/.test(w)));
};
const PAKETSTARTER = new Set(['npx', 'pnpx', 'bunx', 'pnpm', 'npm', 'yarn']);
const PAKETE = /^(kill-port|fkill(-cli)?)(@|$)/; // npx fkill node, pnpm dlx fkill-cli node
// Ändert P nach der Zuweisung (read P, for P in, printf -v P, let P=…, P+=1, P[0]=…, ((P=…))): Dann steht nicht fest,
// was kill $P trifft. Gesucht im Text ohne Anführungszeichen (suchText); $P und ${P} selbst zählen nicht.
const veraendert = (name, text) => new RegExp(String.raw`(?<![\w$])${name}(\+=|\[)|\b(read|mapfile|readarray|getopts|for|select|printf|let)\b[^;&|\n]*(?<![\w$]|\$\{)${name}\b|\(\([^)]*(?<![\w$]|\$\{)${name}\b`).test(text);

function grund(woerter, pidSuche, befehl, zuweisungen) {
  const programm = path.basename(woerter[0] ?? '');
  const rest = woerter.slice(1);
  // Das Programm steht erst zur Laufzeit fest ($(echo pkill) node), und der Befehl nennt ein gesperrtes Programm; feste
  // Werte wie P=pkill; $P node löst befehlTeile auf (Werkzeug-PR E, Schritt 3).
  if (programm.includes('$') && /\b(pkill|killall5?|skill|fkill|fuser|kill-port)\b/.test(suchText(befehl))) return `ein Programm aus „${woerter[0]}“`;
  if (NAMENSMUSTER.has(programm)) return programm;
  if (programm === 'fuser' && rest.some(w => /^-[a-z]*k/.test(w))) return 'fuser -k';
  if (programm === 'kill-port' || (PAKETSTARTER.has(programm) && rest.some(w => PAKETE.test(w)))) return rest.find(w => PAKETE.test(w))?.replace(/@.*/, '') ?? programm;
  if (programm !== 'kill') return '';
  // Signal 0 schickt nichts, es prüft nur, ob ein Prozess noch läuft (kill -0 $P, kill -s 0 $P).
  if (rest[0] === '-0' || (['-s', '-n'].includes(rest[0]) && rest[1] === '0')) return '';
  // Wie Bash: Nur das erste -SIGNAL (oder -s/-n mit Wert) ist ein Signal. Danach ist jedes Wort ein Ziel, auch -1
  // (alle Prozesse) oder -4387 (Prozessgruppe): kill -9 -1 4387 trifft alles (Nachprüfung Tier-PR, K2).
  const ziele = [];
  let signal = false;
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--') { ziele.push(...rest.slice(i + 1)); break; }
    if (rest[i] === '-l' || rest[i] === '-L') return '';
    if (!signal && (rest[i] === '-s' || rest[i] === '-n')) { i++; signal = true; continue; }
    if (!signal && /^-[A-Za-z0-9]+$/.test(rest[i])) { signal = true; continue; }
    ziele.push(...rest.slice(i));
    break;
  }
  if (ziele.length === 0) return 'kill ohne PID';
  // 0 ist die eigene Prozessgruppe (auch die Prüfkette, wenn sie von hier startete), 1 ist init.
  if (ziele.some(z => z === '0' || z === '1')) return `kill ${ziele.join(' ')}`;
  const variable = z => /^(\$!|\$[A-Za-z_]\w*|\$\{[A-Za-z_]\w*\})$/.test(z);
  // $! ist die gerade selbst gestartete PID; $NAME nur, wenn derselbe Befehl keine PID über Namen oder Port sucht.
  if (pidSuche && ziele.some(z => variable(z) && z !== '$!')) return 'kill mit gesuchter PID (pgrep, pidof, lsof -t)';
  // $NAME nur, wenn derselbe Befehl NAME auf $! oder eine feste Zahl setzt und NAME danach nicht anders ändert (D4).
  const eigen = z => {
    if (z === '$!') return true;
    const name = z.replace(/^\$\{?|\}$/g, '');
    const werte = zuweisungen.get(name) ?? [];
    return werte.length > 0 && werte.every(wert => /^(\$!|\d+)$/.test(wert)) && !veraendert(name, suchText(befehl));
  };
  const fremd = ziele.find(z => variable(z) && !eigen(z));
  if (fremd) return `kill ${fremd} (${fremd} ist im selben Befehl nicht auf $! oder eine feste PID gesetzt)`;
  return ziele.every(z => /^(\d+|%(\d*|[+%-]|[A-Za-z_][\w.-]*))$/.test(z) || variable(z)) ? '' : `kill ${ziele.join(' ')}`;
}

export function pruefen(eingabe) {
  const befehl = eingabe?.tool_input?.command;
  if (typeof befehl !== 'string' || !/(kill|fuser)/.test(suchText(befehl))) return DURCH;
  let funde;
  try {
    const { teile, skripte, zuweisungen } = befehlLesen(befehl);
    const pidSuche = teile.some(PID_SUCHE);
    funde = teile.map(t => grund(t, pidSuche, befehl, zuweisungen)).filter(Boolean);
    // Streng: kill, pkill und Verwandte in einem Skript (node -e "process.kill(…)", python3 -c; Werkzeug-PR E, 3c).
    const skript = skriptMit(skripte, befehl, text => /\b(p?kill|killall5?|killpg|skill|fkill|fuser|kill-port)\b/.test(text));
    if (skript) funde.push(`kill, pkill oder fuser ${skriptStelle(skript).replace(/^Im/, 'im')} (dort nicht prüfbar; ${SKRIPT_HINWEIS.replace(/\.$/, '')})`);
  } catch {
    funde = ['Befehl nicht lesbar'];
  }
  if (funde.length === 0) return DURCH;
  return anhalten(`Prozess-Wächter: ${[...new Set(funde)].join(', ')} kann fremde Prozesse treffen, zum Beispiel den Server einer laufenden Prüfkette. Beende nur deine eigenen Prozesse, mit ihrer gemerkten PID: kill <PID>. Claude beendet Hintergrundaufgaben mit TaskStop, ein Helfer nur seine eigenen Prozesse mit ihrer PID. Fremde Server nie beenden.`);
}

export const haken = { name: 'Prozess-Wächter', pruefen };
await hakenStarten(import.meta.url, haken);
