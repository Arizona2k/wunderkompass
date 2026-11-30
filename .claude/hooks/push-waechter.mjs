#!/usr/bin/env node
// Push-Wächter (PreToolUse, Bash). Hält einen `git push` an, der gegen die Git- und Datenregeln aus CLAUDE.md
// verstößt, bevor er GitHub erreicht. Geprüft werden alle Commits, die noch auf keinem Remote liegen (alle Branches,
// auch die aus Nebenordnern: Worktrees teilen sich die Refs).
//   1. Befehl: kein Force-Push, kein Löschen, kein --all/--mirror/--tags; Ziel ausgeschrieben und nur claude/... oder vorschau.
//   2. Autor und Committer jedes Commits: nur „Claude <noreply@anthropic.com>“.
//   3. Keine Leerzeichen am Zeilenende und keine Konfliktmarken (wie `git diff --check`).
//   4. Daten: keine fremden E-Mail-Adressen, keine Schlüssel, keine echten Pass-Dateien. Wer mehr Muster prüfen will
//      (z. B. den eigenen Namen), trägt sie in der Cloud-Umgebung als Variable WK_PRIVAT ein, getrennt durch „|“.
//      Die Muster stehen so nie im Repository.
// Exit 2 hält den Befehl an, der Grund geht an Claude. Steht kein `git push` im Befehl, endet der Wächter sofort.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const NAME = 'Claude';
const MAIL = 'noreply@anthropic.com';
const ERLAUBTE_MAILS = /^(noreply@anthropic\.com|[^@\s]+@example\.(com|org|net))$/i;
const SCHLUESSEL = [/\bghp_[A-Za-z0-9]{20,}/, /\bgithub_pat_[A-Za-z0-9_]{20,}/, /\bsk-ant-[A-Za-z0-9_-]{10,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bAKIA[0-9A-Z]{16}\b/];

function stopp(grund) {
  process.stderr.write(`Push-Wächter: ${grund}\n(Regeln: CLAUDE.md, „Feste Regeln“, Punkte Git, Daten und Datenschutz.)\n`);
  process.exit(2);
}

let eingabe;
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const befehl = eingabe?.tool_input?.command;
if (typeof befehl !== 'string' || !/\bgit\b[^\n]*\bpush\b/.test(befehl)) process.exit(0);

// 1. Befehl in Teile zerlegen (&&, ||, ;, |, Zeilenumbruch) und jeden `git push` prüfen.
const pushTeile = befehl.split(/&&|\|\||;|\||\n/)
  .map(teil => teil.match(/^\s*(?:[A-Za-z_][A-Za-z0-9_]*=\S*\s+)*git(?:\s+-(?:C|c)\s+\S+)*\s+push\b(.*)$/))
  .filter(Boolean)
  .map(m => m[1]);
if (pushTeile.length === 0) process.exit(0);

const ohneAnfuehrung = wort => wort.replace(/^["']|["']$/g, '');
for (const rest of pushTeile) {
  const woerter = rest.trim().split(/\s+/).filter(Boolean).map(ohneAnfuehrung);
  for (const option of woerter.filter(w => w.startsWith('-'))) {
    if (/^(--force(-with-lease|-if-includes)?(=.*)?|-[a-zA-Z]*f[a-zA-Z]*)$/.test(option)) stopp(`Force-Push ist verboten („${option}“). Wird ein Push abgelehnt: git fetch origin <branch> und git merge, nicht überschreiben.`);
    if (/^(--delete|-d|--prune)$/.test(option)) stopp(`Branches werden nicht per Push gelöscht („${option}“).`);
    if (/^(--all|--mirror|--tags)$/.test(option)) stopp(`„${option}“ schiebt mehr als einen Branch. Bitte genau einen Branch nennen.`);
  }
  // Das erste Wort ohne Bindestrich ist die Gegenstelle (origin), danach kommen die Ziele.
  const ziele = woerter.filter(w => !w.startsWith('-')).slice(1);
  if (ziele.length === 0) stopp('Ziel-Branch im Befehl ausschreiben, z. B. `git push -u origin claude/<name>`. Ein bloßes `git push` hängt davon ab, in welchem Ordner und auf welchem Branch der Befehl läuft.');
  for (const spec of ziele) {
    if (spec.startsWith('+')) stopp(`„${spec}“ ist ein Force-Push (Pluszeichen).`);
    const doppelpunkt = spec.lastIndexOf(':');
    if (doppelpunkt === 0) stopp(`„${spec}“ würde den Branch auf GitHub löschen (leere Quelle).`);
    const ziel = doppelpunkt > 0 ? spec.slice(doppelpunkt + 1) : spec;
    if (/[$`]/.test(ziel)) stopp(`Das Ziel „${ziel}“ steht in einer Variablen. Bitte ausschreiben, damit es vorher geprüft werden kann.`);
    const name = ziel.replace(/^refs\/heads\//, '');
    if (name === 'HEAD') stopp('`HEAD` als Ziel ist nicht eindeutig. Bitte den Branch-Namen ausschreiben.');
    if (name === 'main' || name === 'test-live') stopp(`Nie direkt nach „${name}“ pushen. Der Weg führt über einen PR nach test-live und das „ok“ des Nutzers.`);
    if (!name.startsWith('claude/') && name !== 'vorschau') stopp(`Ziel „${name}“ ist nicht erlaubt. Gepusht wird nur nach claude/... und, für die Vorschau, nach vorschau.`);
  }
}

const ordner = eingabe.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (...args) => execFileSync('git', args, { cwd: ordner, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 });
let liste;
try {
  liste = git('log', '--branches', '--not', '--remotes', '--format=%h%x09%an%x09%ae%x09%cn%x09%ce%x09%s');
} catch {
  process.exit(0); // kein Git-Ordner: nichts zu prüfen
}
const commits = liste.split('\n').filter(Boolean).map(zeile => zeile.split('\t'));
if (commits.length === 0) process.exit(0);

// 2. Autor und Committer.
const fremd = commits.filter(([, an, ae, cn, ce]) => an !== NAME || ae !== MAIL || cn !== NAME || ce !== MAIL);
if (fremd.length) {
  const zeilen = fremd.slice(0, 8).map(([h, an, ae, cn, ce, s]) => `  ${h} Autor ${an} <${ae}>, Committer ${cn} <${ce}>: ${s}`).join('\n');
  stopp(`Ungepushte Commits mit falschem Autor oder Committer (erlaubt ist nur ${NAME} <${MAIL}>):\n${zeilen}\nBeim letzten Commit: git -c user.name=${NAME} -c user.email=${MAIL} commit --amend --reset-author --no-edit. Bei älteren erst nachfragen.`);
}

// 3. Leerzeichen am Zeilenende und Konfliktmarken.
let pruefung = '';
try { pruefung = git('log', '--check', '--branches', '--not', '--remotes', '--format=Commit %h %s'); } catch (fehler) { pruefung = String(fehler.stdout || ''); }
if (pruefung.split('\n').some(zeile => zeile.trim() && !zeile.startsWith('Commit '))) {
  stopp(`git diff --check meldet Probleme in ungepushten Commits:\n${pruefung.trim().split('\n').slice(0, 15).join('\n')}`);
}

// 4. Daten in den hinzugefügten Zeilen und neuen Dateien.
const diff = git('log', '-p', '--no-color', '--no-ext-diff', '--format=Commit %h', '--branches', '--not', '--remotes');
const privat = (process.env.WK_PRIVAT || '').split('|').map(m => m.trim().toLowerCase()).filter(m => m.length >= 3);
const funde = [];
let commit = '', datei = '';
for (const zeile of diff.split('\n')) {
  if (zeile.startsWith('Commit ')) { commit = zeile.slice(7); continue; }
  if (zeile.startsWith('+++ ')) { datei = zeile.replace(/^\+\+\+ (b\/)?/, ''); continue; }
  if (!zeile.startsWith('+') || zeile.startsWith('+++')) continue;
  const text = zeile.slice(1);
  const ort = `${commit} ${datei}`;
  for (const mail of text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || []) {
    if (!ERLAUBTE_MAILS.test(mail)) funde.push(`${ort}: E-Mail-Adresse (${mail.replace(/^(.).*@/, '$1…@')})`);
  }
  if (SCHLUESSEL.some(muster => muster.test(text))) funde.push(`${ort}: sieht aus wie ein Schlüssel oder Token`);
  const klein = text.toLowerCase();
  if (privat.some(muster => klein.includes(muster))) funde.push(`${ort}: enthält ein Muster aus WK_PRIVAT`);
}
// Neue JSON-Dateien mit Pass-Kennung außerhalb der ausgedachten Testpässe.
const neu = git('log', '--diff-filter=A', '--name-only', '--format=', '--branches', '--not', '--remotes').split('\n').filter(Boolean);
for (const pfad of neu) {
  if (!pfad.endsWith('.json') || pfad.startsWith('tests/fixtures/')) continue;
  try {
    const inhalt = git('show', `HEAD:${pfad}`);
    if (/"earth-explorer"|erde-entdecken:save:v3|forscherpass:v2/.test(inhalt)) funde.push(`${pfad}: neue Datei sieht aus wie eine Pass-Datei`);
  } catch { /* Datei nicht auf HEAD (anderer Branch): überspringen */ }
}
if (funde.length) {
  stopp(`Möglicherweise private Daten in ungepushten Commits:\n${[...new Set(funde)].slice(0, 12).map(f => '  ' + f).join('\n')}\nNur ausgedachte Testdaten ins Repository (CLAUDE.md, „Daten“). Bei einem Fehlalarm: Muster im Wächter ergänzen, nicht umgehen.`);
}
process.exit(0);
