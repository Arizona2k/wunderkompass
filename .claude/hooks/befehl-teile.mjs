// Gemeinsame Zerlegung für die Bash-Wächter (push-waechter.mjs, lange-pruefung.mjs, prozess-waechter.mjs,
// beleg-waechter.mjs, text-waechter.mjs). Am Ende: der Leser für gh api (ghApi, pfadLesen), wie gh selbst liest, der
// Git-Ort für Push- und Beleg-Wächter (gitOrt) und der Hauptteil jedes Wächters (hakenPruefen, hakenStarten).
// Liest einen Bash-Befehl grob so wie die Shell und liefert die einzelnen Aufrufe als Wortlisten:
//   - Teile trennen &&, ||, ;, |, &, Zeilenumbrüche und Klammern ( ).
//   - Text in Anführungszeichen und Heredoc-Körper sind Inhalt, kein Befehl. Die Wörter kommen ohne Anführungszeichen
//     zurück, wie die Shell sie weitergibt ("":x wird zu :x).
//   - $( … ) und ` … ` sind eigene Aufrufe; im Wort steht dafür „$(…)“. bash -c "…", sh -c '…' und eval werden
//     ebenfalls als eigene Aufrufe gelesen, ebenso der Befehl hinter find … -exec (der find-Teil bleibt dazu stehen).
//   - Umleitungen (2>&1, > datei, &> datei, <<< text) fallen weg.
//   - Vorn stehende Hilfen fallen weg: NAME=wert, time, nohup, exec, command, builtin, sudo, nice, timeout, env, xargs,
//     setsid, stdbuf, ionice, busybox, watch, dazu if, then, else, elif, do, while, until und !.
//   - Programme mit Pfad kommen ohne Pfad zurück (/usr/bin/pkill wird zu pkill), auch bei Vorsätzen und Shells.
//   - Ein Programm, das erst die Shell einsetzt, wird aufgelöst, wenn es feststeht: $(which git), `command -v git`,
//     und Variablen mit festem Wert aus demselben Befehl (G=/usr/bin/git; $G push, export G=git, auch in bash -c).
//     Was offen bleibt, beginnt weiter mit $; die Wächter halten es streng an, wo es ein gesperrter Aufruf sein kann.
// Ziel ist kein vollständiger Shell-Leser, sondern dass jede Schreibweise aus dem Alltag erkannt wird.
// Was trotzdem ungewöhnlich aussieht, behandeln die Wächter streng (anhalten statt durchlassen).

import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCHLUESSELWOERTER = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '!']);
const EINFACHE_VORSAETZE = new Set(['time', 'nohup', 'exec', 'command', 'builtin', 'sudo', 'setsid', 'busybox']);
// Vorsätze mit Schaltern, die einen Wert nehmen (stdbuf -o 0, ionice -c 3, watch -n 1); die Kurzform -o0 ist ein Wort.
const VORSAETZE_MIT_WERT = { stdbuf: ['-i', '-o', '-e'], ionice: ['-c', '-n', '-p'], watch: ['-n', '--interval'] };
const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash']);
const MAX_TIEFE = 6;

// `variablen` (Name → Wert) gilt für den ganzen Befehl, auch in bash -c, eval und $( … ): lieber einmal zu viel
// aufgelöst (dann prüft der Wächter den Aufruf) als zu wenig.
export function befehlTeile(befehl, tiefe = 0, variablen = new Map()) {
  const roh = [];
  lesen(String(befehl ?? ''), roh, tiefe);
  const teile = [];
  for (const woerter of roh) aufrufAufnehmen(woerter, teile, tiefe, variablen);
  return teile;
}

const ZUWEISUNG = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/s;
const ZUWEISER = new Set(['export', 'declare', 'typeset', 'local', 'readonly']);
const VARIABLE = /^\$(?:([A-Za-z_][A-Za-z0-9_]*)|\{([A-Za-z_][A-Za-z0-9_]*)\})$/;

