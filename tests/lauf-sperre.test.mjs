// Sperrmarke für Browser-Läufe (scripts/lauf-sperre.mjs): Ein Neubau von dist/ hält an, solange ein lebender Lauf
// genau diesen Build-Ordner prüft (Schlussprüfung Beleg-Wächter, Idee 1, 01.12.2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { laufendeLaeufe, markeSetzen, sperrgrund } from '../scripts/lauf-sperre.mjs';

function umgebung(t) {
  const basis = mkdtempSync(path.join(os.tmpdir(), 'wk-sperre-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  return { ordner: path.join(basis, 'laeufe'), dist: path.join(basis, 'dist'), anders: path.join(basis, 'anders') };
}

// Ein lebender Prozess, dessen Befehl wie ein Browser-Lauf „run.mjs“ enthält (unter Linux zählt nur so einer).
function laufStarten(t) {
  const kind = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)', 'run.mjs'], { stdio: 'ignore' });
  t.after(() => kind.kill());
  return kind.pid;
}

test('Sperre: lebender Lauf auf demselben Build sperrt, anderer Build nicht, Ende gibt frei', t => {
  const { ordner, dist, anders } = umgebung(t);
  assert.equal(sperrgrund(dist, { ordner }), null, 'ohne Ordner frei');
  const wegraeumen = markeSetzen(dist, { ordner, pid: laufStarten(t) });
  assert.equal(laufendeLaeufe(dist, { ordner }).length, 1);
  assert.match(sperrgrund(dist, { ordner }), /Build angehalten: Ein Browser-Lauf prüft gerade .*PID \d+, gestartet \d{4}-\d\d-\d\d \d\d:\d\d:\d\d UTC\)/);
  assert.equal(sperrgrund(anders, { ordner }), null, 'QA_DIST auf einen anderen Ordner sperrt dist/ nicht');
  assert.equal(laufendeLaeufe(`${dist}/`, { ordner }).length, 1, 'Pfad mit Schrägstrich am Ende ist derselbe Ordner');
  wegraeumen();
  assert.equal(sperrgrund(dist, { ordner }), null, 'nach dem Ende frei');
});

test('Sperre: Symlink auf den Build-Ordner ist derselbe Ordner (QA_DIST)', t => {
  const { ordner, dist } = umgebung(t);
  mkdirSync(dist);
  const link = `${dist}-link`;
  symlinkSync(dist, link);
  const wegraeumen = markeSetzen(link, { ordner, pid: laufStarten(t) });
  assert.equal(laufendeLaeufe(dist, { ordner }).length, 1, 'Lauf über den Symlink sperrt dist/');
  assert.equal(laufendeLaeufe(link, { ordner }).length, 1, 'Build über den Symlink sieht den Lauf');
  wegraeumen();
});

test('Sperre: tote, fremde und kaputte Marken zählen nicht und werden weggeräumt', t => {
  const { ordner, dist } = umgebung(t);
  const tot = spawnSync(process.execPath, ['-e', '']).pid;
  markeSetzen(dist, { ordner, pid: tot });
  if (existsSync('/proc/self/cmdline')) {
    // Lebende PID ohne run.mjs im Befehl (wiederverwendete PID): sperrt unter Linux nicht.
    const fremd = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)'], { stdio: 'ignore' });
    t.after(() => fremd.kill());
    markeSetzen(dist, { ordner, pid: fremd.pid });
  }
  writeFileSync(path.join(ordner, 'kaputt.json'), '{');
  writeFileSync(path.join(ordner, 'notiz.txt'), 'bleibt');
  assert.equal(sperrgrund(dist, { ordner }), null);
  assert.deepEqual(readdirSync(ordner), ['notiz.txt'], 'nur Marken werden weggeräumt');
});

test('Sperre: Browser-Runner setzt die Marke, `pnpm run build` prüft sie zuerst', () => {
  const paket = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(paket.scripts.build, /^node scripts\/lauf-sperre\.mjs && vite build/);
  const runner = readFileSync(new URL('browser/run.mjs', import.meta.url), 'utf8');
  assert.match(runner, /process\.on\('exit', markeSetzen\(dist\)\)/);
});
