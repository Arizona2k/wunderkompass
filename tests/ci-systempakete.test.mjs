// scripts/ci-systempakete.sh und scripts/ci-browser.sh (CI, Installation der Browser): Paketcache, Weg über das Netz
// mit Tempo-Wächter und Spiegeltausch, Probe, alter Weg als Rückfall. Ausfälle: Verlauf der Ideen-Sammlung, „Paketspiegel: hängende
// Einzelpakete“ (01.12. und 02.12.2026). Ohne Netz: Ersatz-Programme im PATH schreiben jeden Aufruf mit. apt-get
// „lädt“, indem es die empfangenen Bytes in einer Ersatz-Datei für /proc/net/dev erhöht, schnell (10 MB auf einmal),
// langsam (1 kB je 50 ms) oder lahm (0,5 kB je 50 ms), oder endet mit Fehler; je Aufruf aus einer Liste.
// Der Wächter misst in den Tests alle 50 ms über 10 Takte (0,5 s), so dauert ein Abbruch Zehntelsekunden statt einer
// Minute. Kürzer nicht: Jeder Schritt, der keinen Abbruch erwarten lässt (auch jeder schnelle), übersteht so eine
// Stockung von knapp 0,5 s. Mit 0,15 s galt ein gesunder Ersatz-Download nach einer kurzen Stockung einmal als langsam
// (07.12.2026, `pnpm test` im Container; Fehlerliste, „Shell-Fallen in CI-Skripten“).
// Shell-Fallen in diesen Skripten (dieselbe Zeile der Fehlerliste, 02. und 07.12.2026): `set -e` gilt nicht in Funktionen,
// die mit `||` aufgerufen werden, darum dort jeder Schritt mit `|| return $?`; `kill -KILL` an `sudo` lässt `apt-get`
// weiterlaufen, darum startet sich das Skript als root neu; `set --` überschreibt die Parameter, darum vorher sichern;
// `SECONDS` zählt ganze Sekunden, darum haben Dauern eine Sekunde Spiel. Neue Zeittests laufen vor dem Commit mehrmals,
// rote Meldungen zeigen kB/s, und ein Kind, das ein Signal übergehen soll, meldet sich erst bereit (Gegenprobe
// „stoppen ohne KILL“ in tests/gegenproben/ci-systempakete.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const SYSTEMPAKETE = path.join(REPO, 'scripts/ci-systempakete.sh');
const BROWSER = path.join(REPO, 'scripts/ci-browser.sh');
const ECHTES_PLAYWRIGHT = path.join(REPO, 'node_modules/.bin/playwright');
const ORDNER = mkdtempSync(path.join(tmpdir(), 'wk-systempakete-'));
test.after(() => rmSync(ORDNER, { recursive: true, force: true }));
const BIN = path.join(ORDNER, 'bin');
mkdirSync(BIN);

function programm(name, text) {
  writeFileSync(path.join(BIN, name), text);
  chmodSync(path.join(BIN, name), 0o755);
}
// Wählt aus einer Liste wie „langsam schnell“ den Eintrag für den n-ten Aufruf (danach den letzten).
const NAECHSTES = `naechstes() {
  zaehler="$WK_TEST_DIR/zaehler-$1"
  n=$(( $(cat "$zaehler" 2>/dev/null || echo 0) + 1 ))
  echo "$n" > "$zaehler"
  standard="$3"
  set -- $2
  [ "$#" -gt 0 ] || { echo "$standard"; return; }
  if [ "$n" -gt "$#" ]; then n=$#; fi
  eval "echo \\\${$n}"
}
`;
programm('sudo', '#!/bin/sh\n[ "$1" = -E ] && shift\nexec "$@"\n');
programm('apt-config', `#!/bin/sh
printf 'APT "";\\nAcquire::Retries "3";\\nAcquire::http::Pipeline-Depth "0";\\nDir "/";\\n'
`);
programm('pnpm', `#!/bin/sh
printf 'pnpm %s\\n' "$*" >> "$WK_TEST_LOG"
exit "\${WK_TEST_PNPM_EXIT:-0}"
`);
programm('curl', `#!/bin/sh
printf 'curl %s\\n' "$*" >> "$WK_TEST_LOG"
for wort in "$@"; do adresse="$wort"; done
case "$adresse" in
  https://archive.ubuntu.com/*) printf '2000000' ;;
  *) printf '500000' ;;
esac
`);
// Ersatz für zstd (fehlt im Container): reicht das tar-Archiv durch. WK_TEST_ARCHIV_BYTES setzt die Größe des
// Archivs, WK_TEST_ZSTD=kaputt lässt zstd scheitern. Schreibt nichts mit, damit die Aufruflisten gleich bleiben.
programm('zstd', `#!/bin/sh
if [ "\${WK_TEST_ZSTD:-}" = kaputt ]; then cat > /dev/null; exit 127; fi
if [ -n "\${WK_TEST_ARCHIV_BYTES:-}" ]; then cat > /dev/null; head -c "$WK_TEST_ARCHIV_BYTES" /dev/zero; exit 0; fi
exec cat
`);
// lo wächst bei jedem Abruf um 10 MB: Zählte der Wächter lo mit, wäre nie etwas langsam.
programm('apt-get', `#!/bin/sh
${NAECHSTES}
netz() {
  alt=$(awk '/eth0:/ { sub(/.*eth0:[ ]*/, ""); split($0, f, " "); print f[1] }' "$WK_NETZ_DATEI")
  lo=$(awk '/lo:/ { sub(/.*lo:[ ]*/, ""); split($0, f, " "); print f[1] }' "$WK_NETZ_DATEI")
  printf 'Inter-|   Receive\\n face |bytes    packets\\n    lo: %s 0 0 0\\n  eth0:%s 0 0 0\\n' $((lo + 10000000)) $((alt + $1)) > "$WK_NETZ_DATEI.neu"
  mv "$WK_NETZ_DATEI.neu" "$WK_NETZ_DATEI"
}
konf=""
[ -n "\${APT_CONFIG:-}" ] && konf=" [APT_CONFIG: $(tr '\\n' ' ' < "$APT_CONFIG")]"
printf 'apt-get %s%s\\n' "$*" "$konf" >> "$WK_TEST_LOG"
art=""
for wort in "$@"; do
  case "$wort" in
    update) art=update ;;
    --download-only) art=laden ;;
    --no-download) art=installieren ;;
    -s) art=simulieren ;;
  esac
done
case "$art" in
  simulieren)
    [ -f "$WK_TEST_DIR/installiert" ] && exit 0
    echo 'NOTE: This is only a simulation!'
    echo 'Inst libfoo1 (1.0 Ubuntu:24.04/noble [amd64])'
    echo 'Inst libbar2 (2.0-1 Ubuntu:24.04/noble [amd64]) []'
    echo 'Conf libfoo1 (1.0 Ubuntu:24.04/noble [amd64])'
    exit 0 ;;
  installieren)
    status=$(naechstes installieren "\${WK_TEST_INSTALL:-}" 0)
    [ "$status" = 0 ] && touch "$WK_TEST_DIR/installiert"
    exit "$status" ;;
  update|laden)
    if [ "$art" = update ]; then verlauf="\${WK_TEST_UPDATE:-}"; else verlauf="\${WK_TEST_LADEN:-}"; fi
    case "$(naechstes "$art" "$verlauf" schnell)" in
      schnell) netz 10000000; exit 0 ;;
      fehler) exit 100 ;;
      langsam) schritt=1000 ;;
      gesund) schritt=200000 ;;
      lahm) schritt=500 ;;
    esac
    i=0
    while [ "$i" -lt "\${WK_TEST_TAKTE:-40}" ]; do netz "$schritt"; sleep 0.05; i=$((i + 1)); done
    exit 0 ;;
esac
exit 0
`);
// Ersatz für Playwright: so, wie „install-deps --dry-run“ antwortet (siehe auch der Test mit dem echten Playwright).
const ERSATZ_PLAYWRIGHT = path.join(ORDNER, 'playwright');
writeFileSync(ERSATZ_PLAYWRIGHT, `#!/bin/sh
konf=""
[ -n "\${APT_CONFIG:-}" ] && konf=" [APT_CONFIG]"
printf 'playwright %s%s\\n' "$*" "$konf" >> "$WK_TEST_LOG"
if [ -n "\${WK_TEST_PW_KAPUTT:-}" ]; then echo 'Error: unbekannte Ausgabe'; exit 1; fi
if [ -f "$WK_TEST_DIR/installiert" ] && [ -z "\${WK_TEST_PW_BLEIBT:-}" ]; then echo 'All system dependencies are installed.'; exit 0; fi
printf 'Missing system dependencies (%s):\\n  libbar2\\n  libfoo1\\n' "\${WK_TEST_PW_ZAHL:-2}"
exit 1
`);
chmodSync(ERSATZ_PLAYWRIGHT, 0o755);

