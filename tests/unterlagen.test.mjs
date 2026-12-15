// Unterlagen gegen die Wirklichkeit (Werkzeug-PR A3, A5 baut darauf auf). Was hier steht, prüft feste Regeln, die
// sonst nur in Anleitungen stünden und darum durchrutschten.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, posix } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { MODELLNAMEN } from '../.claude/hooks/befehl-teile.mjs';
import { suitenAufrufe, suitenPruefen } from '../scripts/suiten-im-text.mjs';

const WURZEL = fileURLToPath(new URL('..', import.meta.url));
const lesen = pfad => readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8');

// Werkzeug-PR E, Schritt 5: Die Fehlerliste liest jeder Chat und jeder Helfer vor jedem Schritt ganz. Bei über 50 kB brach
// das Lese-Werkzeug mittendrin ab, dahinter standen die neuesten Lehren (docs/fehler-nicht-wiederholen.md, „Lange Liste
// nur halb gelesen“). Darum ein Deckel, seit dem Abarbeiten am 15.12.2026 höchstens 25 000 Bytes, je Eintrag genau eine
// Zeile von höchstens 1000 Bytes, keine Folgezeilen und keine Unterpunkte (die wuchsen früher unbemerkt). Geschützte
// Zeilen und der Verlauf liegen in docs/archiv/.
const FEHLERLISTE = 'docs/fehler-nicht-wiederholen.md';
const FEHLERLISTE_BYTES = 25000;
const FEHLERLISTE_HINWEIS = 20000; // ab hier ein Hinweis im Testlauf, damit vor dem Deckel Zeit zum Zusammenlegen bleibt
const ZEILE_BYTES = 1000;
const ZEILE_HINWEIS = 900; // ab hier ein Hinweis: sonst muss eine zusammengelegte Zeile beim nächsten Vorfall gleich wieder geteilt werden (Technik-Prüfung der Verdichtung, 09.12.2026, Idee 2)

// Regel (Systemvorgabe, CLAUDE.md „Ehrlichkeit“ und Abschlusszeilen): keine Modellnamen im CHANGELOG. Linkziele
// zählen nicht, weil alte Berichte so heißen (z. B. …-schlusspruefung-fable.md); der sichtbare Text zählt.
test('Unterlagen: CHANGELOG ohne Modellnamen (Linkziele ausgenommen)', () => {
  const funde = lesen('CHANGELOG.md').split('\n')
    .map((zeile, i) => [i + 1, zeile.replace(/\]\([^)\s]*\)/g, ']()')])
    .filter(([, zeile]) => MODELLNAMEN.test(zeile))
    .map(([nr, zeile]) => `Zeile ${nr}: ${zeile.trim().slice(0, 120)}`);
  assert.deepEqual(funde, [], 'Modellnamen im CHANGELOG umschreiben, z. B. „Schlussprüfung“ oder „Helfer-Modelle“');
});

// Modell und Stufe je Helfer stehen an drei Stellen: Kopfzeile der Anleitung (gilt beim Start), Tabelle in CLAUDE.md
// und Einsatzplan. Sie müssen gleich sein, sonst läuft ein Helfer anders als beschlossen (Modell-Prüfung der Helfer,
// 07.12.2026, Idee 2). Der Zusatz zum Phasenende („, Phasenende xhigh“) setzt der Aufruf mit `effort`.
const STUFEN = new Set(['low', 'medium', 'high', 'xhigh', 'max']);

function tabelle(text, kopfzeile, spalte, wo) {
  const zeilen = text.split('\n');
  const start = zeilen.findIndex(zeile => zeile.trim() === kopfzeile);
  assert.ok(start >= 0, `${wo}: Tabelle „${kopfzeile}“ fehlt`);
  const werte = new Map();
  for (const zeile of zeilen.slice(start + 2)) {
    if (!zeile.startsWith('|')) break;
    const zellen = zeile.split('|').slice(1, -1).map(zelle => zelle.trim());
    const name = zellen[0].match(/^`([a-z-]+)`$/)?.[1];
    assert.ok(name, `${wo}: Zeile ohne Helfernamen in Backticks: ${zeile.slice(0, 80)}`);
    assert.ok(!werte.has(name), `${wo}: ${name} steht zweimal`);
    werte.set(name, zellen[spalte].split(',')[0].trim());
  }
  return werte;
}

function kopf(name) {
  const text = lesen(`.claude/agents/${name}.md`);
  const block = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
  assert.ok(block, `${name}: Kopfzeilen (---) fehlen`);
  const wert = schluessel => block.match(new RegExp(`^${schluessel}: *(\\S+) *$`, 'm'))?.[1];
  return { model: wert('model'), effort: wert('effort') };
}

test('Helfer: Modell und Stufe in jeder Anleitung gleich der Tabelle in CLAUDE.md und dem Einsatzplan', () => {
  const helfer = readdirSync(new URL('../.claude/agents/', import.meta.url)).filter(datei => datei.endsWith('.md')).map(datei => datei.slice(0, -3)).sort();
  const claude = tabelle(lesen('CLAUDE.md'), '| Helfer | Aufgabe | Modell / Stufe |', 2, 'CLAUDE.md');
  const plan = tabelle(lesen('docs/helfer-einsatzplan.md'), '| Helfer | Modell / Stufe | Warum | Fängt an | Läuft wieder |', 1, 'Einsatzplan');
  assert.deepEqual([...claude.keys()].sort(), helfer, 'CLAUDE.md: Tabelle der Helfer und .claude/agents/ passen nicht zusammen');
  assert.deepEqual([...plan.keys()].sort(), helfer, 'Einsatzplan: Tabelle der Helfer und .claude/agents/ passen nicht zusammen');
  for (const name of helfer) {
    const { model, effort } = kopf(name);
    assert.ok(model && MODELLNAMEN.test(model), `${name}: Kopfzeile model fehlt oder ist kein Modell („${model}“)`);
    assert.ok(effort && STUFEN.has(effort), `${name}: Kopfzeile effort fehlt oder ist keine Stufe („${effort}“)`);
    assert.equal(claude.get(name), `${model} / ${effort}`, `${name}: Kopfzeile sagt ${model} / ${effort}, CLAUDE.md sagt ${claude.get(name)}`);
    assert.equal(plan.get(name), `${model} / ${effort}`, `${name}: Kopfzeile sagt ${model} / ${effort}, Einsatzplan sagt ${plan.get(name)}`);
  }
});

