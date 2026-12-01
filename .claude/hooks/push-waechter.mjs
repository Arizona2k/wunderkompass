#!/usr/bin/env node
// Push-Wächter (PreToolUse, Bash). Hält einen `git push` an, der gegen die Git- und Datenregeln aus CLAUDE.md
// verstößt, bevor er GitHub erreicht. Den Befehl zerlegt befehl-teile.mjs (auch ( … ), timeout, bash -c, Umleitungen).
//   1. Befehl: nur nach origin; kein Force-Push, kein Löschen, kein --all/--mirror/--tags; Ziel ausgeschrieben und nur
//      claude/... oder vorschau. Commit und Push nicht im selben Aufruf (der neue Commit ließe sich vorher nicht prüfen).
//   2. Für jede Quelle des Pushs alle Commits, die noch auf keinem Remote liegen: Autor und Committer nur
//      „Claude <noreply@anthropic.com>“.
//   3. Keine Leerzeichen am Zeilenende und keine Konfliktmarken (wie `git diff --check`).
//   4. Daten in Änderungen und Commit-Nachrichten: keine fremden E-Mail-Adressen, keine Schlüssel, keine echten
//      Pass-Dateien. Wer mehr Muster prüfen will (z. B. den eigenen Namen), trägt sie in der Cloud-Umgebung als
//      Variable WK_PRIVAT ein, getrennt durch „|“. Die Muster stehen so nie im Repository.
//   5. Lint für JavaScript- und TypeScript-Dateien, die die ungepushten Commits ändern, im Stand des Commits (wie
//      `pnpm run lint`, auch Warnungen). Zweimal vergessen bei Mess-Skripten in docs/entwurf/ (Tier-PR und
//      Fleisch-Paket, 30.11.2026); der Pflicht-Check der CI wäre rot geworden. Ohne eigenes ESLint in node_modules oder
//      ohne eslint.config.* im Ordner entfällt nur dieser Schritt, die CI prüft dann.
// Exit 2 hält den Befehl an, der Grund geht an Claude. Ein unerwarteter Fehler hält ebenfalls an (nie still durchlassen).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { befehlTeile } from './befehl-teile.mjs';