const LISTE = [
  'http://azure.archive.ubuntu.com/ubuntu/\tpriority:1',
  'https://archive.ubuntu.com/ubuntu/\tpriority:2',
  'https://security.ubuntu.com/ubuntu/\tpriority:3',
  '',
].join('\n');
// Nach dem Rennen (archive.ubuntu.com ist im Ersatz-curl schneller) und nach einem Tausch:
const NACH_RENNEN = 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:2\nhttps://archive.ubuntu.com/ubuntu/\tpriority:1\nhttps://security.ubuntu.com/ubuntu/\tpriority:13\n';
const GETAUSCHT = 'http://azure.archive.ubuntu.com/ubuntu/\tpriority:1\nhttps://archive.ubuntu.com/ubuntu/\tpriority:2\nhttps://security.ubuntu.com/ubuntu/\tpriority:13\n';

let nummer = 0;
function lauf(args, { umgebung = {}, cache = false, alt = [], dateien = {}, skript = SYSTEMPAKETE } = {}) {
  nummer += 1;
  const dir = path.join(ORDNER, `lauf-${nummer}`);
  mkdirSync(dir);
  const datei = (name, inhalt) => {
    const ziel = path.join(dir, name);
    if (inhalt !== undefined) writeFileSync(ziel, inhalt);
    return ziel;
  };
  const cacheOrdner = path.join(dir, 'wk-apt');
  if (cache) mkdirSync(path.join(cacheOrdner, 'pakete'), { recursive: true });
  for (const name of alt) {
    mkdirSync(path.dirname(path.join(cacheOrdner, name)), { recursive: true });
    writeFileSync(path.join(cacheOrdner, name), 'alt');
  }
  for (const [name, inhalt] of Object.entries(dateien)) writeFileSync(path.join(cacheOrdner, name), inhalt);
  const env = {
    ...process.env,
    PATH: `${BIN}:${process.env.PATH}`,
    GITHUB_STEP_SUMMARY: datei('zusammenfassung.md', ''),
    WK_TEST_LOG: datei('aufrufe.txt', ''),
    WK_TEST_DIR: dir,
    WK_SPIEGELLISTE: datei('liste.txt', LISTE),
    WK_NETZ_DATEI: datei('netdev', 'Inter-|   Receive\n face |bytes    packets\n    lo: 0 0 0 0\n  eth0: 0 0 0 0\n'),
    WK_PLAYWRIGHT: ERSATZ_PLAYWRIGHT,
    WK_PAKETCACHE: cacheOrdner,
    WK_TAKT_S: '0.05',
    WK_FENSTER_TAKTE: '10',
    ...umgebung,
  };
  for (const name of ['WK_PAKETCACHE_TREFFER', 'APT_CONFIG', 'ImageOS', 'ImageVersion', 'RUNNER_ARCH']) {
    if (!(name in umgebung)) delete env[name];
  }
  const ergebnis = spawnSync('bash', [skript, ...args], { encoding: 'utf8', env, cwd: REPO });
  return {
    exit: ergebnis.status,
    text: `${ergebnis.stdout}${ergebnis.stderr}`,
    stdout: ergebnis.stdout,
    aufrufe: readFileSync(env.WK_TEST_LOG, 'utf8').trim().split('\n').filter(Boolean),
    liste: readFileSync(env.WK_SPIEGELLISTE, 'utf8'),
    zusammenfassung: readFileSync(env.GITHUB_STEP_SUMMARY, 'utf8'),
    cacheOrdner,
  };
}
// Aufrufe ohne Spiegel-Rennen und ohne Inhalt der APT_CONFIG, nur Programm und Unterbefehl.
const kurz = aufrufe => aufrufe.filter(zeile => !zeile.startsWith('curl ')).map(zeile => zeile
  .replace(/ -o Acquire::https?::Timeout=10/g, '')
  .replace(/ \[APT_CONFIG[^\]]*\]/, ' [cache]'));

const PAKETCACHE_YML = path.join(REPO, '.github/workflows/paketcache.yml');
test('Schlüssel des Paketcaches: Runner-Image, Architektur, Playwright-Version aus package.json, Prüfsumme über Skript und paketcache.yml', () => {
  const version = JSON.parse(readFileSync(path.join(REPO, 'package.json'), 'utf8')).devDependencies.playwright;
  assert.match(version, /^\d+\.\d+\.\d+$/, 'Playwright ist exakt gepinnt');
  const summe = createHash('sha256').update(readFileSync(SYSTEMPAKETE)).update(readFileSync(PAKETCACHE_YML)).digest('hex').slice(0, 8);
  const mit = lauf(['--schluessel'], { umgebung: { ImageOS: 'ubuntu24', ImageVersion: '20261130.1.0', RUNNER_ARCH: 'X64' } });
  assert.equal(mit.exit, 0, mit.text);
  assert.equal(mit.text, `schluessel=wk-apt-ubuntu24-20261130.1.0-X64-pw${version}-s${summe}\n`);
  assert.equal(lauf(['--schluessel']).text, `schluessel=wk-apt-ohne-image-pw${version}-s${summe}\n`, 'ohne Image ein Schlüssel, den niemand anlegt');
  assert.deepEqual(mit.aufrufe, [], 'der Schlüssel braucht weder apt noch Netz');
});

// Welche Browser-Sätze in den Cache kommen, steht in paketcache.yml. Hinge der Schlüssel nur am Skript, bliebe nach
// einer Änderung dort der alte Cache stehen, und die Jobs fänden einen Satz nicht darin (Code-Prüfung am Code, W3).
test('Schlüssel des Paketcaches: ändert sich paketcache.yml, ändert sich der Schlüssel', () => {
  const kopie = mkdtempSync(path.join(ORDNER, 'schluessel-'));
  mkdirSync(path.join(kopie, 'scripts'));
  mkdirSync(path.join(kopie, '.github/workflows'), { recursive: true });
  const skript = path.join(kopie, 'scripts/ci-systempakete.sh');
  writeFileSync(skript, readFileSync(SYSTEMPAKETE));
  const yml = path.join(kopie, '.github/workflows/paketcache.yml');
  writeFileSync(yml, readFileSync(PAKETCACHE_YML));
  const vorher = lauf(['--schluessel'], { skript });
  assert.equal(vorher.exit, 0, vorher.text);
  assert.equal(vorher.text, lauf(['--schluessel']).text, 'gleiche Dateien, gleicher Schlüssel');
  writeFileSync(yml, `${readFileSync(PAKETCACHE_YML, 'utf8')}# geändert\n`);
  const nachher = lauf(['--schluessel'], { skript });
  assert.equal(nachher.exit, 0, nachher.text);
  assert.notEqual(nachher.text, vorher.text);
});

