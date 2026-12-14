// Sperrmarke für Browser-Läufe (scripts/lauf-sperre.mjs): Ein Neubau von dist/ hält an, solange ein lebender Lauf
// genau diesen Build-Ordner prüft (Schlussprüfung Beleg-Wächter, Idee 1, 01.12.2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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

// Schluss-Nachprüfung PR #148, Idee 2 (PR #158): Am 09.12.2026 liefen Typen, Lint und alle Unit-Tests, bevor der Build
// wegen eines Browser-Laufs anhielt. Der erste Schritt von `pnpm run check` fragt darum die Sperre für dist/ seines
// Arbeitsordners. Das echte Skript läuft in einem Wegwerf-Repository; die Marke liegt im echten Ordner der Marken, gilt
// aber nur für dist/ des Wegwerf-Repositorys und sperrt keinen echten Build.
test('Sperre: `pnpm run check` fragt sie im ersten Schritt und hält an, bevor etwas läuft', t => {
  const paket = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(paket.scripts.check, /^node scripts\/beleg\.mjs --start && /);
  const basis = mkdtempSync(path.join(os.tmpdir(), 'wk-sperre-check-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  execFileSync('git', ['init', '-q', basis]);
  execFileSync('git', ['-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', '-c', 'commit.gpgsign=false', 'commit', '-q', '--allow-empty', '-m', 'leer'], { cwd: basis });
  const startdatei = path.join(basis, '.git', 'wk-beleg', 'pruefkette-start.json');
  const beleg = fileURLToPath(new URL('../scripts/beleg.mjs', import.meta.url));
  const start = () => spawnSync(process.execPath, [beleg, '--start'], { cwd: basis, encoding: 'utf8', env: { ...process.env, npm_lifecycle_event: 'check' } });
  const wegraeumen = markeSetzen(path.join(basis, 'dist'), { pid: laufStarten(t) });
  t.after(wegraeumen);
  const gesperrt = start();
  assert.equal(gesperrt.status, 1, `${gesperrt.stdout}${gesperrt.stderr}`);
  assert.match(gesperrt.stderr, /^Prüfkette angehalten: Ein Browser-Lauf prüft gerade .*wk-sperre-check-.*\/dist\/ \(PID \d+.*dann neu starten\.$/m);
  assert.equal(existsSync(startdatei), false, 'kein Startpunkt, die Kette beginnt nicht');
  wegraeumen();
  const frei = start();
  assert.equal(frei.status, 0, `${frei.stdout}${frei.stderr}`);
  assert.ok(existsSync(startdatei), 'ohne Lauf beginnt die Kette');
});
