// scripts/ci-paketspiegel.sh und scripts/ci-browser.sh (CI, vor der Browser-Installation): Rennen der beiden
// Ubuntu-Spiegel, Warnungen, Dauer der Installation. Ausfälle: 24.11.2026 Spiegel des Rechenzentrums langsam
// (Lauf 45330432651), 01.12.2026 offizieller Spiegel erst langsam (Lauf 46653912166), dann stumm (PR #127,
// Lauf 46665612991). Ohne Netz: Ein Ersatz-curl im PATH antwortet je Spiegel mit festem Tempo und Exit-Code und
// schreibt jeden Aufruf mit; ein Ersatz-pnpm tut dasselbe für die Installation.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SPIEGEL = fileURLToPath(new URL('../scripts/ci-paketspiegel.sh', import.meta.url));
const BROWSER = fileURLToPath(new URL('../scripts/ci-browser.sh', import.meta.url));
const ORDNER = mkdtempSync(path.join(tmpdir(), 'wk-paketspiegel-'));
const BIN = path.join(ORDNER, 'bin');
mkdirSync(BIN);
writeFileSync(path.join(BIN, 'curl'), `#!/bin/sh
printf 'curl %s\\n' "$*" >> "$WK_TEST_LOG"
sleep "\${WK_TEST_SCHLAF:-0}"
for wort in "$@"; do adresse="$wort"; done
case "$adresse" in
  https://archive.ubuntu.com/*) antwort="$WK_TEST_OFFIZIELL" ;;
  *) antwort="$WK_TEST_RECHNER" ;;
esac
set -- $antwort
printf '%s' "$1"
[ "$2" = 0 ] || echo "curl: ($2) Testfehler" >&2
exit "$2"
`);
writeFileSync(path.join(BIN, 'pnpm'), `#!/bin/sh
printf 'pnpm %s\\n' "$*" >> "$WK_TEST_LOG"
exit "\${WK_TEST_PNPM_EXIT:-0}"
`);
chmodSync(path.join(BIN, 'curl'), 0o755);
chmodSync(path.join(BIN, 'pnpm'), 0o755);

const GITHUB = [
  '# Spiegel des Rechenzentrums',
  'http://azure.archive.ubuntu.com/ubuntu/\tpriority:1',
  'https://archive.ubuntu.com/ubuntu/\tpriority:2',
  'https://security.ubuntu.com/ubuntu/\tpriority:3',
  'http://ohne-prioritaet.example/ubuntu/',
  '',
].join('\n');
const mitPrioritaeten = (azure, archive, security) => [
  '# Spiegel des Rechenzentrums',
  `http://azure.archive.ubuntu.com/ubuntu/\tpriority:${azure}`,
  `https://archive.ubuntu.com/ubuntu/\tpriority:${archive}`,
  `https://security.ubuntu.com/ubuntu/\tpriority:${security}`,
  'http://ohne-prioritaet.example/ubuntu/',
  '',
].join('\n');

let nummer = 0;
// offiziell und rechner: „Tempo in Bytes je Sekunde, Exit-Code von curl“, so wie das Skript sie von curl bekommt.
function lauf(inhalt, { offiziell = '2000000 0', rechner = '500000 0', umgebung = {}, skript = SPIEGEL, args } = {}) {
  nummer += 1;
  const datei = path.join(ORDNER, `liste-${nummer}.txt`);
  const log = path.join(ORDNER, `aufrufe-${nummer}.txt`);
  const summe = path.join(ORDNER, `zusammenfassung-${nummer}.md`);
  if (inhalt !== null) writeFileSync(datei, inhalt);
  writeFileSync(log, '');
  const env = {
    ...process.env,
    PATH: `${BIN}:${process.env.PATH}`,
    GITHUB_STEP_SUMMARY: summe,
    WK_TEST_LOG: log,
    WK_TEST_OFFIZIELL: offiziell,
    WK_TEST_RECHNER: rechner,
    WK_SPIEGELLISTE: datei,
    ...umgebung,
  };
  const beginn = Date.now();
  const ergebnis = spawnSync('bash', [skript, ...(args ?? [datei])], { encoding: 'utf8', env });
  return {
    exit: ergebnis.status,
    dauer: Date.now() - beginn,
    text: `${ergebnis.stdout}${ergebnis.stderr}`,
    liste: existsSync(datei) ? readFileSync(datei, 'utf8') : null,
    aufrufe: readFileSync(log, 'utf8'),
    zusammenfassung: existsSync(summe) ? readFileSync(summe, 'utf8') : '',
  };
}

