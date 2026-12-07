#!/usr/bin/env node
// Push-Wächter (PreToolUse, Bash). Hält einen `git push` an, der gegen die Git- und Datenregeln aus CLAUDE.md
// verstößt, bevor er GitHub erreicht. Den Befehl zerlegt befehl-teile.mjs (auch ( … ), timeout, bash -c, Umleitungen).
//   1. Befehl: nur nach origin; kein Force-Push, kein Löschen, kein --all/--mirror/--tags; Ziel ausgeschrieben und nur
//      claude/... oder vorschau. Commit und Push nicht im selben Aufruf (der neue Commit ließe sich vorher nicht prüfen).
//      Keine GIT_*-Angaben neben dem Push (GIT_DIR=… lenkt Git anderswohin, als der Wächter prüft). Wo Repository und
//      Wurzel liegen, bestimmt gitOrt (befehl-teile.mjs) mit den Optionen des Pushs; alle Prüfungen laufen ab der Wurzel.
//      Stehen cd, pushd oder popd vor dem Push, rechnet der Wächter den Ordner des Pushs nach (ordnerJePush); wo das
//      nicht sicher geht, hält er an (Werkzeug-PR E, Schritt 3d; vorher prüfte er den Startordner, M4a). Ein Git-
//      Unterbefehl, der erst zur Laufzeit feststeht (git $P), und ein Git-Alias im Befehl halten ebenfalls an (3f).
//   2. Für jede Quelle des Pushs alle Commits, die noch auf keinem Remote liegen: Autor und Committer nur
//      „Claude <noreply@anthropic.com>“.
//      Dazu keine Modellnamen (fable, opus, sonnet, haiku) in ihren Betreffzeilen (Werkzeug-PR A3).
//   3. Keine Leerzeichen am Zeilenende und keine Konfliktmarken (wie `git diff --check`), bei einem Merge-Commit in dem,
//      was der Merge selbst ändert (Werkzeug-PR E, Schritt 3h).
//   4. Daten in Änderungen (auch denen eines Merge-Commits) und Commit-Nachrichten: keine fremden E-Mail-Adressen,
//      keine Schlüssel, keine echten Pass-Dateien. Wer mehr Muster prüfen will (z. B. den eigenen Namen), trägt sie in
//      der Cloud-Umgebung als Variable WK_PRIVAT ein, getrennt durch „|“. Die Muster stehen so nie im Repository.
//   5. Lint für JavaScript- und TypeScript-Dateien, die die ungepushten Commits ändern, im Stand des Commits (wie
//      `pnpm run lint`, auch Warnungen). Zweimal vergessen bei Mess-Skripten in docs/entwurf/ (Tier-PR und
//      Fleisch-Paket, 30.11.2026); der Pflicht-Check der CI wäre rot geworden. Fehlen eigenes ESLint oder eslint.config.*
//      im Ordner, nimmt er beides aus dem Hauptordner (Nebenordner); fehlen sie auch dort, entfällt nur dieser Schritt
//      mit einem Hinweis, die CI prüft dann.
//   6. Unit-Tests (`scripts.test` aus package.json) im Stand des Commits, nicht der Arbeitskopie, immer, auch bei
//      reinen Unterlagen (Tests lesen auch Markdown). Der Stand kommt per git archive in einen Wegwerf-Ordner (dort
//      git init und add, weil Tests git ls-files brauchen), node_modules wird verlinkt (aus dem Ordner oder, im
//      Nebenordner, aus dem Hauptordner), Node wie in der CI (/opt/node24/bin, wenn es ihn gibt). Grüne Läufe merkt
//      er sich je Baum und Node-Version in .qa-output/unit-tests/. Rote Tests halten an, außer die Betreffzeile endet
//      mit „(Zwischenstand, Tests rot)“: Dann geht der Push mit Hinweis durch, damit Zwischenstände sicherbar bleiben.
//      Ohne package.json mit scripts.test entfällt der Schritt, ohne node_modules ebenfalls (mit Hinweis).
// Frist: Ein Haken, der seine Frist aus .claude/settings.json (240 s) überschreitet, lässt den Befehl still durch
// (geprobt, Bauplan A2). Darum hält der Wächter nach 150 s selbst an: Der Wecker in `pruefen` beendet die Tests mit
// allen Enkeln (eigene Prozessgruppe) und bricht das Warten ab, `aufraeumen` löscht den Wegwerf-Ordner. Synchrone
// Aufrufe (git, tar) haben die Restzeit als eigene Grenze; eine dabei überschrittene Frist merkt sich der Wächter und
// hält spätestens am Ende an, auch wo ein Fehler sonst übergangen wird. Als Programm zieht eine Sekunde nach der Frist
// zusätzlich eine Notbremse (process.exit), falls `pruefen` trotzdem nicht zurückkommt. WK_PUSH_FRIST_S kann die Frist
// für Tests nur verkürzen.
// Exit 2 hält den Befehl an, der Grund geht an Claude. Ein unerwarteter Fehler hält ebenfalls an (nie still durchlassen).
// Hinweise bei Exit 0 gehen als additionalContext an Claude (geprobt mit Claude Code 2.1.337, 07.12.2026).
// Die Prüfung steckt in `pruefen(eingabe, umgebung)` (Tests rufen sie im selben Prozess auf, nie zwei gleichzeitig);
// den Hauptteil macht `hakenStarten` (befehl-teile.mjs).
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { alsHauptprogramm, anhalten, befehlLesen, DURCH, GIT_OPTIONEN_MIT_WERT, gitOrt, hakenStarten, Halt, MODELLNAMEN, ORDNER_BEFEHLE, SKRIPT_HINWEIS, skriptMit, skriptStelle, suchText } from './befehl-teile.mjs';

