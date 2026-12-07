#!/usr/bin/env node
// Haken-Vergleich alt gegen neu (Werkzeug-PR E, Vorausdenken nach A2, Vorschlag 1b): Alle Fälle der Haken-Proben
// (tests/haken/faelle.mjs) laufen als Programm gegen die Haken eines alten Stands und gegen die neuen. Jeder Wechsel
// von „hält an“ (Exit 2) zu „lässt durch“ (Exit 0) ist eine Abschwächung und macht den Lauf rot. Das hätte N1 aus der
// Nachprüfung von Werkzeug-PR A2 vor der Nachprüfung gezeigt. Ausnahme: Soll der Fall laut Matrix durchgehen (`soll: 0`),
// ist der Wechsel ein behobener Fehlalarm (z. B. N4 in Werkzeug-PR E); er wird eigens gemeldet, macht den Lauf aber nicht rot.
//
// Aufruf: node scripts/haken-vergleich.mjs [--alt <ref>] [--neu <ref>]
//   --alt  Stand mit den alten Haken (Standard: origin/test-live)
//   --neu  Stand mit den neuen Haken (Standard: die Arbeitskopie)
// Nicht in `pnpm test` (alle Fälle zweimal als eigener Prozess, gut zwei Minuten). Vor jedem PR, der einen Bash-Haken
// ändert, und in der Schlussprüfung; Fallliste und Ablauf in docs/haken-proben.md.
// Exit 0: keine Abschwächung. Exit 1: Abschwächung oder Absturz. Exit 2: falscher Aufruf.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { alleFaelle } from '../tests/haken/faelle.mjs';
import { umfeldAnlegen } from '../tests/haken/umfeld.mjs';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const wert = name => { const i = args.indexOf(name); return i < 0 ? undefined : args[i + 1]; };
if (args.some((arg, i) => arg.startsWith('-') && !['--alt', '--neu'].includes(arg) && !['--alt', '--neu'].includes(args[i - 1]))) {
  console.error('Aufruf: node scripts/haken-vergleich.mjs [--alt <ref>] [--neu <ref>]');
  process.exit(2);
}
const ALT = wert('--alt') ?? 'origin/test-live';
const NEU = wert('--neu');

// Die Haken eines Stands samt scripts/ (Beleg- und Text-Wächter laden Teile daraus) in einen Wegwerf-Ordner.
const wegwerf = [];
function stand(ref) {
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-haken-vergleich-'));
  wegwerf.push(ordner);
  const archiv = path.join(ordner, 'stand.tar');
  execFileSync('git', ['archive', '--format=tar', `--output=${archiv}`, ref, '.claude/hooks', 'scripts'], { cwd: WURZEL, stdio: ['ignore', 'ignore', 'pipe'] });
  execFileSync('tar', ['-xf', archiv, '-C', ordner]);
  return ordner;
}

function lauf(ordner, fall, u) {
  u.zuruecksetzen();
  const eingabe = { tool_input: { command: fall.befehl, ...fall.extra }, cwd: fall.cwd };
  const ergebnis = spawnSync(process.execPath, [path.join(ordner, '.claude', 'hooks', fall.haken)], {
    cwd: fall.cwd, input: JSON.stringify(eingabe), encoding: 'utf8', env: u.umgebung(fall.umgebung), timeout: 200000,
  });
  return { exit: ergebnis.status ?? `Signal ${ergebnis.signal}`, text: `${ergebnis.stderr}${ergebnis.stdout}`.split('\n')[0] };
}

let altOrdner;
let neuOrdner;
try {
  altOrdner = stand(ALT);
  neuOrdner = NEU ? stand(NEU) : WURZEL;
} catch (fehler) {
  console.error(`Stand nicht lesbar (${String(fehler.stderr || fehler.message).trim().split('\n')[0]}). Fehlt ein \`git fetch\`?`);
  for (const ordner of wegwerf) rmSync(ordner, { recursive: true, force: true });
  process.exit(2);
}

const u = umfeldAnlegen();
const beginn = Date.now();
const schwaecher = [];
const fehlalarme = [];
const strenger = [];
const abstuerze = [];
let faelle = 0;
try {
  for (const fall of alleFaelle(u)) {
    faelle++;
    const alt = lauf(altOrdner, fall, u);
    const neu = lauf(neuOrdner, fall, u);
    const zeile = `${fall.name}\n      ${JSON.stringify(fall.befehl)}\n      alt ${alt.exit}: ${alt.text}\n      neu ${neu.exit}: ${neu.text}`;
    // Ein Absturz zeigt sich auch als Exit 2 oder 0 mit „interner Fehler“ (hakenPruefen; Code-Prüfung E, Paket A, S3).
    if (![0, 2].includes(neu.exit) || ![0, 2].includes(alt.exit) || /interner Fehler/.test(neu.text)) abstuerze.push(zeile);
    else if (alt.exit === 2 && neu.exit === 0) (fall.soll === 0 ? fehlalarme : schwaecher).push(zeile);
    else if (alt.exit === 0 && neu.exit === 2) strenger.push(zeile);
  }
} finally {
  u.weg();
  for (const ordner of wegwerf) rmSync(ordner, { recursive: true, force: true });
}

const liste = (titel, eintraege) => { if (eintraege.length) console.log(`\n${titel} (${eintraege.length}):\n${eintraege.map(z => `  ${z}`).join('\n')}`); };
console.log(`Haken-Vergleich: ${faelle} Fälle, alt ${ALT}, neu ${NEU ?? 'Arbeitskopie'}, ${Math.round((Date.now() - beginn) / 1000)} s`);
liste('ABSCHWÄCHUNG: alt angehalten, neu durchgelassen', schwaecher);
liste('Absturz (interner Fehler im neuen Stand) oder anderer Exit (weder 0 noch 2)', abstuerze);
liste('Behobener Fehlalarm: alt angehalten, neu durchgelassen, laut Matrix soll er durchgehen (prüfen, ob gewollt)', fehlalarme);
liste('Strenger: alt durchgelassen, neu angehalten (prüfen, ob gewollt)', strenger);
if (!schwaecher.length && !abstuerze.length) console.log('Keine Abschwächung.');
process.exit(schwaecher.length || abstuerze.length ? 1 : 0);
