// Sperrklinke für scripts/test-runtime.mjs: Jeder Lauf von `pnpm test` sieht Git wie auf dem Runner der CI, ohne die
// globalen Einstellungen, die System-Datei und die GIT_*-Angaben des Containers (später Fund im Pflicht-Check von
// PR #140; Technik-Prüfung zum späten Fund von E). Gegenproben: tests/gegenproben/laufzeit.mjs.
// Für Tests mit eigenem Git (Fehlerliste, „Test setzt den Container voraus“): Git-Helfer setzen ihre Identität selbst
// (`-c user.name=… -c user.email=…`), der Runner hat keine globale.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const WURZEL = fileURLToPath(new URL('..', import.meta.url));

// Das Kind startet ein Enkelkind (wie der Testläufer die Testdateien und diese ihre Programme), und das Enkelkind
// meldet seine GIT_*-Angaben und alle Git-Einstellungen mit ihrer Herkunft. Es läuft im Repository; dessen eigene
// Einträge (`local`, `worktree`) zählen nicht.
const ENKEL = `
const { execFileSync } = require('node:child_process');
const git = Object.fromEntries(Object.entries(process.env).filter(([name]) => name.startsWith('GIT_')));
const einstellungen = execFileSync('git', ['config', '--list', '--show-scope'], { encoding: 'utf8' }).trim().split('\\n').filter(Boolean);
console.log(JSON.stringify({ git, einstellungen }));`;
const KIND = `
const { execFileSync } = require('node:child_process');
process.stdout.write(execFileSync(process.execPath, ['-e', ${JSON.stringify(ENKEL)}], { encoding: 'utf8' }));`;

function enkel(mitLaufzeit, ordner) {
  const global = path.join(ordner, 'global.gitconfig');
  const system = path.join(ordner, 'system.gitconfig');
  writeFileSync(global, '[user]\n\tname = Container\n');
  writeFileSync(system, '[filter "lfs"]\n\trequired = true\n');
  // So sieht der Container aus (env | grep ^GIT_, 07.12.2026), dazu eigene Dateien für global und System.
  const env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_'))),
    GIT_CONFIG_GLOBAL: global, GIT_CONFIG_SYSTEM: system, GIT_EDITOR: 'true', GIT_TERMINAL_PROMPT: '0',
    GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'credential.interactive', GIT_CONFIG_VALUE_0: 'false',
  };
  const args = mitLaufzeit ? ['--import', './scripts/test-runtime.mjs', '-e', KIND] : ['-e', KIND];
  const lauf = spawnSync(process.execPath, args, { cwd: WURZEL, env, encoding: 'utf8', timeout: 30000 });
  assert.equal(lauf.status, 0, lauf.stderr);
  return JSON.parse(lauf.stdout);
}

test('Testlaufzeit: Git wie auf dem Runner, auch in Kindprozessen', () => {
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-laufzeit-'));
  try {
    // Ohne die Laufzeit kommen die Einstellungen an: Sonst bewiese der Lauf mit ihr nichts.
    const ohne = enkel(false, ordner);
    assert.equal(ohne.git.GIT_EDITOR, 'true');
    for (const herkunft of ['global', 'system', 'command']) {
      assert.ok(ohne.einstellungen.some(zeile => zeile.startsWith(`${herkunft}\t`)), `Vorprobe: keine Einstellung aus „${herkunft}“`);
    }
    const mit = enkel(true, ordner);
    assert.deepEqual(mit.git, { GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' });
    assert.deepEqual(mit.einstellungen.filter(zeile => !/^(local|worktree)\t/.test(zeile)), []);
  } finally {
    rmSync(ordner, { recursive: true, force: true });
  }
});

test('Testlaufzeit: pnpm test lädt sie', () => {
  const paket = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(paket.scripts.test, /^node --import \.\/scripts\/test-runtime\.mjs --test /);
});
