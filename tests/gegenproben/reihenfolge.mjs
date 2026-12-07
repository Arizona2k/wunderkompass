// Gegenproben zur Reihenfolge paralleler Suiten (tests/browser/reihenfolge.mjs): längste zuerst.
// Lauf: node scripts/gegenprobe.mjs reihenfolge
const R = 'tests/browser/reihenfolge.mjs';
const DAUERN = 'Dauern: jüngste bestandene Dauer je Suite, nur der gefragte Browser';
const ORDNUNG = 'Reihenfolge: unbekannte zuerst in ihrer Reihenfolge, dann die längste zuerst';

export const tests = ['tests/browser-reihenfolge.test.mjs'];

// Werkzeug-PR B1: --jobs 2 mit der längsten Suite zuerst.
export const fehler = [
  { kennung: 'b1-reihe-kuerzeste-zuerst', name: 'Kürzeste Suite zuerst', datei: R,
    alt: 'dauern.get(b.suite.name) - dauern.get(a.suite.name)', neu: 'dauern.get(a.suite.name) - dauern.get(b.suite.name)', erwartet: [ORDNUNG] },
  { kennung: 'b1-reihe-neue-zuletzt', name: 'Unbekannte Suiten zuletzt', datei: R,
    alt: 'return [...neu, ...bekannt', neu: 'return [...bekannt', erwartet: [ORDNUNG] },
  { kennung: 'b1-reihe-gleiche-getauscht', name: 'Gleich lange tauschen die Plätze', datei: R,
    alt: '|| a.index - b.index', neu: '|| b.index - a.index', erwartet: ['Reihenfolge: gleich lange behalten ihre Reihenfolge, die Liste bleibt unverändert'] },
  { kennung: 'b1-reihe-rote-zaehlen', name: 'Dauern roter Suiten zählen mit', datei: R,
    alt: " && suite.bestanden === true", neu: '', erwartet: [DAUERN] },
  { kennung: 'b1-reihe-alle-browser', name: 'Dauern anderer Browser zählen mit', datei: R,
    alt: "suite?.browser === engine && ", neu: '', erwartet: [DAUERN] },
  { kennung: 'b1-reihe-aelteste', name: 'Älteste statt jüngster Dauer', datei: R,
    alt: '&& Number.isFinite(suite.sekunden)) dauern.set', neu: '&& Number.isFinite(suite.sekunden) && !dauern.has(suite.name)) dauern.set', erwartet: [DAUERN] },
  { kennung: 'b1-reihe-stresslauf', name: 'Stresslauf zählt mit', datei: R,
    alt: 'lauf?.stresslaufMs || ', neu: '', erwartet: ['Dauern: Stresslauf, Tastenpause und Lauf gegen eine Adresse zählen nicht'] },
  { kennung: 'b1-reihe-tastenpause', name: 'Lauf mit Tastenpause zählt mit', datei: R,
    alt: 'lauf?.tastenPauseMs || ', neu: '', erwartet: ['Dauern: Stresslauf, Tastenpause und Lauf gegen eine Adresse zählen nicht'] },
  { kennung: 'b1-reihe-kaputte-zeile', name: 'Kaputte Zeile bricht ab', datei: R,
    alt: '    } catch {\n      continue;\n    }\n', neu: '    } finally {}\n', erwartet: [DAUERN] },
];
