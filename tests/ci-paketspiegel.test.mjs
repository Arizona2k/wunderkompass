// scripts/ci-paketspiegel.sh (CI, vor der Browser-Installation): offizieller Ubuntu-Spiegel zuerst, aber nur, wenn er antwortet.
// Ausfälle: 24.11.2026 langsamer Rechenzentrums-Spiegel (Lauf 45330432651), 01.12.2026 offizieller Spiegel stumm
// (PR #127, Lauf 46665612991). Die Probe läuft hier über eine lokale Datei (WK_SPIEGEL_PROBE), der Test braucht kein Netz.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SKRIPT = fileURLToPath(new URL('../scripts/ci-paketspiegel.sh', import.meta.url));
const ORDNER = mkdtempSync(path.join(tmpdir(), 'wk-paketspiegel-'));
const DA = pathToFileURL(SKRIPT).href;
const WEG = pathToFileURL(path.join(ORDNER, 'gibt-es-nicht')).href;
const GITHUB = [
  '# Spiegel des Rechenzentrums',
  'http://azure.archive.ubuntu.com/ubuntu/\tpriority:1',
  'https://archive.ubuntu.com/ubuntu/\tpriority:2',
  'https://security.ubuntu.com/ubuntu/\tpriority:3',
  'http://ohne-prioritaet.example/ubuntu/',
  '',
].join('\n');

let nummer = 0;
function lauf(inhalt, probe) {
  const datei = path.join(ORDNER, `liste-${nummer += 1}.txt`);
  writeFileSync(datei, inhalt);
  const ergebnis = spawnSync('bash', [SKRIPT, datei], { encoding: 'utf8', env: { ...process.env, WK_SPIEGEL_PROBE: probe } });
  return { exit: ergebnis.status, text: `${ergebnis.stdout}${ergebnis.stderr}`, liste: readFileSync(datei, 'utf8') };
}

test('Spiegel antwortet: nur der offizielle hat Priorität 1, die anderen bleiben in ihrer Reihenfolge dahinter', () => {
  const { exit, liste } = lauf(GITHUB, DA);
  assert.equal(exit, 0);
  assert.equal(liste, [
    '# Spiegel des Rechenzentrums',
    'http://azure.archive.ubuntu.com/ubuntu/\tpriority:11',
    'https://archive.ubuntu.com/ubuntu/\tpriority:1',
    'https://security.ubuntu.com/ubuntu/\tpriority:13',
    'http://ohne-prioritaet.example/ubuntu/',
    '',
  ].join('\n'));
  assert.equal(lauf(liste, DA).liste.split('\n')[1], 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:21', 'zweiter Aufruf schiebt nur den Ersatz weiter nach hinten');
});

test('Spiegel antwortet und fehlt in der Liste: er kommt mit Priorität 1 dazu', () => {
  const { exit, liste } = lauf('http://azure.archive.ubuntu.com/ubuntu/\tpriority:1\n', DA);
  assert.equal(exit, 0);
  assert.equal(liste, 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:11\nhttps://archive.ubuntu.com/ubuntu/\tpriority:1\n');
});

test('Spiegel antwortet nicht: Liste bleibt unverändert, der Schritt scheitert nicht', () => {
  const { exit, liste, text } = lauf(GITHUB, WEG);
  assert.equal(exit, 0);
  assert.equal(liste, GITHUB);
  assert.match(text, /antwortet nicht/);
});

test('Keine Spiegelliste: nichts zu tun', () => {
  const ergebnis = spawnSync('bash', [SKRIPT, path.join(ORDNER, 'fehlt.txt')], { encoding: 'utf8', env: { ...process.env, WK_SPIEGEL_PROBE: DA } });
  assert.equal(ergebnis.status, 0);
  assert.match(ergebnis.stdout, /Keine Spiegelliste/);
});
