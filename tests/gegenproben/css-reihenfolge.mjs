// Gegenproben zur statischen CSS-Prüfung (scripts/css-reihenfolge.mjs, PR #150).
// Lauf: node scripts/gegenprobe.mjs css-reihenfolge
const S = 'scripts/css-reihenfolge.mjs';
const IMPORTE = 'Importe: Reihenfolge, Typen und nachgeladene Teile';
const START = 'Startpaket: CSS in Ausführungsreihenfolge';
const FIXTURE = 'Startpaket: CSS-Reihenfolge und Pakete wie in der Fixture';
const WEGE = 'Ladewege: Reihenfolge nachgeladener Dateien';
const W1 = 'Fester Fall W1';
const GEGEN = 'Gegenfälle: kein Gleichstand';
const GLEICH = 'Gleichstände: gleiche Rahmen, Kurzformen, Wichtigkeit';

export const tests = ['tests/css-reihenfolge.test.mjs'];

export const fehler = [
  { kennung: 'css-start-ohne-code', name: 'Code-Importe werden nicht verfolgt', datei: S,
    alt: "else if (treffer.art === 'code') besuche(treffer.datei);", neu: '', erwartet: [START, FIXTURE] },
  { kennung: 'css-start-typen-zaehlen', name: 'Reine Typ-Importe zählen mit', datei: S,
    alt: '    if (nurTyp) continue;\n', neu: '', erwartet: [IMPORTE] },
  { kennung: 'css-start-typ-import-nachgeladen', name: '`import(…).Typ` zählt als nachgeladener Teil', datei: S,
    alt: "(?!\\s*\\.(?!then\\b))", neu: '', erwartet: [IMPORTE] },
  { kennung: 'css-spez-where-zaehlt', name: ':where zählt mit', datei: S,
    alt: "else if (name === 'where') { /* zählt nicht */ }\n      ", neu: '', erwartet: ['Spezifität nach Selectors Level 4'] },
  { kennung: 'css-paar-not-egal', name: ':not(.c) gegen .c zählt als Gleichstand', datei: S,
    alt: '      if (a.verneint.some(klasse => b.klassen.includes(klasse)) || b.verneint.some(klasse => a.klassen.includes(klasse))) continue;\n', neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-rahmen-egal', name: 'Anderes @media zählt als Gleichstand', datei: S,
    alt: "a.rahmen.join(' ') !== b.rahmen.join(' ') || ", neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-wichtig-egal', name: '!important gegen normal zählt als Gleichstand', datei: S,
    alt: '      if (x.wichtig !== y.wichtig) continue;\n', neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-klassen-egal', name: 'Klassen ohne gemeinsamen className zählen', datei: S,
    alt: '!nurA.some(x => nurB.some(y => zusammen(x, y)))', neu: 'false', erwartet: [W1, GEGEN] },
  { kennung: 'css-paar-ohne-kurzformen', name: 'Kurzform gegen Langform zählt nicht', datei: S,
    alt: ' : KURZFORMEN[eigenschaft]?.test(andere) || KURZFORMEN[andere]?.test(eigenschaft)', neu: ' : false', erwartet: [GLEICH] },
  { kennung: 'css-wege-ohne-bestand', name: 'Schon geladenes CSS zählt nicht', datei: S,
    alt: 'const vorher = sicher.get(teil.wurzel)', neu: 'const vorher = new Set()', erwartet: [WEGE] },
  { kennung: 'css-wege-nachgeladen-vorn', name: 'Nachgeladenes CSS steht vor dem Startpaket', datei: S,
    alt: "if (sx >= 0) return alle.has(y) ? '<' : null;", neu: "if (sx >= 0) return alle.has(y) ? '>' : null;", erwartet: [WEGE, W1] },
];
