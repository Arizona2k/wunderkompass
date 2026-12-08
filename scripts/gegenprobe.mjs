#!/usr/bin/env node
// Gegenprobe der Unit-Tests: Fängt ein Test den Fehler, für den er gedacht ist?
//
// Aufruf: node scripts/gegenprobe.mjs [liste … | --betroffen <basis>] [--kennung <anfang>] [--frist <sekunden>]
//   liste      Name einer Datei in tests/gegenproben/ ohne „.mjs“ (ohne Angabe: alle Listen)
//   --kennung  nur Fehler, deren Kennung so anfängt (zum Ausprobieren neuer Einträge)
//   --frist    Zeitgrenze je Lauf in Sekunden (sonst das Vierfache des langsamsten
//              unveränderten Laufs, mindestens 120 s)
//   --betroffen nur die Listen, die der Arbeitsstand seit der gemeinsamen Basis berührt (Liste, Testdatei oder
//              Zieldatei eines Fehlers); so läuft `/pruefen` sie bei jedem PR. Sonst veralten Einträge still: Vier
//              Haken-Proben prüften nichts mehr, bis ein voller Lauf sie fand (Rennen-Paket, 08.12.2026).
//
// Jede Liste exportiert `tests` (Testdateien, die laufen) und `fehler` (absichtliche Fehler):
//   { kennung, name, datei, alt, neu, erwartet: [Teil des Testnamens, …],
//     anzahl?  (so oft muss `alt` vorkommen, sonst 1),
//     luecke?  (Grund, warum dieser Fehler bekannt grün bleibt),
//     entfallen? (Grund, warum der Fehler nicht mehr gilt; bleibt für die Kennung stehen) }
//
// Ablauf je Liste, in einer Kopie des Arbeitsstands (der Arbeitsordner bleibt unberührt):
// erst dreimal unverändert (muss grün sein), dann jeder Fehler einzeln. Gemeldet wird nur
// „erkannt“, wenn mindestens ein erwarteter Test rot ist. Rot durch einen anderen Test zählt
// nicht (W2 aus Werkzeug-PR A1: Exit 1 allein beweist nichts). Je Fehler laufen nur die erwarteten Tests
// (--test-name-pattern; bei Lücken alle), das spart bei langen Testdateien viel Zeit. Damit ein Test, der allein
// schon rot ist, nicht als „erkannt“ zählt, läuft jede Auswahl vorher einmal unverändert. Exit 1 bei jeder Lücke,
// jedem falschen Test, jeder Zeitüberschreitung und jedem Eintrag, der nicht mehr passt.
// Nicht in `pnpm test` (34 Fehler brauchen rund 5 Minuten); die Kennungen und ob jeder
// Eintrag noch passt, prüft `tests/gegenproben.test.mjs`.
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const wurzel = resolve(dirname(new URL(import.meta.url).pathname), '..');
const listenOrdner = join(wurzel, 'tests', 'gegenproben');

export async function listenLaden(namen = []) {
  const alle = readdirSync(listenOrdner).filter(datei => datei.endsWith('.mjs')).map(datei => basename(datei, '.mjs')).sort();
  const unbekannt = namen.filter(name => !alle.includes(name));
  if (unbekannt.length) throw new Error(`Unbekannte Liste: ${unbekannt.join(', ')} (vorhanden: ${alle.join(', ')})`);
  const listen = [];
  for (const name of namen.length ? namen : alle) {
    const modul = await import(pathToFileURL(join(listenOrdner, `${name}.mjs`)).href);
    listen.push({ name, tests: modul.tests, fehler: modul.fehler });
  }
  return listen;
}

// Listen, die ein Diff berührt: die Liste selbst, eine ihrer Testdateien oder eine Datei, in die sie Fehler setzt.
// Hilfsdateien, die ein Test oder eine Zieldatei nur importiert (tests/haken/*.mjs), zählen nicht mit (Grenze).
export function betroffeneListen(listen, geaendert) {
  const pfade = new Set(geaendert);
  return listen.filter(liste => pfade.has(`tests/gegenproben/${liste.name}.mjs`)
    || liste.tests.some(test => pfade.has(test)) || liste.fehler.some(eintrag => pfade.has(eintrag.datei)));
}

// Rote Tests aus der Ausgabe des Testrunners (Reporter „spec“): Zeilen mit „✖ name (12ms)“.
export function roteTests(ausgabe) {
  const rot = [];
  for (const zeile of ausgabe.split('\n')) {
    const rest = zeile.trim();
    if (!rest.startsWith('✖ ') || rest.startsWith('✖ failing tests')) continue;
    rot.push(rest.slice(2).replace(/ \([\d.]+m?s\)$/, ''));
  }
  return [...new Set(rot)];
}

