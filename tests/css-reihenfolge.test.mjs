import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIXTURE, arbeitsordner, cssModule, cssRegeln, festerStand, gleichstaende, importe, nachgeladeneImporte, ordnung,
  paarText, schlussTeil, spezifitaet, startPaket, wanderBericht,
} from '../scripts/css-reihenfolge.mjs';

// Statische CSS-Prüfung (scripts/css-reihenfolge.mjs): Wandert eine CSS-Datei zwischen Startpaket und nachgeladenem
// Teil, können gleich starke Regeln still ihren Sieger wechseln (PR #148: W1, V1). Der Build gleicht dieselbe
// Fixture mit Vites echter Liste ab (build/start-paket.ts).

const speicher = dateien => ({lesen: datei => dateien[datei], gibt: datei => datei in dateien, liste: () => Object.keys(dateien)});
const regeln = (css, datei = 'x.css') => cssRegeln(datei, speicher({[datei]: css}));

test('Startpaket: CSS-Reihenfolge und Pakete wie in der Fixture', () => {
  const quelle = arbeitsordner();
  const fest = festerStand();
  const jetzt = startPaket(quelle);
  const gleich = JSON.stringify(jetzt.css) === JSON.stringify(fest.css);
  const kandidaten = gleich ? [] : wanderBericht({alt: ordnung(quelle, fest.css), neu: ordnung(quelle), quelleAlt: quelle, quelleNeu: quelle});
  assert.deepEqual(jetzt.css, fest.css, [
    `Das CSS der ersten Seite hat sich verschoben (${FIXTURE}). Gleich starke Regeln können dabei still den Sieger wechseln.`,
    kandidaten.length ? `Kandidaten (ansehen lassen, z. B. vom design-pruefer):\n${kandidaten.join('\n')}` : 'Keine Regelpaare, die ihren Sieger wechseln können.',
    'Danach die Fixture neu schreiben: node scripts/css-reihenfolge.mjs --schreiben',
  ].join('\n'));
  assert.deepEqual(jetzt.pakete, fest.pakete, `Pakete der ersten Seite geändert (${FIXTURE}). Jedes Paket dort lädt vor dem ersten Bild (Budget entryJsGzipBytes in performance-budgets.json); gewollt? Dann: node scripts/css-reihenfolge.mjs --schreiben`);
});

test('Jede CSS-Datei der App lässt sich zerlegen', () => {
  const quelle = arbeitsordner();
  const dateien = [...new Set([...cssModule(quelle), ...startPaket(quelle).css])];
  assert.ok(dateien.length > 20, 'CSS-Dateien gefunden');
  for (const datei of dateien) assert.doesNotThrow(() => cssRegeln(datei, quelle), datei);
});

test('Importe: Reihenfolge, Typen und nachgeladene Teile', () => {
  const text = [
    "import type {A} from './a';",
    "import {type B, type C} from './b';",
    "import {type D, E} from './c';",
    "export {F} from './d';",
    "export * from './e';",
    "import './f.css';",
    'import {\n  G,\n  H,\n} from "./g";',
    "const I = lazy(() => import('./i'));",
    "type J = import('./j').J;",
    "const K = import('./k').then(m => m.K);",
  ].join('\n');
  assert.deepEqual(importe(text), ['./c', './d', './e', './f.css', './g']);
  assert.deepEqual(nachgeladeneImporte(text), ['./i', './k']);
});

test('Startpaket: CSS in Ausführungsreihenfolge (erst die Importe, dann das eigene)', () => {
  const quelle = speicher({
    'main.tsx': "import './a';\nimport './b';\nimport './m.css';\nimport 'react';\nimport '@scope/paket/teil';",
    'a.tsx': "import './a.css';\nimport './c';",
    'b.tsx': "import './c';\nimport './b.css';",
    'c.tsx': "import './c.css';\nconst L = lazy(() => import('./l'));",
    'l.tsx': "import './l.css';",
  });
  assert.deepEqual(startPaket(quelle, 'main.tsx').css, ['a.css', 'c.css', 'b.css', 'm.css']);
  assert.deepEqual(startPaket(quelle, 'main.tsx').pakete, ['@scope/paket', 'react']);
});

