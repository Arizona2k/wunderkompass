#!/usr/bin/env node
// Beleg für einen Stand: Lief die ganze Prüfkette für genau diesen Commit grün?
// Anlass: Auf dem Schriften-Branch lief zweimal die Vollprüfung auf GitHub ohne lokale Prüfkette auf dem Stand, beide
// Male kamen späte Funde (Technik-Prüfung Schriften, 01.12.2026, D1). Der Beleg-Wächter
// (.claude/hooks/beleg-waechter.mjs) fragt dieses Skript vor dem Handstart der Vollprüfung.
//
//   node scripts/beleg.mjs --start    erster Schritt von `pnpm run check`: merkt HEAD und ob alles gesichert ist
//   node scripts/beleg.mjs --merken   letzter Schritt von `pnpm run check` (läuft nur, wenn alles davor grün war, die
//                                     Kette ist mit && verbunden): schreibt den Beleg für den Commit vom Start
//   node scripts/beleg.mjs <commit>   Exit 0, wenn der Commit belegt ist, sonst Exit 1, jeweils mit Grund
//
// Belegt ist ein Commit auf zwei Wegen:
//   1. Lokal: Es gibt einen Beleg für ihn oder für einen Vorgänger, nach dem nur Übertrags-Pfade geändert wurden
//      (uebertragbar unten; dieselbe Regel wie „Beleg-Lauf auf einem älteren Commit“ in docs/fehler-nicht-wiederholen.md).
//   2. Auf GitHub: Der Pflicht-Check „Required quality checks“ lief für genau diesen Commit fertig und grün. Er führt
//      dieselben Schritte aus wie `pnpm run check` (tests/browser-suites.test.mjs prüft das). So muss ein neuer Chat
//      nichts neu laufen lassen, wenn die CI den Stand schon geprüft hat.
//
// Ein Sichern während der Prüfkette (Laufend sichern, Helferberichte) kostet den Beleg nicht, solange es nur
// Übertrags-Pfade berührt. Belegt wird immer der Commit vom Start, denn genau den haben die Prüfungen gesehen.
// Die Belege liegen im Git-Ordner dieses Containers (für alle Nebenordner gemeinsam), nie im Repository.
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PFLICHT_CHECK = 'Required quality checks';
const ORDNERNAME = 'wk-beleg';

// Übertrags-Pfade: Änderungen hier ändern nichts an dem, was die Browser-Prüfungen sehen. Typen, Lint und Unit-Tests
// auf dem Kopf macht der Pflicht-Check der CI.
export function uebertragbar(datei) {
  return datei.startsWith('docs/') || datei.startsWith('.claude/') || /^tests\/[^/]+\.test\.mjs$/.test(datei) || /^[^/]+\.md$/.test(datei);
}

const gitIn = ordner => (...args) => execFileSync('git', args, { cwd: ordner, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const zeilen = text => text.split('\0').filter(Boolean);

function ablagen(git) {
  const gemeinsam = git('rev-parse', '--path-format=absolute', '--git-common-dir').trim();
  const eigen = git('rev-parse', '--path-format=absolute', '--git-dir').trim();
  return { verlauf: path.join(gemeinsam, ORDNERNAME, 'pruefkette-verlauf.jsonl'), start: path.join(eigen, ORDNERNAME, 'pruefkette-start.json') };
}

// Geänderte, von Git verfolgte Dateien außerhalb der Übertrags-Pfade (neue, unbekannte Dateien zählen nicht, wie in
// gitStand() in tests/browser/run.mjs).
function ungesichert(git) {
  return zeilen(git('status', '--porcelain=v1', '-z', '--untracked-files=no', '--no-renames')).map(eintrag => eintrag.slice(3)).filter(datei => !uebertragbar(datei));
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

// Fertige Check-Runs eines Commits auf GitHub (neuester Lauf je Name). Wirft, wenn GitHub nicht antwortet.
export function checkRuns(repo, sha) {
  const text = execFileSync('gh', ['api', `repos/${repo}/commits/${sha}/check-runs?filter=latest&per_page=100`], { encoding: 'utf8', timeout: 20_000, stdio: ['ignore', 'pipe', 'pipe'] });
  return JSON.parse(text).check_runs ?? [];
}

// Liefert { belegt, grund } für einen Commit (SHA, Kurz-SHA oder Name).
export function belegFuer(ziel, { ordner = process.cwd(), repo } = {}) {
  const git = gitIn(ordner);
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
      const lauf = checkRuns(besitzerName, sha).find(run => run.name === PFLICHT_CHECK);
      if (lauf?.status === 'completed' && lauf.conclusion === 'success') return { belegt: true, grund: `„${PFLICHT_CHECK}“ auf GitHub grün für ${kurz}.` };
      aufGithub = lauf ? `„${PFLICHT_CHECK}“ auf GitHub: ${lauf.status}${lauf.conclusion ? `, ${lauf.conclusion}` : ''}` : `auf GitHub kein „${PFLICHT_CHECK}“ für diesen Commit`;
    } catch (fehler) {
      aufGithub = `GitHub antwortete nicht (${String(fehler.message).split('\n')[0]})`;
    }
  }
  return { belegt: false, grund: `Für ${kurz} ist keine grüne Prüfkette belegt (lokal kein Beleg; ${aufGithub}). Erst \`pnpm run check\` auf genau diesem Stand, im Hintergrund mit timeout: 7200000.` };
}

function start(git) {
  const { start: datei } = ablagen(git);
  const offen = ungesichert(git);
  mkdirSync(path.dirname(datei), { recursive: true });
  writeFileSync(datei, JSON.stringify({ head: git('rev-parse', 'HEAD').trim(), offen, zeit: new Date().toISOString() }) + '\n');
  if (offen.length) console.log(`Beleg: ungesicherte Änderungen (${offen.slice(0, 3).join(', ')}${offen.length > 3 ? ' …' : ''}). Die Prüfkette läuft zum Ausprobieren, einen Beleg gibt es dafür nicht.`);
}

function merken(git) {
  const { start: datei, verlauf } = ablagen(git);
  let anfang = null;
  try { anfang = JSON.parse(readFileSync(datei, 'utf8')); } catch { anfang = null; }
  rmSync(datei, { force: true });
  if (!anfang) return console.log('Beleg: kein Startpunkt (Prüfkette nicht über `pnpm run check` gestartet?), kein Beleg geschrieben.');
  if (process.env.QA_DIST) return console.log(`Beleg: Die Browser prüften einen anderen Build (QA_DIST=${process.env.QA_DIST}), kein Beleg.`);
  if (anfang.offen?.length) return console.log('Beleg: Die Prüfkette begann auf einem ungesicherten Stand, kein Beleg.');
  const danach = geaendertSeit(git, anfang.head).filter(datei => !uebertragbar(datei));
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
    if (erstes === '--start') start(git);
    else merken(git);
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