// Werkzeug-PR A5: Befehle, Suiten und Pfade in den Unterlagen, die jeder Chat und jeder Helfer liest. Ein Name, den
// es nicht gibt, schickt einen Helfer ins Leere (docs/fehler-nicht-wiederholen.md, „Plan stützt sich auf eine
// Prüfung, die es nicht gibt“; Regeln für Pfade gemessen vom code-pruefer, V9 im Bauplan der Werkzeug-PRs).
function unterlagenDateien() {
  const agents = readdirSync(new URL('../.claude/agents/', import.meta.url)).filter(datei => datei.endsWith('.md')).sort();
  const skills = readdirSync(new URL('../.claude/skills/', import.meta.url)).filter(name => existsSync(new URL(`../.claude/skills/${name}/SKILL.md`, import.meta.url))).sort();
  return ['CLAUDE.md', 'STATUS.md', FEHLERLISTE, ...agents.map(datei => `.claude/agents/${datei}`), ...skills.map(name => `.claude/skills/${name}/SKILL.md`)];
}

test('Unterlagen: jedes `pnpm run <skript>` steht in package.json', () => {
  const skripte = new Set(Object.keys(JSON.parse(lesen('package.json')).scripts));
  const funde = [];
  for (const datei of unterlagenDateien()) {
    lesen(datei).split('\n').forEach((zeile, i) => {
      for (const [, name] of zeile.matchAll(/\bpnpm run ([a-z][\w:-]*)/g)) if (!skripte.has(name)) funde.push(`${datei}:${i + 1} pnpm run ${name}`);
    });
  }
  assert.deepEqual(funde, [], 'Skript in package.json ergänzen oder den Befehl in der Unterlage berichtigen');
});