function aufrufAufnehmen(woerter, teile, tiefe, variablen) {
  // G=git allein (ohne Programm) merkt sich G für die folgenden Aufrufe.
  if (woerter.length && woerter.every(wort => ZUWEISUNG.test(wort))) { merken(woerter, variablen); return; }
  const rest = vorsaetzeAb(woerter);
  if (rest.length === 0) return;
  if (ZUWEISER.has(rest[0])) merken(rest.slice(1), variablen);
  // $G oder ${G} als Programm: Wert einsetzen und noch einmal lesen (der Wert kann /usr/bin/git, sudo git oder $(which
  // git) sein). Ohne Anführungszeichen teilt die Shell den Wert an Leerzeichen; hier immer, das ist strenger.
  const name = VARIABLE.exec(rest[0]);
  const wert = name && variablen.get(name[1] ?? name[2]);
  if (wert !== undefined && wert !== null && tiefe < MAX_TIEFE) {
    aufrufAufnehmen([...wert.split(/\s+/).filter(Boolean), ...rest.slice(1)], teile, tiefe + 1, variablen);
    return;
  }
  const innen = innererBefehl(rest);
  if (innen !== null && tiefe < MAX_TIEFE) { teile.push(...befehlTeile(innen, tiefe + 1, variablen)); return; }
  teile.push(rest);
  // find bleibt als eigener Teil stehen (der Push-Wächter hält einen Push darin streng an); die Befehle hinter -exec
  // kommen dazu, als stünden sie allein (Werkzeug-PR E, Schritt 3; vorher las sie nur der Prozess-Wächter selbst).
  if (rest[0] === 'find' && tiefe < MAX_TIEFE) for (const befehl of findBefehle(rest)) aufrufAufnehmen(befehl, teile, tiefe + 1, variablen);
}

function merken(woerter, variablen) {
  for (const wort of woerter) {
    const treffer = ZUWEISUNG.exec(wort);
    if (treffer) variablen.set(treffer[1], treffer[2]);
  }
}

// $(which git), $(command -v git), $(type -P git): Die Shell setzt den Pfad des Programms ein. Im Wort steht dafür
// „$(→git)“; vorsaetzeAb macht daraus das Programm, wenn es vorn steht. Jede andere Stelle behält ihr $.
const PROGRAMM_SUCHE = /^\s*(?:\S*\/)?(?:which(?:\s+-[a-z]+)*|command\s+-[vV]|type\s+-[pP]|whence\s+-p)\s+([A-Za-z0-9_.\/+-]+)\s*$/;
const ersetzung = inhalt => { const treffer = PROGRAMM_SUCHE.exec(inhalt); return treffer ? `$(→${treffer[1]})` : '$(…)'; };

// find … -exec BEFEHL ; führt BEFEHL aus, ebenso -execdir, -ok und -okdir; das Ende ist „;“ oder „{} +“.
const FIND_AUSFUEHREN = new Set(['-exec', '-execdir', '-ok', '-okdir']);
function findBefehle(woerter) {
  const befehle = [];
  for (let i = 1; i < woerter.length; i++) {
    if (!FIND_AUSFUEHREN.has(woerter[i])) continue;
    let ende = i + 1;
    while (ende < woerter.length && woerter[ende] !== ';' && !(woerter[ende] === '+' && woerter[ende - 1] === '{}')) ende++;
    befehle.push(woerter.slice(i + 1, ende));
    i = ende;
  }
  return befehle;
}

// bash -c "…", sh -lc '…', eval …: der Text ist selbst ein Befehl.
function innererBefehl(woerter) {
  if (woerter[0] === 'eval') return woerter.slice(1).join(' ');
  if (!SHELLS.has(woerter[0])) return null;
  for (let i = 1; i < woerter.length; i++) {
    if (/^-[a-z]*c[a-z]*$/.test(woerter[i])) return woerter[i + 1] ?? '';
    if (!woerter[i].startsWith('-')) return null;
  }
  return null;
}