export function urteil(eintrag, ergebnis) {
  if (ergebnis.zeit) return { problem: true, text: `ZEIT: ${eintrag.kennung} lief länger als ${ergebnis.frist_s} s` };
  const treffer = ergebnis.rot.filter(test => eintrag.erwartet.some(teil => test.includes(teil)));
  if (ergebnis.code === 0) {
    if (eintrag.luecke) return { problem: false, text: `bekannte Lücke (grün): ${eintrag.kennung} – ${eintrag.luecke}` };
    return { problem: true, text: `LÜCKE (grün): ${eintrag.kennung} – ${eintrag.name}` };
  }
  if (eintrag.luecke) {
    return { problem: true, text: `LÜCKE GESCHLOSSEN: ${eintrag.kennung} ist jetzt rot (${ergebnis.rot.join('; ') || `Exit ${ergebnis.code}`}); \`luecke\` streichen und den erwarteten Test eintragen` };
  }
  if (!treffer.length) {
    return { problem: true, text: `FALSCHER TEST: ${eintrag.kennung} – rot waren nur: ${ergebnis.rot.join('; ') || `keiner (Exit ${ergebnis.code})`}` };
  }
  const weitere = ergebnis.rot.length - treffer.length;
  return { problem: false, text: `erkannt: ${eintrag.kennung} → ${treffer[0].slice(0, 90)}${weitere ? ` (+${weitere} weitere)` : ''}` };
}

// Die Kopie und ein eigener Ordner für Wegwerf-Dateien der Testläufe (TMPDIR) liegen nebeneinander in einem Ordner,
// der kein Git-Repository ist: Tests, die einen Ordner ohne Repository brauchen, fänden in der Kopie sonst deren
// Repository. Was ein abgebrochener Lauf liegen lässt (z. B. /tmp/wk-push-tests-*, wenn eine Gegenprobe das
// Aufräumen des Push-Wächters abschaltet), geht so mit dem Ordner weg (K-e aus der Schlussprüfung von Werkzeug-PR A2).
function kopieAnlegen() {
  const basis = mkdtempSync(join(tmpdir(), 'wk-gegenprobe-'));
  const ziel = join(basis, 'kopie');
  const dateien = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: wurzel, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    .split('\0').filter(Boolean);
  for (const datei of dateien) {
    const quelle = join(wurzel, datei);
    if (!existsSync(quelle)) continue; // gelöscht, aber noch nicht aus Git entfernt
    mkdirSync(dirname(join(ziel, datei)), { recursive: true });
    cpSync(quelle, join(ziel, datei));
  }
  symlinkSync(join(wurzel, 'node_modules'), join(ziel, 'node_modules'));
  const umgebung = gitFreieUmgebung();
  for (const args of [['init', '-q'], ['add', '-A']]) execFileSync('git', args, { cwd: ziel, env: umgebung, stdio: 'ignore' });
  return { basis, ordner: ziel, temp: join(basis, 'tmp') };
}

function gitFreieUmgebung() {
  return Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')));
}

// Regulärer Ausdruck, der genau diesen Text findet (für --test-name-pattern).
export function musterFuer(teil) {
  return teil.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
}

// Jeder Lauf bekommt einen eigenen Ordner für Wegwerf-Dateien, der danach weggeht: Reste eines Laufs stören so den
// nächsten nicht.
export function testLauf({ ordner, temp }, tests, frist_s, erwartet = []) {
  mkdirSync(temp, { recursive: true });
  const umgebung = { ...gitFreieUmgebung(), TMPDIR: temp };
  // Läuft das Skript selbst in einem Testlauf (tests/gegenproben.test.mjs), meldete der innere Lauf sonst dorthin und
  // nicht an diese Ausgabe; seine Tests liefen gar nicht.
  delete umgebung.NODE_TEST_CONTEXT;
  return new Promise(fertig => {
    const start = Date.now();
    const auswahl = erwartet.map(teil => `--test-name-pattern=${musterFuer(teil)}`);
    const kind = spawn(process.execPath, ['--import', './scripts/test-runtime.mjs', '--test', '--test-reporter=spec', ...auswahl, ...tests], {
      cwd: ordner, env: umgebung, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
    });
    let ausgabe = '';
    kind.stdout.on('data', stueck => { ausgabe += stueck; });
    kind.stderr.on('data', stueck => { ausgabe += stueck; });
    let zeit = false;
    const wecker = setTimeout(() => { zeit = true; try { process.kill(-kind.pid, 'SIGKILL'); } catch { /* schon beendet */ } }, frist_s * 1000);
    kind.on('close', code => {
      clearTimeout(wecker);
      try { process.kill(-kind.pid, 'SIGKILL'); } catch { /* Enkel schon beendet */ }
      rmSync(temp, { recursive: true, force: true });
      fertig({ code, zeit, frist_s, sekunden: (Date.now() - start) / 1000, rot: roteTests(ausgabe), ausgabe });
    });
  });
}

