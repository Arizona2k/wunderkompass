#!/usr/bin/env node
// Beleg für einen Stand: Lief die ganze Prüfkette für genau diesen Commit grün?
// Anlass: Auf dem Schriften-Branch lief zweimal die Vollprüfung auf GitHub ohne lokale Prüfkette auf dem Stand, beide
// Male kamen späte Funde (Technik-Prüfung Schriften, 01.12.2026, D1). Der Beleg-Wächter
// (.claude/hooks/beleg-waechter.mjs) fragt dieses Skript vor dem Handstart der Vollprüfung.
//
//   node scripts/beleg.mjs --start    erster Schritt von `pnpm run check`: hält an, solange ein Browser-Lauf dist/ prüft
//                                     (scripts/lauf-sperre.mjs), sonst merkt es HEAD und ob alles gesichert ist
//   node scripts/beleg.mjs --merken   letzter Schritt von `pnpm run check` (läuft nur, wenn alles davor grün war, die
//                                     Kette ist mit && verbunden): schreibt den Beleg für den Commit vom Start
//   node scripts/beleg.mjs <commit>   Exit 0, wenn der Commit belegt ist, sonst Exit 1, jeweils mit Grund
//
// Belegt ist ein Commit auf zwei Wegen:
//   1. Lokal: Es gibt einen Beleg für ihn oder für einen Vorgänger, nach dem nur Übertrags-Pfade geändert wurden
//      (uebertragbar unten; dieselbe Regel wie „Beleg-Lauf auf einem älteren Commit“ in docs/fehler-nicht-wiederholen.md).
//   2. Auf GitHub: Der neueste fertige Pflicht-Check „Required quality checks“ für diesen Commit ist grün. Abgebrochene
//      und noch laufende Läufe zählen dabei nicht: Derselbe Commit ist derselbe Code (Schlussprüfung, V4: Bei 81a1f9d war
//      der grüne Lauf der ältere, der neuere abgebrochen). Ein neuerer roter Lauf hebt den grünen auf: Dann wackelt
//      etwas, und die Vollprüfung wartet (Nachprüfung, N2). Merge und Auto-Merge werten im Beleg-Wächter
//      dagegen den neuesten Lauf je Name. Der Pflicht-Check führt dieselben Schritte aus wie `pnpm run check`
//      (tests/browser-suites.test.mjs prüft das). So muss ein neuer Chat nichts neu laufen lassen, wenn die CI den Stand
//      schon geprüft hat. Genau genommen prüft die CI bei einem PR den
//      Commit zusammengeführt mit dem damaligen Stand der Basis (Code-Prüfung, k10). Der Unterschied zählt kaum: Die
//      Vollprüfung startet nur auf Arbeits-Branches, und deren Basis ist test-live, das sich nur durch geprüfte Merges
//      ändert.
//
// Ein Sichern während der Prüfkette (Laufend sichern, Helferberichte) kostet den Beleg nicht, solange es nur
// Übertrags-Pfade berührt. Belegt wird immer der Commit vom Start, denn genau den haben die Prüfungen gesehen.
// Bekannte Grenze: Verglichen wird der Stand am Start mit dem am Ende. Eine Code-Änderung, die vor dem Ende wieder weg
// ist (zurückgenommen, git stash, Branch hin und zurück), sieht der Beleg nicht (Schlussprüfung, K5).
// Die Belege liegen im Git-Ordner dieses Containers (für alle Nebenordner gemeinsam), nie im Repository.
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sperrgrund } from './lauf-sperre.mjs';

export const PFLICHT_CHECK = 'Required quality checks';
const ORDNERNAME = 'wk-beleg';