function vorsaetzeAb(eingang) {
  const w = [...eingang];
  for (;;) {
    if (w[0] === undefined) return w;
    const gesucht = /^\$\(→(.+)\)$/.exec(w[0]);
    if (gesucht) w[0] = gesucht[1];
    // Programme mit Pfad zählen wie ohne: /usr/bin/git ist git, /usr/bin/env ist env (Nachprüfung Tier-PR, D3 und D4).
    // Einmal hier statt in jedem Wächter, damit kein Wächter den Pfad vergisst.
    if (w[0].includes('/') && !/^[A-Za-z_][A-Za-z0-9_]*=/.test(w[0])) {
      const name = w[0].split('/').filter(Boolean).pop();
      if (name) w[0] = name;
    }
    const erstes = w[0];
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(erstes) || SCHLUESSELWOERTER.has(erstes)) { w.shift(); continue; }
    // command -v git und command -V git suchen nur, sie führen nichts aus (Fehlalarm: command -v pkill hielt an).
    if (erstes === 'command') {
      let ende = 1;
      while (w[ende]?.startsWith('-') && w[ende] !== '--') ende++;
      if (w.slice(1, ende).some(schalter => /[vV]/.test(schalter))) return w;
    }
    if (EINFACHE_VORSAETZE.has(erstes)) {
      w.shift();
      while (w[0]?.startsWith('-')) w.shift();
      continue;
    }
    if (Object.hasOwn(VORSAETZE_MIT_WERT, erstes)) {
      w.shift();
      while (w[0]?.startsWith('-')) w.splice(0, VORSAETZE_MIT_WERT[erstes].includes(w[0]) ? 2 : 1);
      continue;
    }
    if (erstes === 'nice') {
      w.shift();
      if (w[0] === '-n' || w[0] === '--adjustment') w.splice(0, 2);
      else if (/^-(n?\d+|-adjustment=.*)$/.test(w[0] ?? '')) w.shift();
      continue;
    }
    if (erstes === 'timeout') {
      w.shift();
      while (w[0]?.startsWith('-')) w.splice(0, ['-s', '-k', '--signal', '--kill-after'].includes(w[0]) ? 2 : 1);
      w.shift(); // Dauer
      continue;
    }
    if (erstes === 'env') {
      w.shift();
      while (w[0] !== undefined && (w[0].startsWith('-') || /^[A-Za-z_][A-Za-z0-9_]*=/.test(w[0]))) {
        w.splice(0, ['-u', '--unset', '-C', '--chdir'].includes(w[0]) ? 2 : 1);
      }
      continue;
    }
    if (erstes === 'xargs') {
      w.shift();
      while (w[0]?.startsWith('-')) w.splice(0, /^-[nILPdEsa]$/.test(w[0]) ? 2 : 1);
      continue;
    }
    return w;
  }
}

