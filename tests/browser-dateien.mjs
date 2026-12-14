// Dateien unter den Sperrklinken für Browser-Tests (tests/browser-tasten.test.mjs, tests/browser-warten.test.mjs,
// tests/browser-pass-schreiben.test.mjs, tests/browser-pass-lesen.test.mjs und drei Tests in tests/browser-suites.test.mjs):
// alle Module in tests/browser/, mit Namen relativ dazu (so stehen sie in den Listen), und die Werkzeuge, die mit denselben
// Hilfen eine Seite fahren, mit Namen ab der Wurzel des Repositorys. Ohne die Werkzeuge hielte nichts fest, dass sie sich an
// die Regeln im Kopf von tests/browser/harness.mjs halten (Code-Prüfung W, K10; Schlussprüfung W, V1 und Idee 1).
// Ein neues Werkzeug, das den Browser fährt, kommt in WERKZEUGE.
import fs from 'node:fs';

const BROWSER = new URL('./browser/', import.meta.url);
const WURZEL = new URL('../', import.meta.url);
export const WERKZEUGE = ['scripts/stilvergleich.mjs', 'scripts/rundgang/', 'scripts/marke-bilder.mjs'];

const module = (ordner, vorsatz = '') => fs.readdirSync(new URL(vorsatz, ordner), {recursive: true})
  .filter(name => name.endsWith('.mjs')).sort().map(name => vorsatz + name);

// [{datei, text}] in fester Reihenfolge; `ohne` nimmt Dateien aus tests/browser/ heraus (etwa harness.mjs, das die Hilfen selbst baut).
export function browserDateien({ohne = []} = {}) {
  const lies = (datei, ordner) => ({datei, text: fs.readFileSync(new URL(datei, ordner), 'utf8')});
  return [
    ...module(BROWSER).filter(datei => !ohne.includes(datei)).map(datei => lies(datei, BROWSER)),
    ...WERKZEUGE.flatMap(pfad => (pfad.endsWith('/') ? module(WURZEL, pfad) : [pfad])).map(datei => lies(datei, WURZEL)),
  ];
}
