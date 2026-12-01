# Entwurf: Beleg-Haken (D1) für den nächsten Werkzeug-PR

Stand 01.12.2026. Entwürfe aus dem Schriften-Chat, noch **nicht eingebaut und nicht geprüft** (keine Unit-Tests gelaufen, kein Lint im Repository). Hier als Unterlage gesichert, damit ein neuer Chat darauf aufbaut. Grundlage: [Technik-Prüfung späte Funde](2026-12-01-schriften-technik-spaete-funde.md), D1. Im selben PR kommt das Rennen der Paketspiegel (BACKLOG, „Paketspiegel: Rennen statt festem Vorzug“).

## Einbau-Schritte


1. scripts/beleg.mjs  <- d1/scripts/beleg.mjs
2. .claude/hooks/beleg-waechter.mjs <- d1/hooks/beleg-waechter.mjs
3. package.json "check": "node scripts/beleg.mjs --start && pnpm run typecheck && pnpm run lint && pnpm test && pnpm run build && pnpm run test:browser && pnpm run test:browser:webkit && node scripts/beleg.mjs --merken"
   (CI ruft check nicht auf, nur Einzelschritte: quality.yml Zeilen 39-56)
4. .claude/settings.json PreToolUse Bash: { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/beleg-waechter.mjs" }
5. tests/haken.test.mjs: chmodSync-Import, Hilfe `beleg`, zwei Tests aus d1/haken-test-zusatz.mjs; Kopfkommentar ergänzen.
6. CLAUDE.md Haken-Tabelle:
   | `beleg-waechter.mjs` | vor jedem Bash-Befehl | Hält den Handstart der Vollprüfung (`…/quality.yml/dispatches`), den Merge (`…/pulls/<n>/merge`, nur mit `-f sha=`) und das Einschalten von Auto-Merge an, solange für den Stand keine grüne Prüfkette belegt ist (`scripts/beleg.mjs`: `pnpm run check` schreibt den Beleg am Ende, nur auf einem gesicherten Stand ohne Commit dazwischen; danach nur `.md`-Änderungen zählen mit). Vollprüfung nur, wenn der Branch gepusht ist. Reine Unterlagen-PRs frei. Belege liegen nur im Container: ein neuer Chat prüft vor dem Merge noch einmal. |
   Dazu Satz „Die drei Bash-Wächter“ -> „Die vier Bash-Wächter“ prüfen.
   Arbeitsablauf Punkt 4: „Die Vollprüfung auf GitHub startet erst nach grünem `pnpm run check` auf genau diesem Stand“ -> „(prüft der Beleg-Wächter)“.
7. docs/fehler-nicht-wiederholen.md: beim Eintrag „Auswahl betroffener Suiten“ Gegenmittel (1) ergänzen: „seit <Datum> als Haken (`beleg-waechter.mjs`)“.
8. BACKLOG: Beleg-Haken erledigt; Idee: Firefox-Umbruch nach CSS-Änderungen in den Beleg aufnehmen (Schluss-Nachprüfung Idee 1).
9. Probe: `pnpm test` (haken.test.mjs), eslint --max-warnings 0 auf beide neuen Skripte; Gegenprobe der neuen Fälle gegen den Stand ohne Haken (Fall muss rot sein ohne Haken).
10. code-pruefer + schluss-pruefer (Arbeitssystem-PR: Prüfliste Punkt 10: zwei Listen „soll anhalten“/„brauchen wir“, grep nach gh api-Aufrufen in .claude/, scripts/, CLAUDE.md, Skills).

## `scripts/beleg.mjs` (Entwurf)

```js
#!/usr/bin/env node
// Beleg für einen Stand: Lief die ganze Prüfkette (`pnpm run check`) für genau diesen Commit grün?
// Anlass: Auf dem Schriften-Branch lief zweimal die Vollprüfung auf GitHub ohne lokale Prüfkette auf dem Stand, beide
// Male kamen späte Funde (Technik-Prüfung Schriften, 01.12.2026, D1). Der Beleg-Wächter (.claude/hooks/beleg-waechter.mjs)
// fragt dieses Skript vor dem Handstart der Vollprüfung, vor dem Merge und vor dem Einschalten von Auto-Merge.
//
//   node scripts/beleg.mjs --start    erster Schritt von `pnpm run check`: merkt HEAD und ob alles gesichert ist
//   node scripts/beleg.mjs --merken   letzter Schritt von `pnpm run check` (läuft nur, wenn alles davor grün war,
//                                     denn die Kette ist mit && verbunden): schreibt den Beleg, wenn HEAD seit dem
//                                     Start gleich blieb und nichts Ungesichertes dazukam
//   node scripts/beleg.mjs <commit>   Exit 0, wenn der Commit belegt ist, sonst Exit 1 mit Grund
//
// Belegt ist ein Commit, wenn es für ihn einen Beleg gibt oder für einen Vorgänger, von dem aus nur Markdown-Dateien
// geändert wurden (STATUS, CHANGELOG, Berichte; kein Code und kein Test liest .md-Dateien). Die Belege liegen in
// .qa-output/pruefkette-verlauf.jsonl, nur in diesem Container: Ein neuer Chat prüft vor dem Merge also noch einmal.
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJEKT = path.resolve(process.env.WK_BELEG_PROJEKT ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const ablage = projekt => path.join(projekt, '.qa-output');
const startDatei = projekt => path.join(ablage(projekt), 'pruefkette-start.json');
const verlauf = projekt => path.join(ablage(projekt), 'pruefkette-verlauf.jsonl');
const gitIn = projekt => (...args) => execFileSync('git', args, { cwd: projekt, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

// Wie gitStand() in tests/browser/run.mjs: ungesichert zählt nur, was Git schon kennt.
function stand(git) {
  const head = git('rev-parse', 'HEAD');
  const offen = git('status', '--porcelain', '--untracked-files=no');
  return { head, gesichert: offen === '' };
}

export function belege(projekt = PROJEKT) {
  let text = '';
  try { text = readFileSync(verlauf(projekt), 'utf8'); } catch { return []; }
  return text.split('\n').filter(Boolean).flatMap(zeile => {
    try { return [JSON.parse(zeile)]; } catch { return []; }
  });
}

// Liefert { belegt, grund } für einen Commit (SHA, Kurz-SHA oder Name).
export function belegFuer(ziel, projekt = PROJEKT) {
  const git = gitIn(projekt);
  let sha;
  try { sha = git('rev-parse', '--verify', `${ziel}^{commit}`); } catch { return { belegt: false, grund: `„${ziel}“ ist kein bekannter Commit (vorher git fetch?).` }; }
  const kurz = sha.slice(0, 7);
  const liste = belege(projekt);
  if (liste.some(b => b.commit === sha)) return { belegt: true, grund: `Prüfkette grün auf ${kurz}.` };
  for (const b of liste.toReversed()) {
    try { git('merge-base', '--is-ancestor', b.commit, sha); } catch { continue; }
    const geaendert = git('diff', '--name-only', b.commit, sha).split('\n').filter(Boolean);
    if (geaendert.every(datei => datei.endsWith('.md'))) {
      return { belegt: true, grund: `Prüfkette grün auf ${b.commit.slice(0, 7)}, danach bis ${kurz} nur Unterlagen (${geaendert.length} .md-Dateien).` };
    }
  }
  return { belegt: false, grund: `Für ${kurz} lief die Prüfkette nicht grün (kein Beleg in .qa-output/pruefkette-verlauf.jsonl). Erst \`pnpm run check\` auf genau diesem Stand, im Hintergrund mit timeout: 7200000.` };
}