// Ein Durchgang über den Text. Fertige Aufrufe landen in `teile`, Unterbefehle aus $( … ) davor.
function lesen(text, teile, tiefe) {
  const n = text.length;
  let i = 0;
  let woerter = [];
  let wort = null;
  let zielWeg = false; // das nächste Wort ist das Ziel einer Umleitung
  let heredocs = [];

  const wortEnde = () => {
    if (wort === null) return;
    if (zielWeg) zielWeg = false;
    else woerter.push(wort);
    wort = null;
  };
  const teilEnde = () => {
    wortEnde();
    zielWeg = false;
    if (woerter.length) teile.push(woerter);
    woerter = [];
  };
  const unterbefehl = inhalt => { if (tiefe < MAX_TIEFE) lesen(inhalt, teile, tiefe + 1); };

  while (i < n) {
    const c = text[i];
    if (c === '\\') {
      if (text[i + 1] === '\n') { i += 2; continue; }
      wort = (wort ?? '') + (text[i + 1] ?? '');
      i += 2;
      continue;
    }
    if (c === "'") {
      const ende = text.indexOf("'", i + 1);
      const bis = ende < 0 ? n : ende;
      wort = (wort ?? '') + text.slice(i + 1, bis);
      i = bis + 1;
      continue;
    }
    if (c === '"') {
      i++;
      let s = '';
      while (i < n && text[i] !== '"') {
        if (text[i] === '\\' && i + 1 < n && '"\\$`\n'.includes(text[i + 1])) {
          if (text[i + 1] !== '\n') s += text[i + 1];
          i += 2;
        } else if (text[i] === '$' && text[i + 1] === '(') {
          const [inhalt, weiter] = klammerInhalt(text, i + 2);
          unterbefehl(inhalt);
          s += ersetzung(inhalt);
          i = weiter;
        } else if (text[i] === '`') {
          const ende = text.indexOf('`', i + 1);
          const bis = ende < 0 ? n : ende;
          unterbefehl(text.slice(i + 1, bis));
          s += ersetzung(text.slice(i + 1, bis));
          i = bis + 1;
        } else {
          s += text[i];
          i++;
        }
      }
      i++;
      wort = (wort ?? '') + s;
      continue;
    }
    if (c === '$' && text[i + 1] === '(') {
      const [inhalt, weiter] = klammerInhalt(text, i + 2);
      unterbefehl(inhalt);
      wort = (wort ?? '') + ersetzung(inhalt);
      i = weiter;
      continue;
    }
    if (c === '`') {
      const ende = text.indexOf('`', i + 1);
      const bis = ende < 0 ? n : ende;
      unterbefehl(text.slice(i + 1, bis));
      wort = (wort ?? '') + ersetzung(text.slice(i + 1, bis));
      i = bis + 1;
      continue;
    }
    if (c === '\n') {
      teilEnde();
      i = heredocsUeberspringen(text, i + 1, heredocs);
      heredocs = [];
      continue;
    }
    if (c === ' ' || c === '\t' || c === '\r') { wortEnde(); i++; continue; }
    if (c === '#' && wort === null) {
      const ende = text.indexOf('\n', i);
      i = ende < 0 ? n : ende;
      continue;
    }
    if (c === '&' && text[i + 1] === '>') { // &> datei, &>> datei
      wortEnde();
      i += text[i + 2] === '>' ? 3 : 2;
      zielWeg = true;
      continue;
    }
    if (c === '&' || c === '|' || c === ';' || c === '(' || c === ')') {
      teilEnde();
      i += (c !== '(' && c !== ')' && (text[i + 1] === c || (c === '|' && text[i + 1] === '&'))) ? 2 : 1;
      continue;
    }
    if (c === '<' || c === '>') {
      if (wort !== null && /^\d+$/.test(wort)) wort = null; // 2>…: die Nummer gehört zur Umleitung
      else wortEnde();
      if (text.startsWith('<<<', i)) { i += 3; zielWeg = true; continue; }
      if (c === '<' && text[i + 1] === '<') {
        const [heredoc, weiter] = heredocMarke(text, i + 2);
        if (heredoc.marke) heredocs.push(heredoc);
        i = weiter;
        continue;
      }
      i++;
      if (text[i] === '>' || text[i] === '|') i++;
      if (text[i] === '&') {
        i++;
        if (/[\d-]/.test(text[i] ?? '')) { while (/[\d-]/.test(text[i] ?? '')) i++; continue; }
      }
      zielWeg = true;
      continue;
    }
    if ((c === '{' || c === '}') && wort === null && /[\s;&|]/.test(text[i + 1] ?? ' ')) { i++; continue; }
    wort = (wort ?? '') + c;
    i++;
  }
  teilEnde();
}

// Liest die Endmarke nach << oder <<- (mit oder ohne Anführungszeichen).
function heredocMarke(text, start) {
  let i = start;
  let tabs = false;
  if (text[i] === '-') { tabs = true; i++; }
  while (text[i] === ' ' || text[i] === '\t') i++;
  let marke = '';
  while (i < text.length && !/[\s;&|<>()]/.test(text[i])) {
    if (!['"', "'", '\\'].includes(text[i])) marke += text[i];
    i++;
  }
  return [{ marke, tabs }, i];
}

// Überspringt die Körper offener Heredocs ab dem Zeilenanfang `start`, jeweils bis zur Zeile mit der Endmarke.
function heredocsUeberspringen(text, start, heredocs) {
  let i = start;
  for (const { marke, tabs } of heredocs) {
    while (i < text.length) {
      const ende = text.indexOf('\n', i);
      const bis = ende < 0 ? text.length : ende;
      const zeile = text.slice(i, bis);
      i = ende < 0 ? text.length : ende + 1;
      if ((tabs ? zeile.replace(/^\t+/, '') : zeile).trimEnd() === marke) break;
    }
  }
  return i;
}