async function listePruefen(liste, { kennung, frist_s }, melden) {
  const eintraege = liste.fehler.filter(eintrag => !eintrag.entfallen && (!kennung || eintrag.kennung.startsWith(kennung)));
  melden(`Liste ${liste.name}: ${eintraege.length} Fehler, Tests: ${liste.tests.join(' ')}`);
  const arbeit = kopieAnlegen();
  let probleme = 0;
  try {
    let langsamste = 0;
    for (let lauf = 1; lauf <= 3; lauf += 1) {
      const ergebnis = await testLauf(arbeit, liste.tests, frist_s ?? 600);
      langsamste = Math.max(langsamste, ergebnis.sekunden);
      melden(`  unverändert ${lauf}: ${ergebnis.code === 0 ? 'grün' : `ROT ${ergebnis.rot.join('; ')}`} (${ergebnis.sekunden.toFixed(1)} s)`);
      if (ergebnis.code !== 0) {
        if (!ergebnis.rot.length) melden(ergebnis.ausgabe.slice(-2000));
        return 1;
      }
    }
    const frist = frist_s ?? Math.max(120, Math.ceil(langsamste * 4));
    const auswahlen = [...new Map(eintraege.filter(eintrag => !eintrag.luecke).map(eintrag => [JSON.stringify(eintrag.erwartet), eintrag.erwartet])).values()];
    for (const erwartet of auswahlen) {
      const ergebnis = await testLauf(arbeit, liste.tests, frist, erwartet);
      if (ergebnis.code !== 0 || ergebnis.zeit) {
        melden(`  unverändert, nur ${erwartet.join(' + ')}: ${ergebnis.zeit ? 'ZEIT' : `ROT ${ergebnis.rot.join('; ')}`}; diese Tests hängen von anderen ab, die Gegenprobe gilt so nicht`);
        return 1;
      }
    }
    melden(`  unverändert je Auswahl: ${auswahlen.length} grün`);
    for (const eintrag of eintraege) {
      const pfad = join(arbeit.ordner, eintrag.datei);
      const text = readFileSync(pfad, 'utf8');
      const vorkommen = text.split(eintrag.alt).length - 1;
      if (vorkommen !== (eintrag.anzahl ?? 1)) {
        melden(`  NICHT ANWENDBAR: ${eintrag.kennung} – \`alt\` steht ${vorkommen}× in ${eintrag.datei}, erwartet ${eintrag.anzahl ?? 1}×`);
        probleme += 1;
        continue;
      }
      writeFileSync(pfad, text.split(eintrag.alt).join(eintrag.neu));
      let ergebnis;
      try {
        ergebnis = await testLauf(arbeit, liste.tests, frist, eintrag.luecke ? [] : eintrag.erwartet);
      } finally {
        writeFileSync(pfad, text);
      }
      const { problem, text: zeile } = urteil(eintrag, ergebnis);
      if (problem) probleme += 1;
      melden(`  ${zeile} (${ergebnis.sekunden.toFixed(1)} s)`);
    }
  } finally {
    rmSync(arbeit.basis, { recursive: true, force: true });
  }
  return probleme;
}

async function hauptprogramm() {
  const args = process.argv.slice(2);
  const namen = [];
  const optionen = {};
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--kennung') optionen.kennung = args[++i];
    else if (args[i] === '--frist') optionen.frist_s = Number(args[++i]);
    else if (args[i] === '--betroffen') optionen.basis = args[++i];
    else if (args[i].startsWith('--')) throw new Error(`Unbekannter Schalter: ${args[i]}`);
    else namen.push(args[i]);
  }
  if (optionen.frist_s !== undefined && !(optionen.frist_s > 0)) throw new Error('--frist braucht eine Zahl größer als 0');
  if ('basis' in optionen && !optionen.basis) throw new Error('--betroffen braucht eine Basis, zum Beispiel origin/test-live');
  if (optionen.basis && namen.length) throw new Error('--betroffen wählt die Listen selbst; keine Liste dazu nennen');
  let listen = await listenLaden(namen);
  if (optionen.basis) {
    // Arbeitsstand gegen die gemeinsame Basis, mit allem, was noch nicht committet ist (neue Dateien ohne git add nicht).
    const geaendert = execFileSync('git', ['diff', '--name-only', '--merge-base', optionen.basis], { cwd: wurzel, encoding: 'utf8' }).split('\n').filter(Boolean);
    listen = betroffeneListen(listen, geaendert);
    console.log(`Betroffen seit ${optionen.basis}: ${listen.map(liste => liste.name).join(', ') || 'keine Liste'}`);
  }
  let probleme = 0;
  let gesamt = 0;
  for (const liste of listen) {
    gesamt += liste.fehler.filter(eintrag => !eintrag.entfallen && (!optionen.kennung || eintrag.kennung.startsWith(optionen.kennung))).length;
    probleme += await listePruefen(liste, optionen, zeile => console.log(zeile));
  }
  console.log(`Lücken, falsche Tests, Zeitüberschreitungen oder nicht anwendbar: ${probleme} von ${gesamt}`);
  process.exitCode = probleme ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) {
  hauptprogramm().catch(fehler => { console.error(fehler.message); process.exitCode = 2; });
}