function hauptprogramm(args, projekt = PROJEKT) {
  const git = gitIn(projekt);
  const [erstes] = args;
  if (erstes === '--start') {
    mkdirSync(ablage(projekt), { recursive: true });
    writeFileSync(startDatei(projekt), JSON.stringify({ ...stand(git), zeit: new Date().toISOString() }) + '\n');
    return 0;
  }
  if (erstes === '--merken') {
    let start;
    try { start = JSON.parse(readFileSync(startDatei(projekt), 'utf8')); } catch { start = null; }
    const jetzt = stand(git);
    if (!start) { console.log('Beleg: kein Startpunkt (nicht über pnpm run check gestartet?), kein Beleg geschrieben.'); return 0; }
    if (!start.gesichert || !jetzt.gesichert) { console.log('Beleg: Die Prüfkette lief auf einem ungesicherten Stand. Grün zum Ausprobieren, aber kein Beleg für einen Commit.'); return 0; }
    if (start.head !== jetzt.head) { console.log(`Beleg: HEAD hat sich während der Prüfkette geändert (${start.head.slice(0, 7)} → ${jetzt.head.slice(0, 7)}), kein Beleg.`); return 0; }
    appendFileSync(verlauf(projekt), JSON.stringify({ commit: jetzt.head, start: start.zeit, fertig: new Date().toISOString() }) + '\n');
    console.log(`Beleg: Prüfkette grün auf ${jetzt.head.slice(0, 7)} festgehalten.`);
    return 0;
  }
  if (!erstes || erstes.startsWith('-')) {
    console.error('Aufruf: node scripts/beleg.mjs <commit> | --start | --merken');
    return 2;
  }
  const { belegt, grund } = belegFuer(erstes, projekt);
  (belegt ? console.log : console.error)(grund);
  return belegt ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = hauptprogramm(process.argv.slice(2));
}
```

## `.claude/hooks/beleg-waechter.mjs` (Entwurf)

```js
#!/usr/bin/env node
// Beleg-Wächter (PreToolUse, Bash). Hält drei GitHub-Aufrufe an, solange die Prüfkette für den Stand nicht grün belegt
// ist (scripts/beleg.mjs):
//   1. Handstart der Vollprüfung: gh api … actions/workflows/quality.yml/dispatches -f ref=<branch>
//      Stand: origin/<branch>, so wie Git ihn zuletzt gesehen hat (der Lauf startet auf dem gepushten Stand).
//   2. Merge: gh api -X PUT …/pulls/<n>/merge … -f sha=<sha>. Ohne sha hält er an (CLAUDE.md verlangt sie).
//   3. Auto-Merge einschalten: gh api -X PUT …/pulls/<n>/ccr/auto_merge. Den Kopf des PR fragt er bei GitHub nach.
// Ein Merge oder Auto-Merge eines PR, der gegen origin/test-live nur Markdown-Dateien ändert, braucht keinen Beleg
// (reine Unterlagen-PRs, CLAUDE.md). Anlass: zweimal Vollprüfung ohne lokale Prüfkette, beide Male späte Funde
// (Technik-Prüfung Schriften, 01.12.2026, D1). Den Befehl zerlegt befehl-teile.mjs.
// Exit 2 hält den Aufruf an, der Grund geht an Claude. Unerwartete Fehler halten an, wenn einer der drei Aufrufe
// erkannt wurde; sonst lässt der Wächter alles durch.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { befehlTeile } from './befehl-teile.mjs';
import { belegFuer } from '../../scripts/beleg.mjs';