test('offizieller Spiegel schneller: er bekommt Priorität 1, der des Rechenzentrums 2, die übrigen rücken nach', () => {
  const erster = lauf(GITHUB);
  assert.equal(erster.exit, 0, erster.text);
  assert.equal(erster.liste, mitPrioritaeten(2, 1, 13));
  assert.match(erster.zusammenfassung, /zuerst archive\.ubuntu\.com, Ersatz azure\.archive\.ubuntu\.com \(azure\.archive\.ubuntu\.com 500 kB\/s, archive\.ubuntu\.com 2000 kB\/s\)/);
  assert.doesNotMatch(erster.text, /::warning/);
  assert.equal(lauf(erster.liste).liste, mitPrioritaeten(2, 1, 23), 'ein zweiter Aufruf schiebt nur die übrigen weiter nach hinten');
});

test('Spiegel des Rechenzentrums schneller oder gleich schnell: er bleibt vorn, der offizielle ist Ersatz', () => {
  assert.equal(lauf(GITHUB, { offiziell: '400000 0', rechner: '3000000 0' }).liste, mitPrioritaeten(1, 2, 13));
  assert.equal(lauf(GITHUB, { offiziell: '700000 0', rechner: '700000 0' }).liste, mitPrioritaeten(1, 2, 13));
});

test('nach 8 s abgebrochen zählt das Tempo bis dahin (beide langsam, der schnellere gewinnt)', () => {
  const { liste, text } = lauf(GITHUB, { offiziell: '150000 28', rechner: '90000 28' });
  assert.equal(liste, mitPrioritaeten(2, 1, 13));
  assert.doesNotMatch(text, /::warning/);
});