// Inhalt von $( … ) bis zur passenden Klammer. Anführungszeichen und Heredocs darin zählen nicht mit.
function klammerInhalt(text, start) {
  let tiefe = 1;
  let i = start;
  let heredocs = [];
  while (i < text.length) {
    const c = text[i];
    if (c === "'") {
      const ende = text.indexOf("'", i + 1);
      i = ende < 0 ? text.length : ende + 1;
      continue;
    }
    if (c === '"') {
      i++;
      while (i < text.length && text[i] !== '"') i += text[i] === '\\' ? 2 : 1;
      i++;
      continue;
    }
    if (c === '\\') { i += 2; continue; }
    if (c === '<' && text[i + 1] === '<' && text[i + 2] !== '<') {
      const [heredoc, weiter] = heredocMarke(text, i + 2);
      if (heredoc.marke) heredocs.push(heredoc);
      i = weiter;
      continue;
    }
    if (c === '\n') {
      i = heredocsUeberspringen(text, i + 1, heredocs);
      heredocs = [];
      continue;
    }
    if (c === '(') tiefe++;
    else if (c === ')' && --tiefe === 0) return [text.slice(start, i), i + 1];
    i++;
  }
  return [text.slice(start), text.length];
}

// Modellnamen als ganze Wörter (Push-Wächter für Betreffzeilen, Text-Wächter für Texte an GitHub, Unit-Test für den
// CHANGELOG; Werkzeug-PR A3). Regel: keine Modellkennungen in Commits, PR-Texten und anderem, was ins Repository geht.
export const MODELLNAMEN = /\b(fable|opus|sonnet|haiku)\b/i;

// ---- gh api lesen (Beleg-Wächter und Text-Wächter, Werkzeug-PR A3) ----
// Unterbefehle von gh (gh 2.89, `gh help`). Was davor steht, sind Schalter samt Wert (gh -R o/r pr merge 5).
export const GH_BEFEHLE = new Set(['accessibility', 'agent-task', 'alias', 'api', 'attestation', 'auth', 'browse', 'cache', 'co', 'codespace',
  'completion', 'config', 'copilot', 'extension', 'gist', 'gpg-key', 'help', 'issue', 'label', 'licenses', 'org', 'pr', 'preview',
  'project', 'release', 'repo', 'ruleset', 'run', 'search', 'secret', 'ssh-key', 'status', 'variable', 'version', 'workflow']);
// Jede Stelle, an der ein Unterbefehl von gh stehen kann. In `gh -t api api …` ist das erste „api“ der Wert von -t;
// darum liest jeder Wächter jede dieser Stellen einmal als Unterbefehl (Schlussprüfung A1, K1; Code-Prüfung A2, W2:
// der Text-Wächter las nur das erste „api“ und ließ die zweite Lesart durch).
export function ghStellen(woerter) {
  if (woerter[0] !== 'gh') return [];
  return woerter.flatMap((wort, stelle) => (stelle > 0 && GH_BEFEHLE.has(wort) ? [stelle] : []));
}
// Schalter von gh api (`gh api --help`).
const KURZ_MIT_WERT = new Set(['X', 'F', 'f', 'H', 'q', 'p', 't']);
const KURZ_OHNE_WERT = new Set(['i', 'h']);
const LANG_MIT_WERT = new Set(['--method', '--raw-field', '--field', '--header', '--jq', '--template', '--input', '--hostname', '--cache', '--preview']);
const LANG_OHNE_WERT = new Set(['--include', '--paginate', '--silent', '--slurp', '--verbose', '--help']);
// gh [schalter] api [schalter] <endpunkt> [schalter] → { methode, endpunkt, felder, dateiFelder, eingabe, unbekannt }
export function ghApi(woerter, apiStelle) {
  let methode = '';
  let endpunkt = null;
  let eingabe = false;
  let anzahlFelder = 0;
  let nurNamen = false;
  const felder = {};
  const dateiFelder = new Set();
  const unbekannt = [];
  const setze = (schalter, wert) => {
    if (schalter === 'X' || schalter === '--method') methode = wert.toUpperCase();
    else if (schalter === '--input') eingabe = true;
    else if (['f', 'F', '--raw-field', '--field'].includes(schalter)) {
      anzahlFelder += 1;
      const gleich = wert.indexOf('=');
      const name = gleich > 0 ? wert.slice(0, gleich) : wert;
      felder[name] = gleich > 0 ? wert.slice(gleich + 1) : '';
      if ((schalter === 'F' || schalter === '--field') && felder[name].startsWith('@')) dateiFelder.add(name);
    }
  };
  for (let i = 1; i < woerter.length; i++) {
    if (i === apiStelle) continue;
    const wort = woerter[i];
    if (nurNamen || wort === '-' || !wort.startsWith('-')) {
      if (endpunkt === null) endpunkt = wort;
      continue;
    }
    if (wort === '--') { nurNamen = true; continue; }
    if (wort.startsWith('--')) {
      const gleich = wort.indexOf('=');
      const name = gleich > 0 ? wort.slice(0, gleich) : wort;
      if (LANG_MIT_WERT.has(name)) setze(name, gleich > 0 ? wort.slice(gleich + 1) : (woerter[++i] ?? ''));
      else if (!LANG_OHNE_WERT.has(name)) unbekannt.push(name);
      continue;
    }
    // Kurzschalter, auch gebündelt, wie pflag sie liest: -iXPUT, -iX PUT, -if ref=…, -X=PUT.
    for (let j = 1; j < wort.length; j++) {
      const zeichen = wort[j];
      if (KURZ_OHNE_WERT.has(zeichen)) continue;
      if (!KURZ_MIT_WERT.has(zeichen)) { unbekannt.push(`-${zeichen}`); break; }
      const rest = wort.slice(j + 1);
      setze(zeichen, rest ? rest.replace(/^=/, '') : (woerter[++i] ?? ''));
      break;
    }
  }
  if (!methode) methode = eingabe || anzahlFelder ? 'POST' : 'GET';
  return { methode, endpunkt, felder, dateiFelder, eingabe, unbekannt };
}