const GH_OPTIONEN_MIT_WERT = new Set(['-X', '--method', '-f', '--raw-field', '-F', '--field', '-H', '--header', '-q', '--jq', '-t', '--template', '--input', '--hostname', '--cache', '-p', '--preview']);
const FELDER = new Set(['-f', '--raw-field', '-F', '--field']);

function stopp(grund) {
  process.stderr.write(`Beleg-Wächter: ${grund}\n(CLAUDE.md, Arbeitsablauf Punkt 4 und „GitHub nur über gh api“; docs/fehler-nicht-wiederholen.md.)\n`);
  process.exit(2);
}

// gh api [optionen] <endpunkt> [optionen] → { methode, endpunkt, felder }
function ghApi(woerter) {
  if (woerter[0] !== 'gh' || woerter[1] !== 'api') return null;
  let methode = '';
  let endpunkt = '';
  const felder = {};
  for (let i = 2; i < woerter.length; i++) {
    const wort = woerter[i];
    const lang = wort.match(/^(--[a-z-]+)=(.*)$/s);
    const [option, wert, schritt] = lang ? [lang[1], lang[2], 0]
      : /^-X./.test(wort) ? ['-X', wort.slice(2), 0]
        : GH_OPTIONEN_MIT_WERT.has(wort) ? [wort, woerter[i + 1] ?? '', 1] : [wort, '', 0];
    i += schritt;
    if (option === '-X' || option === '--method') methode = wert.toUpperCase();
    else if (FELDER.has(option)) {
      const gleich = wert.indexOf('=');
      if (gleich > 0) felder[wert.slice(0, gleich)] = wert.slice(gleich + 1);
    } else if (!option.startsWith('-') && !endpunkt) endpunkt = option.replace(/^\//, '');
  }
  if (!methode) methode = Object.keys(felder).length ? 'POST' : 'GET';
  return { methode, endpunkt, felder };
}

function erkennen(aufruf) {
  const { methode, endpunkt, felder } = aufruf;
  const repo = endpunkt.match(/^repos\/([^/]+)\/([^/?]+)\/(.*)$/);
  if (!repo) return null;
  const [, besitzer, name, rest] = repo;
  if (/^actions\/workflows\/quality\.yml\/dispatches\/?$/.test(rest) && methode === 'POST') return { art: 'vollpruefung', ref: felder.ref };
  const pr = rest.match(/^pulls\/(\d+)\/(merge|ccr\/auto_merge)\/?$/);
  if (pr && methode === 'PUT') return { art: pr[2] === 'merge' ? 'merge' : 'auto-merge', nummer: pr[1], sha: felder.sha, besitzer, name };
  return null;
}

function gitIn(ordner) {
  return (...args) => execFileSync('git', args, { cwd: ordner, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function nurUnterlagen(git, sha) {
  try {
    const dateien = git('diff', '--name-only', `origin/test-live...${sha}`).split('\n').filter(Boolean);
    return dateien.length > 0 && dateien.every(datei => datei.endsWith('.md'));
  } catch {
    return false;
  }
}

function pruefen(fund, ordner) {
  const git = gitIn(ordner);
  const wurzel = git('rev-parse', '--show-toplevel');
  let sha;
  let was;
  if (fund.art === 'vollpruefung') {
    if (!fund.ref) stopp('Handstart der Vollprüfung ohne „-f ref=<branch>“. Bitte den Branch ausschreiben.');
    try { sha = git('rev-parse', '--verify', `refs/remotes/origin/${fund.ref}^{commit}`); } catch { stopp(`origin/${fund.ref} ist hier unbekannt. Erst pushen oder „git fetch origin ${fund.ref}“.`); }
    const lokal = git('rev-parse', 'HEAD');
    if (git('rev-parse', '--abbrev-ref', 'HEAD') === fund.ref && lokal !== sha) {
      stopp(`Der Branch ${fund.ref} ist lokal auf ${lokal.slice(0, 7)}, gepusht ist ${sha.slice(0, 7)}. Die Vollprüfung liefe auf dem gepushten Stand. Erst pushen.`);
    }
    was = `die Vollprüfung auf ${fund.ref}`;
  } else {
    if (fund.art === 'merge' && !fund.sha) stopp(`Merge von PR #${fund.nummer} ohne „-f sha=<volle SHA des PR-Kopfs>“. Bitte die SHA mitgeben (CLAUDE.md).`);
    if (fund.sha) sha = fund.sha;
    else {
      try {
        sha = execFileSync('gh', ['api', `repos/${fund.besitzer}/${fund.name}/pulls/${fund.nummer}`, '--jq', '.head.sha'], { encoding: 'utf8', timeout: 20_000, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
      } catch {
        stopp(`Den Kopf von PR #${fund.nummer} konnte ich bei GitHub nicht nachfragen. Bitte noch einmal versuchen.`);
      }
    }
    try { sha = git('rev-parse', '--verify', `${sha}^{commit}`); } catch { stopp(`Der PR-Kopf ${sha.slice(0, 7)} ist hier unbekannt. Erst „git fetch origin“.`); }
    if (nurUnterlagen(git, sha)) return;
    was = fund.art === 'merge' ? `der Merge von PR #${fund.nummer}` : `Auto-Merge für PR #${fund.nummer}`;
  }
  const { belegt, grund } = belegFuer(sha, wurzel);
  if (!belegt) stopp(`Vor ${was}: ${grund}`);
}

let eingabe;
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const befehl = eingabe?.tool_input?.command;
if (typeof befehl !== 'string' || !/\bgh\b/.test(befehl)) process.exit(0);

let funde;
try {
  funde = befehlTeile(befehl).map(ghApi).filter(Boolean).map(erkennen).filter(Boolean);
} catch {
  process.exit(0);
}
const ordner = eingabe.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
for (const fund of funde) {
  try {
    pruefen(fund, ordner);
  } catch (fehler) {
    stopp(`unerwarteter Fehler (${fehler.message.split('\n')[0]}). Im Zweifel halte ich an; bitte den Wächter verbessern, nicht umgehen.`);
  }
}
process.exit(0);
```

## Zusatz für `tests/haken.test.mjs` (Entwurf)

```js
// Zusatz für tests/haken.test.mjs (Beleg-Wächter und scripts/beleg.mjs). Braucht dort zusätzlich:
// import { chmodSync } from 'node:fs'; und const beleg = (command, cwd, umgebung) => haken('beleg-waechter.mjs', { tool_input: { command }, cwd }, umgebung);

function wegwerfRepo() {
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-beleg-'));
  const git = (...args) => execFileSync('git', args, { cwd: ordner, encoding: 'utf8' }).trim();
  git('init', '-q', '-b', 'claude/x');
  git('config', 'user.name', 'Claude');
  git('config', 'user.email', 'noreply@anthropic.com');
  const commit = (datei, inhalt) => {
    mkdirSync(path.dirname(path.join(ordner, datei)), { recursive: true });
    writeFileSync(path.join(ordner, datei), inhalt);
    git('add', '-A');
    git('commit', '-qm', `ändert ${datei}`);
    return git('rev-parse', 'HEAD');
  };
  return { ordner, git, commit };
}

test('beleg.mjs: Beleg nur für einen gesicherten, unveränderten Stand; danach nur Markdown zählt mit', () => {
  const { ordner, git, commit } = wegwerfRepo();
  const skript = fileURLToPath(new URL('../scripts/beleg.mjs', import.meta.url));
  const lauf = (...args) => spawnSync(process.execPath, [skript, ...args], { cwd: ordner, encoding: 'utf8', env: { ...process.env, WK_BELEG_PROJEKT: ordner } });
  writeFileSync(path.join(ordner, '.gitignore'), '.qa-output/\n');
  const basis = commit('app/a.ts', 'export const a = 1;\n');
  assert.equal(lauf(basis).status, 1, 'ohne Prüfkette kein Beleg');

  // Ungesichert: Prüfkette grün, aber kein Beleg.
  writeFileSync(path.join(ordner, 'app/a.ts'), 'export const a = 2;\n');
  lauf('--start'); lauf('--merken');
  assert.equal(lauf(basis).status, 1, 'ungesicherter Stand belegt nichts');
  git('checkout', '-q', '--', 'app/a.ts');

  // HEAD wechselt während der Prüfkette: kein Beleg.
  lauf('--start');
  const zwischendurch = commit('app/b.ts', 'export const b = 1;\n');
  lauf('--merken');
  assert.equal(lauf(basis).status, 1);
  assert.equal(lauf(zwischendurch).status, 1);

  // Sauber: Beleg; danach nur Markdown: weiter belegt; dann Code: nicht mehr.
  lauf('--start'); lauf('--merken');
  assert.equal(lauf(zwischendurch).status, 0);
  const doku = commit('docs/bericht.md', '# Bericht\n');
  assert.equal(lauf(doku).status, 0, 'nur .md nach dem Beleg');
  const code = commit('app/c.ts', 'export const c = 1;\n');
  assert.equal(lauf(code).status, 1, 'Code nach dem Beleg braucht eine neue Prüfkette');
  assert.match(lauf(code).stderr, /pnpm run check/);
  rmSync(ordner, { recursive: true, force: true });
});

test('Beleg-Wächter: Vollprüfung, Merge und Auto-Merge nur mit Beleg; andere gh-Aufrufe frei', () => {
  const { ordner, git, commit } = wegwerfRepo();
  const skript = fileURLToPath(new URL('../scripts/beleg.mjs', import.meta.url));
  const merken = () => { for (const schritt of ['--start', '--merken']) spawnSync(process.execPath, [skript, schritt], { cwd: ordner, env: { ...process.env, WK_BELEG_PROJEKT: ordner } }); };
  writeFileSync(path.join(ordner, '.gitignore'), '.qa-output/\n');
  const basis = commit('app/a.ts', 'export const a = 1;\n');
  git('update-ref', 'refs/remotes/origin/test-live', basis);
  const kopf = commit('app/a.ts', 'export const a = 2;\n');
  git('update-ref', 'refs/remotes/origin/claude/x', kopf);
  // Ausgedachtes gh für Auto-Merge: antwortet mit dem Kopf des PR.
  const bin = mkdtempSync(path.join(tmpdir(), 'wk-gh-'));
  writeFileSync(path.join(bin, 'gh'), `#!/bin/sh\necho ${kopf}\n`);
  chmodSync(path.join(bin, 'gh'), 0o755);
  const umgebung = { PATH: `${bin}:${process.env.PATH}` };
  const R = 'repos/Beispiel/projekt';
  const voll = `gh api -X POST ${R}/actions/workflows/quality.yml/dispatches -f ref=claude/x`;
  const merge = `gh api -X PUT ${R}/pulls/7/merge -f merge_method=merge -f sha=${kopf}`;
  const auto = `gh api -X PUT ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`;

  for (const befehl of [voll, merge, auto, `bash -c "${voll}"`, `${merge} 2>&1 | tail -2`, `gh api --method=PUT ${R}/pulls/7/merge -f sha=${kopf}`, `gh api -XPUT ${R}/pulls/7/merge -fsha=x -f sha=${kopf}`]) {
    const { exit, text } = beleg(befehl, ordner, umgebung);
    assert.equal(exit, 2, `ohne Beleg angehalten: ${befehl}`);
    assert.match(text, /Beleg-Wächter/);
  }
  assert.match(beleg(`gh api -X PUT ${R}/pulls/7/merge -f merge_method=merge`, ordner, umgebung).text, /ohne „-f sha=/);
  assert.match(beleg(`gh api -X POST ${R}/actions/workflows/quality.yml/dispatches -f ref=claude/unbekannt`, ordner, umgebung).text, /unbekannt/);

  // Frei: lesen, Auto-Merge ausschalten, Läufe ansehen, Text in Anführungszeichen.
  for (const befehl of [`gh api ${R}/pulls/7`, `gh api -X DELETE ${R}/pulls/7/ccr/auto_merge`, `gh api "${R}/actions/runs?branch=claude/x"`, `echo "${merge}"`, `grep -n "gh api" CLAUDE.md`]) {
    assert.equal(beleg(befehl, ordner, umgebung).exit, 0, `frei: ${befehl}`);
  }

  // Lokal weiter als gepusht: Vollprüfung angehalten, auch mit Beleg auf dem lokalen Stand.
  const lokal = commit('app/b.ts', 'export const b = 1;\n');
  merken();
  assert.match(beleg(voll, ordner, umgebung).text, /Erst pushen/);
  git('update-ref', 'refs/remotes/origin/claude/x', lokal);
  assert.equal(beleg(voll, ordner, umgebung).exit, 0, 'mit Beleg auf dem gepushten Stand frei');
  assert.equal(beleg(`gh api -X PUT ${R}/pulls/7/merge -f sha=${lokal}`, ordner, umgebung).exit, 0);
  assert.equal(beleg(merge, ordner, umgebung).exit, 2, 'älterer Kopf ohne eigenen Beleg bleibt angehalten');

  // Reiner Unterlagen-PR: Merge ohne Beleg erlaubt.
  git('checkout', '-q', '-b', 'claude/doku', basis);
  const doku = commit('STATUS.md', '# Stand\n');
  assert.equal(beleg(`gh api -X PUT ${R}/pulls/8/merge -f sha=${doku}`, ordner, umgebung).exit, 0);
  rmSync(ordner, { recursive: true, force: true });
  rmSync(bin, { recursive: true, force: true });
});
```