// Suitennamen gelten je Satz (smoke, ci, full). Aufrufe im Code (`--suite <satz> <namen>`) prüft der Runner selbst wie
// beim Text-Wächter; ein Name in Backticks direkt nach „Suite“ oder „Suiten“ im Fließtext muss in irgendeinem Satz
// bekannt sein (`run.mjs --suite full --liste` nennt alle Suiten mit ihrem Satz, manche mit Zusatz wie „(ci, nur Chromium)“;
// ohne den Zusatz im Muster galt `kontrast` als unbekannt, gefunden in Werkzeug-PR E, Schritt 5).
test('Unterlagen: jeder Suitenname in Aufrufen und nach „Suite“ oder „Suiten“ ist bekannt', () => {
  const funde = [];
  const bekannt = new Set(execFileSync(process.execPath, ['tests/browser/run.mjs', '--suite', 'full', '--liste'], { cwd: WURZEL, encoding: 'utf8', timeout: 20_000 })
    .split('\n').map(zeile => zeile.match(/^([a-z0-9][a-z0-9._-]*) \((?:smoke|ci|full)(?:, [^)]+)?\)$/i)?.[1]).filter(Boolean));
  assert.ok(bekannt.size > 20, `run.mjs --liste nannte nur ${bekannt.size} Suiten`);
  for (const datei of unterlagenDateien()) {
    const text = lesen(datei);
    for (const meldung of suitenPruefen(suitenAufrufe(text), WURZEL)) funde.push(`${datei}: ${meldung}`);
    for (const treffer of text.matchAll(/\bSuiten?\s+((?:`[^`\n]+`(?:\s*(?:,|und|oder|sowie)\s*)?)+)/g)) {
      for (const [, name] of treffer[1].matchAll(/`([^`]+)`/g)) if (!bekannt.has(name)) funde.push(`${datei}: Suite \`${name}\` gibt es nicht`);
    }
  }
  assert.deepEqual(funde, [], 'Namen aus SUITES (tests/browser/suites.mjs) nehmen, gültig für den genannten Satz');
});

// Pfade in Backticks. Ein Pfad mit „/“, dessen erster Teil oben im Repository liegt, muss es als Datei oder Ordner in
// Git geben. Liegt der erste Teil nicht im Repository, ist er nur aus dieser Liste erlaubt: ignorierte oder erzeugte
// Ordner, Branches und Pfade fremder Werkzeuge (gh api, Playwright).
const FREIE_ANFAENGE = new Set(['dist', '.qa-output', '.superpowers', 'node_modules', 'claude', 'origin', 'vorschau', 'repos', 'playwright-core', 'karte', 'easy', 'actions']);
// Kurzbefehle von Claude Code selbst, die nicht in .claude/skills/ liegen.
const EINGEBAUTE_BEFEHLE = new Set(['autocompact']);
// Dateien, die ein Skript erst beim Lauf anlegt (nicht in Git); daneben steht, welches Skript sie schreibt.
const ERZEUGTE_DATEIEN = new Map([['zeiten-verlauf.jsonl', 'tests/browser/run.mjs']]);
const DATEINAME = /^[\w.-]+\.(mjs|cjs|js|ts|tsx|json|jsonl|md|sh|yml|yaml|css|html|txt|png|webp|svg|woff2)$/;
// Platzhalter und Beispiele zählen nicht: <name>, …, *, {…}, $VAR, Muster, Adressen, Schalter, ~/…
const KEIN_PFAD = /[<>…*{}$|=\\^?[\]@]|:\/\/|^-|^~/;

function pfadFunde(text, datei, git) {
  const funde = [];
  let imBlock = false;
  text.split('\n').forEach((zeile, i) => {
    if (/^\s*(```|~~~)/.test(zeile)) { imBlock = !imBlock; return; }
    if (imBlock || /\((geplant|Scratchpad)\)/.test(zeile)) return;
    for (const [, code] of zeile.matchAll(/`([^`\n]+)`/g)) {
      if (/^\/.+\/[a-z]*$/.test(code)) continue; // regulärer Ausdruck wie /^Entdecker/
      for (let wort of code.split(/\s+/)) {
        wort = wort.replace(/^[("'„]+/, '').replace(/[)"',;“]+$/, '').replace(/:\d+(?:[-–]\d+)?(?:,\d+)*$/, '').replace(/[.:]$/, '').replace(/^\.\//, '');
        if (!wort || KEIN_PFAD.test(wort) || !/[a-z]/i.test(wort)) continue;
        const wo = `${datei}:${i + 1} \`${wort}\``;
        if (wort.startsWith('/')) {
          const name = wort.match(/^\/([a-z][a-z-]*)$/)?.[1];
          if (name && !EINGEBAUTE_BEFEHLE.has(name) && !git.ordner.has(`.claude/skills/${name}`)) funde.push(`${wo}: Kurzbefehl fehlt in .claude/skills/`);
          continue;
        }
        if (wort.includes('/')) {
          const erster = wort.split('/')[0];
          if (erster.startsWith('#')) continue; // Hash-Link der App
          const pfad = wort.replace(/\/$/, '');
          if (git.oben.has(erster)) {
            if (!git.dateien.has(pfad) && !git.ordner.has(pfad)) funde.push(`${wo}: gibt es nicht in Git`);
          } else if (!FREIE_ANFAENGE.has(erster)) funde.push(`${wo}: Anfang „${erster}“ liegt nicht im Repository`);
          continue;
        }
        if (DATEINAME.test(wort) && !git.namen.has(wort) && !ERZEUGTE_DATEIEN.has(wort)) funde.push(`${wo}: keine Datei dieses Namens in Git`);
      }
    }
  });
  return funde;
}

// Dateien, die Git kennt, dazu neue, noch nicht vorgemerkte (ohne Ignoriertes): Ein neuer Bericht zählt so schon vor
// `git add` (PR #146: der Test sah ihn erst danach; Fehlerliste, „„Übernommen“ behauptet, aber nicht eingetragen“).
// Gelöschte, noch nicht vorgemerkte Dateien fallen weg, sonst bräche `lesen` ab. Die CI hat nur Committetes.
function gitDateien(ordner = WURZEL, ...pfade) {
  const liste = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', ...pfade], { cwd: ordner, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\0').filter(Boolean);
  return [...new Set(liste)].filter(datei => existsSync(join(ordner, datei)));
}

test('Unterlagen: Dateiliste kennt neue, noch nicht vorgemerkte Dateien, aber nichts Ignoriertes und nichts Gelöschtes', () => {
  const ordner = mkdtempSync(join(tmpdir(), 'wk-unterlagen-'));
  try {
    const mail = ['test', 'example.invalid'].join('@');
    const git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', `user.email=${mail}`, ...args], { cwd: ordner, stdio: 'pipe' });
    git('init', '-q');
    mkdirSync(join(ordner, 'docs/entwurf'), { recursive: true });
    writeFileSync(join(ordner, '.gitignore'), 'docs/entwurf/*.log\n');
    writeFileSync(join(ordner, 'docs/entwurf/alt.md'), 'alt');
    writeFileSync(join(ordner, 'docs/entwurf/weg.md'), 'weg');
    git('add', '.');
    git('commit', '-qm', 'Start');
    writeFileSync(join(ordner, 'docs/entwurf/neu.md'), 'neu, ohne git add');
    writeFileSync(join(ordner, 'docs/entwurf/lauf.log'), 'ignoriert');
    rmSync(join(ordner, 'docs/entwurf/weg.md'));
    writeFileSync(join(ordner, 'oben.md'), 'außerhalb des Ordners');
    assert.deepEqual(gitDateien(ordner, 'docs/entwurf').sort(), ['docs/entwurf/alt.md', 'docs/entwurf/neu.md']);
    assert.deepEqual(gitDateien(ordner).sort(), ['.gitignore', 'docs/entwurf/alt.md', 'docs/entwurf/neu.md', 'oben.md']);
  } finally {
    rmSync(ordner, { recursive: true, force: true });
  }
});

function gitStand() {
  const dateien = gitDateien();
  const ordner = new Set(dateien.flatMap(datei => datei.split('/').slice(0, -1).map((_, i, teile) => teile.slice(0, i + 1).join('/'))));
  return { dateien: new Set(dateien), ordner, oben: new Set(dateien.map(datei => datei.split('/')[0])), namen: new Set(dateien.map(datei => datei.split('/').pop())) };
}

test('Unterlagen: Pfade, Dateinamen und Kurzbefehle in Backticks gibt es', () => {
  const git = gitStand();
  for (const [name, skript] of ERZEUGTE_DATEIEN) assert.ok(lesen(skript).includes(name), `${skript} schreibt ${name} nicht mehr; Eintrag in ERZEUGTE_DATEIEN streichen`);
  const funde = unterlagenDateien().flatMap(datei => pfadFunde(lesen(datei), datei, git));
  assert.deepEqual(funde, [], 'Pfad berichtigen, als Platzhalter schreiben (<name>) oder die Zeile mit „(geplant)“ kennzeichnen');
});

function fehlerlisteFunde(text) {
  const funde = [];
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes > FEHLERLISTE_BYTES) funde.push(`${bytes} Bytes, erlaubt sind ${FEHLERLISTE_BYTES}: ältere Zeilen verdichten, kein Gegenmittel und kein Test fällt weg`);
  let inAbschnitt = false;
  text.split('\n').forEach((zeile, i) => {
    const zeileBytes = Buffer.byteLength(zeile, 'utf8');
    if (zeileBytes > ZEILE_BYTES) funde.push(`Zeile ${i + 1}: ${zeileBytes} Bytes, erlaubt sind ${ZEILE_BYTES}`);
    if (zeile.startsWith('## ')) inAbschnitt = true;
    else if (inAbschnitt && zeile !== '' && !zeile.startsWith('- **')) funde.push(`Zeile ${i + 1}: kein Eintrag („- **Titel** (Anlass): …“); Folgezeilen und Unterpunkte gehören in dieselbe Zeile`);
  });
  return funde;
}

test('Fehlerliste: höchstens 25 000 Bytes, je Eintrag eine Zeile von höchstens 1000 Bytes', (t) => {
  const text = lesen(FEHLERLISTE);
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes > FEHLERLISTE_HINWEIS) t.diagnostic(`Fehlerliste bei ${bytes} Bytes, Deckel ${FEHLERLISTE_BYTES}: zuerst abarbeiten (Zeilen, deren Test oder Haken bei einem Rückfall rot wird, wörtlich nach docs/archiv/fehler-geschuetzt.md)`);
  text.split('\n').forEach((zeile, i) => {
    const laenge = Buffer.byteLength(zeile, 'utf8');
    if (laenge > ZEILE_HINWEIS && laenge <= ZEILE_BYTES) t.diagnostic(`Fehlerliste Zeile ${i + 1} bei ${laenge} Bytes, Deckel ${ZEILE_BYTES}: verdichten oder eine Ausfallart in eine eigene Zeile ziehen`);
  });
  assert.deepEqual(fehlerlisteFunde(text), []);
});

test('Fehlerliste: der Deckel selbst (feste Fälle)', () => {
  const kopf = '# Fehler nicht wiederholen\n\nKopftext darf frei sein.\n- auch Punkte im Kopf\n\n## Fach\n\n';
  assert.deepEqual(fehlerlisteFunde(`${kopf}- **Titel** (Anlass, 07.12.2026): Gegenmittel.\n`), []);
  assert.equal(fehlerlisteFunde(`${kopf}- **Titel**: ${'ä'.repeat(500)}\n`).length, 1, 'Bytes zählen, nicht Zeichen');
  assert.match(fehlerlisteFunde(`${kopf}- **Titel**: a\n  Folgezeile\n`)[0], /Zeile 9: kein Eintrag/);
  assert.match(fehlerlisteFunde(`${kopf}- **Titel**: a\n  - Unterpunkt\n`)[0], /kein Eintrag/);
  assert.match(fehlerlisteFunde(`${kopf}${'- **T**: x\n'.repeat(4000)}`)[0], /^\d+ Bytes, erlaubt sind 25000/);
});

// Fehlerliste, „Regel geändert, alter Wortlaut blieb stehen“ (viermal), Bericht zum Abarbeiten der Liste
// (docs/entwurf/2026-12-15-fehlerliste-abbauen-technik.md, D1): Ein Kommentar oder eine Unterlage, die mit einem Titel in
// Anführungszeichen auf die Fehlerliste zeigt, muss den Titel dort finden, als Eintrag oder in einer Zeile „Geschützt“.
// Wird ein Titel umbenannt oder zieht ein Eintrag ins Archiv, ohne in „Geschützt“ genannt zu sein, wird dieser Test rot.
// Kommentarzeilen werden vorher zusammengefügt, weil ein Verweis über einen Zeilenumbruch gehen kann. Teil von BACKLOG
// „Verweise als Test“; der CHANGELOG ist Verlauf und zählt nicht, Berichte und Archive auch nicht.
const VERWEIS_AUF_FEHLERLISTE = /(?:Fehlerliste|fehler-nicht-wiederholen\.md)[,:]?\s*(?:Eintrag\s*)?„((?:[^„“]|„[^“]*“)+)“/g;
const VERWEIS_ORTE = ['tests', 'scripts', '.claude', '.github', 'app', 'docs', 'BACKLOG.md', 'STATUS.md', 'CLAUDE.md'];

function fehlerVerweisFunde(dateien, liste) {
  const funde = [];
  let zahl = 0;
  for (const [datei, inhalt] of dateien) {
    const text = inhalt.replace(/\n\s*(?:\/\/|#)\s*/g, ' ');
    for (const treffer of text.matchAll(VERWEIS_AUF_FEHLERLISTE)) {
      zahl++;
      const titel = treffer[1].replace(/…$/, '').trim();
      if (!liste.includes(titel)) funde.push(`${datei}: „${titel}“ steht nicht in ${FEHLERLISTE} (als Eintrag oder in „Geschützt“)`);
    }
  }
  return { funde, zahl };
}

test('Fehlerliste: jeder Verweis auf einen Titel trifft die Liste', () => {
  const dateien = gitDateien(WURZEL, ...VERWEIS_ORTE)
    .filter(datei => /\.(mjs|cjs|js|ts|tsx|sh|md|css|yml)$/.test(datei) && !/^docs\/(entwurf|archiv)\//.test(datei) && datei !== FEHLERLISTE)
    .map(datei => [datei, lesen(datei)]);
  const { funde, zahl } = fehlerVerweisFunde(dateien, lesen(FEHLERLISTE));
  assert.ok(zahl >= 20, `nur ${zahl} Verweise gefunden; erkennt das Muster die Verweise noch?`);
  assert.deepEqual(funde, [], 'Titel im Verweis berichtigen oder den Eintrag in der Zeile „Geschützt“ seines Abschnitts nennen');
});

test('Fehlerliste: Verweise erkennen (feste Fälle)', () => {
  const name = ['Fehler', 'liste'].join(''); // zusammengesetzt, damit diese Datei keine echten Verweise enthält
  const liste = '## Fach\n\n- **Echter Titel** (Anlass): Gegenmittel.\n- **Geschützt** (Wortlaut im Archiv): „Alter Titel“ (`x`).\n';
  const pruefe = text => fehlerVerweisFunde([['a.mjs', text]], liste);
  assert.deepEqual(pruefe(`// ${name}, „Echter Titel“`), { funde: [], zahl: 1 });
  assert.deepEqual(pruefe(`// ${name}: „Alter Titel“`).funde, [], 'Titel in „Geschützt“ trifft');
  assert.deepEqual(pruefe(`// ${name}, „Echter Titel …“`).funde, [], 'Auslassung am Ende zählt nicht');
  assert.equal(pruefe(`// ${name}, „Umbenannt“`).funde.length, 1, 'unbekannter Titel ist ein Fund');
  assert.equal(pruefe(`// siehe ${name},\n// „Umbenannt über zwei Zeilen“`).funde.length, 1, 'Verweis über einen Zeilenumbruch');
  assert.equal(pruefe(`# ${name}-ohne-Verweis „Echter Titel“`).zahl, 0, 'nur der Name der Liste vor dem Titel zählt');
  const datei = ['fehler-nicht-', 'wiederholen.md'].join('');
  assert.deepEqual(pruefe(`- (${datei}, „„Innen“ und außen“)`), { funde: [`a.mjs: „„Innen“ und außen“ steht nicht in ${FEHLERLISTE} (als Eintrag oder in „Geschützt“)`], zahl: 1 });
});

// Werkzeug-PR D, Schritt 3 (OK des Nutzers vom 02.12.2026, BACKLOG „Weniger Papier, gleiche Strenge“): Die Ideen-Sammlung
// wuchs in zwölf Tagen auf 149 Ideen und 108 kB, gebaut wurde davon wenig. Darum ein Deckel: höchstens 30 Ideen, je Idee
// eine Zeile von höchstens 700 Bytes, keine Folgezeilen und keine Unterpunkte; außer den Ideen höchstens sechs Zeilen
// (Kopf und Gruppen), damit keine Idee als Absatz am Deckel vorbeigeht. Eine neue Idee kommt nur hinein, wenn eine
// schwächere erledigt ist oder rausgeht; was die Sammlung verlässt (auch eine erledigte, durchgestrichene), zieht
// wörtlich in IDEEN_VERLAUF. Wünsche des Nutzers stehen in den Phasen und zählen nicht mit.
const IDEEN_HOECHSTENS = 30;
const IDEE_BYTES = 700;
const ANDERE_ZEILEN_HOECHSTENS = 6;
const IDEEN_VERLAUF = 'docs/archiv/ideen-sammlung-verlauf.md';

function ideenFunde(text) {
  const zeilen = text.split('\n');
  const start = zeilen.indexOf('## Ideen-Sammlung');
  if (start < 0) return ['Abschnitt „## Ideen-Sammlung“ fehlt'];
  const funde = [];
  let ideen = 0;
  let andere = 0;
  for (let i = start + 1; i < zeilen.length && !zeilen[i].startsWith('## '); i++) {
    const zeile = zeilen[i];
    const bytes = Buffer.byteLength(zeile, 'utf8');
    if (bytes > IDEE_BYTES) funde.push(`Zeile ${i + 1}: ${bytes} Bytes, erlaubt sind ${IDEE_BYTES}; kürzen, Einzelheiten in den Bericht`);
    if (/^\s+\S/.test(zeile)) funde.push(`Zeile ${i + 1}: Folgezeile oder Unterpunkt; jede Idee steht in einer Zeile`);
    else if (zeile.startsWith('- ')) ideen++;
    else if (zeile.trim()) andere++;
    if (zeile.includes('~~')) funde.push(`Zeile ${i + 1}: erledigt: in den Verlauf verschieben (${IDEEN_VERLAUF})`);
  }
  if (andere > ANDERE_ZEILEN_HOECHSTENS) funde.unshift(`${andere} Zeilen ohne „- “, erlaubt sind ${ANDERE_ZEILEN_HOECHSTENS} (Kopf und Gruppen): jede Idee steht als „- “-Zeile`);
  if (ideen > IDEEN_HOECHSTENS) funde.unshift(`${ideen} Ideen, erlaubt sind ${IDEEN_HOECHSTENS}: eine schwächere nach ${IDEEN_VERLAUF} verschieben`);
  return funde;
}

test('BACKLOG: Ideen-Sammlung mit höchstens 30 Ideen, je Idee eine Zeile von höchstens 700 Bytes', () => {
  assert.deepEqual(ideenFunde(lesen('BACKLOG.md')), []);
});

test('BACKLOG: der Deckel der Ideen-Sammlung selbst (feste Fälle)', () => {
  const kopf = '# BACKLOG\n\n## Phase 1\n\n- geplant\n  - Unterpunkt außerhalb zählt nicht\n\n## Ideen-Sammlung\n\nKopfzeile.\n\n**Gruppe.**\n';
  assert.deepEqual(ideenFunde(`${kopf}${'- *Idee*: x\n'.repeat(30)}`), []);
  assert.match(ideenFunde(`${kopf}${'- *Idee*: x\n'.repeat(31)}`)[0], /^31 Ideen, erlaubt sind 30/);
  assert.match(ideenFunde(`${kopf}- *Idee*: ${'ä'.repeat(350)}\n`)[0], /Zeile 13: 710 Bytes/, 'Bytes zählen, nicht Zeichen');
  assert.deepEqual(ideenFunde(`${kopf}- *Idee*: ${'x'.repeat(690)}\n`), [], 'genau 700 Bytes gehen');
  assert.match(ideenFunde(`${kopf}- *Idee*: ${'x'.repeat(691)}\n`)[0], /Zeile 13: 701 Bytes/);
  assert.match(ideenFunde(`${kopf}### Untergruppe\n${'- *Idee*: x\n'.repeat(31)}`)[0], /^31 Ideen/, '### beendet die Sammlung nicht');
  assert.match(ideenFunde(`${kopf}- *Idee*: x\n  - Unterpunkt\n`)[0], /Zeile 14: Folgezeile oder Unterpunkt/);
  assert.match(ideenFunde(`${kopf}- *Idee*: x\n  weiter\n`)[0], /Folgezeile/);
  assert.deepEqual(ideenFunde(`${kopf}- *Idee*: x\n\n## Danach\n\n${'- frei\n'.repeat(40)}`), [], 'der Abschnitt endet an der nächsten Überschrift');
  assert.deepEqual(ideenFunde(`${kopf}${'**Gruppe.**\n- *Idee*: x\n\n'.repeat(4)}`), [], 'Kopf und fünf Gruppen gehen');
  assert.match(ideenFunde(`${kopf}${'**Gruppe.**\n- *Idee*: x\n\n'.repeat(5)}`)[0], /^7 Zeilen ohne „- “, erlaubt sind 6/, 'eine Idee als Absatz');
  assert.match(ideenFunde(`${kopf}- ~~*Idee*~~ erledigt am 01.01.2027.\n`)[0], /^Zeile 13: erledigt: in den Verlauf verschieben/);
  assert.deepEqual(ideenFunde('# BACKLOG\n\n## Ideen\n'), ['Abschnitt „## Ideen-Sammlung“ fehlt']);
});

// Werkzeug-PR D, Schritt 3 (BACKLOG „Weniger Papier, gleiche Strenge“): Der CHANGELOG-Eintrag von PR #144 hatte für eine
// kleine Fehlerkorrektur 15,9 kB, weil Einzelheiten aus Berichten und PR-Text noch einmal hineinkamen. Jeder neue Eintrag
// hat höchstens 2500 Bytes: was sich ändert und die Messwerte; Einzelheiten stehen im Bericht. Einträge ab der festen
// Überschrift CHANGELOG_ALT bleiben, wie sie sind (ältere Überschriften nie umbenennen).
const CHANGELOG_BYTES = 2500;
const CHANGELOG_ALT = '## 08.12.2026 – Spieltitel bleibt nach dem Neuladen im Bild (kleine Fehlerkorrektur)';

function changelogFunde(text) {
  const alt = text.split('\n').indexOf(CHANGELOG_ALT);
  if (alt < 0) return [`Überschrift „${CHANGELOG_ALT}“ fehlt; ältere Einträge nicht umbenennen`];
  return text.split('\n').slice(0, alt).join('\n').split(/^(?=## )/m)
    .filter(eintrag => eintrag.startsWith('## '))
    .map(eintrag => [eintrag.split('\n')[0], Buffer.byteLength(eintrag.trimEnd(), 'utf8')])
    .filter(([, bytes]) => bytes > CHANGELOG_BYTES)
    .map(([titel, bytes]) => `${titel}: ${bytes} Bytes, erlaubt sind ${CHANGELOG_BYTES}; Einzelheiten in den Bericht, hier bleiben Änderung und Messwerte`);
}

test('CHANGELOG: jeder neue Eintrag höchstens 2500 Bytes', () => {
  assert.deepEqual(changelogFunde(lesen('CHANGELOG.md')), []);
});

test('CHANGELOG: der Deckel selbst (feste Fälle)', () => {
  const kopf = '# CHANGELOG\n\nKopf.\n\n';
  const alt = `${CHANGELOG_ALT}\n\n${'x'.repeat(9000)}\n`;
  assert.deepEqual(changelogFunde(`${kopf}## 09.12.2026 – Neu\n\nkurz\n\n${alt}`), [], 'alte Einträge zählen nicht');
  assert.match(changelogFunde(`${kopf}## 09.12.2026 – Neu\n\n${'ä'.repeat(1250)}\n\n${alt}`)[0], /^## 09\.12\.2026 – Neu: 2523 Bytes/, 'Bytes zählen, nicht Zeichen');
  assert.equal(changelogFunde(`${kopf}## B\n\n${'x'.repeat(2600)}\n\n## A\n\nkurz\n\n${alt}`).length, 1, 'jeder Eintrag für sich');
  assert.deepEqual(changelogFunde(`${kopf}## N\n\n${'x'.repeat(2494)}\n\n${alt}`), [], 'genau 2500 Bytes gehen');
  assert.match(changelogFunde(`${kopf}## N\n\n${'x'.repeat(2495)}\n\n${alt}`)[0], /^## N: 2501 Bytes/);
  assert.equal(changelogFunde(`${kopf}## 09.12.2026 – Neu\n\n### Teil 1\n\n${'x'.repeat(1300)}\n\n### Teil 2\n\n${'x'.repeat(1300)}\n\n${alt}`).length, 1, '### teilt keinen Eintrag');
  assert.match(changelogFunde(`${kopf}## 09.12.2026 – Neu\n\nkurz\n`)[0], /fehlt; ältere Einträge nicht umbenennen/);
});

test('Unterlagen: die Pfadregeln selbst (feste Fälle)', () => {
  const git = { dateien: new Set(['CLAUDE.md', 'tests/a.test.mjs', '.claude/skills/weiter/SKILL.md']), ordner: new Set(['tests', '.claude', '.claude/skills', '.claude/skills/weiter']), oben: new Set(['CLAUDE.md', 'tests', '.claude']), namen: new Set(['CLAUDE.md', 'a.test.mjs', 'SKILL.md']) };
  const pruefe = zeile => pfadFunde(zeile, 'x.md', git);
  assert.deepEqual(pruefe('`tests/a.test.mjs`, `tests/`, `./tests/a.test.mjs:12`, `/weiter`, `/autocompact`, `#world/x`'), []);
  assert.deepEqual(pruefe('`dist/` und `repos/o/r/pulls` und `.qa-output/browser/zeiten-verlauf.jsonl`'), []);
  assert.deepEqual(pruefe('`tests/<name>.mjs`, `~/.claude/x`, `https://a.b/c`, `--frist 10`, `agent-*.meta.json`, `/^Entdecker\\s*zum Reinkommen/`'), []);
  assert.deepEqual(pruefe('`tests/b.test.mjs` fehlt (geplant)'), []);
  assert.deepEqual(pruefe('```\ntests/b.test.mjs\n```'), []);
  assert.equal(pruefe('`tests/b.test.mjs`').length, 1, 'fehlende Datei unter einem bekannten Ordner');
  assert.equal(pruefe('`test/a.test.mjs`').length, 1, 'unbekannter Anfang');
  assert.equal(pruefe('`/fehlt`').length, 1, 'Kurzbefehl ohne Ordner in .claude/skills/');
  assert.equal(pruefe('`b.test.mjs`').length, 1, 'Dateiname ohne Ordner, der nicht in Git liegt');
  assert.equal(pruefe('Text\n`tests/b.test.mjs` und `c.json`').length, 2, 'zwei Funde in einer Zeile');
});

// Teil 2: Was ein Bericht ins BACKLOG schiebt, muss dort auffindbar sein. Ein Bericht in docs/entwurf/ mit einer
// Tabelle, deren Kopf eine Spalte „Entscheidung“ hat, und einer Zeile darin mit „BACKLOG“ ist in BACKLOG.md verlinkt
// oder, wenn seine Idee die Ideen-Sammlung verlassen hat, im Verlauf IDEEN_VERLAUF; jeder Link aus beiden Dateien auf
// eine Datei im Repository führt zu einer vorhandenen Datei. Links gelten wie auf GitHub vom Ordner der Datei aus.
function backlogLinks() {
  const links = [];
  for (const datei of ['BACKLOG.md', IDEEN_VERLAUF]) {
    lesen(datei).split('\n').forEach((zeile, i) => {
      for (const [, ziel] of zeile.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^(?:[a-z]+:|#)/i.test(ziel)) continue;
        const pfad = posix.normalize(posix.join(posix.dirname(datei), decodeURIComponent(ziel.split('#')[0]))).replace(/\/$/, '');
        links.push({ wo: `${datei}:${i + 1}`, ziel, pfad });
      }
    });
  }
  return links;
}

function schiebtInsBacklog(text) {
  const zeilen = text.split('\n');
  for (let i = 0; i < zeilen.length - 1; i++) {
    if (!zeilen[i].startsWith('|') || !/\|\s*Entscheidung\s*\|/.test(zeilen[i]) || !/^\|[\s:|-]+$/.test(zeilen[i + 1].trim())) continue;
    for (let j = i + 2; j < zeilen.length && zeilen[j].startsWith('|'); j++) if (zeilen[j].includes('BACKLOG')) return true;
  }
  return false;
}

test('BACKLOG: jeder Link auf eine Datei im Repository führt zu einer vorhandenen Datei', () => {
  const funde = backlogLinks().filter(link => !existsSync(new URL(`../${link.pfad}`, import.meta.url))).map(link => `${link.wo}: ${link.ziel}`);
  assert.deepEqual(funde, [], 'Linkziel berichtigen (im BACKLOG ab dem obersten Ordner, im Verlauf der Ideen ab docs/archiv/, also ../entwurf/…)');
});

test('BACKLOG: jeder Bericht, dessen Entscheidungstabelle etwas ins BACKLOG schiebt, ist dort verlinkt', () => {
  const verlinkt = new Set(backlogLinks().map(link => link.pfad));
  const berichte = gitDateien(WURZEL, 'docs/entwurf').filter(datei => datei.endsWith('.md'));
  assert.ok(berichte.length > 50, `nur ${berichte.length} Berichte in docs/entwurf/ gefunden`);
  const mitBacklog = berichte.filter(datei => schiebtInsBacklog(lesen(datei)));
  assert.ok(mitBacklog.length >= 30, `nur ${mitBacklog.length} Berichte mit Entscheidungstabelle und „BACKLOG“ erkannt; liest der Test die Tabellen noch?`);
  const fehlen = mitBacklog.filter(datei => !verlinkt.has(datei));
  assert.deepEqual(fehlen, [], 'Link auf den Bericht beim passenden BACKLOG-Eintrag ergänzen (fehlt der Eintrag, ihn anlegen; verlässt eine Idee die Sammlung, nimmt sie den Link in den Verlauf mit)');
});

test('BACKLOG: Erkennen der Entscheidungstabelle (feste Fälle)', () => {
  const tabelle = (kopf, zeile) => `Text\n\n${kopf}\n|---|---|\n${zeile}\n`;
  assert.equal(schiebtInsBacklog(tabelle('| Befund | Entscheidung |', '| W3 | ins BACKLOG |')), true);
  assert.equal(schiebtInsBacklog(tabelle('| Befund | Entscheidung |', '| W3 | gleich behoben |')), false, 'keine Zeile mit BACKLOG');
  assert.equal(schiebtInsBacklog(tabelle('| Befund | Bewertung |', '| W3 | ins BACKLOG |')), false, 'keine Spalte „Entscheidung“');
  assert.equal(schiebtInsBacklog('| Befund | Entscheidung |\n| W1 | behoben |\n| W3 | ins BACKLOG |\n'), false, 'ohne Trennzeile keine Tabelle');
  assert.equal(schiebtInsBacklog(`${tabelle('| Befund | Entscheidung |', '| W3 | behoben |')}\nDanach ins BACKLOG.\n`), false, 'BACKLOG nach der Tabelle zählt nicht');
});

// Teil 3: Vorschläge der Helfer gehen nicht verloren (Vorausdenken A1, 5: zwei Sätze für eine Anleitung kamen nie an;
// Schlussprüfung des Nachführ-PR A1, V2: „übernommen“ stand da, der Satz fehlte). Ein Bericht in docs/entwurf/ mit
// einem Abschnitt „Ideen“ oder „Für meine Anleitung“, der nicht „keine“ sagt, hat einen Abschnitt „Was daraus wurde“;
// darin nennt eine Zeile jeden Vorschlag („Idee 2: …“, „Für meine Anleitung 1 und 2: …“; „offen“ geht bis zum Merge).
// Eine Zeile mit „übernommen“ nennt die Datei (in Backticks ab dem obersten Ordner oder als Link) und Stichwörter
// in „…“; jedes steht in einer der genannten Dateien (darum „…“ in diesen Zeilen nur für Stichwörter). Ältere Berichte stehen in tests/fixtures/unterlagen-altberichte.json; die Liste schrumpft nur.
const VORSCHLAGS_TITEL = /^(?:\d+\.\s*)?(Ideen|Für meine Anleitung)(?:\s+(?:des|der|und)\b.*|\s*\(.*\))?$/;

function abschnitte(text) {
  const zeilen = text.split('\n');
  const koepfe = [];
  let imBlock = false;
  zeilen.forEach((zeile, i) => {
    if (/^\s*(```|~~~)/.test(zeile)) imBlock = !imBlock;
    const kopf = !imBlock && zeile.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (kopf) koepfe.push({ ebene: kopf[1].length, titel: kopf[2].replace(/\*\*/g, ''), start: i });
  });
  return koepfe.map((kopf, k) => {
    const naechster = koepfe.slice(k + 1).find(spaeter => spaeter.ebene <= kopf.ebene);
    return { ...kopf, inhalt: zeilen.slice(kopf.start + 1, naechster ? naechster.start : zeilen.length) };
  });
}

function vorschlagsZahl(inhalt) {
  const text = inhalt.join('\n').trim();
  if (!text || /^(?:[-*]|\d+[.)])?\s*(?:\*\*)?(keine|nichts)\b/i.test(text)) return 0;
  const punkte = inhalt.filter(zeile => /^(?:\d+[.)]|[-*])\s+/.test(zeile)).length;
  return punkte || text.split(/\n\s*\n/).filter(teil => teil.trim()).length;
}

function verweise(zeile) {
  const gefunden = { Idee: new Set(), Anleitung: new Set() };
  for (const [, art, liste] of zeile.matchAll(/\b(Ideen?|Anleitung)\b[“”"]?\s*(\d+(?:\s*(?:,|und|bis|–|-)\s*\d+)*)/g)) {
    const ziel = gefunden[art.startsWith('Idee') ? 'Idee' : 'Anleitung'];
    const teile = liste.split(/\s*(,|und|bis|–|-)\s*/);
    for (let i = 0; i < teile.length; i += 2) {
      const zahl = Number(teile[i]);
      const bereich = ['bis', '–', '-'].includes(teile[i - 1]);
      if (bereich) for (let n = Number(teile[i - 2]) + 1; n <= zahl; n++) ziel.add(n);
      ziel.add(zahl);
    }
  }
  return gefunden;
}

// Was eine Datei wörtlich in ein Archiv abgibt, bleibt für Stichwörter in „Was daraus wurde“ auffindbar: ein Bericht
// mit „übernommen in `BACKLOG.md`: „…““ bleibt grün, wenn seine Idee später in den Verlauf zieht (Werkzeug-PR D,
// Code-Prüfung V2). Ein neues Archiv kommt hier dazu.
const ARCHIVE = { 'BACKLOG.md': [IDEEN_VERLAUF], 'docs/fehler-nicht-wiederholen.md': ['docs/archiv/fehler-verlauf-bis-2026-12-07.md', 'docs/archiv/fehler-geschuetzt.md'] };

function berichtFunde(datei, text, dateiLesen) {
  const teile = abschnitte(text);
  const soll = { Idee: 0, Anleitung: 0 };
  for (const teil of teile) {
    const art = teil.titel.match(VORSCHLAGS_TITEL)?.[1];
    if (art) soll[art === 'Ideen' ? 'Idee' : 'Anleitung'] += vorschlagsZahl(teil.inhalt);
  }
  if (!soll.Idee && !soll.Anleitung) return [];
  const wdw = teile.filter(teil => /Was daraus wurde/.test(teil.titel)).flatMap(teil => teil.inhalt);
  if (!wdw.length) return [`${datei}: Abschnitt „Was daraus wurde“ fehlt (${soll.Idee} Ideen, ${soll.Anleitung} für die Anleitung)`];
  const funde = [];
  const genannt = { Idee: new Set(), Anleitung: new Set() };
  wdw.forEach(zeile => {
    const v = verweise(zeile);
    for (const art of ['Idee', 'Anleitung']) for (const n of v[art]) genannt[art].add(n);
    if (!v.Idee.size && !v.Anleitung.size) return; // Zeilen zu Befunden (B1, V2 …) prüft der Test nicht
    if (!/übernommen/i.test(zeile) || /nicht übernommen/i.test(zeile)) return;
    const ziele = [
      ...[...zeile.matchAll(/`([^`\s]+)`/g)].map(([, pfad]) => pfad.replace(/:\d+(?:[-–]\d+)?$/, '')),
      ...[...zeile.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)].filter(([, ziel]) => !/^[a-z]+:/i.test(ziel)).map(([, ziel]) => join(dirname(datei), decodeURIComponent(ziel))),
    ].map(pfad => pfad.replace(/^\.\//, ''));
    const inhalte = ziele.flatMap(pfad => [pfad, ...(ARCHIVE[pfad] ?? [])]).map(dateiLesen).filter(inhalt => inhalt !== null);
    const stichwoerter = [...zeile.matchAll(/„([^“]+)“/g)].map(([, wort]) => wort);
    const kurz = zeile.trim().slice(0, 70);
    if (!inhalte.length) funde.push(`${datei}: „übernommen“ ohne vorhandene Datei: ${kurz}`);
    else if (!stichwoerter.length) funde.push(`${datei}: „übernommen“ ohne Stichwort in „…“: ${kurz}`);
    else for (const wort of stichwoerter) if (!inhalte.some(inhalt => inhalt.includes(wort))) funde.push(`${datei}: Stichwort „${wort}“ steht in keiner genannten Datei: ${kurz}`);
  });
  for (const art of ['Idee', 'Anleitung']) {
    for (let n = 1; n <= soll[art]; n++) {
      if (!genannt[art].has(n)) funde.push(`${datei}: „Was daraus wurde“ nennt ${art === 'Idee' ? `Idee ${n}` : `„Für meine Anleitung“ ${n}`} nicht`);
    }
  }
  return funde;
}

function inRepo(pfad) {
  try { return readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8'); } catch { return null; }
}

const ALTBERICHTE = 77; // so viele stehen in tests/fixtures/unterlagen-altberichte.json; die Zahl sinkt nur

test('Berichte: jeder Vorschlag aus „Ideen“ und „Für meine Anleitung“ steht in „Was daraus wurde“', () => {
  const alt = JSON.parse(lesen('tests/fixtures/unterlagen-altberichte.json'));
  const berichte = gitDateien(WURZEL, 'docs/entwurf').filter(datei => datei.endsWith('.md'));
  const funde = [];
  const nochAlt = new Set();
  for (const datei of berichte) {
    const eigene = berichtFunde(datei, lesen(datei), inRepo);
    if (alt.berichte.includes(datei)) { if (eigene.length) nochAlt.add(datei); continue; }
    funde.push(...eigene);
  }
  assert.deepEqual(funde, [], 'Abschnitt „Was daraus wurde“ ergänzen: je Vorschlag eine Zeile, „übernommen“ mit Datei und Stichwort in „…“. Steht ein Stichwort nicht mehr in der Datei (umformuliert), die Zeile auf den heutigen Wortlaut bringen');
  const erledigt = alt.berichte.filter(datei => !nochAlt.has(datei));
  assert.deepEqual(erledigt, [], 'Diese Berichte sind fertig oder gelöscht: aus tests/fixtures/unterlagen-altberichte.json streichen (die Liste schrumpft nur)');
  assert.equal(alt.berichte.length, ALTBERICHTE, 'Die Liste der Altberichte schrumpft nur: beim Streichen ALTBERICHTE in tests/unterlagen.test.mjs mitsenken, nie Berichte hinzufügen');
  assert.equal(new Set(alt.berichte).size, alt.berichte.length, 'Doppelte Einträge in der Liste der Altberichte');
  for (const datei of alt.berichte) assert.ok((datei.match(/(\d{4}-\d{2}-\d{2})-/)?.[1] ?? '9') <= alt.stand, `${datei} ist jünger als der Stand der Liste (${alt.stand})`);
});

test('Berichte: Erkennen von Vorschlägen und „Was daraus wurde“ (feste Fälle)', () => {
  const dateien = { 'docs/a.md': 'Satz mit dem Stichwort Startzeit eines Laufs.\n' };
  const lies = pfad => dateien[pfad] ?? null;
  const bericht = wdw => `# Bericht\n\n## Ideen\n1. Erste\n   - Unterpunkt\n2. Zweite\n\n## Für meine Anleitung\n- Ein Satz\n${wdw}`;
  const pruefe = wdw => berichtFunde('docs/entwurf/x.md', bericht(wdw), lies);
  assert.deepEqual(pruefe('\n## Was daraus wurde\n| Vorschlag | Entscheidung |\n|---|---|\n| Ideen 1 und 2 | BACKLOG |\n| Für meine Anleitung 1 | übernommen in `docs/a.md`: „Startzeit eines Laufs“ |\n'), []);
  assert.deepEqual(pruefe('\n## Was daraus wurde\n- Idee 1–2: offen\n- „Für meine Anleitung“ 1: offen\n'), [], 'Bereich und Anführungszeichen');
  assert.equal(pruefe('').length, 1, 'Abschnitt fehlt');
  assert.deepEqual(pruefe('\n## Was daraus wurde\n- Idee 1: BACKLOG\n- Anleitung 1: offen\n'), ['docs/entwurf/x.md: „Was daraus wurde“ nennt Idee 2 nicht']);
  assert.match(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: **übernommen.**\n').join(), /ohne vorhandene Datei/);
  assert.match(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: übernommen in `docs/a.md`\n').join(), /ohne Stichwort/);
  assert.match(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: übernommen in [a](../a.md): „Endzeit“\n').join(), /„Endzeit“ steht in keiner/);
  assert.match(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: übernommen in `docs/a.md`: „Startzeit“, „Endzeit“\n').join(), /„Endzeit“ steht in keiner/, 'jedes Stichwort');
  assert.deepEqual(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: übernommen in [a](../a.md): „Startzeit eines Laufs“\n'), [], 'Link relativ zum Bericht');
  assert.deepEqual(pruefe('\n## Was daraus wurde\n- Ideen 1, 2 und Anleitung 1: nicht übernommen, weil …\n'), []);
  dateien['BACKLOG.md'] = 'Phase 1\n';
  dateien[IDEEN_VERLAUF] = 'Alte Idee: Startzeit im Verlauf.\n';
  assert.deepEqual(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: übernommen in `BACKLOG.md`: „Startzeit im Verlauf“\n'), [], 'eine Idee, die in den Verlauf zog, bleibt auffindbar');
  assert.match(pruefe('\n## Was daraus wurde\n- Ideen 1, 2: offen\n- Anleitung 1: übernommen in `BACKLOG.md`: „Endzeit“\n').join(), /„Endzeit“ steht in keiner/);
  assert.deepEqual(pruefe('\n## Was daraus wurde\n| B1 Zeitgrenze | übernommen |\n| Ideen 1 bis 2, Anleitung 1 | BACKLOG |\n'), [], 'Zeilen zu Befunden und „bis“');
  assert.deepEqual(berichtFunde('x.md', '## Ideen\nKeine.\n\n### Für meine Anleitung\n- keine\n', lies), [], '„keine“ braucht nichts');
  assert.deepEqual(berichtFunde('x.md', '## Ideen\n1. A\n2. B\n3. C\n\n## Was daraus wurde\n- Ideen 1–3: offen\n', lies), [], 'ein Bereich deckt die Mitte');
  assert.deepEqual(berichtFunde('x.md', '## Ideen-Scout: Richtungen\n1. A\n\n## Ideen für Länder-Spiele\n1. B\n', lies), [], 'andere Überschriften zählen nicht');
  assert.equal(berichtFunde('x.md', '## 10. Ideen (höchstens zwei)\nErster Absatz.\n\nZweiter Absatz.\n\n## Was daraus wurde\nIdee 1: offen\n', lies).length, 1, 'Absätze ohne Liste zählen einzeln');
});
