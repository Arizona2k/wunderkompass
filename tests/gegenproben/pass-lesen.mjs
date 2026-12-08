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
    alt: '"animal-game-saves.mjs": 1,\n  "animal-learning.mjs": 2,', neu: '"animal-game-saves.mjs": 2,\n  "animal-learning.mjs": 1,', erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-liste-loeschen', name: 'Liste: Eintrag gelöscht', datei: L,
    alt: '  "article-atlas.mjs": 1,\n', neu: '', erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-harness-mitgezaehlt', name: 'Zählung nimmt die Hilfen in harness.mjs mit', datei: T,
    alt: "filter(name => name.endsWith('.mjs') && name !== 'harness.mjs')", neu: "filter(name => name.endsWith('.mjs'))", erwartet: [SPERRE] },
  { kennung: 'rennen-lesen-ohne-init-ausnahme', name: 'Regel zählt den vorgegebenen Pass vor dem ersten Laden mit', datei: T,
    alt: 'KOMMENTAR.test(davor) || NUR_WENN_LEER.test(davor) || ANDERER', neu: 'KOMMENTAR.test(davor) || ANDERER', erwartet: [REGEL] },
  { kennung: 'rennen-lesen-ohne-kommentar-ausnahme', name: 'Regel zählt Kommentarzeilen mit', datei: T,
    alt: 'if (KOMMENTAR.test(davor) || NUR_WENN_LEER', neu: 'if (NUR_WENN_LEER', erwartet: [REGEL] },
  { kennung: 'rennen-lesen-ohne-anderen-speicher', name: 'Regel zählt andere Schlüssel als den Pass mit', datei: T,
    alt: ' || ANDERER_SPEICHER.test(danach)) continue;', neu: ') continue;', erwartet: [REGEL] },
];
