// Gegenproben zur Sperrklinke für Tastendrücke (tests/browser-tasten.test.mjs) und zur Tastenpause (tasteAuf in
// tests/browser/harness.mjs). Lauf: node scripts/gegenprobe.mjs tasten
// Ob tasteAuf im Browser anschlägt, prüft keine Unit-Probe; das belegt die Browser-Gegenprobe im CHANGELOG-Eintrag von B1.
const T = 'tests/browser-tasten.test.mjs';
const H = 'tests/browser/harness.mjs';
const L = 'tests/fixtures/fokus-und-taste.json';
const SPERRE = 'Tastendruck: je Datei so viele alte Stellen mit focus() und press( wie in der Liste, neue nehmen tasteAuf';
const REGEL = 'Tastendruck: die Regel erkennt die üblichen Schreibweisen';
const PAUSE = 'Tastenpause: nur ganze Zahlen ab 0, sonst eine klare Meldung';

export const tests = [T];

// Werkzeug-PR B1: tasteAuf mit Sperrklinke und QA_TASTEN_PAUSE_MS.
export const fehler = [
  { kennung: 'b1-taste-waehle-zurueck', name: 'waehle in spiel-auswahl wieder mit focus() und Enter', datei: 'tests/browser/spiel-auswahl.mjs',
    alt: 'else await tasteAuf(knopf); };', neu: "else { await knopf.focus(); await page.keyboard.press('Enter'); } };", erwartet: [SPERRE] },
  { kennung: 'b1-taste-hilfe-zurueck', name: 'hilfeOeffnen wieder mit focus() und Enter', datei: H,
    alt: '  await kurz.waitFor();\n  await tasteAuf(kurz);\n', neu: "  await kurz.waitFor();\n  await kurz.focus();\n  await page.keyboard.press('Enter');\n", erwartet: [SPERRE] },
  { kennung: 'b1-taste-liste-tausch', name: 'Liste: eine Stelle in eine andere Datei verschoben', datei: L,
    alt: '"animal-learning.mjs": 4,\n  "article-atlas.mjs": 1,', neu: '"animal-learning.mjs": 3,\n  "article-atlas.mjs": 2,', erwartet: [SPERRE] },
  { kennung: 'b1-taste-liste-loeschen', name: 'Liste: Eintrag gelöscht', datei: L,
    alt: '  "article-atlas.mjs": 1,\n', neu: '', erwartet: [SPERRE] },
  { kennung: 'b1-taste-ohne-semikolon', name: 'Regel übersieht ein Semikolon zwischen focus() und press(', datei: T,
    alt: String.raw`(?:\s|;|\}|`, neu: String.raw`(?:\s|\}|`, erwartet: [REGEL] },
  { kennung: 'b1-taste-ohne-klammer', name: 'Regel übersieht focus() am Ende eines Blocks', datei: T,
    alt: String.raw`(?:\s|;|\}|`, neu: String.raw`(?:\s|;|`, erwartet: [REGEL] },
  { kennung: 'b1-taste-ohne-kommentar', name: 'Regel übersieht einen Kommentar zwischen focus() und press(', datei: T,
    alt: String.raw`|\/\/[^\n]*|\/\*[\s\S]*?\*\/)*`, neu: ')*', erwartet: [REGEL] },
  { kennung: 'b1-taste-ohne-optionen', name: 'Regel übersieht focus({…})', datei: T,
    alt: String.raw`\.focus\((?:\{[^()]*\})?\)`, neu: String.raw`\.focus\(\)`, erwartet: [REGEL] },
  { kennung: 'b1-taste-pause-einheit', name: 'Tastenpause nimmt „150ms“ an', datei: H,
    alt: String.raw`if (!/^\d+$/.test(wert))`, neu: String.raw`if (!/^\d+/.test(wert))`, erwartet: [PAUSE] },
  { kennung: 'b1-taste-pause-leer', name: 'Leere Tastenpause zählt als 0', datei: H,
    alt: '  if (wert === undefined) return 0;\n  if (!/', neu: '  if (!wert) return 0;\n  if (!/', erwartet: [PAUSE] },
];
