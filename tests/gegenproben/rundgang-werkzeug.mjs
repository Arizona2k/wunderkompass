// Gegenproben zu den Bausteinen des Seitenrundgangs (scripts/rundgang/messen.mjs, Bauplan Hülle W.4) und zu den Sperrklinken
// in tests/browser-suites.test.mjs, soweit sie die Werkzeuge lesen.
// Lauf: node scripts/gegenprobe.mjs rundgang-werkzeug
const M = 'scripts/rundgang/messen.mjs';
const KACHELN = 'Rundgang: lange Seiten werden in Streifen';
const NAMEN = 'Rundgang: Namen für Dateien und Ordner';
const BERICHT = 'Rundgang: Bericht nennt Überlauf';
const UEBERLAUF = 'Rundgang: Überlauf gegen clientWidth';
const SUITEN_UEBERLAUF = 'Überlauf-Prüfungen messen nicht gegen innerWidth';
const SUITEN_FEHLER = 'Suiten prüfen Browserfehler nur nach dem Abwarten';
const ANSICHT = 'Rundgang: jede Hauptansicht der App steht in ANSICHTEN';

export const tests = ['tests/rundgang-werkzeug.test.mjs', 'tests/browser-suites.test.mjs'];

export const fehler = [
  { kennung: 'rundgang-streifen-zu-lang', name: 'Der letzte Streifen geht über das Seitenende hinaus', datei: M,
    alt: 'hoehe: Math.min(hoehe, seitenHoehe - y)', neu: 'hoehe', erwartet: [KACHELN] },
  { kennung: 'rundgang-spalten-ohne-abstand', name: 'Die Spalten rechnen den Abstand zwischen den Streifen nicht mit', datei: M,
    alt: 'Math.floor((KACHEL_BREITE + KACHEL_ABSTAND) / (breite + KACHEL_ABSTAND))', neu: 'Math.floor(KACHEL_BREITE / breite)', erwartet: [KACHELN] },
  { kennung: 'rundgang-umlaute-weg', name: 'Umlaute fallen aus dem Dateinamen, statt umschrieben zu werden', datei: M,
    alt: ".replace(/[äöüß]/g, zeichen => ersatz[zeichen])", neu: '', erwartet: [NAMEN] },
  { kennung: 'rundgang-links-im-text-mitgezaehlt', name: 'Links mitten im Text zählen als kleine Tippflächen', datei: M,
    alt: 'const knapp = ergebnis.klein.filter(eintrag => !eintrag.imText);', neu: 'const knapp = ergebnis.klein;', erwartet: [BERICHT] },
  // Schlussprüfung W, V1 und Idee 1: Überlauf gegen innerWidth ist im Handy-Modus von Chromium blind; die Sperrklinken in
  // tests/browser-suites.test.mjs lesen auch die Werkzeuge.
  { kennung: 'rundgang-ueberlauf-innerwidth', name: 'Die Messung nimmt innerWidth als Fensterbreite', datei: M,
    alt: 'fensterBreite: document.documentElement.clientWidth', neu: 'fensterBreite: innerWidth', erwartet: [UEBERLAUF] },
  { kennung: 'rundgang-vergleich-innerwidth', name: 'Der Bericht vergleicht die Seitenbreite direkt mit innerWidth', datei: M,
    alt: 'const ueberlauf = ergebnis.seitenBreite > ergebnis.fensterBreite;', neu: 'const ueberlauf = ergebnis.seitenBreite > innerWidth;', erwartet: [SUITEN_UEBERLAUF] },
  { kennung: 'rundgang-fehler-ohne-warten', name: 'Der Rundgang prüft Browserfehler, ohne die Entscheidung abzuwarten', datei: 'scripts/rundgang/rundgang.mjs',
    alt: "  await browserErrorsAssert(fehler, 'Browserfehler');", neu: "  if (!browserErrorsComplete(fehler)) throw new Error('Browserfehler');", erwartet: [SUITEN_FEHLER] },
  // Abbau der Fehlerliste, 15.12.2026, D6: Eine Hauptansicht ohne Eintrag im Rundgang prüft weder kontrast noch umbruch.
  { kennung: 'rundgang-ansicht-fehlt', name: 'Eine Ansicht der App fehlt in ANSICHTEN', datei: 'tests/browser/rundgang.mjs',
    alt: "  {name: 'Tag und Nacht', hash: '#day', erwartet: '.day-state'},\n", neu: '', erwartet: [ANSICHT] },
  { kennung: 'rundgang-neue-ansicht-ohne-eintrag', name: 'Die App bekommt eine neue Ansicht, der Rundgang nicht', datei: 'app/earth-data.ts',
    alt: '| "labs" | "world";', neu: '| "labs" | "world" | "atlas";', erwartet: [ANSICHT] },
];