// Endpunkt wie GitHub ihn sieht: ohne Adresse, Abfrage und Schrägstriche am Rand, %-Kodierung aufgelöst.
export function pfadLesen(endpunkt) {
  const roh = endpunkt.replace(/^https?:\/\/api\.github\.com\//i, '').replace(/[?#].*$/s, '');
  try {
    return decodeURIComponent(roh).replace(/^\/+/, '').replace(/\/+$/, '');
  } catch {
    return null;
  }
}

// ---- Git-Ort (Werkzeug-PR E, Schritt 2; aus A2: Idee 1, Idee 3, N3, N4, Z3) ----
// Wo liegt das Repository eines Befehls, und wie rufen Wächter Git so auf, dass Pfadangaben, `git archive` und
// `git ls-tree` für das ganze Repository gelten, egal in welchem Unterordner der Befehl läuft? Vorher hatte jeder
// Wächter eigene Kniffe (`:(top)` im Beleg-Wächter, `-C <wurzel>` mit Gegenprobe im Push-Wächter; beide entfielen); sieben der elf
// Haken-Funde aus Werkzeug-PR A2 lagen auf dieser Achse. Jetzt einmal hier, für Push- und Beleg-Wächter:
//   1. Git sagt einmal im Ordner des Befehls, mit dessen Optionen (`-C`, `--git-dir`, `--work-tree`) und dessen
//      Umgebung, wo Repository, Wurzel, gemeinsamer Ordner, Objekte und Index liegen, als absolute Pfade. Selbst
//      nachrechnen geht schief: Relative GIT_*-Pfade liest Git je nach Variable ab dem Ordner nach allen `-C`
//      (GIT_DIR, GIT_WORK_TREE) oder ab der Wurzel des Arbeitsbaums (Objekte, Index, Common-Dir, Alternates), nach
//      aufgelösten Symlinks. Nachgerechnet suchte der Wächter die Objekte in einem gleichnamigen leeren Unterordner,
//      der Commit „fehlte“, und nichts wurde geprüft (Code-Prüfung E2, V1).
//   2. Jede gesetzte Pfad-Variable bekommt den Pfad, den Git genannt hat. Für Alternates hat rev-parse keine Frage:
//      Relative Einträge halten an. Pfadspec-Variablen (GIT_LITERAL_PATHSPECS, …) fallen weg: Die Pfade der Wächter
//      gelten so, wie sie dastehen (gemessen: mit GIT_ICASE_PATHSPECS zählt `status.md` als `STATUS.md`; mit
//      GIT_LITERAL_PATHSPECS wirkte früher `:(top)` nicht, N3).
//   3. Jeder weitere Aufruf (`git`) läuft in der Wurzel, mit `--git-dir` und `--work-tree` als absoluten Pfaden. Eine
//      relative Angabe kann so nicht mehr ins Leere oder auf einen Unterordner zeigen (A2: N1, N4).
// Kein Repository („not a git repository“): null, der Befehl scheitert dann selbst. Jeder andere Git-Fehler wirft
// (Idee 3: früher galt er im Push-Wächter als „Quelle gibt es nicht“, und nichts wurde geprüft).
// `ausfuehren(programm, args, optionen)` liefert die Ausgabe als Text (der Push-Wächter gibt seine Frist mit).
export const GIT_PFAD_VARIABLEN = ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_OBJECT_DIRECTORY', 'GIT_COMMON_DIR', 'GIT_INDEX_FILE'];
const GIT_PFADSPEC_VARIABLEN = ['GIT_LITERAL_PATHSPECS', 'GIT_GLOB_PATHSPECS', 'GIT_NOGLOB_PATHSPECS', 'GIT_ICASE_PATHSPECS'];
const GIT_ORT_MIT_WERT = new Set(['-C', '--git-dir', '--work-tree']);
// git-Optionen vor dem Unterbefehl mit eigenem Wert (git -C ordner push …); der Push-Wächter zerlegt damit Aufrufe.
export const GIT_OPTIONEN_MIT_WERT = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--config-env', '--super-prefix']);
const gitStandard = (programm, args, optionen) => execFileSync(programm, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024, ...optionen });