const NAME = 'Claude';
const MAIL = 'noreply@anthropic.com';
const ERLAUBTE_MAILS = /^(noreply@anthropic\.com|git@github\.com|[^@\s]+@example\.(com|org|net)|[^@\s]+@\d+x\.(webp|png|jpe?g|avif|svg|gif))$/i;
const SCHLUESSEL = [/\bghp_[A-Za-z0-9]{20,}/, /\bgithub_pat_[A-Za-z0-9_]{20,}/, /\bsk-ant-[A-Za-z0-9_-]{10,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bAKIA[0-9A-Z]{16}\b/];
const COMMIT_BEFEHLE = new Set(['commit', 'merge', 'cherry-pick', 'am', 'rebase', 'revert', 'pull']);
// git-Optionen vor dem Unterbefehl, die einen eigenen Wert haben (git -C ordner push …).
const GIT_OPTIONEN_MIT_WERT = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--config-env', '--super-prefix']);
const PUSH_OPTIONEN_MIT_WERT = new Set(['-o', '--push-option', '--receive-pack', '--exec', '--repo']);
const LINT_DATEIEN = /\.(js|jsx|mjs|cjs|ts|tsx|mts|cts)$/;
const lintAuftraege = []; // { wurzel, quelle, pfad, text } aus gitPruefen, geprüft in lintPruefen

function stopp(grund) {
  process.stderr.write(`Push-Wächter: ${grund}\n(Regeln: CLAUDE.md, „Feste Regeln“, Punkte Git, Daten und Datenschutz.)\n`);
  process.exit(2);
}

// Zerlegt einen git-Aufruf in globale Optionen, Unterbefehl und Rest.
function gitAufruf(woerter) {
  if (woerter[0] !== 'git') return null;
  let i = 1;
  while (i < woerter.length && woerter[i].startsWith('-')) i += GIT_OPTIONEN_MIT_WERT.has(woerter[i]) ? 2 : 1;
  return { optionen: woerter.slice(1, i), unterbefehl: woerter[i], rest: woerter.slice(i + 1) };
}

function befehlPruefen(befehl) {
  const teile = befehlTeile(befehl);
  const aufrufe = teile.map(gitAufruf);
  const pushes = [];
  aufrufe.forEach((aufruf, index) => {
    if (aufruf?.unterbefehl !== 'push') return;
    const vorher = aufrufe.slice(0, index).find(a => COMMIT_BEFEHLE.has(a?.unterbefehl));
    if (vorher) stopp(`„git ${vorher.unterbefehl}“ und „git push“ stehen im selben Aufruf. Bitte getrennt aufrufen: erst committen, dann pushen. Sonst kann der Wächter den neuen Commit nicht prüfen. (git commit-tree für die Vorschau ist erlaubt.)`);
    pushes.push(aufruf);
  });
  if (pushes.length === 0) {
    // Streng: ein `git … push`, das nicht als einfacher Aufruf erkannt wurde (z. B. find -exec git push), auch mit Pfad
    // (find -exec /usr/bin/git push; Nachprüfung Tier-PR, K1).
    const versteckt = teile.find(w => { const g = w.findIndex((x, i) => i > 0 && x.split('/').pop() === 'git'); return g > 0 && w.indexOf('push', g) > g; });
    if (versteckt) stopp(`„${versteckt.join(' ')}“ enthält einen Push, den der Wächter nicht prüfen kann. Bitte als einfachen Befehl schreiben: git push -u origin claude/<name>.`);
    return [];
  }
  return pushes.map(pushPruefen);
}

// Prüft Optionen und Ziele eines Pushs und liefert, was danach in Git zu prüfen ist.
function pushPruefen({ optionen, rest }) {
  const positionen = [];
  for (let i = 0; i < rest.length; i++) {
    const wort = rest[i];
    if (!wort.startsWith('-') || wort === '-') { positionen.push(wort); continue; }
    if (wort === '--') { positionen.push(...rest.slice(i + 1)); break; }
    if (/^--force(-with-lease|-if-includes)?(=.*)?$/.test(wort) || /^-[a-zA-Z]*f/.test(wort)) stopp(`Force-Push ist verboten („${wort}“). Wird ein Push abgelehnt: git fetch origin <branch> und git merge, nicht überschreiben.`);
    if (/^(--delete|--prune)$/.test(wort) || /^-[a-zA-Z]*d/.test(wort)) stopp(`Branches werden nicht per Push gelöscht („${wort}“).`);
    if (/^(--all|--mirror|--tags|--branches)$/.test(wort)) stopp(`„${wort}“ schiebt mehr als einen Branch. Bitte genau einen Branch nennen.`);
    if (wort.startsWith('--repo')) stopp('Bitte die Gegenstelle direkt nennen: git push origin <ziel>.');
    if (PUSH_OPTIONEN_MIT_WERT.has(wort)) i++;
  }
  const [gegenstelle, ...ziele] = positionen;
  if (ziele.length === 0) stopp('Ziel-Branch im Befehl ausschreiben, z. B. `git push -u origin claude/<name>`. Ein bloßes `git push` hängt davon ab, in welchem Ordner und auf welchem Branch der Befehl läuft.');
  if (gegenstelle !== 'origin') stopp(`Gepusht wird nur nach origin (hier: „${gegenstelle}“).`);
  const quellen = [];
  for (const spec of ziele) {
    if (spec.startsWith('+')) stopp(`„${spec}“ ist ein Force-Push (Pluszeichen).`);
    const doppelpunkt = spec.lastIndexOf(':');
    if (doppelpunkt === 0) stopp(`„${spec}“ würde den Branch auf GitHub löschen (leere Quelle).`);
    const ziel = doppelpunkt > 0 ? spec.slice(doppelpunkt + 1) : spec;
    if (/[$`]/.test(ziel)) stopp(`Das Ziel „${ziel}“ steht in einer Variablen. Bitte ausschreiben, damit es vorher geprüft werden kann.`);
    const name = ziel.replace(/^refs\/heads\//, '');
    if (name === 'HEAD' || name === '') stopp('`HEAD` als Ziel ist nicht eindeutig. Bitte den Branch-Namen ausschreiben.');
    if (name === 'main' || name === 'test-live') stopp(`Nie direkt nach „${name}“ pushen. Der Weg führt über einen PR nach test-live, gemergt nach grüner CI (CLAUDE.md, „Git“).`);
    if (!/^claude\/[\w./-]+$/.test(name) && name !== 'vorschau') stopp(`Ziel „${name}“ ist nicht erlaubt. Gepusht wird nur nach claude/... und, für die Vorschau, nach vorschau.`);
    const quelle = doppelpunkt > 0 ? spec.slice(0, doppelpunkt) : spec;
    // Eine Quelle in einer Variablen (Vorschau: "$V") ist ein neuer Commit aus dem Baum von HEAD: dann HEAD prüfen.
    quellen.push(/[$`]/.test(quelle) ? 'HEAD' : quelle);
  }
  return { optionen: optionen.filter((_, i, a) => a[i] !== '-c' && a[i - 1] !== '-c'), quellen };
}

function gitPruefen(ordner, { optionen, quellen }) {
  const git = (...args) => execFileSync('git', [...optionen, ...args], { cwd: ordner, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
  for (const quelle of new Set(quellen)) {
    try {
      git('rev-parse', '--verify', '--quiet', `${quelle}^{commit}`);
    } catch {
      continue; // Quelle gibt es nicht: git push scheitert selbst, es geht nichts hinaus
    }
    const bereich = [quelle, '--not', '--remotes'];
    // Dateinamen der ungepushten Commits: -z ohne Anführungszeichen (Umlaute) und ohne trim (Leerraum am Rand
    // gehört zum Namen), --no-renames zeigt Umbenanntes als neu (Schlussprüfung Fleisch-Paket 1, 30.11.2026).
    // -c nimmt bei Merge-Commits nur, was der Merge selbst ändert (von allen Eltern abweicht); -m läse bei einem
    // Merge von test-live die ganze, schon gepushte Gegenseite (bis 25 s, Nachprüfung N5, 01.12.2026).
    const dateien = filter => [...new Set(git('log', '-z', '-c', '--no-renames', `--diff-filter=${filter}`, '--name-only', '--format=', ...bereich).split('\0').filter(Boolean))];
    const commits = git('log', '--format=%h%x09%an%x09%ae%x09%cn%x09%ce%x09%s', ...bereich).split('\n').filter(Boolean).map(z => z.split('\t'));
    if (commits.length === 0) continue;

    // 2. Autor und Committer.
    const fremd = commits.filter(([, an, ae, cn, ce]) => an !== NAME || ae !== MAIL || cn !== NAME || ce !== MAIL);
    if (fremd.length) {
      const zeilen = fremd.slice(0, 8).map(([h, an, ae, cn, ce, s]) => `  ${h} Autor ${an} <${ae}>, Committer ${cn} <${ce}>: ${s}`).join('\n');
      stopp(`Ungepushte Commits auf „${quelle}“ mit falschem Autor oder Committer (erlaubt ist nur ${NAME} <${MAIL}>):\n${zeilen}\nBeim letzten Commit: git -c user.name=${NAME} -c user.email=${MAIL} commit --amend --reset-author --no-edit. Bei älteren erst nachfragen.`);
    }

    // 3. Leerzeichen am Zeilenende und Konfliktmarken. git log --check endet bei Funden mit einem Fehler.
    let pruefung = '';
    try { pruefung = git('log', '--check', '--format=Commit %h %s', ...bereich); } catch (fehler) { pruefung = String(fehler.stdout || ''); }
    if (pruefung.split('\n').some(zeile => zeile.trim() && !zeile.startsWith('Commit '))) {
      stopp(`git diff --check meldet Probleme in ungepushten Commits auf „${quelle}“:\n${pruefung.trim().split('\n').slice(0, 15).join('\n')}`);
    }

    // 4. Daten in hinzugefügten Zeilen, Commit-Nachrichten und neuen Dateien.
    const privat = (process.env.WK_PRIVAT || '').split('|').map(m => m.trim().toLowerCase()).filter(m => m.length >= 3);
    const funde = [];
    const textPruefen = (text, ort) => {
      for (const mail of text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || []) {
        if (!ERLAUBTE_MAILS.test(mail)) funde.push(`${ort}: E-Mail-Adresse (${mail.replace(/^(.).*@/, '$1…@')})`);
      }
      if (SCHLUESSEL.some(muster => muster.test(text))) funde.push(`${ort}: sieht aus wie ein Schlüssel oder Token`);
      const klein = text.toLowerCase();
      if (privat.some(muster => klein.includes(muster))) funde.push(`${ort}: enthält ein Muster aus WK_PRIVAT`);
    };
    let commit = '', datei = '';
    for (const zeile of git('log', '-p', '--no-color', '--no-ext-diff', '--format=Commit %h', ...bereich).split('\n')) {
      if (zeile.startsWith('Commit ')) { commit = zeile.slice(7); continue; }
      if (zeile.startsWith('+++ ')) { datei = zeile.replace(/^\+\+\+ (b\/)?/, ''); continue; }
      if (zeile.startsWith('+')) textPruefen(zeile.slice(1), `${commit} ${datei}`);
    }
    for (const eintrag of git('log', '--format=%h%x00%B%x01', ...bereich).split('\x01')) {
      const [h, nachricht] = eintrag.split('\x00');
      if (nachricht) textPruefen(nachricht, `${h.trim()} Commit-Nachricht`);
    }
    // Neue JSON-Dateien mit Pass-Kennung außerhalb der ausgedachten Testpässe.
    for (const pfad of dateien('A')) {
      if (!pfad.endsWith('.json') || pfad.startsWith('tests/fixtures/')) continue;
      let inhalt = '';
      try { inhalt = git('show', `${quelle}:${pfad}`); } catch { continue; } // später wieder gelöscht
      if (/"earth-explorer"|erde-entdecken:save:v3|forscherpass:v2/.test(inhalt)) funde.push(`${pfad}: neue Datei sieht aus wie eine Pass-Datei`);
    }
    // 5. Geänderte Skripte für den Lint vormerken, im Stand der Quelle (nicht der Arbeitskopie).
    const wurzel = git('rev-parse', '--show-toplevel').trim();
    for (const pfad of dateien('AM').filter(p => LINT_DATEIEN.test(p))) {
      try {
        if (git('ls-tree', quelle, '--', pfad).startsWith('120000')) continue; // Symlink: Inhalt ist nur der Zielpfad
        lintAuftraege.push({ wurzel, quelle, pfad, text: git('show', `${quelle}:${pfad}`) });
      } catch { /* später wieder gelöscht */ }
    }
    if (funde.length) {
      stopp(`Möglicherweise private Daten in ungepushten Commits auf „${quelle}“:\n${[...new Set(funde)].slice(0, 12).map(f => '  ' + f).join('\n')}\nNur ausgedachte Testdaten ins Repository (CLAUDE.md, „Daten“). Bei einem Fehlalarm: Muster im Wächter ergänzen, nicht umgehen.`);
    }
  }
}

// 5. Lint mit dem ESLint des Repositorys (eine Instanz je Ordner, Texte aus Git).
async function lintPruefen() {
  const funde = [];
  for (const wurzel of new Set(lintAuftraege.map(a => a.wurzel))) {
    // Nur das ESLint und die Einstellungen dieses Ordners, nie ein globales (Node sucht sonst auch weiter oben).
    const eigenes = path.join(wurzel, 'node_modules', 'eslint', 'package.json');
    if (!existsSync(eigenes) || !readdirSync(wurzel).some(name => /^eslint\.config\.(js|mjs|cjs|ts|mts|cts)$/.test(name))) continue; // die CI prüft
    const { ESLint } = await import(pathToFileURL(createRequire(eigenes).resolve('eslint')).href);
    const eslint = new ESLint({ cwd: wurzel });
    for (const { quelle, pfad, text } of lintAuftraege.filter(a => a.wurzel === wurzel)) {
      const datei = path.join(wurzel, pfad);
      if (await eslint.isPathIgnored(datei)) continue;
      for (const ergebnis of await eslint.lintText(text, { filePath: datei })) {
        for (const m of ergebnis.messages) funde.push(`  ${quelle}: ${pfad}:${m.line ?? 0} ${m.severity === 2 ? 'Fehler' : 'Warnung'} ${m.ruleId ?? ''} ${m.message}`.trimEnd());
      }
    }
  }
  if (funde.length) {
    stopp(`Lint meldet in ungepushten Commits ${funde.length} Befund(e) (der Pflicht-Check der CI wäre rot):\n${funde.slice(0, 12).join('\n')}\nBitte beheben, \`pnpm run lint\` laufen lassen, neu committen und dann pushen (docs/fehler-nicht-wiederholen.md, „Lint vergessen“).`);
  }
}

let eingabe;
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const befehl = eingabe?.tool_input?.command;
if (typeof befehl !== 'string' || !/\bpush\b/.test(befehl)) process.exit(0);

try {
  const pruefungen = befehlPruefen(befehl);
  const ordner = eingabe.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (const pruefung of pruefungen) gitPruefen(ordner, pruefung);
  await lintPruefen();
} catch (fehler) {
  stopp(`Unerwarteter Fehler im Wächter, darum angehalten: ${String(fehler?.message || fehler).split('\n')[0]}\nBitte die Ursache beheben (z. B. Ordner prüfen), nicht umgehen.`);
}
process.exit(0);