// Übertrags-Pfade: Änderungen hier ändern nichts an dem, was die Browser-Prüfungen sehen. Typen, Lint und Unit-Tests
// auf dem Kopf macht der Pflicht-Check der CI (seit A2 auch der Push-Wächter). Die Listen der Gegenprobe und ihre zwei
// Fixtures liest nur `pnpm test` und `scripts/gegenprobe.mjs`, keine Browser-Suite (Vorausdenken nach A2, Vorschlag 2:
// ohne sie lief nach jeder neuen Gegenprobe die ganze Prüfkette neu). Nicht ganz tests/fixtures/: Browser-Suiten lesen
// dort z. B. welt-spiel-antworten.json. Ebenso die Haken-Proben (tests/haken/*.mjs) und ihr Vergleich alt gegen neu:
// Sie liest nur `pnpm test` und wer `scripts/haken-vergleich.mjs` von Hand startet (Werkzeug-PR E, Schritt 1).
const UEBERTRAG_DATEIEN = new Set(['tests/fixtures/gegenproben-kennungen.json', 'tests/fixtures/unterlagen-altberichte.json', 'scripts/haken-vergleich.mjs']);
export function uebertragbar(datei) {
  return datei.startsWith('docs/') || datei.startsWith('.claude/') || /^tests\/[^/]+\.test\.mjs$/.test(datei) || /^[^/]+\.md$/.test(datei)
    || /^tests\/(gegenproben|haken)\/[^/]+\.mjs$/.test(datei) || UEBERTRAG_DATEIEN.has(datei);
}