const NAME = 'Claude';
const MAIL = 'noreply@anthropic.com';
const ERLAUBTE_MAILS = /^(noreply@anthropic\.com|git@github\.com|[^@\s]+@example\.(com|org|net)|[^@\s]+@\d+x\.(webp|png|jpe?g|avif|svg|gif))$/i;
const SCHLUESSEL = [/\bghp_[A-Za-z0-9]{20,}/, /\bgithub_pat_[A-Za-z0-9_]{20,}/, /\bsk-ant-[A-Za-z0-9_-]{10,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bAKIA[0-9A-Z]{16}\b/];
const COMMIT_BEFEHLE = new Set(['commit', 'merge', 'cherry-pick', 'am', 'rebase', 'revert', 'pull']);
const PUSH_OPTIONEN_MIT_WERT = new Set(['-o', '--push-option', '--receive-pack', '--exec', '--repo']);
const LINT_DATEIEN = /\.(js|jsx|mjs|cjs|ts|tsx|mts|cts)$/;
const ZWISCHENSTAND = /\(Zwischenstand, Tests rot\)\s*$/;
const fristSekunden = umgebung => (wert => (wert > 0 ? Math.min(150, wert) : 150))(Number(umgebung.WK_PUSH_FRIST_S));

// Zustand eines Aufrufs von `pruefen`; `laufBeginnen` setzt ihn zurück.
let UMGEBUNG = process.env;
let FRIST_S = 150;
let START = Date.now();
const rest = () => FRIST_S * 1000 - (Date.now() - START);
let lintAuftraege = []; // { wurzel, hauptordner, quelle, pfad, text } aus gitPruefen, geprüft in lintPruefen
let testAuftraege = []; // { wurzel, hauptordner, quelle, baum, betreff, skript } aus gitPruefen, geprüft in unitTestsPruefen
let hinweise = [];
const wegwerf = []; // Ordner und Dateien, die beim Ende verschwinden
let laufenderTest = null; // Kindprozess mit eigener Gruppe
let warteAbbrechen = null; // bricht das Warten auf den laufenden Test ab (Wecker)
let fristAus = false; // Frist überschritten, auch wenn der Halt dabei übergangen wurde
let fristBei = null; // wo sie zuerst ablief: Die Prüfung am Ende von `pruefen` nennt sonst nur die letzte Phase
let phase = 'Git-Prüfungen'; // für die Meldung bei Fristablauf
let aktiv = false;

function laufBeginnen(umgebung) {
  UMGEBUNG = umgebung;
  FRIST_S = fristSekunden(umgebung);
  START = Date.now();
  lintAuftraege = [];
  testAuftraege = [];
  hinweise = [];
  laufenderTest = null;
  warteAbbrechen = null;
  fristAus = false;
  fristBei = null;
  phase = 'Git-Prüfungen';
}

// Tests samt Enkeln beenden (die Gruppe gehört nur dem Testlauf).
function testBeenden() {
  if (laufenderTest) {
    try { process.kill(-laufenderTest.pid, 'SIGKILL'); } catch { /* schon beendet */ }
  }
}

// Am Ende jedes Aufrufs (finally) und als Programm bei jedem Ende, auch nach der Notbremse.
function aufraeumen() {
  testBeenden();
  laufenderTest = null;
  for (const ort of wegwerf) rmSync(ort, { recursive: true, force: true });
  wegwerf.length = 0;
}

// Wecker: Frist um. Tests beenden und das Warten abbrechen; `pruefen` hält dann mit der Fristmeldung an.
function weckerKlingelt() {
  fristAus = true;
  testBeenden();
  warteAbbrechen?.();
}

function stopp(grund) {
  throw new Halt(`Push-Wächter: ${grund}\n(Regeln: CLAUDE.md, „Feste Regeln“, Punkte Git, Daten und Datenschutz.)`);
}

function fristStopp(wobei = phase) {
  fristAus = true;
  fristBei ??= wobei;
  stopp(`Frist von ${FRIST_S} s überschritten (${fristBei}), darum angehalten. Ein Haken, der seine Frist aus .claude/settings.json überschreitet, ließe den Push still durch; darum hält der Wächter vorher selbst an. Bitte die Ursache klären (z. B. ein hängender Test: \`pnpm test\`), dann neu pushen.`);
}

// execFileSync mit der Restzeit der Frist (ganze Millisekunden, mindestens 1: 0 hieße „ohne Grenze“). Ein Zeitablauf
// hält an; wo ein Fehler übergangen wird, hält `pruefen` am Ende an (fristAus).
function ausfuehren(programm, args, optionen = {}) {
  const wobei = `${phase}, ${programm} ${unterbefehl(args)}`.trim();
  if (rest() <= 0) fristStopp(wobei);
  try {
    return execFileSync(programm, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024, env: UMGEBUNG, ...optionen, timeout: Math.max(1, Math.ceil(rest())) });
  } catch (fehler) {
    if (fehler?.code === 'ETIMEDOUT') fristStopp(wobei);
    throw fehler;
  }
}

// Erstes Wort nach den Optionen (bei git mit -c samt Wert), für die Meldung bei Fristablauf: „git show“ statt
// „git --git-dir=…“.
function unterbefehl(args) {
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '-c') i++;
    else if (!args[i].startsWith('-')) return args[i];
  }
  return '';
}

// Zerlegt einen git-Aufruf in globale Optionen, Unterbefehl und Rest.
function gitAufruf(woerter) {
  if (woerter[0] !== 'git') return null;
  let i = 1;
  while (i < woerter.length && woerter[i].startsWith('-')) i += GIT_OPTIONEN_MIT_WERT.has(woerter[i]) ? 2 : 1;
  return { optionen: woerter.slice(1, i), unterbefehl: woerter[i], rest: woerter.slice(i + 1) };
}