test('ein Spiegel stumm: der andere zuerst, mit Warnung im Log und in der Zusammenfassung', () => {
  const stumm = lauf(GITHUB, { offiziell: '0 7' });
  assert.equal(stumm.liste, mitPrioritaeten(1, 2, 13));
  assert.match(stumm.text, /::warning title=Paketspiegel::archive\.ubuntu\.com lieferte nicht \(curl 7: curl: \(7\) Testfehler/);
  assert.match(stumm.zusammenfassung, /Warnung: archive\.ubuntu\.com lieferte nicht/);
  const nichts = lauf(GITHUB, { rechner: '0 28' });
  assert.equal(nichts.liste, mitPrioritaeten(2, 1, 13), 'nach 8 s ohne ein Byte zählt als stumm');
  assert.match(nichts.text, /::warning title=Paketspiegel::azure\.archive\.ubuntu\.com lieferte nicht \(curl 28/);
});

test('beide stumm: Liste bleibt unverändert, Warnung, der Schritt scheitert nicht', () => {
  const { exit, liste, text, zusammenfassung } = lauf(GITHUB, { offiziell: '0 6', rechner: '0 22' });
  assert.equal(exit, 0);
  assert.equal(liste, GITHUB);
  assert.match(text, /::warning title=Paketspiegel::Keiner der beiden Spiegel lieferte in 8 s \(azure\.archive\.ubuntu\.com: curl 22: .*archive\.ubuntu\.com: curl 6: .*\)\. Die Spiegelliste bleibt unverändert\./);
  assert.match(zusammenfassung, /Warnung: Keiner der beiden/);
});

test('offizieller Spiegel fehlt in der Liste: er kommt mit Priorität 1 oder 2 dazu', () => {
  const ohne = 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:1\n';
  assert.equal(lauf(ohne).liste, 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:2\nhttps://archive.ubuntu.com/ubuntu/\tpriority:1\n');
  assert.equal(lauf(ohne, { rechner: '9000000 0' }).liste, 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:1\nhttps://archive.ubuntu.com/ubuntu/\tpriority:2\n');
});

test('Rennen: beide Spiegel gleichzeitig, dieselbe Paketliste des Codenamens, höchstens 8 s', () => {
  const osRelease = path.join(ORDNER, 'os-release');
  writeFileSync(osRelease, 'NAME="Ubuntu"\nVERSION_CODENAME=jammy\n');
  const { aufrufe, dauer } = lauf(GITHUB, { umgebung: { WK_OS_RELEASE: osRelease, WK_TEST_SCHLAF: '1' } });
  const zeilen = aufrufe.trim().split('\n').sort();
  assert.equal(zeilen.length, 2, aufrufe);
  assert.match(zeilen[0], /--max-time 8 .* http:\/\/azure\.archive\.ubuntu\.com\/ubuntu\/dists\/jammy\/main\/binary-amd64\/Packages\.gz$/);
  assert.match(zeilen[1], /--max-time 8 .* https:\/\/archive\.ubuntu\.com\/ubuntu\/dists\/jammy\/main\/binary-amd64\/Packages\.gz$/);
  assert.ok(dauer < 1900, `beide Abrufe laufen gleichzeitig (je 1 s, zusammen ${dauer} ms)`);
  const ohneCodename = lauf(GITHUB, { umgebung: { WK_OS_RELEASE: path.join(ORDNER, 'fehlt') } });
  assert.match(ohneCodename.aufrufe, /\/dists\/noble\/main\/binary-amd64\/Packages\.gz/, 'ohne Codename: noble');
});

test('nichts zu tun: keine Spiegelliste oder kein zweiter Spiegel, dann auch kein Abruf', () => {
  const keine = lauf(null);
  assert.equal(keine.exit, 0);
  assert.match(keine.text, /Keine Spiegelliste/);
  assert.equal(keine.aufrufe, '');
  const allein = 'https://archive.ubuntu.com/ubuntu/\tpriority:1\n';
  const nurOffiziell = lauf(allein);
  assert.equal(nurOffiziell.liste, allein);
  assert.match(nurOffiziell.text, /Kein zweiter Spiegel/);
  assert.equal(nurOffiziell.aufrufe, '');
});

test('ci-browser.sh: erst Spiegelwahl, dann Installation mit Systempaketen, Dauer in die Zusammenfassung, ab der Grenze eine Warnung', () => {
  const ruhig = lauf(GITHUB, { skript: BROWSER, args: ['chromium', 'webkit'] });
  assert.equal(ruhig.exit, 0, ruhig.text);
  assert.match(ruhig.aufrufe, /^curl [^\n]*\ncurl [^\n]*\npnpm exec playwright install --with-deps chromium webkit\n$/);
  assert.match(ruhig.text, /Spiegelliste für apt/);
  assert.match(ruhig.zusammenfassung, /- Installation von chromium webkit mit Systempaketen: 0:0\d min/);
  assert.doesNotMatch(ruhig.text, /::warning|abgebrochen/);

  const langsam = lauf(GITHUB, { skript: BROWSER, args: ['firefox'], umgebung: { WK_WARNUNG_AB_S: '0' } });
  assert.match(langsam.text, /::warning title=Paketspiegel::Installation von firefox mit Systempaketen: 0:0\d min, gewöhnlich unter 2 min/);

  // Scheitert die Installation, schlägt der Fehler durch, und Dauer und Warnung kommen trotzdem (Code-Prüfung, k7).
  const kaputt = lauf(GITHUB, { skript: BROWSER, args: ['webkit'], umgebung: { WK_TEST_PNPM_EXIT: '3' } });
  assert.equal(kaputt.exit, 3, 'Fehler der Installation schlägt durch');
  assert.match(kaputt.zusammenfassung, /- Installation von webkit mit Systempaketen: 0:0\d min, abgebrochen \(Exit 3\)/);
  assert.match(kaputt.text, /::warning title=Paketspiegel::Installation von webkit .*abgebrochen \(Exit 3\)\. Langsamer oder stummer Spiegel\?/);
  assert.equal(lauf(GITHUB, { skript: BROWSER, args: [] }).exit, 2, 'ohne Browser kein Aufruf');
});
