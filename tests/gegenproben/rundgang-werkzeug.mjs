// Gegenproben zu den Bausteinen des Seitenrundgangs (scripts/rundgang/messen.mjs, Bauplan Hülle W.4).
// Lauf: node scripts/gegenprobe.mjs rundgang-werkzeug
const M = 'scripts/rundgang/messen.mjs';
const KACHELN = 'Rundgang: lange Seiten werden in Streifen';
const NAMEN = 'Rundgang: Namen für Dateien und Ordner';
const BERICHT = 'Rundgang: Bericht nennt Überlauf';

export const tests = ['tests/rundgang-werkzeug.test.mjs'];

export const fehler = [
  { kennung: 'rundgang-streifen-zu-lang', name: 'Der letzte Streifen geht über das Seitenende hinaus', datei: M,
    alt: 'hoehe: Math.min(hoehe, seitenHoehe - y)', neu: 'hoehe', erwartet: [KACHELN] },
  { kennung: 'rundgang-spalten-ohne-abstand', name: 'Die Spalten rechnen den Abstand zwischen den Streifen nicht mit', datei: M,
    alt: 'Math.floor((KACHEL_BREITE + KACHEL_ABSTAND) / (breite + KACHEL_ABSTAND))', neu: 'Math.floor(KACHEL_BREITE / breite)', erwartet: [KACHELN] },
  { kennung: 'rundgang-umlaute-weg', name: 'Umlaute fallen aus dem Dateinamen, statt umschrieben zu werden', datei: M,
    alt: ".replace(/[äöüß]/g, zeichen => ersatz[zeichen])", neu: '', erwartet: [NAMEN] },
  { kennung: 'rundgang-links-im-text-mitgezaehlt', name: 'Links mitten im Text zählen als kleine Tippflächen', datei: M,
    alt: 'const knapp = ergebnis.klein.filter(eintrag => !eintrag.imText);', neu: 'const knapp = ergebnis.klein;', erwartet: [BERICHT] },
];