// `umgebung`: für den Beleg-Wächter, dessen Tests ihn im selben Prozess mit einem Ersatz-gh im PATH aufrufen.
const gitIn = (ordner, umgebung = process.env) => (...args) => execFileSync('git', args, { cwd: ordner, env: umgebung, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const zeilen = text => text.split('\0').filter(Boolean);

function ablagen(git) {
  const gemeinsam = git('rev-parse', '--path-format=absolute', '--git-common-dir').trim();
  const eigen = git('rev-parse', '--path-format=absolute', '--git-dir').trim();
  return { verlauf: path.join(gemeinsam, ORDNERNAME, 'pruefkette-verlauf.jsonl'), start: path.join(eigen, ORDNERNAME, 'pruefkette-start.json') };
}

// Geänderte und neue, nicht ignorierte Dateien außerhalb der Übertrags-Pfade. Neue zählen mit: Eine angelegte, aber
// nicht eingetragene Datei sieht der Build, der Commit nicht („git add vergessen“, Code-Prüfung, W2).
function ungesichert(git) {
  return zeilen(git('status', '--porcelain=v1', '-z', '--untracked-files=all', '--no-renames')).map(eintrag => eintrag.slice(3)).filter(datei => !uebertragbar(datei));
}

function geaendertSeit(git, von, bis) {
  return zeilen(bis ? git('diff', '--name-only', '--no-renames', '-z', von, bis) : git('diff', '--name-only', '--no-renames', '-z', von));
}

export function belege(git) {
  let text = '';
  try { text = readFileSync(ablagen(git).verlauf, 'utf8'); } catch { return []; }
  return text.split('\n').filter(Boolean).flatMap(zeile => {
    try { return [JSON.parse(zeile)]; } catch { return []; }
  });
}

// Besitzer/Name aus der Adresse von origin (github.com/… oder ein Proxy mit …/Besitzer/Name).
function repoAusOrigin(git) {
  try {
    return git('remote', 'get-url', 'origin').trim().replace(/\.git$/, '').match(/([^/:]+\/[^/:]+)$/)?.[1] ?? null;
  } catch {
    return null;
  }
}

// Je Name nur der neueste Lauf (höchste ID). filter=latest wählt nur je Check-Suite, und ein Handstart der
// Vollprüfung legt auf derselben SHA eine zweite Suite mit eigenem Pflicht-Check an (Code-Prüfung, W1: SHA 81a1f9d
// hatte ihn einmal abgebrochen, einmal grün). Dieselbe Regel gilt im Beleg-Wächter.
export function neuesteJeName(liste) {
  const je = new Map();
  for (const lauf of liste) {
    const alt = je.get(lauf.name);
    if (!alt || (lauf.id ?? 0) >= (alt.id ?? 0)) je.set(lauf.name, lauf);
  }
  return [...je.values()];
}

// Check-Runs eines Commits auf GitHub, je Name der neueste (mit alle: true jeder Lauf). Wirft, wenn GitHub nicht
// antwortet (je Anfrage 15 s, höchstens zwei Seiten: Der Beleg-Wächter hat insgesamt 120 s).
export function checkRuns(repo, sha, { alle: alleLaeufe = false, umgebung = process.env } = {}) {
  const alle = [];
  for (let seite = 1; seite <= 2; seite++) {
    const text = execFileSync('gh', ['api', `repos/${repo}/commits/${sha}/check-runs?filter=latest&per_page=100&page=${seite}`], { env: umgebung, encoding: 'utf8', timeout: 15_000, stdio: ['ignore', 'pipe', 'pipe'] });
    const antwort = JSON.parse(text);
    alle.push(...(antwort.check_runs ?? []));
    if (alle.length >= (antwort.total_count ?? 0) || (antwort.check_runs ?? []).length < 100) break;
  }
  return alleLaeufe ? alle : neuesteJeName(alle);
}

// Liefert { belegt, grund } für einen Commit (SHA, Kurz-SHA oder Name).
export function belegFuer(ziel, { ordner = process.cwd(), repo, umgebung = process.env } = {}) {
  const git = gitIn(ordner, umgebung);
  let sha = null;
  try { sha = git('rev-parse', '--verify', '--quiet', `${ziel}^{commit}`).trim(); } catch { sha = null; }
  if (!sha && /^[0-9a-f]{40}$/.test(ziel)) sha = ziel;
  if (!sha) return { belegt: false, grund: `„${ziel}“ ist kein bekannter Commit (vorher git fetch?).` };
  const kurz = sha.slice(0, 7);

  for (const beleg of belege(git).toReversed()) {
    if (beleg.commit === sha) return { belegt: true, grund: `Prüfkette grün auf ${kurz} (lokal, ${beleg.fertig}).` };
    try { git('merge-base', '--is-ancestor', beleg.commit, sha); } catch { continue; }
    const geaendert = geaendertSeit(git, beleg.commit, sha);
    if (geaendert.every(uebertragbar)) {
      return { belegt: true, grund: `Prüfkette grün auf ${beleg.commit.slice(0, 7)} (lokal), danach bis ${kurz} nur Übertrags-Pfade (${geaendert.length} Dateien).` };
    }
  }

  const besitzerName = repo ?? repoAusOrigin(git);
  let aufGithub = 'GitHub nicht gefragt (Repository unbekannt)';
  if (besitzerName) {
    try {
      const pflicht = checkRuns(besitzerName, sha, { alle: true, umgebung }).filter(run => run.name === PFLICHT_CHECK);
      const fertig = neuesteJeName(pflicht.filter(run => run.status === 'completed' && run.conclusion !== 'cancelled'))[0];
      if (fertig?.conclusion === 'success') return { belegt: true, grund: `„${PFLICHT_CHECK}“ auf GitHub grün für ${kurz}.` };
      const lauf = neuesteJeName(pflicht)[0];
      aufGithub = lauf ? `„${PFLICHT_CHECK}“ auf GitHub: ${lauf.status}${lauf.conclusion ? `, ${lauf.conclusion}` : ''}` : `auf GitHub kein „${PFLICHT_CHECK}“ für diesen Commit`;
    } catch (fehler) {
      aufGithub = `GitHub antwortete nicht (${String(fehler.message).split('\n')[0]})`;
    }
  }
  return { belegt: false, grund: `Für ${kurz} ist keine grüne Prüfkette belegt (lokal kein Beleg; ${aufGithub}). Erst \`pnpm run check\` auf genau diesem Stand, im Hintergrund mit timeout: 7200000.` };
}

// Die Startdatei merkt sich auch die Shell, in der `pnpm run check` die Kette ausführt (process.ppid): Zwei Prüfketten
// nacheinander gestartet, belegte sonst die erste den Stand der zweiten (Code-Prüfung, k6). --merken gehört zum selben
// Lauf, wenn es dieselbe Shell als Eltern hat oder (führt die Shell den letzten Schritt mit exec aus) selbst diese ist.
function start(git) {
  const { start: datei } = ablagen(git);
  const offen = ungesichert(git);
  mkdirSync(path.dirname(datei), { recursive: true });
  writeFileSync(datei, JSON.stringify({ head: git('rev-parse', 'HEAD').trim(), offen, kette: process.ppid, zeit: new Date().toISOString() }) + '\n');
  if (offen.length) console.log(`Beleg: ungesicherte Änderungen (${offen.slice(0, 3).join(', ')}${offen.length > 3 ? ' …' : ''}). Die Prüfkette läuft zum Ausprobieren, einen Beleg gibt es dafür nicht.`);
}

function merken(git) {
  const { start: datei, verlauf } = ablagen(git);
  let anfang = null;
  try { anfang = JSON.parse(readFileSync(datei, 'utf8')); } catch { anfang = null; }
  if (!anfang) return console.log('Beleg: kein Startpunkt (Prüfkette nicht über `pnpm run check` gestartet?), kein Beleg geschrieben.');
  if (anfang.kette !== process.ppid && anfang.kette !== process.pid) {
    return console.log('Beleg: Der Startpunkt gehört zu einer anderen Prüfkette (später gestartet), kein Beleg. Ihr Startpunkt bleibt liegen.');
  }
  rmSync(datei, { force: true });
  if (process.env.QA_DIST) return console.log(`Beleg: Die Browser prüften einen anderen Build (QA_DIST=${process.env.QA_DIST}), kein Beleg.`);
  if (anfang.offen?.length) return console.log('Beleg: Die Prüfkette begann auf einem ungesicherten Stand, kein Beleg.');
  const danach = [...new Set([...geaendertSeit(git, anfang.head), ...ungesichert(git)])].filter(datei => !uebertragbar(datei));
  if (danach.length) return console.log(`Beleg: Während der Prüfkette änderte sich mehr als Unterlagen (${danach.slice(0, 3).join(', ')}${danach.length > 3 ? ' …' : ''}), kein Beleg.`);
  mkdirSync(path.dirname(verlauf), { recursive: true });
  appendFileSync(verlauf, JSON.stringify({ commit: anfang.head, start: anfang.zeit, fertig: new Date().toISOString() }) + '\n');
  console.log(`Beleg: Prüfkette grün auf ${anfang.head.slice(0, 7)} festgehalten.`);
}

function hauptprogramm([erstes]) {
  let git;
  try {
    git = gitIn(process.cwd());
    git('rev-parse', '--git-dir');
  } catch {
    console.log('Beleg: kein Git-Ordner, nichts zu belegen.');
    return 0;
  }
  if (erstes === '--start' || erstes === '--merken') {
    // Nur als Schritt von `pnpm run check`: Von Hand gerufen, belegte --merken einen alten Startpunkt.
    if (process.env.npm_lifecycle_event !== 'check') {
      console.log(`Beleg: ${erstes} gilt nur als Schritt von \`pnpm run check\`, nichts geändert.`);
      return 0;
    }
    if (erstes === '--start') {
      // Die Kette baut dist/ neu: Prüft ein Lauf es gerade, hält sie vor dem ersten Schritt an, nicht erst nach allen
      // Unit-Tests beim Build. Gefragt wird für dist/ dieses Arbeitsordners, wie es `pnpm run build` baut.
      const grund = sperrgrund(path.join(git('rev-parse', '--show-toplevel').trim(), 'dist'), { wer: 'Prüfkette' });
      if (grund) {
        console.error(grund);
        return 1;
      }
      start(git);
    } else merken(git);
    return 0;
  }
  if (!erstes || erstes.startsWith('-')) {
    console.error('Aufruf: node scripts/beleg.mjs <commit> | --start | --merken');
    return 2;
  }
  const { belegt, grund } = belegFuer(erstes);
  (belegt ? console.log : console.error)(grund);
  return belegt ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = hauptprogramm(process.argv.slice(2));
}
