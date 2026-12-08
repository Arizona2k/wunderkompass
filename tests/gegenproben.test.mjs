// Die Listen der Gegenprobe (tests/gegenproben/*.mjs, Lauf: node scripts/gegenprobe.mjs) bleiben
// brauchbar: Kennungen gehen nie verloren, jeder Fehler passt noch auf den heutigen Code und
// jeder erwartete Test steht in den Testdateien der Liste. Den eigentlichen Lauf macht das
// Skript (rund 5 Minuten, darum nicht hier).
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { betroffeneListen, listenLaden, musterFuer, roteTests, testLauf, urteil } from '../scripts/gegenprobe.mjs';

const listen = await listenLaden();
const festeKennungen = JSON.parse(readFileSync(new URL('./fixtures/gegenproben-kennungen.json', import.meta.url), 'utf8'));
// Fehler, die bewusst keinen Test mehr erwarten (`luecke`) oder nicht mehr gelten (`entfallen`). Ein neuer Eintrag hier
// schwächt einen Schutz ab und fällt so im Diff auf (Code-Prüfung A2, K3: sonst blieb der Unit-Test still grün).
// a4-platzhalter-im-unterordner: `:(top)` im Beleg-Wächter entfiel als doppelte Sicherung neben gitOrt (Werkzeug-PR E).
// e3h-worktree-vor-cd: Jedes git worktree vor dem Push hält schon REF_BEFEHLE an; geprüft wird das mit e3h-worktree-stand (Rennen-Paket).
const ABGESCHWAECHT = ['a1-tausch-ohne-return-0', 'a4-platzhalter-im-unterordner', 'e3h-worktree-vor-cd'];

test('Gegenproben: jede Kennung ist eindeutig, steht in der festen Liste und keine geht verloren', () => {
  const kennungen = listen.flatMap(liste => liste.fehler.map(eintrag => eintrag.kennung));
  assert.deepEqual(kennungen.filter((kennung, i) => kennungen.indexOf(kennung) !== i), [], 'doppelte Kennungen');
  for (const kennung of kennungen) assert.match(kennung, /^[a-z0-9]+(-[a-z0-9]+)*$/, `Kennung „${kennung}“: nur Kleinbuchstaben, Ziffern, Bindestriche`);
  const neu = kennungen.filter(kennung => !festeKennungen.includes(kennung));
  assert.deepEqual(neu, [], 'neue Kennungen in tests/fixtures/gegenproben-kennungen.json nachtragen');
  const weg = festeKennungen.filter(kennung => !kennungen.includes(kennung));
  assert.deepEqual(weg, [], 'Kennungen nie löschen; gilt ein Fehler nicht mehr, bekommt er `entfallen: „Grund“`');
  assert.deepEqual(festeKennungen, [...festeKennungen].sort(), 'feste Liste sortiert halten');
  const abgeschwaecht = listen.flatMap(liste => liste.fehler.filter(eintrag => eintrag.luecke || eintrag.entfallen).map(eintrag => eintrag.kennung));
  assert.deepEqual(abgeschwaecht.sort(), [...ABGESCHWAECHT].sort(), '`luecke` oder `entfallen` nur mit Eintrag in ABGESCHWAECHT (tests/gegenproben.test.mjs) und Grund im Eintrag');
});

test('Gegenproben: jeder Fehler passt noch auf den Code, jeder erwartete Test steht in der Liste', () => {
  for (const liste of listen) {
    assert.ok(Array.isArray(liste.tests) && liste.tests.length, `${liste.name}: \`tests\` fehlt`);
    const testtexte = liste.tests.map(datei => readFileSync(new URL(`../${datei}`, import.meta.url), 'utf8')).join('\n');
    for (const eintrag of liste.fehler) {
      const wo = `${liste.name}/${eintrag.kennung}`;
      assert.ok(eintrag.name, `${wo}: \`name\` fehlt`);
      if (eintrag.entfallen) continue;
      assert.notEqual(eintrag.alt, eintrag.neu, `${wo}: \`alt\` und \`neu\` sind gleich`);
      const code = readFileSync(new URL(`../${eintrag.datei}`, import.meta.url), 'utf8');
      const vorkommen = code.split(eintrag.alt).length - 1;
      assert.equal(vorkommen, eintrag.anzahl ?? 1, `${wo}: \`alt\` steht ${vorkommen}× in ${eintrag.datei}; Code geändert? Dann den Eintrag nachführen und die Liste laufen lassen`);
      if (eintrag.luecke) {
        assert.deepEqual(eintrag.erwartet, [], `${wo}: eine bekannte Lücke erwartet keinen Test`);
        continue;
      }
      assert.ok(eintrag.erwartet?.length, `${wo}: \`erwartet\` fehlt`);
      for (const teil of eintrag.erwartet) assert.ok(testtexte.includes(teil), `${wo}: erwarteter Test „${teil}“ steht in keiner Datei aus \`tests\``);
    }
  }
});