// Scheitert node oder steht in package.json keine exakte Version, wurde der Schritt früher rot und mit ihm der
// Pflicht-Check. Jetzt ein Schlüssel, den anlegen nie speichert, und der Job installiert über das Netz (A6).
test('Schlüssel des Paketcaches: ohne exakt lesbare Playwright-Version ein Rückfall-Schlüssel, Warnung, nicht rot', () => {
  const image = { ImageOS: 'ubuntu24', ImageVersion: '20261130.1.0', RUNNER_ARCH: 'X64' };
  for (const [fall, node] of [['node scheitert', 'exit 1'], ['Version fehlt', 'echo undefined'], ['Bereich statt Version', "echo '^1.65.2'"]]) {
    const ordner = mkdtempSync(path.join(ORDNER, 'node-'));
    writeFileSync(path.join(ordner, 'node'), `#!/bin/sh\n${node}\n`);
    chmodSync(path.join(ordner, 'node'), 0o755);
    const pfad = `${ordner}:${BIN}:${process.env.PATH}`;
    const r = lauf(['--schluessel'], { umgebung: { ...image, PATH: pfad } });
    assert.equal(r.exit, 0, `${fall}: ${r.text}`);
    assert.equal(r.stdout, 'schluessel=wk-apt-ohne-version\n', `${fall}: nur der Schlüssel nach stdout (landet in $GITHUB_OUTPUT)`);
    assert.match(r.text, /::warning title=Paketcache::Playwright-Version in package\.json nicht exakt lesbar: kein Paketcache, Systempakete über das Netz\./, fall);
    const anlegen = lauf(['--anlegen', 'webkit'], { umgebung: { ...image, PATH: pfad } });
    assert.equal(anlegen.exit, 1, `${fall}: unter dem Rückfall-Schlüssel wird nie ein Cache gespeichert`);
    assert.match(anlegen.text, /::warning title=Paketcache::Playwright-Version in package\.json nicht exakt lesbar: kein Paketcache\./, fall);
    assert.deepEqual(anlegen.aufrufe, [], `${fall}: weder apt noch Netz`);
  }
});

test('Tempo-Wächter: ein schneller Schritt wartet keinen ganzen Takt (echte Probe: jeder Schritt dauerte 10 s)', () => {
  const beginn = Date.now();
  const r = lauf(['webkit'], { umgebung: { WK_TAKT_S: '5' } });
  const dauer = Date.now() - beginn;
  assert.equal(r.exit, 0, r.text);
  // SECONDS zählt ganze Sekunden: Ein kurzer Schritt über eine Sekundengrenze zeigt 0:01. Vorher stand hier 0:05.
  assert.match(r.text, /Paketlisten: fertig in 0:0[01] min/);
  assert.match(r.text, /Herunterladen: fertig in 0:0[01] min/);
  assert.ok(dauer < 4000, `zwei schnelle Schritte brauchten ${dauer} ms, vorher mindestens 2 × 5 s`);
});