export function gitOrt(ordner, { optionen = [], umgebung = process.env, ausfuehren = gitStandard } = {}) {
  const env = { ...umgebung };
  for (const name of GIT_PFADSPEC_VARIABLEN) delete env[name];
  const alternativ = env.GIT_ALTERNATE_OBJECT_DIRECTORIES;
  if (alternativ && alternativ.split(path.delimiter).some(eintrag => !path.isAbsolute(eintrag))) {
    throw new Halt(`GIT_ALTERNATE_OBJECT_DIRECTORIES enthält relative Pfade („${alternativ}“). Wo Git sie sucht, kann ich nicht sicher nachprüfen; bitte ohne diese Angabe aufrufen.`);
  }
  // Für die weiteren Aufrufe: Optionen ohne Ortsangaben und ohne Pfadspec-Schalter; der Ort kommt absolut dazu.
  const uebrige = [];
  for (let i = 0; i < optionen.length; i++) {
    if (GIT_ORT_MIT_WERT.has(optionen[i])) { i++; continue; }
    if (/^--(git-dir|work-tree)=|^--bare$|^--(no-)?(literal|glob|noglob|icase)-pathspecs$/.test(optionen[i])) continue;
    uebrige.push(optionen[i]);
    if (GIT_OPTIONEN_MIT_WERT.has(optionen[i])) uebrige.push(optionen[++i]);
  }
  // Englische Meldungen, damit „not a git repository“ erkennbar bleibt.
  const frage = (...args) => ausfuehren('git', [...optionen, ...args], { cwd: ordner, env: { ...env, LC_ALL: 'C', LANGUAGE: 'C' } }).trim();
  let pfade;
  try {
    pfade = frage('rev-parse', '--path-format=absolute', '--absolute-git-dir', '--git-common-dir', '--git-path', 'objects', '--git-path', 'index').split('\n');
  } catch (fehler) {
    if (fehler instanceof Halt || fehler?.code === 'ETIMEDOUT') throw fehler;
    const meldung = String(fehler?.stderr || fehler?.message || fehler).trim();
    if (/not a git repository/i.test(meldung)) return null;
    throw new Error(`Git kann das Repository in ${ordner} nicht lesen (${meldung.split('\n')[0]})`);
  }
  if (pfade.length !== 4 || pfade.some(pfad => !path.isAbsolute(pfad))) throw new Error(`Git nennt für ${ordner} keine vier absoluten Pfade (${pfade.join(' | ')})`);
  const [gitDir, gemeinsam, objekte, index] = pfade;
  let wurzel = null;
  try {
    wurzel = frage('rev-parse', '--show-toplevel') || null;
  } catch (fehler) {
    if (fehler instanceof Halt || fehler?.code === 'ETIMEDOUT') throw fehler; // sonst: Repository ohne Arbeitsbaum
  }
  const absolut = { GIT_DIR: gitDir, GIT_WORK_TREE: wurzel, GIT_OBJECT_DIRECTORY: objekte, GIT_COMMON_DIR: gemeinsam, GIT_INDEX_FILE: index };
  for (const name of GIT_PFAD_VARIABLEN) {
    if (!env[name]) continue;
    if (absolut[name]) env[name] = absolut[name];
    else delete env[name];
  }
  const basis = [...uebrige, `--git-dir=${gitDir}`, ...(wurzel ? [`--work-tree=${wurzel}`] : [])];
  const git = (...args) => ausfuehren('git', [...basis, ...args], { cwd: wurzel ?? ordner, env });
  return { gitDir, wurzel, gemeinsam, umgebung: env, git };
}

