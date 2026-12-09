// Gegenproben zum Stilvergleich der Seiten (scripts/stilvergleich.mjs, Bauplan Hülle W.3).
// Lauf: node scripts/gegenprobe.mjs stilvergleich
const S = 'scripts/stilvergleich.mjs';
const GRUPPE = 'Stilvergleich: dieselbe Änderung an mehreren Elementen';
const LANG = 'Stilvergleich: Langformen einer Änderung';
const EINSEITIG = 'Stilvergleich: Elemente nur auf einer Seite';
const NAMEN = 'Stilvergleich: Werte werden nach dem Namen';
const USE_ID = 'Stilvergleich: Kennungen aus useId';
const BERICHT = 'Stilvergleich: Bericht mit Einzahl';

export const tests = ['tests/stilvergleich.test.mjs'];

export const fehler = [
  { kennung: 'stil-gruppe-je-element', name: 'Jedes Element bekommt eine eigene Gruppe statt einer gemeinsamen', datei: S,
    alt: 'const schluessel = [eigenschaft, vorher, nachher].join(trenner);', neu: 'const schluessel = [eigenschaft, vorher, nachher, weg].join(trenner);', erwartet: [GRUPPE] },
  { kennung: 'stil-langformen-getrennt', name: 'Langformen derselben Änderung bleiben einzelne Zeilen', datei: S,
    alt: 'const schluessel = [g.alt, g.neu, ...g.wege].join(trenner);', neu: 'const schluessel = [g.eigenschaft, g.alt, g.neu, ...g.wege].join(trenner);', erwartet: [LANG] },
  { kennung: 'stil-langformen-ohne-wege', name: 'Gleiche Werte an verschiedenen Elementen werden zu einer Zeile zusammengelegt', datei: S,
    alt: 'const schluessel = [g.alt, g.neu, ...g.wege].join(trenner);', neu: 'const schluessel = [g.alt, g.neu].join(trenner);', erwartet: [LANG] },
  { kennung: 'stil-nur-neu-fehlt', name: 'Elemente, die es nur im neuen Stand gibt, fehlen im Ergebnis', datei: S,
    alt: 'const nurNeu = [...neuWege.keys()].filter(weg => !altWege.has(weg));', neu: 'const nurNeu = [];', erwartet: [EINSEITIG] },
  { kennung: 'stil-nach-stelle', name: 'Werte des neuen Stands werden nach den Eigenschaften des alten zugeordnet', datei: S,
    alt: '[lesung.eigenschaften[i], wert]', neu: '[alt.eigenschaften[i], wert]', erwartet: [NAMEN] },
  { kennung: 'stil-use-id-zu-breit', name: 'Jede Kennung in url(#…) wird gleich gemacht, auch eigene', datei: S,
    alt: 'export const USE_ID = /#(?:_r_[0-9a-z]+_|«r[0-9a-z]+»|:r[0-9a-z]+:)/g;', neu: 'export const USE_ID = /#[^")]+/g;', erwartet: [USE_ID] },
  { kennung: 'stil-einzahl-fehlt', name: 'Ein einzelner Unterschied heißt „1 Unterschiede“', datei: S,
    alt: "anzahl === 1 ? 'Unterschied' : 'Unterschiede'", neu: "'Unterschiede'", erwartet: [BERICHT] },
];