test('Gegenproben: das Urteil zählt nur den erwarteten Test, nicht jedes Rot', () => {
  const eintrag = { kennung: 'x', name: 'x', erwartet: ['Paketcache anlegen'] };
  const ausgabe = '✔ anderes (1ms)\n✖ Paketcache anlegen: erst alle Sätze (12.5ms)\n  ✖ Unterpunkt (3ms)\n✖ failing tests:\n';
  assert.deepEqual(roteTests(ausgabe), ['Paketcache anlegen: erst alle Sätze', 'Unterpunkt']);
  assert.equal(urteil(eintrag, { code: 1, rot: ['Paketcache anlegen: erst'] }).problem, false);
  assert.match(urteil(eintrag, { code: 1, rot: ['Spiegel langsam'] }).text, /^FALSCHER TEST/);
  assert.match(urteil(eintrag, { code: 1, rot: [] }).text, /^FALSCHER TEST.*Exit 1/);
  assert.match(urteil(eintrag, { code: 0, rot: [] }).text, /^LÜCKE \(grün\)/);
  assert.match(urteil(eintrag, { zeit: true, frist_s: 9, rot: [] }).text, /^ZEIT/);
  const luecke = { ...eintrag, erwartet: [], luecke: 'bekannt' };
  assert.equal(urteil(luecke, { code: 0, rot: [] }).problem, false);
  assert.match(urteil(luecke, { code: 1, rot: ['neu'] }).text, /^LÜCKE GESCHLOSSEN/);
  // Je Fehler laufen nur die erwarteten Tests: Das Muster findet den Namen wörtlich, auch mit Klammern und Punkten.
  const name = 'Workflows: paketcache.yml (alle 6 Stunden) [Sätze] a+b?';
  assert.ok(new RegExp(musterFuer(name)).test(`${name}, und mehr`));
  assert.ok(!new RegExp(musterFuer('paketcache.yml')).test('paketcacheXyml'));
});

// Rennen-Paket, 08.12.2026: Vier Haken-Proben prüften nichts mehr, weil nach Änderungen am Haken niemand ihre Liste
// laufen ließ. `--betroffen` wählt jede Liste, deren Liste, Testdatei oder Zieldatei der Diff berührt.
test('Gegenproben: --betroffen wählt die Listen, die ein Diff berührt', () => {
  const namen = geaendert => betroffeneListen(listen, geaendert).map(liste => liste.name);
  assert.deepEqual(namen(['.claude/hooks/push-waechter.mjs']), ['haken']);
  assert.deepEqual(namen(['tests/haken-schalter.test.mjs']), ['haken']);
  assert.deepEqual(namen(['tests/gegenproben/tasten.mjs']), ['tasten']);
  assert.ok(namen(['tests/browser/harness.mjs']).includes('tasten'), 'Zieldatei eines Fehlers');
  assert.deepEqual(namen(['README.md', 'app/main.tsx']), []);
  for (const liste of listen) assert.ok(namen([liste.tests[0]]).includes(liste.name), `${liste.name}: eigene Testdatei`);
});

// K-e aus der Schlussprüfung von Werkzeug-PR A2: Was ein Testlauf in os.tmpdir() anlegt, landet im eigenen Ordner des
// Laufs und geht danach weg, auch wenn der Test selbst nicht aufräumt (wie der Push-Wächter, wenn eine Gegenprobe sein
// Aufräumen abschaltet). Ein Rest aus dem vorigen Lauf ist beim nächsten nicht mehr da.
test('Gegenproben: Wegwerf-Dateien eines Testlaufs landen in einem eigenen Ordner und gehen danach weg', async t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-gegenprobe-test-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const ordner = path.join(basis, 'kopie');
  mkdirSync(path.join(ordner, 'scripts'), { recursive: true });
  cpSync(new URL('../scripts/test-runtime.mjs', import.meta.url), path.join(ordner, 'scripts/test-runtime.mjs'));
  writeFileSync(path.join(ordner, 'probe.test.mjs'), `import test from 'node:test';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
test('liegt', () => {
  writeFileSync('ort.txt', JSON.stringify({ ort: tmpdir(), vorher: readdirSync(tmpdir()) }));
  mkdirSync(join(tmpdir(), 'wk-push-tests-rest'));
});
`);
  const temp = path.join(basis, 'tmp');
  for (const lauf of [1, 2]) {
    const ergebnis = await testLauf({ ordner, temp }, ['probe.test.mjs'], 60);
    assert.equal(ergebnis.code, 0, ergebnis.ausgabe);
    const { ort, vorher } = JSON.parse(readFileSync(path.join(ordner, 'ort.txt'), 'utf8'));
    assert.equal(ort, temp, `Lauf ${lauf}: TMPDIR zeigt auf den eigenen Ordner`);
    assert.deepEqual(vorher, [], `Lauf ${lauf}: der Ordner ist zu Beginn leer`);
    assert.equal(existsSync(temp), false, `Lauf ${lauf}: der Ordner ist danach weg`);
  }
});
