// Gegenproben zur Sperrklinke für das Lesen des Passes (tests/browser-pass-lesen.test.mjs). Lauf: node scripts/gegenprobe.mjs pass-lesen
// Ob `passWarten` im Browser wartet und klar meldet, prüft keine Unit-Probe; das belegt die Browser-Probe im Bericht des Rennen-Pakets.
const T = 'tests/browser-pass-lesen.test.mjs';
const L = 'tests/fixtures/pass-lesen.json';
const SPERRE = 'Pass lesen: je Datei so viele alte Lesestellen wie in der Liste, neue nehmen passWarten';
const REGEL = 'Pass lesen: die Regel erkennt die üblichen Schreibweisen';

export const tests = [T];

// Rennen-Paket: passWarten mit Sperrklinke.
export const fehler = [
  { kennung: 'rennen-lesen-neue-stelle', name: 'spiel-auswahl liest den Pass wieder einmal direkt', datei: 'tests/browser/spiel-auswahl.mjs',
    alt: '    const ids = await passWarten(', neu: "    await page.evaluate(k => localStorage.getItem(k), 'erde-entdecken:save:v3');\n    const ids = await passWarten(", erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-liste-tausch', name: 'Liste: eine Stelle in eine andere Datei verschoben', datei: L,
    alt: '"animal-game-saves.mjs": 3,\n  "animal-learning.mjs": 2,', neu: '"animal-game-saves.mjs": 4,\n  "animal-learning.mjs": 1,', erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-liste-loeschen', name: 'Liste: Eintrag gelöscht', datei: L,
    alt: '  "article-atlas.mjs": 4,\n', neu: '', erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-harness-mitgezaehlt', name: 'Zählung nimmt die Hilfen in harness.mjs mit', datei: T,
    alt: "browserDateien({ohne: ['harness.mjs']})", neu: 'browserDateien()', erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-ohne-init-ausnahme', name: 'Regel zählt den vorgegebenen Pass vor dem ersten Laden mit', datei: T,
    alt: 'KOMMENTAR.test(davor) || NUR_WENN_LEER.test(davor) || ANDERER', neu: 'KOMMENTAR.test(davor) || ANDERER', erwartet: [REGEL] },
  { kennung: 'rennen-lesen-ohne-kommentar-ausnahme', name: 'Regel zählt Kommentarzeilen mit', datei: T,
    alt: 'if (KOMMENTAR.test(davor) || NUR_WENN_LEER', neu: 'if (NUR_WENN_LEER', erwartet: [REGEL] },
  { kennung: 'rennen-lesen-ohne-anderen-speicher', name: 'Regel zählt andere Schlüssel als den Pass mit', datei: T,
    alt: ' || ANDERER_SPEICHER.test(danach)) continue;', neu: ') continue;', erwartet: [REGEL] },
  // Code-Prüfung des Rennen-Pakets, V1: Aufrufe eigener Lesehilfen zählen mit.
  { kennung: 'rennen-lesen-hilfe-neuer-aufruf', name: 'playground liest den Pass mit der eigenen Hilfe state(p) einmal mehr', datei: 'tests/browser/playground.mjs',
    alt: "const state=p=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)).progress,SAVE_KEY);", neu: "const state=p=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)).progress,SAVE_KEY);const nochmal=async p=>(await state(p)).games;", erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-hilfe-uebergabe', name: 'smoke übergibt die Lesehilfe saved einmal mehr an evaluate', datei: 'tests/browser/smoke.mjs',
    alt: "      await page.reload();\n", neu: "      await page.evaluate(saved, [SAVE_KEY, 'topic:' + TOPIC]);\n      await page.reload();\n", erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-ohne-hilfe-zaehlung', name: 'Regel zählt Aufrufe eigener Lesehilfen nicht mehr', datei: T,
    alt: '    if (hilfe) stellen.push(...hilfeAufrufe(', neu: '    if (false) stellen.push(...hilfeAufrufe(', erwartet: [SPERRE, REGEL] },
  // Schlussprüfung PR #147, V1: Aufrufe einer Hülle um eine Lesehilfe (`runde()` um `pass()`) zählen mit.
  { kennung: 'rennen-lesen-huelle-neuer-aufruf', name: 'spiel-auswahl liest die Runde mit der Hülle runde() einmal mehr', datei: 'tests/browser/spiel-auswahl.mjs',
    alt: "    assert.deepEqual((await runde()).ids, experte, 'Neuladen behält die Runde und ihre Stufe');", neu: "    await runde();\n    assert.deepEqual((await runde()).ids, experte, 'Neuladen behält die Runde und ihre Stufe');", erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-ohne-huellen-zaehlung', name: 'Regel zählt Aufrufe einer Hülle um eine Lesehilfe nicht mehr', datei: T,
    alt: '    if (!neu || gesehen.has(neu)) continue;', neu: '    continue;', erwartet: [SPERRE, REGEL] },
  // Schlussprüfung W, Idee 1: die Werkzeuge, die den Browser fahren, stehen auch unter dieser Sperrklinke.
  { kennung: 'werkzeug-pass-lesen-ohne-sperre', name: 'Der Stilvergleich liest den Pass direkt und bleibt unbemerkt', datei: 'scripts/stilvergleich.mjs',
    alt: '// Grenzen: Zustände wie :hover', neu: "const pass = seite => seite.evaluate(() => localStorage.getItem('erde-entdecken:save:v3'));\n// Grenzen: Zustände wie :hover", erwartet: [SPERRE] },
];