test('Paketcache geholt: Installation ohne Netz aus dem Cache-Ordner, dann die Probe', () => {
  const r = lauf(['chromium', 'webkit'], { cache: true, dateien: { 'archiv-mb': '183\n' }, umgebung: { WK_PAKETCACHE_TREFFER: 'true', ImageVersion: '20261130.1.0' } });
  assert.equal(r.exit, 0, r.text);
  assert.deepEqual(kurz(r.aufrufe), [
    'playwright install-deps --dry-run chromium webkit [cache]',
    'apt-get install -y --no-install-recommends --no-download libbar2 libfoo1 [cache]',
    'playwright install-deps --dry-run chromium webkit [cache]',
  ]);
  const konf = r.aufrufe.find(zeile => zeile.includes('--no-download'));
  assert.ok(konf.includes(`Dir::State::Lists "${r.cacheOrdner}/listen/"; Dir::Cache::Archives "${r.cacheOrdner}/pakete/";`), konf);
  assert.ok(konf.includes('APT::Get::Always-Include-Phased-Updates "true";'), `Version unabhängig von der machine-id: ${konf}`);
  assert.ok(existsSync(path.join(r.cacheOrdner, 'pakete/partial')) && existsSync(path.join(r.cacheOrdner, 'listen/partial')), 'apt braucht partial/');
  assert.equal(r.liste, LISTE, 'kein Rennen, die Spiegelliste bleibt');
  assert.match(r.zusammenfassung, /- Systempakete für chromium webkit aus dem Paketcache: 2 Pakete, ohne Netz\./);
  assert.doesNotMatch(r.text, /::warning/);
  // Ein Hinweis je Job: Image, Weg und Größe des Archivs (zählen über die Hinweise aller Jobs, A6).
  assert.deepEqual(r.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::20261130.1.0: aus dem Cache (Archiv 183 MB)']);
});

// Die Grenze von 5 Minuten für „Paketcache holen“ reicht bis 256 MiB; die Warnung kommt vorher (A6). Ohne die Datei
// archiv-mb (oder mit Unsinn darin) ist die Größe unbekannt, und es gibt keine Warnung.
test('Paketcache geholt: ab 230 MB eine Warnung zur Größe des Archivs', () => {
  const treffer = { WK_PAKETCACHE_TREFFER: 'true', ImageVersion: '20261130.1.0' };
  const gross = lauf(['webkit'], { cache: true, dateien: { 'archiv-mb': '230\n' }, umgebung: treffer });
  assert.equal(gross.exit, 0, gross.text);
  assert.match(gross.text, /::warning title=Paketcache::Archiv des Paketcaches 230 MB: Ab 256 MiB reichen die 5 Minuten für „Paketcache holen“/);
  assert.match(gross.zusammenfassung, /- Warnung: Archiv des Paketcaches 230 MB/);
  const knapp = lauf(['webkit'], { cache: true, dateien: { 'archiv-mb': '229\n' }, umgebung: treffer });
  assert.doesNotMatch(knapp.text, /::warning/);
  for (const dateien of [{}, { 'archiv-mb': 'viel\n' }]) {
    const ohne = lauf(['webkit'], { cache: true, dateien, umgebung: treffer });
    assert.equal(ohne.exit, 0, ohne.text);
    assert.match(ohne.text, /^::notice title=Paketcache::20261130\.1\.0: aus dem Cache \(Archivgröße unbekannt\)$/m);
    assert.doesNotMatch(ohne.text, /::warning/);
  }
});

test('Paketcache geholt, aber unvollständig: Warnung, dann der Weg über das Netz ohne den Cache-Ordner', () => {
  const r = lauf(['firefox'], { cache: true, umgebung: { WK_PAKETCACHE_TREFFER: 'true', WK_TEST_INSTALL: '100 0' } });
  assert.equal(r.exit, 0, r.text);
  assert.match(r.text, /::warning title=Paketspiegel::Paketcache half nicht \(Exit 100\), weiter über das Netz\./);
  assert.deepEqual(kurz(r.aufrufe), [
    'playwright install-deps --dry-run firefox [cache]',
    'apt-get install -y --no-install-recommends --no-download libbar2 libfoo1 [cache]',
    'apt-get update',
    'playwright install-deps --dry-run firefox',
    'apt-get install -y --no-install-recommends --download-only libbar2 libfoo1',
    'apt-get install -y --no-install-recommends --no-download libbar2 libfoo1',
    'playwright install-deps --dry-run firefox',
  ]);
  assert.deepEqual(r.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::Runner-Image unbekannt: Cache half nicht, über das Netz']);
});

test('ohne Paketcache: Rennen, Listen holen und Herunterladen mit kurzer Grenze für stehende Abrufe, dann ohne Netz installieren', () => {
  for (const umgebung of [{}, { WK_PAKETCACHE_TREFFER: 'false' }]) {
    const r = lauf(['webkit'], { cache: true, umgebung });
    assert.equal(r.exit, 0, r.text);
    assert.equal(r.aufrufe.filter(zeile => zeile.startsWith('curl ')).length, 2, 'Rennen der beiden Spiegel');
    assert.equal(r.liste, NACH_RENNEN);
    assert.deepEqual(kurz(r.aufrufe), [
      'apt-get update',
      'playwright install-deps --dry-run webkit',
      'apt-get install -y --no-install-recommends --download-only libbar2 libfoo1',
      'apt-get install -y --no-install-recommends --no-download libbar2 libfoo1',
      'playwright install-deps --dry-run webkit',
    ]);
    for (const zeile of r.aufrufe.filter(z => z.includes(' update') || z.includes('--download-only'))) {
      assert.match(zeile, /-o Acquire::http::Timeout=10 -o Acquire::https::Timeout=10/, zeile);
    }
    assert.match(r.text, /Kein Paketcache für dieses Runner-Image geholt/);
    assert.match(r.text, /Einstellungen von apt: Acquire::Retries "3"; Acquire::http::Pipeline-Depth "0"; \n/);
    assert.match(r.zusammenfassung, /- Systempakete für webkit über das Netz: 2 Pakete in 0:0\d min\./);
    assert.doesNotMatch(r.text, /::warning/);
    assert.deepEqual(r.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::Runner-Image unbekannt: über das Netz']);
  }
});

test('Spiegel wird beim Herunterladen langsam: Abbruch nach dem Fenster, Tausch, zweiter Versuch über den anderen', () => {
  const r = lauf(['webkit'], { umgebung: { WK_TEST_LADEN: 'langsam schnell' } });
  assert.equal(r.exit, 0, r.text);
  assert.equal(r.aufrufe.filter(zeile => zeile.includes('--download-only')).length, 2);
  assert.equal(r.liste, GETAUSCHT);
  assert.match(r.text, /::warning title=Paketspiegel::Herunterladen über archive\.ubuntu\.com: nur \d+ kB\/s in den letzten 0\.5 s\. Versuch 2 von 3 über azure\.archive\.ubuntu\.com\./);
  assert.match(r.zusammenfassung, /Warnung: Herunterladen über archive\.ubuntu\.com: nur/);
  assert.match(r.text, /Herunterladen: fertig in .* \(zuerst über azure\.archive\.ubuntu\.com\)\./);
});

// Die Grenze gilt für das Tempo, nicht für die Dauer (Schlussprüfung PR A1: eine falsche Einheit im Wächter fiel nur
// zufällig über einen anderen Test auf). Ein Test, der keinen Abbruch erwartet, misst über mindestens 0,5 s: Hier sieht
// der Wächter alle 0,1 s nach, über 6 Takte (0,6 s). Mit 50 ms über 0,15 s galt der gesunde Lauf nach einer kurzen
// Stockung einmal zweimal als langsam (07.12.2026). Der Download dauert mit 30 Schritten über 1,5 s, also mehr als zwei
// Fenster. Wird er rot, steht die Ausgabe mit den gemessenen kB/s in der Meldung.
test('gesunder Download, der länger dauert als das Fenster: kein Abbruch, kein Tausch', () => {
  const r = lauf(['webkit'], { umgebung: { WK_TEST_LADEN: 'gesund', WK_TEST_TAKTE: '30', WK_TAKT_S: '0.1', WK_FENSTER_TAKTE: '6' } });
  assert.equal(r.exit, 0, r.text);
  assert.equal(r.aufrufe.filter(zeile => zeile.includes('--download-only')).length, 1, `kein zweiter Versuch:\n${r.text}`);
  assert.equal(r.liste, NACH_RENNEN);
  assert.doesNotMatch(r.text, /::warning/);
});

test('Paketlisten langsam oder mit Fehler: ebenso Tausch und neuer Versuch', () => {
  const langsam = lauf(['chromium'], { umgebung: { WK_TEST_UPDATE: 'langsam schnell' } });
  assert.equal(langsam.exit, 0, langsam.text);
  assert.match(langsam.text, /::warning title=Paketspiegel::Paketlisten über archive\.ubuntu\.com: nur \d+ kB\/s/);
  assert.equal(langsam.liste, GETAUSCHT);
  const fehler = lauf(['chromium'], { umgebung: { WK_TEST_UPDATE: 'fehler schnell' } });
  assert.equal(fehler.exit, 0, fehler.text);
  assert.match(fehler.text, /::warning title=Paketspiegel::Paketlisten über archive\.ubuntu\.com: endete mit Exit 100\. Versuch 2 von 3 über azure/);
});

test('beide Spiegel langsam: der dritte Versuch läuft ohne Abbruch über den schnelleren der beiden', () => {
  const r = lauf(['webkit'], { umgebung: { WK_TEST_LADEN: 'langsam lahm langsam', WK_TEST_TAKTE: '30' } });
  assert.equal(r.exit, 0, r.text);
  assert.equal(r.aufrufe.filter(zeile => zeile.includes('--download-only')).length, 3);
  assert.match(r.text, /Versuch 2 von 3 über azure\.archive\.ubuntu\.com\./);
  assert.match(r.text, /Versuch 3 von 3 über archive\.ubuntu\.com\./, 'zurück zum schnelleren (langsam vor lahm)');
  assert.equal(r.liste, NACH_RENNEN);
  const gleich = lauf(['webkit'], { umgebung: { WK_TEST_LADEN: 'lahm langsam langsam', WK_TEST_TAKTE: '30' } });
  assert.match(gleich.text, /Versuch 3 von 3 über azure\.archive\.ubuntu\.com\./, 'der zweite war schneller: bleibt');
});

test('dreimal Fehler: Abbruch mit dem Fehler von apt; Probe rot, wenn danach noch etwas fehlt', () => {
  const kaputt = lauf(['webkit'], { umgebung: { WK_TEST_UPDATE: 'fehler fehler fehler' } });
  assert.equal(kaputt.exit, 100);
  assert.match(kaputt.text, /::warning title=Paketspiegel::Paketlisten scheiterte auch im dritten Versuch \(Exit 100\)\./);
  assert.ok(!kaputt.aufrufe.some(zeile => zeile.includes('install -y')), 'ohne Listen keine Installation');
  const probe = lauf(['webkit'], { umgebung: { WK_TEST_PW_BLEIBT: '1' } });
  assert.equal(probe.exit, 1);
  assert.match(probe.text, /Nach der Installation fehlen noch: libbar2 libfoo1/);
  // Den Weg meldet nur, wer ihn zu Ende ging; sonst meldet ci-browser.sh den alten Weg (ein Hinweis je Job).
  for (const r of [kaputt, probe]) assert.doesNotMatch(r.text, /::notice/);
});

test('Ausgabe von Playwright nicht verstanden: Exit 3, nichts installiert', () => {
  const r = lauf(['webkit'], { umgebung: { WK_TEST_PW_KAPUTT: '1' } });
  assert.equal(r.exit, 3);
  assert.match(r.text, /Ausgabe von „playwright install-deps --dry-run webkit“ \(Exit 1\) nicht verstanden:\nError: unbekannte Ausgabe/);
  assert.ok(!r.aufrufe.some(zeile => zeile.includes('install -y')));
  // Kopfzeile und Paketzeilen passen nicht zusammen (z. B. eine Zeile in neuem Format): lieber der alte Weg als eine
  // halbe Liste (Gegenprobe ohne den Zahlenvergleich war grün).
  const zahl = lauf(['webkit'], { umgebung: { WK_TEST_PW_ZAHL: '3' } });
  assert.equal(zahl.exit, 3, zahl.text);
  assert.match(zahl.text, /Missing system dependencies \(3\):\n {2}libbar2\n {2}libfoo1/);
  assert.ok(!zahl.aufrufe.some(zeile => zeile.includes('install -y')));
});

test('echtes Playwright: seine Ausgabe von --dry-run wird richtig gelesen (Paketliste aus apt-get install -s)', () => {
  assert.ok(existsSync(ECHTES_PLAYWRIGHT), 'node_modules/.bin/playwright fehlt');
  // Feste Plattform: Auf macOS oder Windows meldet Playwright sonst gar nichts (Code-Prüfung des Bauplans, V3).
  const r = lauf(['--nur-cache', 'chromium'], { cache: true, umgebung: { WK_PLAYWRIGHT: ECHTES_PLAYWRIGHT, PLAYWRIGHT_HOST_PLATFORM_OVERRIDE: 'ubuntu24.04-x64' } });
  assert.equal(r.exit, 0, r.text);
  const aufrufe = kurz(r.aufrufe);
  assert.match(aufrufe[0], /^apt-get install -s --no-install-recommends (\S+ )+\S+ \[cache\]$/, 'Playwright simuliert mit apt-get');
  assert.match(aufrufe[0], / libnss3 /, 'Paketliste für Chromium');
  assert.equal(aufrufe[1], 'apt-get install -y --no-install-recommends --no-download libbar2 libfoo1 [cache]');
  assert.match(aufrufe[2], /^apt-get install -s /);
  assert.match(r.text, /Probe: playwright install-deps --dry-run chromium meldet alles installiert\./);
});

test('nur aus dem Cache (Probe in paketcache.yml): ohne Cache-Ordner Fehler, nie das Netz', () => {
  const ohne = lauf(['--nur-cache', 'webkit']);
  assert.equal(ohne.exit, 1);
  assert.match(ohne.text, /Kein Paketcache in /);
  assert.deepEqual(ohne.aufrufe, []);
  const rot = lauf(['--nur-cache', 'webkit'], { cache: true, umgebung: { WK_TEST_INSTALL: '100' } });
  assert.equal(rot.exit, 100);
  assert.ok(!rot.aufrufe.some(zeile => zeile.startsWith('curl ') || zeile.includes(' update')), rot.aufrufe.join('\n'));
});

test('Paketcache anlegen: erst alle Sätze herunterladen, dann jeden ohne Netz aus dem Cache installieren, Sperren weg', () => {
  const r = lauf(['--anlegen', 'chromium webkit', 'firefox'], {
    alt: ['pakete/alt_1.0_amd64.deb', 'listen/alt_Packages'],
    umgebung: { ImageOS: 'ubuntu24', ImageVersion: '20261130.1.0' },
  });
  assert.equal(r.exit, 0, r.text);
  assert.deepEqual(kurz(r.aufrufe), [
    'apt-get update [cache]',
    'playwright install-deps --dry-run chromium webkit [cache]',
    'apt-get install -y --no-install-recommends --download-only libbar2 libfoo1 [cache]',
    'playwright install-deps --dry-run firefox [cache]',
    'apt-get install -y --no-install-recommends --download-only libbar2 libfoo1 [cache]',
    // Gegenprobe: Nach dem ersten Satz ist im Ersatz alles installiert, der zweite braucht nichts mehr.
    'playwright install-deps --dry-run chromium webkit [cache]',
    'apt-get install -y --no-install-recommends --no-download libbar2 libfoo1 [cache]',
    'playwright install-deps --dry-run chromium webkit [cache]',
    'playwright install-deps --dry-run firefox [cache]',
    'playwright install-deps --dry-run firefox [cache]',
  ]);
  assert.deepEqual(readdirSync(r.cacheOrdner).sort(), ['archiv-mb', 'listen', 'pakete']);
  assert.deepEqual(readdirSync(path.join(r.cacheOrdner, 'pakete')), [], 'alte Pakete, partial/ und lock sind weg');
  assert.deepEqual(readdirSync(path.join(r.cacheOrdner, 'listen')), [], 'alte Paketlisten sind weg');
  // Größe des Archivs wie actions/cache es packt (hier reicht der zstd-Ersatz das kleine tar-Archiv durch): Sie
  // liegt im Cache, und jeder Job, der ihn bekommt, meldet sie.
  assert.equal(readFileSync(path.join(r.cacheOrdner, 'archiv-mb'), 'utf8'), '0\n');
  assert.match(r.zusammenfassung, /- Paketcache angelegt: 0 Pakete, Archiv 0 MB, Ordner \d+ MB\./);
  assert.doesNotMatch(r.text, /::warning/);
  const gross = lauf(['--anlegen', 'webkit'], { umgebung: { ImageVersion: '20261130.1.0', WK_TEST_ARCHIV_BYTES: '230400000' } });
  assert.equal(gross.exit, 0, gross.text);
  assert.equal(readFileSync(path.join(gross.cacheOrdner, 'archiv-mb'), 'utf8'), '230\n', 'gerundet auf ganze MB');
  assert.match(gross.text, /::warning title=Paketcache::Archiv des Paketcaches 230 MB/);
  const ohneZstd = lauf(['--anlegen', 'webkit'], { umgebung: { ImageVersion: '20261130.1.0', WK_TEST_ZSTD: 'kaputt' } });
  assert.equal(ohneZstd.exit, 0, `ohne Messung trotzdem ein Cache: ${ohneZstd.text}`);
  assert.ok(!existsSync(path.join(ohneZstd.cacheOrdner, 'archiv-mb')), 'keine erfundene Größe');
  assert.match(ohneZstd.zusammenfassung, /- Paketcache angelegt: 0 Pakete, Archivgröße unbekannt, Ordner \d+ MB\./);
  const gegenprobe = lauf(['--anlegen', 'webkit'], { umgebung: { ImageVersion: '20261130.1.0', WK_TEST_INSTALL: '100' } });
  assert.equal(gegenprobe.exit, 100, 'scheitert die Gegenprobe, endet das Skript mit Fehler und paketcache.yml speichert nicht');
  assert.doesNotMatch(gegenprobe.zusammenfassung, /Paketcache angelegt/);
  const ohneImage = lauf(['--anlegen', 'webkit']);
  assert.equal(ohneImage.exit, 1);
  assert.match(ohneImage.text, /::warning title=Paketspiegel::Runner-Image unbekannt \(ImageVersion fehlt\): kein Paketcache\./);
  assert.deepEqual(ohneImage.aufrufe, []);
});

test('ci-browser.sh: Systempakete, dann nur die Browser; Dauer in die Zusammenfassung, ab der Grenze eine Warnung', () => {
  const ruhig = lauf(['chromium', 'webkit'], { skript: BROWSER });
  assert.equal(ruhig.exit, 0, ruhig.text);
  assert.equal(ruhig.aufrufe.at(-1), 'pnpm exec playwright install chromium webkit');
  assert.ok(ruhig.aufrufe.some(zeile => zeile.includes('--no-download')), 'Systempakete vorher');
  assert.match(ruhig.zusammenfassung, /- Installation von chromium webkit mit Systempaketen: 0:0\d min/);
  assert.doesNotMatch(ruhig.text, /::warning|abgebrochen/);

  const langsam = lauf(['firefox'], { skript: BROWSER, umgebung: { WK_WARNUNG_AB_S: '0' } });
  assert.match(langsam.text, /::warning title=Paketspiegel::Installation von firefox mit Systempaketen: 0:0\d min, gewöhnlich unter 2 min/);

  // Scheitert die Installation der Browser, schlägt der Fehler durch, und Dauer und Warnung kommen trotzdem (k7).
  const kaputt = lauf(['webkit'], { skript: BROWSER, umgebung: { WK_TEST_PNPM_EXIT: '3' } });
  assert.equal(kaputt.exit, 3, 'Fehler der Installation schlägt durch');
  assert.match(kaputt.zusammenfassung, /- Installation von webkit mit Systempaketen: 0:0\d min, abgebrochen \(Exit 3\)/);
  assert.match(kaputt.text, /::warning title=Paketspiegel::Installation von webkit .*abgebrochen \(Exit 3\)\. Langsamer oder stummer Spiegel\?/);
  assert.equal(lauf([], { skript: BROWSER }).exit, 2, 'ohne Browser kein Aufruf');
});

test('ci-browser.sh: scheitert der eigene Weg, installiert Playwright die Systempakete wie früher selbst', () => {
  const r = lauf(['webkit'], { skript: BROWSER, umgebung: { WK_TEST_PW_KAPUTT: '1' } });
  assert.equal(r.exit, 0, r.text);
  assert.equal(r.aufrufe.at(-1), 'pnpm exec playwright install --with-deps webkit');
  assert.match(r.text, /::warning title=Paketspiegel::Eigener Weg für die Systempakete scheiterte \(Exit 3\), jetzt wie früher mit playwright install --with-deps\./);
  assert.match(r.zusammenfassung, /- Warnung: Eigener Weg/);
  assert.deepEqual(r.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::Runner-Image unbekannt: alter Weg (playwright install --with-deps)']);
  const image = lauf(['webkit'], { skript: BROWSER, umgebung: { WK_TEST_PW_KAPUTT: '1', ImageVersion: '20261130.1.0' } });
  assert.deepEqual(image.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::20261130.1.0: alter Weg (playwright install --with-deps)']);
});

test('ci-browser.sh: genau ein Hinweis zum Weg je Job', () => {
  const netz = lauf(['webkit'], { skript: BROWSER, umgebung: { ImageVersion: '20261130.1.0' } });
  assert.equal(netz.exit, 0, netz.text);
  assert.deepEqual(netz.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::20261130.1.0: über das Netz']);
  const cache = lauf(['webkit'], { skript: BROWSER, cache: true, dateien: { 'archiv-mb': '183\n' }, umgebung: { ImageVersion: '20261130.1.0', WK_PAKETCACHE_TREFFER: 'true' } });
  assert.equal(cache.exit, 0, cache.text);
  assert.deepEqual(cache.text.match(/^::notice.*$/gm), ['::notice title=Paketcache::20261130.1.0: aus dem Cache (Archiv 183 MB)']);
});

// Die Rechnung des Tempo-Wächters ohne Uhr: die Funktion aus dem Skript mit festen Zählerständen, einer je Takt
// (Schlussprüfung des Nachführ-PR zu A1, Idee 1). Takt 10 s, Fenster 6 Takte (60 s), Grenze 200 kB/s wie im Skript.
// Vorher blieb die ganze Datei grün, wenn die Rechnung nur den letzten Takt maß und durch das ganze Fenster teilte
// (Messung code-pruefer xhigh, K6).
function bashFunktion(name) {
  const treffer = readFileSync(SYSTEMPAKETE, 'utf8').match(new RegExp(`^${name}\\(\\) \\{\\n[\\s\\S]*?\\n\\}\\n`, 'm'));
  assert.ok(treffer, `Funktion ${name} in ci-systempakete.sh`);
  return treffer[0];
}
test('Tempo-Wächter: Tempo über genau die letzten 6 Takte, unter 200 kB/s zu langsam', () => {
  const tempo = (...stand) => {
    const r = spawnSync('bash', ['-c', `set -euo pipefail\nFENSTER=6 FENSTER_S=60 MIN_KBS=200\n${bashFunktion('tempo_zu_niedrig')}tempo_zu_niedrig "$@"`, 'tempo', ...stand.map(String)], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  const gleichmaessig = kbs => Array.from({ length: 7 }, (_, i) => i * kbs * 10_000);
  assert.equal(tempo(...gleichmaessig(100).slice(0, 6)), '', 'erst nach mehr als 6 Ständen wird gemessen');
  assert.equal(tempo(...gleichmaessig(100)), '100', '100 kB/s: zu langsam, in kB/s');
  assert.equal(tempo(...gleichmaessig(199)), '199');
  assert.equal(tempo(...gleichmaessig(200)), '', 'genau an der Grenze: nicht zu langsam');
  assert.equal(tempo(...gleichmaessig(300)), '', '300 kB/s: gut');
  // Nur das Fenster zählt: erst 4 schnelle Takte (je 10 MB), dann 6 langsame zu 100 kB/s.
  const schnellDannLangsam = [0, 1e7, 2e7, 3e7, 4e7];
  for (let i = 1; i <= 6; i++) schnellDannLangsam.push(4e7 + i * 1e6);
  assert.equal(tempo(...schnellDannLangsam), '100', 'schnelle Takte vor dem Fenster zählen nicht mit');
  // Ein langsamer letzter Takt in einem sonst schnellen Fenster ist kein Abbruch.
  assert.equal(tempo(0, 3e6, 6e6, 9e6, 12e6, 15e6, 15e6 + 1e5), '', '6 Takte mit zusammen 15,1 MB: rund 252 kB/s');
});

// stoppen beendet apt-get wirklich: mit TERM, und wer TERM übergeht, mit KILL. Im Skript wartet stoppen bis zu
// 50 × 0,2 s auf TERM, hier bis zu 10 Takte (2 s); wer auf TERM hört, ist nach einem Takt weg. Die Grenze von 1,5 s
// lässt Luft für einen ausgelasteten Rechner (Fehlerliste, „Shell-Fallen in CI-Skripten“: Zeiten in Tests mit Luft).
test('stoppen: beendet den Prozess mit TERM, und wer TERM übergeht, nach den Takten mit KILL', () => {
  const r = spawnSync('bash', ['-c', `set -euo pipefail
${bashFunktion('stoppen')}
bash -c 'while :; do sleep 0.05; done' &
p=$!
beginn=$(date +%s%N)
stoppen "$p"
if kill -0 "$p" 2>/dev/null; then echo "TERM: lebt"; else echo "TERM: weg in $(( ($(date +%s%N) - beginn) / 1000000 )) ms"; fi
bereit="$(mktemp -u)"
bash -c 'trap "" TERM; touch "$1"; while :; do sleep 0.05; done' kind "$bereit" &
p=$!
while [ ! -e "$bereit" ]; do sleep 0.01; done
rm -f "$bereit"
beginn=$(date +%s%N)
stoppen "$p"
if kill -0 "$p" 2>/dev/null; then echo "KILL: lebt"; else echo "KILL: weg nach $(( ($(date +%s%N) - beginn) / 1000000 )) ms"; fi
`], { encoding: 'utf8', env: { ...process.env, WK_STOPP_TAKTE: '10' }, timeout: 20_000 });
  assert.equal(r.status, 0, r.stderr);
  const [term, kill] = r.stdout.trim().split('\n');
  assert.match(term, /^TERM: weg in \d+ ms$/, r.stdout);
  assert.ok(Number(term.match(/\d+/)[0]) < 1500, `wer auf TERM hört, wartet nicht alle 10 Takte: ${term}`);
  // Erst wenn das Kind TERM übergeht (es meldet sich bereit), kommt der KILL-Weg dran; vorher starb es an TERM, und
  // der Test war grün, ohne KILL je zu prüfen (eigener Fund beim Bau, 07.12.2026).
  assert.match(kill, /^KILL: weg nach \d+ ms$/, r.stdout);
  assert.ok(Number(kill.match(/\d+/)[0]) >= 1800, `KILL erst nach den 10 Takten zu 0,2 s: ${kill}`);
});

// Liest einen Workflow in der Form, die unsere Workflows haben: Jobs mit 2, Job-Schlüssel mit 4, Schritte („- …“) und
// Ausgaben mit 6, Schritt-Schlüssel mit 8, with/env und mehrzeiliges run mit 10 Leerzeichen. Kommentare fallen weg.
// So prüfen die Tests unten, was die Schritte tun und wie sie zusammenhängen, nicht nur, ob Namen vorkommen
// (Schlussprüfung PR A1, B2: 15 von 16 absichtlichen Fehlern blieben grün, solange nur Zeichenketten zählten).
function workflowLesen(text) {
  const wert = w => w.replace(/\s+#.*$/, '').trim().replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');
  const bloecke = {};
  const jobs = {};
  let block = null, job = null, jobSchluessel = null, schritt = null, unter = null;
  for (const zeile of text.split('\n')) {
    const tiefe = zeile.search(/\S/);
    if (tiefe < 0 || zeile.trimStart().startsWith('#')) continue;
    let m;
    if (tiefe === 0) { block = zeile.replace(/:.*$/, ''); bloecke[block] = ''; job = schritt = unter = null; continue; }
    bloecke[block] += `${zeile}\n`;
    if (block !== 'jobs') continue;
    if ((m = zeile.match(/^ {2}([\w-]+):$/))) { job = jobs[m[1]] = { text: '', werte: {}, ausgaben: {}, schritte: [] }; schritt = unter = null; continue; }
    if (!job) continue;
    job.text += `${zeile}\n`;
    if ((m = zeile.match(/^ {4}([\w-]+):\s*(.*)$/))) { jobSchluessel = m[1]; job.werte[m[1]] = wert(m[2]); schritt = unter = null; continue; }
    if (jobSchluessel === 'outputs' && (m = zeile.match(/^ {6}([\w-]+):\s*(.*)$/))) { job.ausgaben[m[1]] = wert(m[2]); continue; }
    if ((m = zeile.match(/^ {6}- ([\w-]+):\s*(.*)$/))) { schritt = { [m[1]]: wert(m[2]), with: {}, env: {} }; job.schritte.push(schritt); unter = null; continue; }
    if (!schritt) continue;
    if ((m = zeile.match(/^ {8}([\w-]+):\s*(.*)$/))) {
      const w = wert(m[2]);
      unter = m[1] === 'with' || m[1] === 'env' ? m[1] : w === '|' ? `|${m[1]}` : null;
      if (!['with', 'env'].includes(m[1])) schritt[m[1]] = w === '|' ? '' : w;
      continue;
    }
    if (unter?.startsWith('|') && tiefe >= 10) { schritt[unter.slice(1)] += `${zeile.trim()}\n`; continue; }
    if (unter && (m = zeile.match(/^ {10}([\w-]+):\s*(.*)$/))) schritt[unter][m[1]] = wert(m[2]);
  }
  return { bloecke, jobs };
}
const QUALITY = workflowLesen(readFileSync(path.join(REPO, '.github/workflows/quality.yml'), 'utf8'));
const PAKETCACHE = workflowLesen(readFileSync(PAKETCACHE_YML, 'utf8'));
const CACHE_PFAD = '~/.cache/wk-apt';
const SCHLUESSEL_RUN = 'bash scripts/ci-systempakete.sh --schluessel >> "$GITHUB_OUTPUT"';
// Liefert den einen Schritt eines Jobs, auf den die Bedingung passt, und seine Stelle.
function schritt(job, name, passt) {
  const treffer = job.schritte.filter(passt);
  assert.equal(treffer.length, 1, `genau ein Schritt „${name}“`);
  return { ...treffer[0], stelle: job.schritte.indexOf(treffer[0]) };
}

test('Workflows: jede Ausgabe, auf die ein Schritt sich bezieht, gibt es im selben Job oder im Job unter needs', () => {
  for (const [datei, { jobs }] of [['quality.yml', QUALITY], ['paketcache.yml', PAKETCACHE]]) {
    for (const [name, job] of Object.entries(jobs)) {
      const ids = new Set(job.schritte.map(s => s.id).filter(Boolean));
      for (const [, id] of job.text.matchAll(/steps\.([\w-]+)\.outputs/g)) {
        assert.ok(ids.has(id), `${datei}, Job ${name}: steps.${id} gibt es nicht (eine falsche id ließe den Paketcache still ungenutzt)`);
      }
      for (const [, anderer, ausgabe] of job.text.matchAll(/needs\.([\w-]+)\.outputs\.([\w-]+)/g)) {
        assert.equal(job.werte.needs, anderer, `${datei}, Job ${name}: needs.${anderer} ohne needs: ${anderer}`);
        assert.ok(ausgabe in jobs[anderer].ausgaben, `${datei}, Job ${name}: Job ${anderer} hat keine Ausgabe ${ausgabe}`);
      }
    }
  }
});

test('Workflows: eine Paketinstallation mit Bedingung verträgt kein `cache:` bei setup-node im selben Job', () => {
  // Läuft `pnpm install` nur manchmal, fehlt sonst der pnpm-Store, und das Speichern im Abschlussschritt von setup-node
  // macht den Job rot (Code-Prüfung A2, W1: „Path Validation Error“ vor dem try in @actions/cache).
  let bedingt = 0;
  for (const [datei, { jobs }] of [['quality.yml', QUALITY], ['paketcache.yml', PAKETCACHE]]) {
    for (const [name, job] of Object.entries(jobs)) {
      const installieren = job.schritte.filter(s => /\bpnpm install\b/.test(s.run ?? ''));
      if (!installieren.some(s => 'if' in s)) continue;
      bedingt += 1;
      for (const s of job.schritte.filter(s => s.uses?.startsWith('actions/setup-node@'))) {
        assert.ok(!('cache' in s.with), `${datei}, Job ${name}: setup-node mit cache: ${s.with.cache}, die Installation läuft aber nur mit Bedingung`);
      }
    }
  }
  assert.ok(bedingt >= 1, 'paketcache.yml installiert im Job anlegen nur mit Bedingung; findet der Test das nicht mehr, ist er blind');
});

test('Workflows: Paketcache passt zu den Browser-Jobs (Sätze, Fassung von actions/cache, Ordner)', () => {
  const quality = readFileSync(path.join(REPO, '.github/workflows/quality.yml'), 'utf8');
  const saetze = new Set();
  for (const [, args] of quality.matchAll(/run: bash scripts\/ci-browser\.sh (.+)$/gm)) {
    if (!args.includes('${{')) saetze.add(args.trim());
  }
  for (const [, liste] of quality.matchAll(/^ {8}browser: \[(.+)\]$/gm)) {
    for (const browser of liste.split(',')) saetze.add(browser.trim());
  }
  for (const [, browser] of quality.matchAll(/\{browser: (\w+),/g)) saetze.add(browser);
  assert.deepEqual([...saetze].sort(), ['chromium', 'chromium webkit', 'firefox', 'webkit'], 'Browser-Sätze in quality.yml');
  const lesen = text => [...text.matchAll(/'([^']+)'|"([^"]+)"|([^\s,'"]+)/g)].map(t => t[1] ?? t[2] ?? t[3]);
  const anlegen = schritt(PAKETCACHE.jobs.anlegen, 'anlegen', s => s.run?.includes('--anlegen'));
  assert.deepEqual(lesen(anlegen.run.replace('bash scripts/ci-systempakete.sh --anlegen', '')).sort(), [...saetze].sort(), 'jeder Satz aus quality.yml wird angelegt');
  const probe = PAKETCACHE.jobs.probe.text.match(/^ {8}satz: \[(.+)\]$/m)?.[1];
  assert.ok(probe, 'paketcache.yml: Matrix „satz“ der Probe fehlt');
  assert.deepEqual(lesen(probe).sort(), [...saetze].sort(), 'jeder Satz aus quality.yml wird geprüft');

  const cacheSchritte = [QUALITY, PAKETCACHE].flatMap(w => Object.values(w.jobs).flatMap(j => j.schritte)).filter(s => s.uses?.startsWith('actions/cache'));
  assert.ok(cacheSchritte.length >= 6);
  assert.equal(new Set(cacheSchritte.map(s => s.uses.replace(/^actions\/cache\/(restore|save)@/, ''))).size, 1, 'überall dieselbe Fassung von actions/cache');
  assert.match(cacheSchritte[0].uses, /@[0-9a-f]{40}$/, 'actions/cache mit fester SHA');
  for (const s of cacheSchritte) assert.equal(s.with.path, CACHE_PFAD, `${s.name}: Ordner des Paketcaches`);
  assert.match(readFileSync(SYSTEMPAKETE, 'utf8'), /WK_PAKETCACHE="\$\{WK_PAKETCACHE:-\$HOME\/\.cache\/wk-apt\}"/, 'das Skript nimmt denselben Ordner');
});

test('Workflows: jeder Browser-Job holt den Paketcache mit Grenzen und sagt der Installation, ob er ihn bekam', () => {
  const browserJobs = Object.entries(QUALITY.jobs).filter(([, job]) => job.schritte.some(s => s.run?.startsWith('bash scripts/ci-browser.sh ')));
  assert.deepEqual(browserJobs.map(([name]) => name).sort(), ['checks', 'engines', 'full']);
  for (const [name, job] of browserJobs) {
    const schluessel = schritt(job, 'Schlüssel', s => s.run === SCHLUESSEL_RUN);
    const holen = schritt(job, 'Paketcache holen', s => s.uses?.startsWith('actions/cache/restore@'));
    const installieren = schritt(job, 'Installation', s => s.run?.startsWith('bash scripts/ci-browser.sh '));
    assert.ok(schluessel.stelle < holen.stelle && holen.stelle < installieren.stelle, `${name}: Reihenfolge Schlüssel, holen, installieren`);
    assert.equal(holen.with.key, `\${{ steps.${schluessel.id}.outputs.schluessel }}`, `${name}: Schlüssel aus dem Schlüssel-Schritt`);
    assert.ok(!('if' in schluessel) && !('if' in holen), `${name}: holen läuft immer`);
    assert.ok(!('fail-on-cache-miss' in holen.with) && !('lookup-only' in holen.with), `${name}: ohne Cache geht es über das Netz weiter`);
    // W4 und Technik V3: Steht ein Teilstück, gibt actions/cache nach 2 Minuten auf; die Schrittgrenze ist die Notbremse.
    const grenze = Number(holen['timeout-minutes']);
    const teilstueck = Number(holen.env.SEGMENT_DOWNLOAD_TIMEOUT_MINS);
    assert.ok(grenze > 0 && grenze <= 5, `${name}: Schrittgrenze von „Paketcache holen“ (${holen['timeout-minutes']})`);
    assert.ok(teilstueck > 0 && teilstueck < grenze, `${name}: Teilstück-Grenze unter der Schrittgrenze (${holen.env.SEGMENT_DOWNLOAD_TIMEOUT_MINS})`);
    assert.equal(installieren.env.WK_PAKETCACHE_TREFFER, `\${{ steps.${holen.id}.outputs.cache-hit }}`, `${name}: die Installation erfährt, ob der Paketcache geholt wurde`);
  }
});

test('Workflows: paketcache.yml legt bei jedem Push nach test-live und alle 6 Stunden an, speichert nur Neues und probt streng', () => {
  const auf = PAKETCACHE.bloecke.on;
  assert.match(auf, /^ {2}push:\n {4}branches: \[test-live\]$/m, 'Push nach test-live legt den Cache an, den alle PRs sehen');
  assert.match(auf, /^ {2}schedule:\n {4}- cron: '\d+ \*\/6 \* \* \*'$/m, 'alle 6 Stunden (neue Runner-Images kommen schrittweise)');
  assert.match(auf, /^ {2}workflow_dispatch:$/m);
  // Ein PR, der eine Eingabe des Schlüssels ändert, legt seinen Cache selbst an und prüft ihn (Code-Prüfung am Code).
  const pfade = auf.match(/^ {2}pull_request:\n(?: {4}.*\n)*? {4}paths:\n((?: {6}- .*\n)+)/m)?.[1];
  assert.ok(pfade, 'paketcache.yml: pull_request mit paths fehlt');
  assert.deepEqual(pfade.trim().split('\n').map(z => z.trim().slice(2)).sort(),
    ['.github/workflows/paketcache.yml', 'package.json', 'scripts/ci-systempakete.sh'], 'jede Eingabe des Schlüssels löst den Workflow aus');

  const { anlegen, probe } = PAKETCACHE.jobs;
  const schluessel = schritt(anlegen, 'Schlüssel', s => s.run === SCHLUESSEL_RUN);
  const key = `\${{ steps.${schluessel.id}.outputs.schluessel }}`;
  const nachsehen = schritt(anlegen, 'Schon angelegt?', s => s.uses?.startsWith('actions/cache/restore@'));
  const pakete = schritt(anlegen, 'pnpm install', s => s.run?.startsWith('pnpm install'));
  const holen = schritt(anlegen, 'anlegen', s => s.run?.includes('--anlegen'));
  const speichern = schritt(anlegen, 'speichern', s => s.uses?.startsWith('actions/cache/save@'));
  assert.ok(schluessel.stelle < nachsehen.stelle && nachsehen.stelle < pakete.stelle && pakete.stelle < holen.stelle && holen.stelle < speichern.stelle,
    'Reihenfolge: erst nachsehen, dann die Pakete, die nur das Anlegen braucht (A6)');
  assert.equal(nachsehen.with['lookup-only'], 'true', 'nachsehen lädt nichts herunter');
  assert.equal(nachsehen.with.key, key);
  assert.equal(speichern.with.key, key, 'gespeichert wird unter dem Schlüssel dieses Rechners');
  const nurNeu = `steps.${nachsehen.id}.outputs.cache-hit != 'true'`;
  assert.equal(pakete.if, nurNeu, 'bei einem Treffer keine Paketinstallation');
  assert.equal(holen.if, nurNeu, 'ein vorhandener Schlüssel wird nicht neu angelegt');
  assert.equal(speichern.if, nurNeu, 'ein vorhandener Schlüssel wird nie überschrieben');
  assert.equal(anlegen.ausgaben.schluessel, key);
  assert.equal(anlegen.ausgaben.neu, `\${{ ${nurNeu} }}`);

  assert.equal(probe.werte.needs, 'anlegen');
  assert.equal(probe.werte.if, "needs.anlegen.outputs.neu == 'true'", 'die Probe läuft nach jedem neu angelegten Cache');
  const hier = schritt(probe, 'Schlüssel', s => s.run === SCHLUESSEL_RUN);
  const gleich = schritt(probe, 'Gleiches Runner-Image?', s => s.env.ANGELEGT !== undefined);
  assert.equal(gleich.env.ANGELEGT, '${{ needs.anlegen.outputs.schluessel }}');
  assert.equal(gleich.env.HIER, `\${{ steps.${hier.id}.outputs.schluessel }}`);
  assert.match(gleich.run, /^if \[ "\$ANGELEGT" = "\$HIER" \]; then\necho "gleich=true" >> "\$GITHUB_OUTPUT"\n/);
  const nurGleich = `steps.${gleich.id}.outputs.gleich == 'true'`;
  const probeHolen = schritt(probe, 'Paketcache holen', s => s.uses?.startsWith('actions/cache/restore@'));
  const probeInstallieren = schritt(probe, 'Nur aus dem Paketcache installieren', s => s.run?.startsWith('bash scripts/ci-systempakete.sh ') && s.run !== SCHLUESSEL_RUN);
  assert.ok(hier.stelle < gleich.stelle && gleich.stelle < probeHolen.stelle && probeHolen.stelle < probeInstallieren.stelle, 'Reihenfolge der Probe');
  assert.equal(probeHolen.with.key, '${{ needs.anlegen.outputs.schluessel }}');
  assert.equal(probeHolen.with['fail-on-cache-miss'], 'true', 'fehlt der Cache, ist die Probe rot');
  assert.equal(probeHolen.if, nurGleich);
  assert.equal(probeInstallieren.if, nurGleich);
  assert.equal(probeInstallieren.run, 'bash scripts/ci-systempakete.sh --nur-cache ${{ matrix.satz }}', 'nur aus dem Cache, ohne Netzweg und ohne Rückfall');
  assert.ok(Number(probeInstallieren['timeout-minutes']) > 0);
});

test('Workflows: kein Lauf wird abgebrochen oder fällt weg; quality.yml ohne Wartegruppe, paketcache.yml legt nacheinander an', () => {
  // Vorausdenken zu PR #144, B1: Mit „cancel-in-progress: true“ brach die CI 31 von 82 PR-Läufen ab, einem Stand fehlte
  // so die Engine-Schnellprüfung. „false“ mit Gruppe reicht nicht: Die Läufe einer Gruppe warten dann nacheinander, und
  // ein wartender fällt weg, sobald ein dritter kommt (GitHub-Doku „Control workflow concurrency“). Darum hat
  // quality.yml keine Gruppe, weder für den Workflow noch für einen Job. paketcache.yml behält seine Gruppe mit
  // „false“: Dort legen Läufe einen Cache an, und ein abgebrochener ließe keinen zurück.
  assert.equal(QUALITY.bloecke.concurrency, undefined, 'quality.yml: keine concurrency-Gruppe für den Workflow');
  for (const [name, job] of Object.entries(QUALITY.jobs)) {
    assert.equal(job.werte.concurrency, undefined, `quality.yml, Job ${name}: keine concurrency-Gruppe`);
  }
  assert.ok(Object.keys(QUALITY.jobs).length >= 3, 'quality.yml: Jobs gelesen; findet der Leser keine, ist der Test blind');
  assert.match(PAKETCACHE.bloecke.concurrency ?? '', /^ {2}cancel-in-progress: false$/m, 'paketcache.yml: Gruppe mit cancel-in-progress: false');
  for (const [datei, text] of [['quality.yml', readFileSync(path.join(REPO, '.github/workflows/quality.yml'), 'utf8')], ['paketcache.yml', readFileSync(PAKETCACHE_YML, 'utf8')]]) {
    const ohneKommentare = text.split('\n').filter(z => !z.trimStart().startsWith('#')).join('\n');
    assert.doesNotMatch(ohneKommentare, /cancel-in-progress:\s*(true|\$\{\{)/, `${datei}: kein Abbruch laufender Läufe`);
  }
});
