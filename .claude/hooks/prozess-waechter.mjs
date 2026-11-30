#!/usr/bin/env node
// Prozess-Wächter (PreToolUse, Bash). Beenden nur mit fester PID: pkill, killall und kill ohne Zahl treffen über ein
// Namensmuster auch fremde Prozesse. Am 30.11.2026 beendete ein Spieltester mit `pkill -f server.mjs` seinen eigenen
// Treiber und dabei den Server der laufenden Prüfkette (docs/fehler-nicht-wiederholen.md, „Tests und Abläufe“).
// Erlaubt: kill 1234, kill -9 1234, kill -s TERM 1234, kill %1, kill $P (eigene gemerkte PID). Angehalten: pkill, killall, fuser -k,
// kill $(pgrep …), … | xargs kill und kill ohne PID. Hintergrundaufgaben beendet Claude mit TaskStop.
// Den Befehl zerlegt befehl-teile.mjs. Exit 2 hält den Aufruf an, der Grund geht an den Aufrufer.
import { readFileSync } from 'node:fs';
import { befehlTeile } from './befehl-teile.mjs';

function grund(woerter) {
  const [programm, ...rest] = woerter;
  if (programm === 'pkill' || programm === 'killall') return programm;
  if (programm === 'fuser' && rest.some(w => /^-[a-z]*k/.test(w))) return 'fuser -k';
  if (programm !== 'kill') return '';
  const ziele = [];
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '-s' || rest[i] === '-n') { i++; continue; }
    if (rest[i] === '-l' || rest[i] === '-L') return '';
    if (/^-[A-Za-z0-9]+$/.test(rest[i])) continue;
    ziele.push(rest[i]);
  }
  if (ziele.length === 0) return 'kill ohne PID';
  // $NAME ist erlaubt (z. B. P=$! nach dem eigenen Start), $( … ) und ` … ` nicht: dort steckt meist pgrep oder lsof.
  return ziele.every(z => /^(\d+|%\d*|\$[A-Za-z_]\w*|\$\{[A-Za-z_]\w*\})$/.test(z)) ? '' : `kill ${ziele.join(' ')}`;
}

let eingabe;
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const befehl = eingabe?.tool_input?.command;
if (typeof befehl !== 'string' || !/\b(pkill|killall|kill|fuser)\b/.test(befehl)) process.exit(0);

let funde;
try {
  funde = befehlTeile(befehl).map(grund).filter(Boolean);
} catch {
  funde = ['Befehl nicht lesbar'];
}
if (funde.length === 0) process.exit(0);
process.stderr.write(`Prozess-Wächter: ${[...new Set(funde)].join(', ')} kann fremde Prozesse treffen, zum Beispiel den Server einer laufenden Prüfkette. Beende nur deine eigenen Prozesse, mit ihrer gemerkten PID: kill <PID>. Hintergrundaufgaben über TaskStop. Fremde Server nie beenden.\n`);
process.exit(2);