// `start`: der Ordner, in dem der Befehl startet. Liefert je Push { optionen, quellen, ordner }.
function befehlPruefen(befehl, start) {
  const gelesen = befehlLesen(befehl);
  const { teile, skripte } = gelesen;
  const aufrufe = teile.map(gitAufruf);
  const pushes = [];
  aufrufe.forEach((aufruf, index) => {
    if (aufruf?.unterbefehl !== 'push') return;
    const vorher = aufrufe.slice(0, index).find(a => COMMIT_BEFEHLE.has(a?.unterbefehl));
    if (vorher) stopp(`„git ${vorher.unterbefehl}“ und „git push“ stehen im selben Aufruf. Bitte getrennt aufrufen: erst committen, dann pushen. Sonst kann der Wächter den neuen Commit nicht prüfen. (git commit-tree für die Vorschau ist erlaubt.)`);
    pushes.push({ aufruf, stelle: index });
  });
  // Streng: ein `git … push` mitten in einem anderen Aufruf, auch mit Pfad (find -exec /usr/bin/git push; Nachprüfung
  // Tier-PR, K1). befehlTeile liefert den Push hinter find -exec zwar auch einzeln, aber -execdir liefe in jedem
  // Fundordner, und find wiederholt ihn je Fund. In find zählt auch ein Programm aus einer Variablen (-execdir $G push).
  const istGit = wort => wort.replace(/^\$\(→(.+)\)$/, '$1').split('/').pop() === 'git';
  const versteckt = teile.find(w => {
    const g = w.findIndex((x, i) => i > 0 && (istGit(x) || (w[0] === 'find' && x.includes('$'))));
    return g > 0 && w.indexOf('push', g) > g;
  });
  if (versteckt) stopp(`„${versteckt.join(' ')}“ enthält einen Push, den der Wächter nicht prüfen kann. Bitte als einfachen Befehl schreiben: git push -u origin claude/<name>.`);
  // Streng: Das Programm steht erst zur Laufzeit fest ("$GIT" push, $(echo git) push); feste Werte wie G=git; $G push
  // und $(which git) löst befehlTeile auf (zweite Nachprüfung Tier-PR; Werkzeug-PR E, Schritt 3).
  const offen = teile.find(w => w[0].includes('$') && w.includes('push'));
  if (offen) stopp(`In „${offen.join(' ')}“ steht das Programm erst zur Laufzeit fest, danach kommt push. Das kann der Wächter nicht prüfen. Bitte ausschreiben: git push -u origin claude/<name>.`);
  // Streng: Der Unterbefehl steht erst zur Laufzeit fest (P=push; git $P, git $(echo push)), oder ein Git-Alias kann
  // einen Push ausführen (git -c alias.p='!git push' p, git --config-env=alias.p=X p, git config alias.p push && git p;
  // Werkzeug-PR E, Schritt 3f). Aliase, die frühere Befehle oder das Datei-Werkzeug in die Git-Einstellungen
  // geschrieben haben, sieht der Wächter nicht (bewusste Grenze).
  const laufzeit = aufrufe.find(a => a?.unterbefehl?.includes('$'));
  if (laufzeit) stopp(`In „git ${[...laufzeit.optionen, laufzeit.unterbefehl].join(' ')} …“ steht der Git-Unterbefehl erst zur Laufzeit fest. Das kann der Wächter nicht prüfen. Bitte ausschreiben, zum Beispiel: git push -u origin claude/<name>.`);
  const NUR_LESEN = new Set(['--get', '--get-all', '--get-regexp', '--list', '-l', 'get', 'list', '--unset', '--unset-all', 'unset']);
  const alias = aufrufe.find(a => a && (a.optionen.some(o => /\balias\./i.test(o))
    || (a.unterbefehl === 'config' && a.rest.some(r => /^alias\./i.test(r)) && !a.rest.some(r => NUR_LESEN.has(r)))));
  if (alias) stopp(`„git ${[...alias.optionen, alias.unterbefehl ?? ''].join(' ')} …“ legt einen Git-Alias an. Ein Alias kann einen Push verstecken, den der Wächter nicht liest. Bitte ohne Alias arbeiten: git push -u origin claude/<name>.`);
  // Streng: git und push in einem Skript (python3 -c, node -e, Code aus einem Heredoc; Werkzeug-PR E, Schritt 3c).
  // .push( ist in JavaScript ein Array, kein Push; push-waechter ist ein Dateiname.
  const skript = skriptMit(skripte, befehl, text => /\bgit\b/i.test(text) && /(?<![\w.$-])push\b(?!-\w)/.test(text));
  if (skript) stopp(`${skriptStelle(skript)} stehen „git“ und „push“. Einen Push im Skript kann der Wächter nicht prüfen. Bitte direkt aufrufen: git push -u origin claude/<name>. ${SKRIPT_HINWEIS}`);
  if (pushes.length === 0) return [];
  // Streng vor jedem Push (Code-Prüfung E3d, S1): Ein Wagenrücklauf gehört für bash zum Wort, der Leser nimmt ihn als
  // Leerzeichen (cd /x\r scheitert in bash, mit ; liefe der Push im Startordner). Ein Programm, das erst zur Laufzeit
  // feststeht (c${X}d, $(echo cd)), kann vor dem Push den Ordner wechseln.
  if (befehl.includes('\r')) stopp(`Im Befehl steht ein Wagenrücklauf (\\r). Für bash gehört er zum Wort davor, ich lese ihn als Leerzeichen; ein cd oder ein Ziel liefe dann anders, als ich rechne. Bitte ohne \\r schreiben: git push -u origin claude/<name>.`);
  const vorLaufzeit = teile.slice(0, Math.max(...pushes.map(({ stelle }) => stelle))).find(w => /[$`]/.test(w[0]));
  if (vorLaufzeit) stopp(`Vor dem Push steht „${vorLaufzeit.join(' ')}“: Das Programm steht erst zur Laufzeit fest und kann den Ordner wechseln (zum Beispiel c\${X}d). ${ORDNER_HINWEIS}`);
  // Streng: GIT_*-Angaben neben einem Push (`GIT_DIR=… git push`, `env GIT_DIR=…`, `export GIT_INDEX_FILE=…`) lenken
  // Git in ein anderes Repository, als der Wächter prüft; befehlTeile wirft Vorsätze weg (Nachprüfung A2, Z3). Gesucht
  // wird im Text ohne Anführungszeichen und Backslashes (`export GI""T_DIR=…`, Code-Prüfung E2, S1). Bewusste Grenze:
  // Ein Name, den erst die Shell zusammensetzt (`${G}_DIR`), steht nicht im Text.
  const angabe = suchText(befehl).match(/(?:^|[^\w/.-])(GIT_[A-Z0-9_]+)/);
  if (angabe) stopp(`Neben dem Push steht „${angabe[1]}“. GIT_*-Angaben lenken Git in ein anderes Repository oder einen anderen Index, als ich prüfe. Bitte ohne sie pushen: git push -u origin claude/<name>.`);
  const geprueft = pushes.map(({ aufruf }) => pushPruefen(aufruf));
  const ordner = ordnerJePush(gelesen, start, pushes.map(({ stelle }) => stelle), {
    cdpath: /\bCDPATH\b/.test(suchText(befehl)), zitierteTilde: /["'\\]~/.test(befehl), angabe: suchText(befehl).match(/\b(HOME|PWD|OLDPWD)\b/)?.[1],
  });
  return geprueft.map((pruefung, k) => ({ ...pruefung, ordner: ordner.get(pushes[k].stelle) }));
}

// ---- Ordner des Pushs (M4a; Werkzeug-PR E, Schritt 3d) ----
// Vorher prüfte der Wächter immer den Ordner, in dem der Befehl startet; bei `cd <anderes Repository> && git push …`
// lief der Push woanders, und ein Commit mit fremdem Autor ging durch (im Wegwerf-Repository belegt). Jetzt rechnet er
// nach: Stehen vor dem letzten Push cd, pushd oder popd, muss der Befehl einfach sein (befehlLesen: nur Aufrufe mit &&,
// ; und Zeilenumbruch, jeder so, wie die Shell ihn ausführt). Dann geht er die Aufrufe der Reihe nach durch, mit dem
// Startordner, HOME und einem eigenen Stapel für pushd und popd. Alles, was sich so nicht sicher nachrechnen lässt,
// hält an, auch wenn der Push im Ziel sauber wäre: Klammern, ||, &, $( … ), Variablen, Muster, cd -, cd -P,
// mehrere Ziele, ~name, ~+, ~-, ~ in Anführungszeichen, CDPATH bei relativen Zielen, Ordner, die es nicht gibt, pushd ohne Ziel oder mit +N/-n, popd
// ohne eigenes pushd, source und . vor dem Push, Ordnerwechsel nur für einen Befehl (env -C, sudo -D, sudo -i).
// Ein cd, das nicht am Anfang seiner Kette steht (git push A && cd x; git push B), läuft nur, wenn alles davor
// gelingt: Für Pushes in späteren Ketten steht der Ordner dann nicht fest. Eine Pipe ist erlaubt (cd x && git push … |
// tail -3), nur ein cd darin nicht: Es liefe in einer eigenen Unterschale (Code-Prüfung E3d, S3).
// Dazu hält an, was bash cd anders rechnen lässt als mich (Code-Prüfung E3d, S1, alle in echtem bash geprobt): HOME,
// PWD oder OLDPWD im Befehl (cd liest sie aus der Shell, ich nehme die Werte des Hakens), set -P und set -o physical,
// shopt, dirs und enable vor dem Push, Umleitungen am cd außer nach /dev/null, >&1 und >&2 (scheitert die
// Umleitung, läuft cd nicht), und rm, mv, rmdir, ln oder git worktree vor dem Push (ich prüfe die Ordner, wie sie
// jetzt sind). trap mit Code liest befehlLesen als eigenen Aufruf, der Aufbau ist dann nicht einfach; trap ohne Code
// ändert nichts am Ordner (trap stand hier erst doppelt; eine Gegenprobe ohne trap blieb grün). Bewusste Grenzen: cp,
// rsync oder tar können ein Repository in einen geprüften Ordner kopieren, und Funktionen oder Aliase, die die Shell
// von Claude Code vorab lädt, sehe ich nicht.
const ORDNER_HINWEIS = 'Bitte den Ordner im Push selbst nennen: git -C <ordner> push -u origin claude/<name>.';
const SHELL_ZUSTAND = new Set(['shopt', 'dirs', 'enable']);
const ORDNER_AENDERN = new Set(['rm', 'mv', 'rmdir', 'ln']);
const harmlos = ({ op, ziel }) => (ziel === '' ? /^\d*>&[12]$/.test(op) : ziel === '/dev/null');

// Liefert eine Map: Stelle des Pushs in `teile` → Ordner, in dem er läuft.
function ordnerJePush({ teile, ordnerwechsel, einfach, grund, ketten, pipes, umleitungen }, start, stellen, imBefehl) {
  if (ordnerwechsel.length) stopp(`„${ordnerwechsel[0]}“ wechselt den Ordner für einen einzelnen Befehl. In welchem Ordner ein Push dann läuft, rechne ich nicht nach. ${ORDNER_HINWEIS}`);
  const letzter = Math.max(...stellen);
  const wechselt = w => ORDNER_BEFEHLE.has(w[0]) || w[0] === 'source' || w[0] === '.';
  const vorher = teile.slice(0, letzter);
  if (!vorher.some(wechselt)) return new Map(stellen.map(stelle => [stelle, start]));
  if (!einfach) stopp(`Vor dem Push wechselt der Befehl den Ordner (cd, pushd, popd oder source), aber nicht in einer einfachen Folge mit &&, ; oder |. Hier steht: ${grund}. In welchem Ordner der Push läuft, kann ich so nicht sicher nachrechnen. ${ORDNER_HINWEIS}`);
  if (imBefehl.angabe) stopp(`Neben dem Ordnerwechsel steht „${imBefehl.angabe}“: cd liest HOME, PWD und OLDPWD aus der Shell, ich nehme die Werte des Hakens. ${ORDNER_HINWEIS}`);
  const shell = vorher.find(w => SHELL_ZUSTAND.has(w[0]) || (w[0] === 'set' && w.slice(1).some(a => /^[-+][^-]*P/.test(a) || a === 'physical')));
  if (shell) stopp(`Vor dem Push steht „${shell.join(' ')}“: Das ändert, wie die Shell cd, pushd und popd ausführt (Schalter, Stapel, eingebaute Befehle). ${ORDNER_HINWEIS}`);
  const aendert = vorher.find(w => ORDNER_AENDERN.has(w[0]) || gitAufruf(w)?.unterbefehl === 'worktree');
  if (aendert) stopp(`Vor dem Push steht „${aendert.join(' ')}“: Das kann Ordner löschen, verschieben oder umlenken; ich prüfe sie so, wie sie jetzt sind. ${ORDNER_HINWEIS}`);
  const ordner = new Map();
  const stapel = [];
  let hier = start;
  let unsicher = null; // { kette, befehl }: cd mitten in einer Kette
  for (let i = 0; i <= letzter; i++) {
    const w = teile[i];
    if (stellen.includes(i)) {
      if (unsicher && ketten[i] > unsicher.kette) stopp(`„${unsicher.befehl}“ steht mitten in einer Kette mit &&: Es läuft nur, wenn alles davor gelingt. In welchem Ordner der Push danach läuft, steht darum nicht fest. ${ORDNER_HINWEIS}`);
      ordner.set(i, hier);
    } else if (w[0] === 'source' || w[0] === '.') {
      stopp(`Vor dem Push steht „${w.join(' ')}“: Ein eingelesenes Skript kann den Ordner wechseln. ${ORDNER_HINWEIS}`);
    } else if (ORDNER_BEFEHLE.has(w[0])) {
      if (pipes[i]) stopp(`„${w.join(' ')}“ steht in einer Pipe: Dort läuft es in einer eigenen Unterschale, danach gilt wieder der Ordner davor. ${ORDNER_HINWEIS}`);
      const umleitung = umleitungen[i].find(u => !harmlos(u));
      if (umleitung) stopp(`„${w.join(' ')}“ hat die Umleitung „${umleitung.op}${umleitung.ziel}“: Scheitert sie, läuft ${w[0]} nicht. Erlaubt sind dort nur /dev/null, >&1 und >&2. ${ORDNER_HINWEIS}`);
      hier = wechseln(w, hier, stapel, imBefehl);
      if (i > 0 && ketten[i - 1] === ketten[i]) unsicher ??= { kette: ketten[i], befehl: w.join(' ') };
    }
  }
  return ordner;
}

const istOrdner = ort => {
  try {
    return statSync(ort).isDirectory();
  } catch {
    return false; // gibt es nicht
  }
};

// Ein cd, pushd oder popd wie die Shell (ohne -P: logisch, .. nimmt den letzten Teil des Pfads weg). Liefert den neuen
// Ordner; `stapel` ist der Stapel von pushd und popd in diesem Befehl. `imBefehl`: steht CDPATH im Befehl, steht dort
// ein ~ in Anführungszeichen oder nach \ (der Leser entfernt beides, die Shell setzt dort kein HOME ein).
function wechseln(woerter, hier, stapel, { cdpath, zitierteTilde }) {
  const [befehl, ...args] = woerter;
  const text = woerter.join(' ');
  const halt = grund => stopp(`„${text}“: ${grund} ${ORDNER_HINWEIS}`);
  let i = 0;
  if (befehl === 'cd' && args[i] === '-L') i++;
  if (args[i] === '--') i++;
  const ziele = args.slice(i);
  if (befehl === 'popd') {
    if (ziele.length) halt('popd mit Angaben rechne ich nicht nach.');
    if (stapel.length === 0) halt('popd ohne pushd davor im selben Befehl nimmt einen Ordner vom Stapel der Shell, den ich nicht kenne.');
    return stapel.pop();
  }
  // Erst Schalter, dann die Zahl der Ziele: cd -P x meldete vorher „Mehr als ein Ziel“ (Code-Prüfung E3d, S3).
  if (/^[-+]/.test(ziele[0] ?? '')) halt(`„${ziele[0]}“ (Schalter, cd - oder Stapelplatz) rechne ich nicht nach.`);
  if (ziele.length > 1) halt('Mehr als ein Ziel.');
  let ziel = ziele[0];
  if (ziel === undefined) {
    if (befehl === 'pushd') halt('pushd ohne Ziel tauscht Ordner auf dem Stapel der Shell, den ich nicht kenne.');
    if (!UMGEBUNG.HOME) halt('cd ohne Ziel führt in den Heimatordner, aber HOME ist nicht gesetzt.');
    ziel = UMGEBUNG.HOME;
  } else if (/[$`*?[{]/.test(ziel)) {
    halt(`Im Ziel „${ziel}“ setzt erst die Shell etwas ein (Variable oder Muster).`);
  } else if (ziel.startsWith('~') && zitierteTilde) {
    // Code-Prüfung E3d, V2: cd "~" scheitert in bash, mit ; liefe der Push im Startordner.
    halt('Im Befehl steht ~ in Anführungszeichen oder nach \\. Dort setzt die Shell den Heimatordner nicht ein, cd scheitert.');
  } else if (ziel === '~' || ziel.startsWith('~/')) {
    if (!UMGEBUNG.HOME) halt('~ steht für den Heimatordner, aber HOME ist nicht gesetzt.');
    ziel = UMGEBUNG.HOME + ziel.slice(1);
  } else if (/^~[+-]/.test(ziel)) {
    halt(`„${ziel}“ steht für einen Ordner der Shell (~+ für PWD, ~- für OLDPWD, mit Zahl ein Platz im Stapel von pushd), den ich nicht nachrechne.`);
  } else if (ziel.startsWith('~')) {
    halt(`„${ziel}“ ist der Heimatordner eines anderen Benutzers.`);
  } else if (!path.isAbsolute(ziel) && !/^\.\.?(\/|$)/.test(ziel) && (UMGEBUNG.CDPATH || cdpath)) {
    halt(`Mit CDPATH sucht die Shell „${ziel}“ auch in anderen Ordnern. Bitte mit ./ oder als absoluten Pfad schreiben.`);
  }
  // Wie bash (cd -L): .. nimmt den letzten Teil weg, aber nur, wenn es den Pfad bis dahin als Ordner gibt. In bash
  // scheitert cd nichtda/../x; mit ; danach liefe der Push im alten Ordner (path.resolve allein rechnete x).
  const fehlt = ort => halt(existsSync(ort) ? `${ort} ist kein Ordner.` : `Den Ordner ${ort} gibt es nicht.`);
  let neu = path.isAbsolute(ziel) ? path.parse(hier).root : hier;
  for (const teil of ziel.split('/')) {
    if (teil === '..' && !istOrdner(neu)) fehlt(neu);
    neu = path.join(neu, teil);
  }
  if (!istOrdner(neu)) fehlt(neu);
  if (befehl === 'pushd') stapel.push(hier);
  return neu;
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

// Steht die Quelle als Name oder SHA da, auch wenn das Objekt fehlt? Jeder andere Fehler als Exit 1 zählt als „ja“.
function nameBekannt(git, quelle) {
  try {
    git('rev-parse', '--verify', '--quiet', quelle);
    return true;
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    return fehler?.status !== 1;
  }
}

function gitPruefen(ordner, { optionen, quellen }) {
  // Alles ab der Wurzel des Arbeitsbaums: Pfadangaben (`ls-tree <quelle> -- <pfad>`) und `git archive` gälten sonst nur
  // für den Unterordner, in dem der Befehl läuft (Schlussprüfung A2, V2: Fehlalarm „Unit-Tests rot“; K-d: Symlink nicht
  // erkannt). Repository und Wurzel bestimmt gitOrt (befehl-teile.mjs) einmal mit den Optionen des Push-Befehls (-C,
  // --git-dir, --work-tree, auch relativ und aus einem Unterordner: A2, N1 und N4) und mit absoluten Pfaden; jeder
  // weitere Aufruf läuft von der Wurzel aus. Kein Repository: git push scheitert selbst. Jeder andere Git-Fehler hält
  // an, statt still nichts zu prüfen (A2, Idee 3).
  let ort;
  try {
    ort = gitOrt(ordner, { optionen, umgebung: UMGEBUNG, ausfuehren });
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    const meldung = String(fehler.message).split('\n')[0];
    // `-c` aus dem Push (etwa `-c safe.directory=*`) übernimmt der Wächter nicht (Code-Prüfung E2, S2).
    const besitz = /dubious ownership/i.test(meldung) ? ' Angaben mit -c aus dem Push (etwa safe.directory) übernehme ich nicht.' : '';
    stopp(`${meldung}. So kann ich die ungepushten Commits nicht prüfen.${besitz} Bitte die Ursache klären, dann neu pushen.`);
  }
  if (!ort) return;
  const { git } = ort;
  for (const quelle of new Set(quellen)) {
    try {
      git('rev-parse', '--verify', '--quiet', `${quelle}^{commit}`);
    } catch (fehler) {
      if (fehler instanceof Halt) throw fehler;
      // Exit 1: Quelle gibt es nicht, git push scheitert selbst, es geht nichts hinaus. Kennt Git den Namen aber ohne
      // ^{commit}, fehlt nur das Objekt (falsches Objektverzeichnis, beschädigtes Repository): anhalten, statt nichts
      // zu prüfen (Code-Prüfung E2, V2).
      if (fehler?.status === 1 && !nameBekannt(git, quelle)) continue;
      if (fehler?.status === 1) stopp(`Git kennt „${quelle}“, findet den Commit dazu aber nicht (Objekt fehlt). So kann ich die ungepushten Commits nicht prüfen. Bitte das Repository prüfen (git fsck), dann neu pushen.`);
      stopp(`Git kann die Quelle „${quelle}“ nicht lesen (${String(fehler?.stderr || fehler?.message).trim().split('\n')[0]}). Bitte die Ursache klären, dann neu pushen.`);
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

    // 2b. Keine Modellnamen in Betreffzeilen (Regel: keine Modellkennungen in Commits, PR-Texten und CHANGELOG; die
    // Abschlusszeilen im Nachrichtentext sind vorgegeben und zählen nicht). Ganze Wörter, ohne Groß- und Kleinschreibung.
    const mitModell = commits.filter(([, , , , , s]) => MODELLNAMEN.test(s));
    if (mitModell.length) {
      const zeilen = mitModell.slice(0, 8).map(([h, , , , , s]) => `  ${h} ${s}`).join('\n');
      stopp(`Modellname in der Betreffzeile ungepushter Commits auf „${quelle}“:\n${zeilen}\nBitte umschreiben, z. B. „Schlussprüfung“ oder „Helfer-Modelle“ statt des Namens; „Haiku“ als Gedichtform heißt im Betreff „Kurzgedicht“. Beim letzten Commit: git -c user.name=${NAME} -c user.email=${MAIL} commit --amend (Abschlusszeilen behalten). Bei älteren erst nachfragen.`);
    }

    // 3. Leerzeichen am Zeilenende und Konfliktmarken. git log --check endet bei Funden mit einem Fehler. Einen Merge-
    // Commit zeigt git log sonst ohne Änderungen (auch mit -c oder --cc meldet --check dort nichts, geprobt mit Git 2.43).
    // --diff-merges=remerge zeigt als gewöhnlichen Diff, was der Merge selbst gegenüber dem automatischen Zusammenführen
    // seiner Eltern ändert (Konfliktlösung, zusätzliche Zeilen), nicht die schon gepushte Gegenseite (Schlussprüfung
    // Fleisch-Paket 1, B5; Werkzeug-PR E, Schritt 3h). Merges mit mehr als zwei Eltern sind nicht geprobt.
    const merges = '--diff-merges=remerge';
    let pruefung = '';
    try { pruefung = git('log', '--check', merges, '--format=Commit %h %s', ...bereich); } catch (fehler) { pruefung = String(fehler.stdout || ''); }
    if (pruefung.split('\n').some(zeile => zeile.trim() && !zeile.startsWith('Commit '))) {
      stopp(`git diff --check meldet Probleme in ungepushten Commits auf „${quelle}“:\n${pruefung.trim().split('\n').slice(0, 15).join('\n')}`);
    }

    // 4. Daten in hinzugefügten Zeilen, Commit-Nachrichten und neuen Dateien.
    const privat = (UMGEBUNG.WK_PRIVAT || '').split('|').map(m => m.trim().toLowerCase()).filter(m => m.length >= 3);
    const funde = [];
    const textPruefen = (text, ort) => {
      for (const mail of text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || []) {
        if (!ERLAUBTE_MAILS.test(mail)) funde.push(`${ort}: E-Mail-Adresse (${mail.replace(/^(.).*@/, '$1…@')})`);
      }
      if (SCHLUESSEL.some(muster => muster.test(text))) funde.push(`${ort}: sieht aus wie ein Schlüssel oder Token`);
      const klein = text.toLowerCase();
      if (privat.some(muster => klein.includes(muster))) funde.push(`${ort}: enthält ein Muster aus WK_PRIVAT`);
    };
    // „+++ “ ist nur im Kopf einer Datei (zwischen „diff --git“ und dem ersten @@) der Dateiname; im Abschnitt ist es eine
    // neue Zeile, die mit „++ “ beginnt, und wird geprüft (vorher galt sie als Dateiname und blieb ungeprüft).
    let commit = '', datei = '', kopf = false;
    for (const zeile of git('log', '-p', '--no-color', '--no-ext-diff', merges, '--format=Commit %h', ...bereich).split('\n')) {
      if (zeile.startsWith('Commit ')) { commit = zeile.slice(7); kopf = false; continue; }
      if (zeile.startsWith('diff --git ')) { kopf = true; continue; }
      if (kopf && zeile.startsWith('+++ ')) { datei = zeile.replace(/^\+\+\+ (b\/)?/, ''); continue; }
      if (zeile.startsWith('@@')) { kopf = false; continue; }
      if (!kopf && zeile.startsWith('+')) textPruefen(zeile.slice(1), `${commit} ${datei}`);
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
    const { wurzel } = ort;
    if (!wurzel) stopp(`Das Repository in ${ort.gitDir} hat keinen Arbeitsbaum. Gepusht wird aus dem Arbeitsordner: git push -u origin claude/<name>.`);
    for (const pfad of dateien('AM').filter(p => LINT_DATEIEN.test(p))) {
      try {
        if (git('ls-tree', quelle, '--', pfad).startsWith('120000')) continue; // Symlink: Inhalt ist nur der Zielpfad
        lintAuftraege.push({ wurzel, hauptordner: path.dirname(ort.gemeinsam), quelle, pfad, text: git('show', `${quelle}:${pfad}`) });
      } catch { /* später wieder gelöscht */ }
    }
    // 6. Unit-Tests vormerken, wenn der Stand der Quelle eine package.json mit scripts.test hat.
    let paket = null;
    try { paket = git('show', `${quelle}:package.json`); } catch { /* keine package.json: kein Testlauf */ }
    const skript = paket === null ? '' : JSON.parse(paket)?.scripts?.test;
    if (typeof skript === 'string' && skript.trim()) {
      testAuftraege.push({
        wurzel, hauptordner: path.dirname(ort.gemeinsam), quelle, skript,
        baum: git('rev-parse', `${quelle}^{tree}`).trim(),
        betreff: git('log', '-1', '--format=%s', quelle).trim(),
        archiv: ziel => git('archive', '--format=tar', `--output=${ziel}`, quelle),
      });
    }
    if (funde.length) {
      stopp(`Möglicherweise private Daten in ungepushten Commits auf „${quelle}“:\n${[...new Set(funde)].slice(0, 12).map(f => '  ' + f).join('\n')}\nNur ausgedachte Testdaten ins Repository (CLAUDE.md, „Daten“). Bei einem Fehlalarm: Muster im Wächter ergänzen, nicht umgehen.`);
    }
  }
}

// 5. Lint mit dem ESLint des Repositorys (eine Instanz je Ordner, Texte aus Git). Genommen wird der erste Ordner aus
// Arbeitsordner und Hauptordner, der ein eigenes ESLint und eine eslint.config.* hat, nie ein globales (Node sucht sonst
// auch weiter oben). Den Hauptordner braucht ein Nebenordner ohne node_modules (Schlussprüfung Fleisch-Paket 1, B4) und
// eine Wurzel, die nicht der echte Arbeitsordner ist (--git-dir aus einem Unterordner, --work-tree=/tmp; Code-Prüfung E2,
// S4); beides fiel vorher still weg. Die Einstellungen kommen aus demselben Ordner wie das ESLint, weil sie ihre Plugins
// von dort laden. Findet sich keiner, sagt es ein Hinweis, die CI prüft dann.
const ESLINT_CONFIG = /^eslint\.config\.(js|mjs|cjs|ts|mts|cts)$/;
const lintOrdner = ordner => existsSync(path.join(ordner, 'node_modules', 'eslint', 'package.json'))
  && readdirSync(ordner).some(name => ESLINT_CONFIG.test(name));
async function lintPruefen() {
  phase = 'Lint';
  const funde = [];
  const jeOrdner = new Map();
  for (const auftrag of lintAuftraege) {
    const ordner = [auftrag.wurzel, auftrag.hauptordner].find(o => existsSync(o) && lintOrdner(o));
    if (!ordner) {
      const hinweis = `Lint für „${auftrag.quelle}“ übersprungen: weder in ${auftrag.wurzel} noch im Hauptordner ${auftrag.hauptordner} ein eigenes ESLint mit eslint.config.* (\`pnpm install --frozen-lockfile\`). Die CI prüft ihn.`;
      if (!hinweise.includes(hinweis)) hinweise.push(hinweis);
      continue;
    }
    jeOrdner.set(ordner, [...(jeOrdner.get(ordner) || []), auftrag]);
  }
  for (const [ordner, auftraege] of jeOrdner) {
    const eigenes = path.join(ordner, 'node_modules', 'eslint', 'package.json');
    const { ESLint } = await import(pathToFileURL(createRequire(eigenes).resolve('eslint')).href);
    const eslint = new ESLint({ cwd: ordner });
    for (const { quelle, pfad, text } of auftraege) {
      const datei = path.join(ordner, pfad);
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

// 6. Unit-Tests im Stand des Commits, je Baum einmal.
async function unitTestsPruefen() {
  const nodeOrdner = existsSync('/opt/node24/bin/node') ? '/opt/node24/bin' : path.dirname(process.execPath);
  // Ohne GIT_*: Eine geerbte Angabe wie GIT_DIR ließe git init, git add und die Tests im falschen Repository arbeiten.
  // Ohne NODE_TEST_CONTEXT: Läuft der Haken selbst in einem Testlauf, ließe ein geerbter Wert `node --test` alle Tests
  // still aus, mit Exit 0, also falsch grün (so in scripts/gegenprobe.mjs gesehen, Werkzeug-PR E, Schritt 4).
  const umgebung = Object.fromEntries(Object.entries(UMGEBUNG).filter(([name]) => !name.startsWith('GIT_') && name !== 'NODE_TEST_CONTEXT'));
  const erledigt = new Set();
  for (const auftrag of testAuftraege) {
    if (erledigt.has(auftrag.baum)) continue;
    erledigt.add(auftrag.baum);
    phase = `Unit-Tests für „${auftrag.quelle}“`;
    const module = [auftrag.wurzel, auftrag.hauptordner].map(o => path.join(o, 'node_modules')).find(o => existsSync(o));
    if (!module) {
      hinweise.push(`Unit-Tests für „${auftrag.quelle}“ übersprungen: kein node_modules im Ordner oder im Hauptordner (\`pnpm install --frozen-lockfile\`). Die CI prüft sie.`);
      continue;
    }
    const version = ausfuehren(path.join(nodeOrdner, 'node'), ['--version']).trim();
    const merker = path.join(auftrag.wurzel, '.qa-output', 'unit-tests', `${auftrag.baum}-${version}.json`);
    if (existsSync(merker)) continue;

    const ordner = mkdtempSync(path.join(tmpdir(), 'wk-push-tests-'));
    wegwerf.push(ordner, `${ordner}.tar`);
    auftrag.archiv(`${ordner}.tar`);
    ausfuehren('tar', ['-xf', `${ordner}.tar`, '-C', ordner]);
    rmSync(`${ordner}.tar`, { force: true });
    ausfuehren('git', ['init', '-q'], { cwd: ordner, env: umgebung });
    ausfuehren('git', ['add', '-A'], { cwd: ordner, env: umgebung });
    symlinkSync(module, path.join(ordner, 'node_modules'));

    const beginn = Date.now();
    const ausgabe = [];
    let laenge = 0;
    const merke = stueck => { ausgabe.push(stueck); laenge += stueck.length; while (laenge > 512 * 1024 && ausgabe.length > 1) laenge -= ausgabe.shift().length; };
    const ende = await new Promise((fertig, fehler) => {
      if (rest() <= 0) fristStopp();
      const kind = spawn('sh', ['-c', auftrag.skript], {
        cwd: ordner, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...umgebung, PATH: [nodeOrdner, path.join(ordner, 'node_modules', '.bin'), UMGEBUNG.PATH].join(path.delimiter) },
      });
      laufenderTest = kind;
      // Der Wecker bricht das Warten ab, ohne auf „close“ zu warten (der Ordner bleibt dann für aufraeumen).
      warteAbbrechen = () => { try { fristStopp(); } catch (halt) { fehler(halt); } };
      kind.stdout.setEncoding('utf8').on('data', merke);
      kind.stderr.setEncoding('utf8').on('data', merke);
      kind.on('error', fehler);
      // Endet der Testlauf, gehen übrige Enkel gleich mit (die Gruppe gehört nur ihm); sonst hielten sie die Ausgabe
      // offen, und „close“ käme erst mit der Frist.
      kind.on('exit', () => { try { process.kill(-kind.pid, 'SIGKILL'); } catch { /* keine mehr da */ } });
      kind.on('close', (code, signal) => fertig({ code, signal }));
    });
    laufenderTest = null;
    warteAbbrechen = null;
    rmSync(ordner, { recursive: true, force: true });

    const sekunden = Math.round((Date.now() - beginn) / 100) / 10;
    if (ende.code === 0) {
      mkdirSync(path.dirname(merker), { recursive: true });
      writeFileSync(merker, `${JSON.stringify({ baum: auftrag.baum, node: version, quelle: auftrag.quelle, sekunden, frist_s: FRIST_S, zeit: new Date().toISOString() })}\n`);
      continue;
    }
    const text = ausgabe.join('');
    const rote = [...new Set(text.split('\n').filter(z => /^\s*(✖|not ok\b)/.test(z)).map(z => z.trim()))];
    const summe = text.split('\n').find(z => /^ℹ fail \d+/.test(z.trim()))?.trim();
    const zeilen = (rote.length ? rote.slice(0, 10) : text.trim().split('\n').slice(-15)).map(z => `  ${z}`).join('\n');
    const kopf = `Unit-Tests rot im Stand von „${auftrag.quelle}“ (Baum ${auftrag.baum.slice(0, 7)}, Exit ${ende.code ?? ende.signal}, ${sekunden} s${summe ? `, ${summe.replace(/^ℹ /, '')}` : ''}):\n${zeilen}`;
    if (ZWISCHENSTAND.test(auftrag.betreff)) {
      hinweise.push(`${kopf}\nDurchgelassen, weil die Betreffzeile mit „(Zwischenstand, Tests rot)“ endet. Vor dem PR muss der Stand grün sein.`);
      continue;
    }
    stopp(`${kopf}\nBitte beheben und neu committen; \`pnpm test\` zeigt alles. Einen ehrlichen Zwischenstand mit roten Tests lässt der Wächter nur durch, wenn die Betreffzeile mit „(Zwischenstand, Tests rot)“ endet (CLAUDE.md, „Laufend sichern“).`);
  }
}

export async function pruefen(eingabe, umgebung = process.env) {
  const befehl = eingabe?.tool_input?.command;
  // Vorfilter: push im Text, oder git mit $ (Unterbefehl zur Laufzeit: P=pu; git ${P}sh) oder mit alias. (ein Alias
  // kann push heißen: git --config-env=alias.p=X p). Werkzeug-PR E, Schritt 3f.
  const text = typeof befehl === 'string' ? suchText(befehl) : '';
  if (!/\bpush\b/.test(text) && !(/\bgit\b/.test(text) && /\$|\balias\./i.test(text))) return DURCH;
  if (aktiv) throw new Error('pruefen läuft schon (Zustand je Aufruf: nicht gleichzeitig aufrufen)');
  aktiv = true;
  laufBeginnen(umgebung);
  // Wecker für die ganze Prüfung; er greift, sobald die Ereignisschleife frei ist (Lint, Tests).
  const wecker = setTimeout(() => weckerKlingelt(), rest());
  try {
    try {
      const start = eingabe.cwd || UMGEBUNG.CLAUDE_PROJECT_DIR || process.cwd();
      for (const pruefung of befehlPruefen(befehl, start)) gitPruefen(pruefung.ordner, pruefung);
      await lintPruefen();
      await unitTestsPruefen();
      if (fristAus || rest() <= 0) fristStopp();
    } catch (fehler) {
      if (fehler instanceof Halt) throw fehler;
      stopp(`Unerwarteter Fehler im Wächter, darum angehalten: ${String(fehler?.message || fehler).split('\n')[0]}\nBitte die Ursache beheben (z. B. Ordner prüfen), nicht umgehen.`);
    }
    if (hinweise.length) return { exit: 0, stdout: JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: `Push-Wächter: ${hinweise.join('\n')}` } }) };
    return DURCH;
  } catch (fehler) {
    if (fehler instanceof Halt) return anhalten(fehler.message);
    throw fehler;
  } finally {
    clearTimeout(wecker);
    aufraeumen();
    UMGEBUNG = process.env;
    aktiv = false;
  }
}

// Als Programm: Notbremse, falls `pruefen` trotz Wecker nicht zurückkommt (ein Warten, das der Wecker nicht abbrechen
// kann): eine Sekunde nach der Frist anhalten, lange vor der Frist aus .claude/settings.json, die den Push still
// durchließe. Beim Ende räumt `aufraeumen` auf, auch nach process.exit.
// Bricht Claude Code den Haken ab (Abbruch durch den Nutzer, eigene Frist aus .claude/settings.json), schickt es SIGTERM
// (geprobt mit `claude -p` und einem Probe-Haken, Werkzeug-PR E, Schritt 4). Ohne eigene Handler endete Node dabei ohne
// `exit`: Der Testlauf lief weiter, der Wegwerf-Ordner blieb liegen (Schlussprüfung A2, K-b).
if (alsHauptprogramm(import.meta.url)) {
  process.on('exit', () => aufraeumen());
  for (const [signal, code] of [['SIGTERM', 143], ['SIGINT', 130], ['SIGHUP', 129]]) process.on(signal, () => process.exit(code));
  setTimeout(() => {
    process.stderr.write(`Push-Wächter: Notbremse ${fristSekunden(process.env) + 1} s nach dem Start: Die Prüfung kam trotz Frist nicht zurück (${phase}), darum angehalten. Bitte den Wächter prüfen (Wecker in pruefen), dann neu pushen.\n`);
    process.exit(2);
  }, fristSekunden(process.env) * 1000 + 1000).unref();
}
export const haken = { name: 'Push-Wächter', pruefen };
await hakenStarten(import.meta.url, haken);