test('Ladewege: Reihenfolge nachgeladener Dateien', () => {
  const quelle = speicher({
    'main.tsx': "import './s.css';\nconst A = lazy(() => import('./a'));\nconst B = lazy(() => import('./b'));",
    'a.tsx': "import './x.css';\nconst C = lazy(() => import('./c'));",
    'b.tsx': "import './y.css';",
    'c.tsx': "import './z.css';",
    's.css': '', 'x.css': '', 'y.css': '', 'z.css': '',
  });
  const {beziehung} = ordnung(quelle, null, 'main.tsx');
  assert.equal(beziehung('s.css', 'x.css'), '<', 'Startpaket vor allem Nachgeladenen');
  assert.equal(beziehung('x.css', 'y.css'), 'offen', 'zwei Bereiche: wer zuerst geöffnet wird, steht vorn');
  assert.equal(beziehung('x.css', 'z.css'), '<', 'c lädt nur aus a heraus, x ist dann schon da');
  assert.equal(beziehung('z.css', 'x.css'), '>');
  assert.equal(beziehung('y.css', 'z.css'), 'offen');
  assert.equal(beziehung('x.css', 'nie.css'), null);
});

test('Fester Fall W1: Schaubild-Nachweis verliert, wenn science-diagram.css ins Startpaket wandert', () => {
  const css = {
    'g.css': '.discovery-pair .topic-illustration figcaption{font-size:16px;padding:0}',
    'w.css': '.science-explanation-diagram:not(.compact) figcaption{font-size:14px;padding:8px}',
  };
  const zeichnung = "export const W = ({c}) => <figure className={'topic-illustration science-explanation-diagram'+(c?' compact':'')}/>;";
  const alt = speicher({...css, 'main.tsx': "import './g.css';\nconst W = lazy(() => import('./w'));", 'w.tsx': `import './w.css';\n${zeichnung}`});
  const neu = speicher({...css, 'main.tsx': "import './w';\nimport './g.css';", 'w.tsx': `import './w.css';\n${zeichnung}`});
  const bericht = wanderBericht({alt: ordnung(alt, null, 'main.tsx'), neu: ordnung(neu, null, 'main.tsx'), quelleAlt: alt, quelleNeu: neu});
  assert.equal(bericht[0], 'g.css < w.css wird >:');
  assert.match(bericht[1], /g\.css:1 «\.discovery-pair \.topic-illustration figcaption» gegen w\.css:1 .*\[0,2,1\]: font-size, padding$/);
  // Ohne gemeinsamen className der beiden Klassen kein Fall.
  const getrennt = speicher({...css, 'main.tsx': "import './w';\nimport './g.css';", 'w.tsx': "import './w.css';\nexport const W = () => <><figure className='topic-illustration'/><figure className='science-explanation-diagram'/></>;"});
  assert.deepEqual(wanderBericht({alt: ordnung(alt, null, 'main.tsx'), neu: ordnung(getrennt, null, 'main.tsx'), quelleAlt: alt, quelleNeu: getrennt}), []);
});

test('Fester Fall V1: nummerierte Legende (gemeinsame Klasse im Schluss-Teil)', () => {
  const a = regeln('.topic-illustration .topic-diagram-label{text-align:center;padding:0 4px}', 'a.css');
  const b = regeln('.science-keyed-labels .topic-diagram-label{text-align:left;padding:4px 8px}', 'b.css');
  assert.deepEqual(gleichstaende(a, b, () => false).map(paarText), ['a.css:1 «.topic-illustration .topic-diagram-label» gegen b.css:1 «.science-keyed-labels .topic-diagram-label» [0,2,0]: text-align, padding']);
});

test('Gegenfälle: kein Gleichstand', () => {
  const kein = (x, y, zusammen = () => true) => assert.deepEqual(gleichstaende(regeln(x, 'a.css'), regeln(y, 'b.css'), zusammen).map(paarText), [], `${x} gegen ${y}`);
  kein('.d:not(.compact) figcaption{font-size:14px}', '.d.compact figcaption{font-size:12px}');
  kein('@media (min-width:600px){.x p{color:red}}', '.x p{color:blue}');
  kein('@layer basis{.x p{color:red}}', '.x p{color:blue}');
  kein('.x p{color:red!important}', '.x p{color:blue}');
  kein('.x p{color:red}', '.x .y p{color:blue}');
  kein('.x p{color:red}', '.x p{color:red}');
  kein('.x p::before{color:red}', '.x p{color:blue}');
  kein('.x h4{font-size:20px}', '.y h4{font-size:18px}', () => false);
  kein('.l .x h4{font-size:20px}', '.l .y h4{font-size:18px}', (x, y) => x === 'l' || y === 'l');
});

