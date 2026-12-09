// Gegenproben zu den bekannten Engine-Fehlern (tests/browser/engine-fehler.mjs, BACKLOG 492, Bauplan Hülle W).
// Lauf: node scripts/gegenprobe.mjs engine-fehler
const E = 'tests/browser/engine-fehler.mjs';
const HINWEIS = 'Bekannte Engine-Fehler: Hinweis nur in der Engine';

export const tests = ['tests/engine-fehler.test.mjs'];

export const fehler = [
  { kennung: 'engine-hinweis-auch-behoben', name: 'Der Hinweis kommt auch in der Version, die den Fehler behebt', datei: E,
    alt: 'haupt < fehler.behobenAb', neu: 'haupt <= fehler.behobenAb', erwartet: [HINWEIS] },
  { kennung: 'engine-hinweis-ohne-text', name: 'Der Hinweis kommt bei jedem Firefox-Fehler, nicht nur beim bekannten', datei: E,
    alt: ' && text.includes(fehler.text)', neu: '', erwartet: [HINWEIS] },
  { kennung: 'engine-hinweis-jede-engine', name: 'Der Hinweis kommt in jeder Engine', datei: E,
    alt: 'fehler.engine === engine && ', neu: '', erwartet: [HINWEIS] },
];
