// Gegenproben zur Sperrklinke für Tastendrücke (tests/browser-tasten.test.mjs) und zur Tastenpause (tasteAuf in
// tests/browser/harness.mjs). Lauf: node scripts/gegenprobe.mjs tasten
// Ob tasteAuf im Browser anschlägt, prüft keine Unit-Probe; das belegt die Browser-Gegenprobe im CHANGELOG-Eintrag von B1.
const T = 'tests/browser-tasten.test.mjs';
const H = 'tests/browser/harness.mjs';
const L = 'tests/fixtures/fokus-und-taste.json';
const SPERRE = 'Tastendruck: je Datei so viele alte Stellen mit focus() und press( wie in der Liste, neue nehmen tasteAuf';
const REGEL = 'Tastendruck: die Regel erkennt die üblichen Schreibweisen';
const PAUSE = 'Tastenpause: nur ganze Zahlen ab 0, sonst eine klare Meldung';
const LEISTE = 'Klick auf die Bereichsleiste: nur über bereichOeffnen';
const LEISTE_REGEL = 'Klick auf die Bereichsleiste: die Regel erkennt die üblichen Schreibweisen';
const PASS_ZU = 'Pass schließen per Knopf: nur über passSchliessen';
const PASS_ZU_REGEL = 'Pass schließen per Knopf: die Regel erkennt die üblichen Schreibweisen';
const DATEIEN = 'Sperrklinken: lesen tests/browser/ und die Werkzeuge';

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
  // Rennen-Paket: bereichOeffnen und passSchliessen überall.
  { kennung: 'rennen-leiste-direkt', name: 'spiel-auswahl klickt wieder direkt auf „Welten“', datei: 'tests/browser/spiel-auswahl.mjs',
    alt: "await bereichOeffnen(page, 'world');", neu: "await bereich(page, 'world').click();", erwartet: [LEISTE] },
  { kennung: 'rennen-leiste-ohne-tippen', name: 'Regel übersieht Tippen auf die Leiste', datei: T,
    alt: String.raw`/\bbereich\([^()]*\)\s*\.(?:click|tap)\(|`, neu: String.raw`/\bbereich\([^()]*\)\s*\.(?:click)\(|`, erwartet: [LEISTE_REGEL] },
  { kennung: 'rennen-leiste-ohne-namen', name: 'Regel übersieht einen Namen aus bereich(…)', datei: T,
    alt: 'for (const anlage of text.matchAll(', neu: 'for (const anlage of [].values() ?? text.matchAll(', erwartet: [LEISTE_REGEL] },
  { kennung: 'rennen-namen-ohne-grenze', name: 'Namen gelten in der ganzen Datei statt bis zur nächsten Anlage', datei: T,
    alt: 'const bereichDesNamens = text.slice(ab, naechste < 0 ? undefined : ab + naechste);', neu: 'const bereichDesNamens = text.slice(ab);', anzahl: 2,
    erwartet: [LEISTE, LEISTE_REGEL, PASS_ZU_REGEL] },
  { kennung: 'rennen-passzu-direkt', name: 'model-labels schließt den Pass wieder selbst', datei: 'tests/browser/model-labels.mjs',
    alt: 'await passSchliessen(page);', neu: "await page.getByRole('button',{name:'Entdeckerpass schließen',exact:true}).click();", erwartet: [PASS_ZU] },
  { kennung: 'rennen-passzu-ohne-activate', name: 'Regel übersieht activate( auf den Knopf', datei: T,
    alt: String.raw`const BEDIENT = /\.(?:click|tap)\(|\b(?:activate|tasteAuf|`, neu: String.raw`const BEDIENT = /\.(?:click|tap)\(|\b(?:tasteAuf|`, erwartet: [PASS_ZU_REGEL] },
  { kennung: 'rennen-passzu-ohne-namen', name: 'Regel übersieht einen Namen für den Knopf', datei: T,
    alt: 'const name = text.slice(anfang, treffer.index).match(', neu: 'const name = undefined ?? text.slice(0, 0).match(', erwartet: [PASS_ZU_REGEL] },
  // Code-Prüfung des Rennen-Pakets, K1: Harness-Hilfen um die Leiste und den Pass-Knopf, Knopfname in Backticks.
  { kennung: 'rennen-leiste-mit-hilfe', name: 'spiel-auswahl klickt „Welten“ mit klickNachRuhe statt bereichOeffnen', datei: 'tests/browser/spiel-auswahl.mjs',
    alt: "await bereichOeffnen(page, 'world');", neu: "await klickNachRuhe(bereich(page, 'world'));", erwartet: [LEISTE] },
  { kennung: 'rennen-leiste-ohne-hilfen', name: 'Regel übersieht Harness-Hilfen um bereich(…)', datei: T,
    alt: String.raw`|\b(?:klickNachRuhe|klickNachBild|tasteAuf)\(\s*bereich\(/g`, neu: '/g', erwartet: [LEISTE_REGEL] },
  { kennung: 'rennen-passzu-ohne-backticks', name: 'Regel übersieht den Knopfnamen in Backticks', datei: T,
    alt: "const PASS_ZU = /(['\"`])Entdeckerpass", neu: "const PASS_ZU = /(['\"])Entdeckerpass", erwartet: [PASS_ZU_REGEL] },
  // Code-Prüfung W, K10: die Werkzeuge stehen unter den Sperrklinken.
  { kennung: 'werkzeug-taste-ohne-sperre', name: 'Ein Tastendruck gleich nach focus() im Stilvergleich bleibt unbemerkt', datei: 'scripts/stilvergleich.mjs',
    alt: '// Grenzen: Zustände wie :hover', neu: '// x.focus(); y.press(\n// Grenzen: Zustände wie :hover', erwartet: [SPERRE] },
  { kennung: 'werkzeuge-nicht-gelesen', name: 'Die Sperrklinken lesen die Werkzeuge nicht', datei: 'tests/browser-dateien.mjs',
    alt: "export const WERKZEUGE = ['scripts/stilvergleich.mjs', 'scripts/rundgang/', 'scripts/marke-bilder.mjs'];", neu: 'export const WERKZEUGE = [];', erwartet: [DATEIEN] },
  { kennung: 'werkzeuge-ohne-unterordner', name: 'Die Sperrklinken lesen von scripts/rundgang/ nur den Namen, nicht die Dateien', datei: 'tests/browser-dateien.mjs',
    alt: "(pfad.endsWith('/') ? module(WURZEL, pfad) : [pfad])", neu: '[pfad]', erwartet: [DATEIEN] },
];