// ---- Hauptteil der Wächter (Werkzeug-PR E, Idee 2: Haken-Tests im selben Prozess) ----
// Jeder Bash-Wächter exportiert `haken = { name, pruefen, beiFehler }`; `pruefen(eingabe, umgebung)` liefert
// { exit, stderr, stdout }, auch als Promise. Die Tests rufen `hakenPruefen(haken, …)` direkt auf (schnell, ohne
// neuen Prozess je Fall); als Haken liest `hakenStarten` die Eingabe von stdin, ruft dieselbe Funktion und gibt das
// Ergebnis aus. So prüfen Test und Haken denselben Code, auch im Fehlerfall.

// Ein Wächter hält an: tief in einer Prüfung `throw new Halt(text)`, `pruefen` macht daraus Exit 2.
export class Halt extends Error {}

// Läuft die Datei als Haken (node .claude/hooks/x.mjs) oder liest ein Test sie nur ein? Verglichen über den echten
// Pfad, damit ein Aufruf über einen Symlink-Pfad nicht still gar nichts prüft.
export function alsHauptprogramm(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(metaUrl));
  } catch {
    return false;
  }
}

// Ein Aufruf wie im Programm: Ein unerwarteter Fehler in der Prüfung wird zu Exit `beiFehler` (Standard 2, im
// Zweifel anhalten: ein Haken, der abstürzt, ließe sonst still durch; 0 nur bei Wächtern, die im Zweifel durchlassen).
// Liefert ein Ergebnis oder, bei einer asynchronen Prüfung, ein Promise darauf.
export function hakenPruefen({ name, pruefen, beiFehler = 2 }, eingabe, umgebung = process.env) {
  const fehlerErgebnis = fehler => ({ exit: beiFehler, stderr: beiFehler ? `${name}: interner Fehler (${fehler?.message ?? fehler}). Im Zweifel angehalten; bitte den Haken prüfen.\n` : '' });
  try {
    const ergebnis = pruefen(eingabe, umgebung);
    return typeof ergebnis?.then === 'function' ? ergebnis.catch(fehlerErgebnis) : ergebnis;
  } catch (fehler) {
    return fehlerErgebnis(fehler);
  }
}

// stdin lesen, prüfen, ausgeben, beenden. Unlesbare Eingabe lässt jeder Wächter durch (Claude Code schickt immer JSON).
export async function hakenStarten(metaUrl, haken) {
  if (!alsHauptprogramm(metaUrl)) return;
  let eingabe;
  try {
    eingabe = JSON.parse(readFileSync(0, 'utf8'));
  } catch {
    process.exit(0);
  }
  const ergebnis = await hakenPruefen(haken, eingabe, process.env);
  if (ergebnis.stdout) process.stdout.write(ergebnis.stdout);
  if (ergebnis.stderr) process.stderr.write(ergebnis.stderr);
  process.exit(ergebnis.exit ?? 0);
}

// Text für Exit 2: eine Zeile mit Zeilenende.
export const anhalten = text => ({ exit: 2, stderr: text.endsWith('\n') ? text : `${text}\n` });
export const DURCH = Object.freeze({ exit: 0 });