test('Gleichstände: gleiche Rahmen, Kurzformen, Wichtigkeit', () => {
  const paare = (x, y, zusammen = () => true) => gleichstaende(regeln(x, 'a.css'), regeln(y, 'b.css'), zusammen).map(paar => paar.felder.join(', '));
  assert.deepEqual(paare('@media (min-width: 600px){.x p{color:red}}', '@media (min-width:600px){.x p{color:blue}}'), ['color']);
  assert.deepEqual(paare('.x p{margin:0}', '.x p{margin-top:4px}'), ['margin/margin-top']);
  assert.deepEqual(paare('.x p{color:red!important}', '.x p{color:blue !important}'), ['color']);
  assert.deepEqual(paare('.x h4{font-size:20px}', '.y h4{font-size:18px}', (x, y) => x === 'x' && y === 'y'), ['font-size']);
  assert.deepEqual(paare('.x p{color:red}', '[data-x] p{color:blue}', () => false), ['color'], 'Attribut statt Klasse: bleibt, die Klassenprüfung sieht nur Klassen');
});

test('Spezifität nach Selectors Level 4', () => {
  const faelle = {
    '.a .b': [0, 2, 0], '#i': [1, 0, 0], 'a:hover::before': [0, 1, 2], ':is(.a, #b) p': [1, 0, 1], ':where(.a) p': [0, 0, 1],
    '.a:not(.b, .c .d)': [0, 3, 0], 'li:nth-child(2 of .x)': [0, 2, 1], 'p:first-line': [0, 0, 2], '[data-x="a b"] h4': [0, 1, 1],
    '.w :is(.p,.s) .small-note': [0, 3, 0], '.guide-dialog>.primary-button': [0, 2, 0],
  };
  for (const [selektor, wert] of Object.entries(faelle)) assert.deepEqual(spezifitaet(selektor), wert, selektor);
});

test('Schluss-Teil: Element, Klassen, Pseudoelement', () => {
  assert.deepEqual(schlussTeil('.a > .b.c::before'), {element: '', klassen: ['b', 'c'], pseudo: 'before'});
  assert.deepEqual(schlussTeil('.x figcaption'), {element: 'figcaption', klassen: [], pseudo: ''});
  assert.deepEqual(schlussTeil('.x :is(.y, .z) p:hover'), {element: 'p', klassen: [], pseudo: ''});
  assert.deepEqual(schlussTeil('.x+li.y:first-letter'), {element: 'li', klassen: ['y'], pseudo: 'first-letter'});
});

test('Zerlegen: Rahmen, @import, Fehler bei Unbekanntem', () => {
  const quelle = speicher({
    'a.css': '/* .kommentar{color:red} */\n@import "./b.css";\n@media (min-width:600px){\n  .x{color:red}\n}\n@keyframes k{from{opacity:0}}\n.y,.z{margin:0}',
    'b.css': '@layer basis{.b{padding:0}}',
  });
  assert.deepEqual(cssRegeln('a.css', quelle).map(regel => [regel.datei, regel.zeile, regel.selektor, regel.rahmen.join(' ')]), [
    ['b.css', 1, '.b', '@layer basis'], ['a.css', 4, '.x', '@media(min-width:600px)'], ['a.css', 7, '.y', ''], ['a.css', 7, '.z', ''],
  ]);
  assert.throws(() => regeln('.a{color:red;&:hover{color:blue}}'), /verschachteltes CSS/);
  assert.throws(() => cssRegeln('c.css', speicher({'c.css': '@import "./d.css" layer(x);', 'd.css': ''})), /@import mit Ebene oder Bedingung/);
  assert.throws(() => cssRegeln('e.css', speicher({'e.css': '@import "./e.css";'})), /@import im Kreis/);
});
