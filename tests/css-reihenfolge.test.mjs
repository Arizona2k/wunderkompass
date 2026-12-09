import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  FIXTURE, NACHGELADEN_FIXTURE, arbeitsordner, codeDateien, cssModule, cssRegeln, festeNachgeladen, festerStand, gitStand, gleichstaende, importe,
  klassenGruppen, nachgeladenPaare, nachgeladeneImporte, ordnung, paarSchluessel, paarText, regelBestand, schlussTeil,
  siegerText, siegerVergleich, spezifitaet, startPaket, streitIn, teileAbgleich, wanderBericht,
} from '../scripts/css-reihenfolge.mjs';
import {nachgeladenCss, startCss, startPaket as startPaketPlugin} from '../build/start-paket.ts';

// Statische CSS-Prüfung (scripts/css-reihenfolge.mjs): Wandert eine CSS-Datei zwischen Startpaket und nachgeladenem
// Teil, können gleich starke Regeln still ihren Sieger wechseln (PR #148: W1, V1). Der Build gleicht dieselbe
// Fixture mit Vites echter Liste ab (build/start-paket.ts).

const speicher = dateien => ({lesen: datei => dateien[datei], gibt: datei => datei in dateien, liste: () => Object.keys(dateien)});
const regeln = (css, datei = 'x.css') => cssRegeln(datei, speicher({[datei]: css}));

test('Dateiliste ohne Git: dieselben Dateien wie aus Git (der Build ruft sie auf, Code-Prüfung W, V1)', () => {
  const ohneGit = codeDateien(undefined, {git: false});
  // Die Reihenfolge, in der das Dateisystem Einträge liefert, ist nicht festgelegt (ext4: nach Prüfsumme der Namen).
  assert.deepEqual(ohneGit, [...ohneGit].sort(), 'ohne Git sortiert wie git ls-files');
  assert.deepEqual(ohneGit, codeDateien(), [
    'Ohne Git (etwa in einem Build ohne .git) sähe der Abgleich im Build andere Dateien als mit Git.',
    'Meist liegt eine von Git ignorierte Datei in app/, components/, lib/ oder migration/: dort entfernen oder hier mitdenken.',
  ].join('\n'));
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), 'wk-code-'));
  try {
    // Ordner vor gleichnamiger Datei angelegt: Wer nur je Ordner nach Namen ginge, käme durcheinander („a/“ vor „a-b“).
    for (const datei of ['app/a/x.css', 'app/a-b.tsx', 'lib/m-n/y.ts', 'lib/m.ts', 'andere/z.ts']) {
      fs.mkdirSync(path.dirname(path.join(ordner, datei)), {recursive: true});
      fs.writeFileSync(path.join(ordner, datei), '');
    }
    assert.deepEqual(codeDateien(ordner), ['app/a-b.tsx', 'app/a/x.css', 'lib/m-n/y.ts', 'lib/m.ts'], 'ohne .git: Code-Ordner durchsuchen, sortiert');
  } finally {
    fs.rmSync(ordner, {recursive: true, force: true});
  }
});

// Ohne -z setzt Git Namen mit Umlaut in Anführungszeichen mit Oktalfolgen ("app/gr\303\266\303\237e.css"), und der Weg mit
// Git ließe sie still fallen; neue Dateien hängt git ls-files hinter die bekannten (Schlussprüfung W, B2).
test('Dateiliste mit Git: Namen mit Umlaut und neue Dateien wie ohne Git, sortiert', () => {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), 'wk-git-'));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=Probe', '-c', 'user.email=probe@example.org', '-c', 'commit.gpgsign=false', ...args], {cwd: ordner, stdio: 'ignore'});
  const anlegen = datei => {
    fs.mkdirSync(path.dirname(path.join(ordner, datei)), {recursive: true});
    fs.writeFileSync(path.join(ordner, datei), '');
  };
  try {
    for (const datei of ['app/b.tsx', 'app/größe.css', 'lib/zeit.ts']) anlegen(datei);
    git('init', '-q');
    git('add', '.');
    git('commit', '-q', '-m', 'Probe');
    for (const datei of ['app/a.ts', 'app/neu-ü.ts']) anlegen(datei);
    const alle = ['app/a.ts', 'app/b.tsx', 'app/größe.css', 'app/neu-ü.ts', 'lib/zeit.ts'];
    assert.deepEqual(codeDateien(ordner), alle, 'mit Git: alle Namen, auch mit Umlaut, und neue Dateien an ihrem Platz');
    assert.deepEqual(codeDateien(ordner, {git: false}), alle);
    assert.deepEqual(gitStand('HEAD', ordner).liste(), ['app/b.tsx', 'app/größe.css', 'lib/zeit.ts'], 'ein Git-Stand liest Namen mit Umlaut');
  } finally {
    fs.rmSync(ordner, {recursive: true, force: true});
  }
});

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

test('Build: Vites Liste wie im Plugin (erst die Chunks der Importe, dann das eigene CSS)', () => {
  const chunk = (imports, moduleIds) => ({type: 'chunk', imports, moduleIds});
  const bundle = {
    'index.js': chunk(['geteilt.js', 'react.js'], ['/r/migration/main.tsx', '/r/app/globals.css', '/r/app/eigen.css']),
    'geteilt.js': chunk(['react.js'], ['/r/app/teil.css', '\0vite/preload-helper.js', '/r/node_modules/paket/stil.css', '/r/app/globals.css']),
    'react.js': chunk([], ['/r/node_modules/react/index.js']),
    'stil.css': {type: 'asset'},
  };
  assert.deepEqual(startCss(bundle, 'index.js', '/r'), ['app/teil.css', 'app/globals.css', 'app/eigen.css']);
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
  assert.equal(beziehung('x.css', 's.css'), '>', 'Nachgeladenes hinter dem Startpaket');
});

test('Ladewege: Kette, schon Geladenes, Lader im Startpaket', () => {
  const quelle = speicher({
    'main.tsx': "import './s.css';\nimport './geteilt';\nconst B = lazy(() => import('./b'));\nconst Y = lazy(() => import('./y'));",
    'geteilt.tsx': "const C = lazy(() => import('./c'));",
    'b.tsx': "import './p.css';\nimport './q.css';\nimport './geteilt';\nconst Z = lazy(() => import('./z'));\nconst D = lazy(() => import('./d'));\nconst E = lazy(() => import('./e'));",
    'y.tsx': "import './y.css';\nconst Z = lazy(() => import('./z'));",
    'z.tsx': "import './z.css';\nconst A = lazy(() => import('./a'));",
    'a.tsx': "import './a.css';",
    'c.tsx': "import './c.css';",
    'd.tsx': "import './d.css';\nimport './q.css';\nimport './p.css';\nimport './k';",
    'e.tsx': "import './k';",
    'k.tsx': "import './k.css';",
  });
  const {beziehung} = ordnung(quelle, null, 'main.tsx');
  assert.equal(beziehung('p.css', 'q.css'), '<', 'Reihenfolge im Teil');
  assert.equal(beziehung('q.css', 'p.css'), '>', 'd lädt beide noch einmal, sie stehen schon (nur aus b heraus)');
  assert.equal(beziehung('p.css', 'd.css'), '<', 'schon geladenes CSS bleibt vorn, auch wenn d es nach d.css importiert');
  assert.equal(beziehung('d.css', 'p.css'), '>');
  assert.equal(beziehung('p.css', 'k.css'), '<', 'in d stehen p und k in Nachbar-Chunks, p ist aber schon aus b geladen');
  assert.equal(beziehung('p.css', 'a.css'), 'offen', 'a lädt aus z, z aus b oder y: braucht mehr als eine Runde');
  assert.equal(beziehung('p.css', 'c.css'), 'offen', 'geteilt steht im Startpaket: c lädt auch ohne b');
  assert.equal(beziehung('a.css', 's.css'), '>');
});

// t teilt g1 mit u und g2 mit w (lädt nur aus t heraus), alle drei teilen h: Vite legt g1, g2 und h je in einen
// eigenen Chunk (W.2).
const GETEILT = {
  'main.tsx': "import './s.css';\nconst T = lazy(() => import('./t'));\nconst U = lazy(() => import('./u'));",
  't.tsx': "import './t.css';\nimport './g1';\nimport './g2';\nconst W = lazy(() => import('./w'));",
  'u.tsx': "import './g1';",
  'w.tsx': "import './g2';",
  'g1.tsx': "import './h';\nimport './g1.css';\nimport './g1b.css';",
  'g2.tsx': "import './h';\nimport './g2.css';",
  'h.tsx': "import './h.css';",
};

test('Ladewege: geteilte Chunks wie Vite (erst das geteilte CSS, Nachbarn offen)', () => {
  const {teile, beziehung} = ordnung(speicher(GETEILT), null, 'main.tsx');
  const t = teile.find(teil => teil.wurzel === 't.tsx');
  assert.deepEqual(t.css, ['h.css', 'g1.css', 'g1b.css', 'g2.css', 't.css'], 'geteilte Chunks vor dem eigenen CSS, obwohl t.css im Code zuerst steht');
  assert.equal(t.reihe('g1.css', 't.css'), '<');
  assert.equal(t.reihe('t.css', 'g2.css'), '>');
  assert.equal(t.reihe('h.css', 't.css'), '<', 'auch über zwei Chunks hinweg');
  assert.equal(t.reihe('h.css', 'g2.css'), '<', 'der Chunk von g2 importiert den von h');
  assert.equal(t.reihe('g1.css', 'g1b.css'), '<', 'in einem Chunk in Ausführungsreihenfolge');
  assert.equal(t.reihe('g1b.css', 'g1.css'), '>');
  assert.equal(t.reihe('g1.css', 'g2.css'), 'offen', 'zwei Nachbar-Chunks: Rolldown wählt die Reihenfolge');
  assert.equal(beziehung('g1.css', 't.css'), '<', 'aus t geteilt vorn, aus u schon vor t geladen');
  assert.equal(beziehung('h.css', 'g2.css'), '<');
  assert.equal(beziehung('g1.css', 'g2.css'), 'offen', 'beide lädt nur t, und dort ordnet Rolldown die Nachbarn');
});

test('Abgleich mit dem Build: Modell gegen Vites Listen', () => {
  const modell = ordnung(speicher(GETEILT), null, 'main.tsx');
  const vite = new Map(modell.teile.map(teil => [teil.wurzel, [...teil.css]]));
  assert.deepEqual(teileAbgleich(modell, vite), []);
  vite.set('t.tsx', ['h.css', 'g2.css', 'g1.css', 'g1b.css', 't.css']);
  assert.deepEqual(teileAbgleich(modell, vite), [], 'offene Nachbarn darf Vite so oder so setzen');
  vite.set('t.tsx', ['h.css', 'g1.css', 'g1b.css', 't.css', 'g2.css']);
  assert.deepEqual(teileAbgleich(modell, vite), ['t.tsx: Vite setzt t.css vor g2.css, das Modell umgekehrt']);
  vite.set('t.tsx', ['h.css', 'g1.css', 'g1b.css', 'g2.css', 'neu.css']);
  assert.deepEqual(teileAbgleich(modell, vite), ['t.tsx: nur bei Vite neu.css', 't.tsx: nur im Modell t.css']);
  vite.delete('t.tsx');
  vite.set('fremd.tsx', ['f.css']);
  vite.set('leer.tsx', []);
  assert.deepEqual(teileAbgleich(modell, vite), [
    'fremd.tsx: Vite lädt den Teil nach, das Modell kennt ihn nicht (f.css)',
    't.tsx: Das Modell lädt den Teil nach, Vite nicht (h.css, g1.css, g1b.css, g2.css, t.css)',
  ]);
});

test('Build: nachgeladene Teile wie im Plugin (geteilte Chunks vorn, ohne Startpaket und Pakete)', () => {
  const chunk = (imports, moduleIds, mehr = {}) => ({type: 'chunk', imports, moduleIds, ...mehr});
  const bundle = {
    'index.js': chunk(['react.js'], ['/r/migration/main.tsx', '/r/app/globals.css'], {isEntry: true}),
    'teil.js': chunk(['geteilt.js', 'index.js'], ['/r/app/teil.tsx', '/r/app/teil.css'], {isDynamicEntry: true, facadeModuleId: '/r/app/teil.tsx'}),
    'geteilt.js': chunk(['index.js'], ['/r/app/geteilt.css', '/r/app/globals.css']),
    'paket.js': chunk([], ['/r/node_modules/x/index.js'], {isDynamicEntry: true, facadeModuleId: '/r/node_modules/x/index.js'}),
    'react.js': chunk([], ['/r/node_modules/react/index.js']),
  };
  assert.deepEqual([...nachgeladenCss(bundle, '/r', ['app/globals.css'])], [['app/teil.tsx', ['app/geteilt.css', 'app/teil.css']]]);
});

// Der Build ruft beide Abgleiche selbst auf (generateBundle). Ein Schein-Bundle aus dem Modell der App muss durchgehen,
// eines mit einem fehlenden Teil muss anhalten; sonst bliebe der Abgleich unbemerkt weg (Code-Prüfung W, K3).
test('Build-Plugin: hält bei einer Abweichung der nachgeladenen Teile an, geht mit dem Modell durch', () => {
  const wurzel = process.cwd(), modell = ordnung(arbeitsordner());
  const chunk = (moduleIds, mehr = {}) => ({type: 'chunk', imports: [], moduleIds: moduleIds.map(datei => `${wurzel}/${datei}`), ...mehr});
  const bundle = {'index.js': chunk(festerStand().css, {isEntry: true, fileName: 'index.js'})};
  for (const teil of modell.teile) if (teil.css.length) {
    bundle[`${teil.wurzel}.js`] = chunk([teil.wurzel, ...teil.css], {imports: ['index.js'], isDynamicEntry: true, facadeModuleId: `${wurzel}/${teil.wurzel}`});
  }
  const bauen = teile => {
    const fehler = [];
    startPaketPlugin().generateBundle.call({environment: {name: 'client'}, error: text => { fehler.push(text); throw new Error(text); }}, {}, teile);
    return fehler;
  };
  assert.deepEqual(bauen(bundle), [], 'Schein-Bundle genau nach dem Modell');
  const ohne = Object.keys(bundle).find(datei => datei !== 'index.js');
  assert.ok(ohne, 'das Modell kennt nachgeladene Teile mit CSS');
  const {[ohne]: _, ...weniger} = bundle;
  assert.throws(() => bauen(weniger), /Nachgeladene Teile: Vite setzt das CSS anders/);
});

// Der Test vergleicht mit dem Ist-Stand, nicht mit der Fassung von test-live (die CI holt keine Basis). Ein neues Paar, das
// jemand still in die Liste schreibt, bleibt darum grün: Für Prüfer darf ein Diff der Liste nur kürzer werden (Code-Prüfung W, K9).
test('Nachgeladen: Paare, deren Sieger vom Klickweg abhängt, werden nur weniger', () => {
  const jetzt = [...new Set(nachgeladenPaare().map(paarSchluessel))];
  const fest = festeNachgeladen();
  assert.deepEqual(jetzt.filter(schluessel => !fest.includes(schluessel)), [], [
    'Neue Regelpaare, deren Sieger davon abhängt, welchen Bereich das Kind zuerst öffnet („Alle Wege prüfen“).',
    `Beheben (eigene Klasse, mehr Spezifität, gemeinsame Datei); ${NACHGELADEN_FIXTURE} verlängert nur, wer es im PR begründet.`,
    'Mit Zeilen: node scripts/css-reihenfolge.mjs --nachgeladen',
  ].join('\n'));
  assert.deepEqual(fest.filter(schluessel => !jetzt.includes(schluessel)), [], `Paar behoben: node scripts/css-reihenfolge.mjs --nachgeladen --schreiben streicht es aus ${NACHGELADEN_FIXTURE}`);
  assert.deepEqual(fest, [...new Set(fest)].sort(), 'sortiert, ohne Doppelte');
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
  // Weg des Unit-Tests und des Skripts ohne --alt: jetziger Code plus alte Fixture; den alten Teil `w` gibt es dort
  // nicht mehr (Code-Prüfung PR #150, B1).
  const fixture = startPaket(alt, 'main.tsx').css;
  assert.deepEqual(fixture, ['g.css']);
  assert.equal(wanderBericht({alt: ordnung(neu, fixture, 'main.tsx'), neu: ordnung(neu, null, 'main.tsx'), quelleAlt: neu, quelleNeu: neu})[0], 'g.css < w.css wird >:');
  // Ohne gemeinsamen className der beiden Klassen kein Fall.
  const getrennt = speicher({...css, 'main.tsx': "import './w';\nimport './g.css';", 'w.tsx': "import './w.css';\nexport const W = () => <><figure className='topic-illustration'/><figure className='science-explanation-diagram'/></>;"});
  assert.deepEqual(wanderBericht({alt: ordnung(alt, null, 'main.tsx'), neu: ordnung(getrennt, null, 'main.tsx'), quelleAlt: alt, quelleNeu: getrennt}), []);
});

test('Echter Fall: Lernreisen fest statt nachgeladen, Weg des Unit-Tests', () => {
  const echt = arbeitsordner();
  const zeile = 'const LearningJourneys=lazy(()=>import("./learning-journeys"));';
  const text = echt.lesen('app/earth-explorer.tsx');
  assert.ok(text.includes(zeile), `Fall nicht mehr da: app/earth-explorer.tsx ohne ${zeile}. Einen anderen Teil nehmen, dessen CSS nur ein Teil nachlädt.`);
  const quelle = {...echt, lesen: datei => datei === 'app/earth-explorer.tsx' ? `import LearningJourneys from "./learning-journeys";\n${text.replace(zeile, '')}` : echt.lesen(datei)};
  const bericht = wanderBericht({alt: ordnung(quelle, festerStand().css), neu: ordnung(quelle), quelleAlt: quelle, quelleNeu: quelle});
  assert.ok(bericht.includes('app/globals.css < app/journeys.css wird >:'), bericht.join('\n'));
  assert.ok(bericht.some(paar => /«\.journey-meta» gegen app\/journeys\.css:\d+ «\.journey-meta» \[0,1,0\]: gap$/.test(paar)), bericht.join('\n'));
  assert.ok(bericht.some(paar => /«\.journey-meta» gegen app\/journeys\.css:\d+ «\.journey-meta» \[0,1,0 in @media\(max-width:560px\) gegen ohne Rahmen\]: gap$/.test(paar)), 'Handybreite: @media gegen ohne Rahmen');
});

// Gegenprobe der Probe (Code-Nachprüfung PR #150, W1 und Idee 1): Der Unit-Test baut den alten Stand aus der Fixture
// nach. Werden ein, zwei oder alle sieben Bereiche von app/earth-explorer.tsx zugleich fest geladen, muss jede
// Beziehung, die sich gegen den echten alten Graph ändert, auch auf dem Weg des Tests als geändert gelten.
test('Echter Fall: mehrere Bereiche zugleich fest, Weg des Tests gegen den echten alten Graph', () => {
  const echt = arbeitsordner();
  const text = echt.lesen('app/earth-explorer.tsx');
  const bereiche = ['LearningJourneys', 'KnowledgeBook', 'WorldView', 'WorldGames', 'ResearchLabs', 'AdvancedGames', 'LearningGames'];
  const echtAlt = ordnung(echt), fest = festerStand().css;
  const dateien = [...cssModule(echt)].sort();
  for (const anzahl of [1, 2, bereiche.length]) {
    let neuText = text;
    for (const name of bereiche.slice(0, anzahl)) {
      const zeile = neuText.match(new RegExp(`const ${name}=lazy\\(\\(\\)=>import\\("([^"]+)"\\)\\);`));
      assert.ok(zeile, `Fall nicht mehr da: ${name} in app/earth-explorer.tsx ist kein lazy(() => import("…")) mehr. Einen anderen Bereich nehmen.`);
      neuText = `import ${name} from "${zeile[1]}";\n${neuText.replace(zeile[0], '')}`;
    }
    const quelle = {...echt, lesen: datei => datei === 'app/earth-explorer.tsx' ? neuText : echt.lesen(datei)};
    const testweg = ordnung(quelle, fest), neu = ordnung(quelle);
    const verdeckt = [];
    for (let i = 0; i < dateien.length; i++) for (let j = i + 1; j < dateien.length; j++) {
      const [x, y] = [dateien[i], dateien[j]];
      const vorher = echtAlt.beziehung(x, y), nachher = neu.beziehung(x, y), weg = testweg.beziehung(x, y);
      if (vorher !== null && nachher !== null && vorher !== nachher && (weg === nachher || weg === null)) verdeckt.push(`${x} ${vorher} ${y} wird ${nachher}, im Test ${weg}`);
    }
    assert.deepEqual(verdeckt, [], `${anzahl} Bereiche zugleich fest`);
  }
});

test('Fester Fall V1: nummerierte Legende (gemeinsame Klasse im Schluss-Teil)', () => {
  const a = regeln('.topic-illustration .topic-diagram-label{text-align:center;padding:0 4px}', 'a.css');
  const b = regeln('.science-keyed-labels .topic-diagram-label{text-align:left;padding:4px 8px}', 'b.css');
  assert.deepEqual(gleichstaende(a, b, () => false).map(paarText), ['a.css:1 «.topic-illustration .topic-diagram-label» gegen b.css:1 «.science-keyed-labels .topic-diagram-label» [0,2,0]: text-align, padding']);
});

// Zwei verschiedene Klassen am selben Element teilen keinen Schlüssel (Schlussprüfung PR #150, V1).
test('Fester Fall: zwei Klassen am selben Element', () => {
  const a = regeln('.help-dialog{max-height:88dvh}', 'a.css'), b = regeln('.guide-dialog{max-height:calc(100dvh - 24px)}', 'b.css');
  assert.deepEqual(gleichstaende(a, b, (x, y) => x === 'help-dialog' && y === 'guide-dialog').map(paarText), ['a.css:1 «.help-dialog» gegen b.css:1 «.guide-dialog» [0,1,0]: max-height']);
  assert.deepEqual(gleichstaende(a, b, () => false), [], 'nie zusammen in einem className');
  assert.deepEqual(gleichstaende(regeln('div.a{color:red}', 'a.css'), regeln('span.b{color:blue}', 'b.css')), [], 'verschiedene Elemente');
  // Nachprüfung der Schlussprüfung PR #150, N2: Element nur auf einer Seite; nur die Vorfahren stehen zusammen.
  assert.equal(gleichstaende(regeln('button.a{color:red}', 'a.css'), regeln('div .b{color:blue}', 'b.css')).length, 1, 'Element nur auf einer Seite');
  assert.equal(gleichstaende(regeln('div .a{color:red}', 'a.css'), regeln('button.b{color:blue}', 'b.css')).length, 1, 'Element nur auf der anderen Seite (vierte Code-Runde)');
  const nurVorfahren = (x, y) => [x, y].sort().join() === 'x,y';
  assert.deepEqual(gleichstaende(regeln('.x .a{color:red}', 'a.css'), regeln('.y .b{color:blue}', 'b.css'), nurVorfahren), [], 'nur die Vorfahren stehen zusammen');
  // Echter Fall: Die Hilfe trägt `help-dialog guide-dialog` (app/earth-explorer.tsx).
  const echt = arbeitsordner();
  assert.ok(echt.lesen('app/earth-explorer.tsx').includes('help-dialog guide-dialog'), 'Fall nicht mehr da: app/earth-explorer.tsx ohne className „help-dialog guide-dialog“. Zwei andere Klassen nehmen, die zusammen an einem Element stehen.');
  const paare = gleichstaende(cssRegeln('app/globals.css', echt), cssRegeln('app/guide-dialog.css', echt), klassenGruppen(echt)).map(paarText);
  assert.ok(paare.some(paar => /«\.help-dialog» gegen app\/guide-dialog\.css:\d+ «\.guide-dialog» \[0,1,0\]: .*max-height/.test(paar)), paare.join('\n'));
});

// Eine Datei, die nur ein Stand lädt, hat keine Beziehung; der Bericht nennt sie (Schlussprüfung PR #150, V2).
test('Wanderbericht: neue oder entfallene Datei', () => {
  const css = {'g.css': '.x p{color:blue}', 'k.css': '.x p{color:red}'};
  const alt = speicher({...css, 'main.tsx': "import './g.css';"});
  const neu = speicher({...css, 'main.tsx': "import './k.css';\nimport './g.css';"});
  assert.deepEqual(wanderBericht({alt: ordnung(alt, null, 'main.tsx'), neu: ordnung(neu, null, 'main.tsx'), quelleAlt: alt, quelleNeu: neu}), ['Nicht verglichen, nur neu geladen (Regeln von Hand ansehen): k.css']);
  assert.deepEqual(wanderBericht({alt: ordnung(neu, null, 'main.tsx'), neu: ordnung(alt, null, 'main.tsx'), quelleAlt: neu, quelleNeu: alt}), ['Nicht verglichen, nur alt geladen (Regeln von Hand ansehen): k.css']);
  // Weg des Unit-Tests: Die Fixture nennt k.css, kein Code importiert sie mehr (zweite Code-Nachprüfung PR #150, 2).
  assert.deepEqual(wanderBericht({alt: ordnung(alt, ['k.css', 'g.css'], 'main.tsx'), neu: ordnung(alt, null, 'main.tsx'), quelleAlt: alt, quelleNeu: alt}), ['Nicht verglichen, nur alt geladen (Regeln von Hand ansehen): k.css']);
});

test('Gegenfälle: kein Gleichstand', () => {
  const kein = (x, y, zusammen = () => true) => assert.deepEqual(gleichstaende(regeln(x, 'a.css'), regeln(y, 'b.css'), zusammen).map(paarText), [], `${x} gegen ${y}`);
  kein('.d:not(.compact) figcaption{font-size:14px}', '.d.compact figcaption{font-size:12px}');
  kein('@media (max-width:560px){.x p{color:red}}', '@media (min-width:561px){.x p{color:blue}}');
  kein('@media (max-width:767.98px){.x p{color:red}}', '@media screen and (min-width:768px){.x p{color:blue}}');
  kein('@layer basis{.x p{color:red}}', '.x p{color:blue}');
  kein('.x p{color:red!important}', '.x p{color:blue}');
  kein('.x p{color:red}', '.x .y p{color:blue}');
  kein('.x p{color:red}', '.x p{color:red}');
  kein('.x p::before{color:red}', '.x p{color:blue}');
  kein('.x p::before{color:red}', '.x div p{color:blue}');
  kein('.d.compact figcaption{font-size:12px}', '.d:not(.compact) figcaption{font-size:14px}');
  kein('.x h4{font-size:20px}', '.y h4{font-size:18px}', () => false);
  kein('.l .x h4{font-size:20px}', '.l .y h4{font-size:18px}', (x, y) => x === 'l' || y === 'l');
});

test('Gleichstände: Rahmen, Kurzformen, Wichtigkeit', () => {
  const paare = (x, y, zusammen = () => true) => gleichstaende(regeln(x, 'a.css'), regeln(y, 'b.css'), zusammen).map(paar => paar.felder.join(', '));
  assert.deepEqual(paare('@media (min-width: 600px){.x p{color:red}}', '@media (min-width:600px){.x p{color:blue}}'), ['color']);
  // Bedingungen geben keine Spezifität: Gelten beide, entscheidet die Reihenfolge (Code-Prüfung PR #150, B2).
  assert.deepEqual(gleichstaende(regeln('@media (min-width:600px){.x p{color:red}}', 'a.css'), regeln('.x p{color:blue}', 'b.css')).map(paarText), ['a.css:1 «.x p» gegen b.css:1 «.x p» [0,1,1 in @media(min-width:600px) gegen ohne Rahmen]: color']);
  assert.deepEqual(paare('@media screen and (min-width:600px){.x p{color:red}}', '@media (min-width:600px){.x p{color:blue}}'), ['color']);
  assert.deepEqual(paare('@media (max-width:900px){.x p{color:red}}', '@media (min-width:600px){.x p{color:blue}}'), ['color'], 'Breiten überlappen');
  // Wörtlich gelesen schlössen sich diese Breiten aus, richtig überlappen sie (Code-Nachprüfung PR #150, K2 und K4).
  assert.deepEqual(paare('@media not all and (min-width:600px){.x p{color:red}}', '@media (max-width:500px){.x p{color:blue}}'), ['color'], 'not: schränkt nicht ein');
  assert.deepEqual(paare('@media NOT all and (min-width:600px){.x p{color:red}}', '@media (max-width:500px){.x p{color:blue}}'), ['color'], 'NOT: Großschreibung gilt auch (Schlussprüfung, K1)');
  assert.deepEqual(paare('@media (max-width:400px), (min-width:900px){.x p{color:red}}', '@media (min-width:1000px){.x p{color:blue}}'), ['color'], 'Komma: schränkt nicht ein');
  assert.deepEqual(paare('@media (max-width:400px) or (min-width:900px){.x p{color:red}}', '@media (min-width:1000px){.x p{color:blue}}'), ['color'], 'or: schränkt nicht ein (Schlussprüfung, K2)');
  assert.deepEqual(paare('@media (max-width:35em){.x p{color:red}}', '@media (min-width:561px){.x p{color:blue}}'), ['color'], 'em hängt an der Grundschrift: schränkt nicht ein');
  // Echter Fall (kern.css gegen karte.css): Der Schluss-Teil verlor hinter einer Klammer seine Klasse (W2).
  assert.deepEqual(paare('@media (hover:hover){.speech-button:not(:disabled):hover{color:red}}', '.w .r .speech-button{color:blue}'), ['color'], 'Klasse vor :not(…):hover');
  assert.deepEqual(paare('@supports (display:grid){.x p{color:red}}', '@container (min-width:400px){.x p{color:blue}}'), ['color']);
  assert.deepEqual(paare('.x p{margin:0}', '.x p{margin-top:4px}'), ['margin/margin-top']);
  assert.deepEqual(paare('.x p{border-color:red}', '.x p{border-top-color:blue}'), ['border-color/border-top-color']);
  assert.deepEqual(paare('.x p{border-top:1px solid red}', '.x p{border-top-width:2px}'), ['border-top/border-top-width']);
  assert.deepEqual(paare('.x p{padding-inline:4px}', '.x p{padding-left:8px}'), ['padding-inline/padding-left']);
  assert.deepEqual(paare('.x p{color:red!important}', '.x p{color:blue !important}'), ['color']);
  assert.deepEqual(paare('.x h4{font-size:20px}', '.y h4{font-size:18px}', (x, y) => x === 'x' && y === 'y'), ['font-size']);
  assert.deepEqual(paare('.x p{color:red}', '[data-x] p{color:blue}', () => false), ['color'], 'Attribut statt Klasse: bleibt, die Klassenprüfung sieht nur Klassen');
});

test('Klassengruppen: zusammengesetzte className', () => {
  const zusammen = klassenGruppen(speicher({'a.tsx': [
    '<b className="a1 a2"/>',
    "<b className={'b1'+(x?' b2':'')}/>",
    "<b className={`c1 ${y ? 'c2' : ''} c3`}/>",
    "<b className={cn('d1', z && 'd2', {e: 1})}/>",
    "<b className='f1'/><b className='f2'/>",
    "<b className={cn('g1', {g2: x}, 'g3')}/>",
  ].join('\n')}));
  for (const [x, y] of [['a1', 'a2'], ['b1', 'b2'], ['c1', 'c2'], ['c1', 'c3'], ['c2', 'c3'], ['d1', 'd2'], ['g1', 'g3']]) assert.ok(zusammen(x, y), `${x} mit ${y}`);
  assert.equal(zusammen('f1', 'f2'), false);
  assert.equal(zusammen('b2', 'c1'), false, 'der Ausdruck endet an seiner schließenden Klammer');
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
  // Klammern dürfen den Schluss-Teil nicht teilen (Code-Nachprüfung PR #150, W2).
  assert.deepEqual(schlussTeil('button.k:not(.a):hover'), {element: 'button', klassen: ['k'], pseudo: ''});
  assert.deepEqual(schlussTeil('.a:not(.b).c'), {element: '', klassen: ['a', 'c'], pseudo: ''});
  assert.deepEqual(schlussTeil('li:nth-child(2)::before'), {element: 'li', klassen: [], pseudo: 'before'});
  assert.deepEqual(schlussTeil('.x [data-a]'), {element: '', klassen: [], pseudo: ''}, 'Attribut am Schluss: kein Schlüssel vom Vorfahren');
});

// Der Schluss-Teil unabhängig vom Werkzeug (ohne `ohneKlammern` und `schlussTeil`): Klammern und Zeichenketten mit
// Tiefe gezählt, der letzte Teil nach dem letzten Kombinator, Klammerinhalt ganz entfernt. `rest` ist, was weder Element
// noch Klasse, ID, `*` oder Pseudo ist (Code-Nachprüfung PR #150, Idee 2: hätte W2 ohne Einzelfall gefunden).
function schlussRoh(selektor) {
  const text = selektor.trim();
  const zeichenkette = i => { const ende = text.indexOf(text[i], i + 1); return ende < 0 ? text.length : ende; };
  let tiefe = 0, anfang = 0;
  for (let i = 0; i < text.length; i++) {
    const zeichen = text[i];
    if (zeichen === '\\') i++;
    else if (zeichen === '"' || zeichen === "'") i = zeichenkette(i);
    else if (zeichen === '(' || zeichen === '[') tiefe++;
    else if (zeichen === ')' || zeichen === ']') tiefe--;
    else if (tiefe === 0 && /[\s>+~]/.test(zeichen)) anfang = i + 1;
  }
  let flach = '';
  tiefe = 0;
  for (let i = anfang; i < text.length; i++) {
    const zeichen = text[i];
    if (zeichen === '\\') { if (tiefe === 0) flach += zeichen + (text[i + 1] ?? ''); i++; }
    else if (zeichen === '"' || zeichen === "'") i = zeichenkette(i);
    else if (zeichen === '(' || zeichen === '[') tiefe++;
    else if (zeichen === ')' || zeichen === ']') tiefe--;
    else if (tiefe === 0) flach += zeichen;
  }
  const ohnePseudo = flach.replace(/(?<!\\)::?[\w-]+/g, '');
  const element = ohnePseudo.match(/^[a-zA-Z][\w-]*/)?.[0] ?? '';
  const klassen = [...ohnePseudo.matchAll(/\.((?:[\w-]|\\.)+)/g)].map(([, klasse]) => klasse);
  const rest = ohnePseudo.slice(element.length).replace(/^\*|\.(?:[\w-]|\\.)+|#(?:[\w-]|\\.)+/g, '');
  return {element: element.toLowerCase(), klassen, rest, teil: text.slice(anfang)};
}

const schlussArt = ({element, klassen}) => (element && klassen.length ? 'beides' : element ? 'Element' : klassen.length ? 'Klasse' : 'keins');
// Ohne Element und Klasse: woraus der Schluss-Teil sonst besteht (für die Zahlen der Grenzen im Kopf des Werkzeugs).
const ohneArt = teil => (/^\[/.test(teil) ? 'Attribut' : /^:(?:is|where)\(/.test(teil) ? ':is/:where' : /^\*/.test(teil) ? '*' : /^#/.test(teil) ? 'ID' : /^:root/.test(teil) ? ':root' : 'Pseudoklasse');

test('Selbstprüfung: Schluss-Teil jeder Regel der App, unabhängig nachgerechnet', t => {
  const arten = new Map(), falsch = [];
  for (const regel of regelBestand(arbeitsordner()).regeln) {
    const roh = schlussRoh(regel.selektor), {element, klassen} = regel.schluss;
    if (element !== roh.element || klassen.join(' ') !== roh.klassen.join(' ') || roh.rest) {
      falsch.push(`${regel.datei}:${regel.zeile} «${regel.selektor}»: Werkzeug ${JSON.stringify({element, klassen})}, nachgerechnet ${JSON.stringify(roh)}`);
    }
    let art = schlussArt(roh);
    if (art === 'keins') art += ` (${ohneArt(roh.teil)})`;
    arten.set(art, (arten.get(art) ?? 0) + 1);
  }
  assert.ok([...arten.values()].reduce((x, y) => x + y, 0) > 3000, 'Regeln der App gefunden');
  assert.deepEqual(falsch, [], 'schlussTeil (scripts/css-reihenfolge.mjs) liest den letzten Teil dieser Selektoren anders als die unabhängige Rechnung; ohne Element und Klasse bekommt eine Regel keinen Schlüssel und wird nie verglichen.');
  t.diagnostic([...arten].sort().map(([art, zahl]) => `${art}: ${zahl}`).join(', '));
});

// Ein Paar ist Kandidat, wenn beide Schluss-Teile dasselbe Element treffen können: dasselbe Element, oder ohne
// Widerspruch im Element eine gemeinsame Klasse oder zwei Klassen, die zusammen in einem `className` stehen. Regeln ohne
// Schlüssel und nur Element gegen nur Klasse vergleicht das Werkzeug nicht (Grenzen in seinem Kopf).
function kandidat(a, b, zusammen) {
  const [x, y] = [a.schluss, b.schluss];
  if (schlussArt(x) === 'keins' || schlussArt(y) === 'keins') return 'ohne Schlüssel';
  if (x.element && y.element) return x.element === y.element ? 'ja' : 'nein';
  if (!x.klassen.length || !y.klassen.length) return 'Element gegen Klasse';
  return x.klassen.some(k => y.klassen.some(l => k === l || zusammen(k, l))) ? 'ja' : 'nein';
}

// Selbstprüfung „Klassen am selben Element“ (Schlussprüfung PR #150, Idee 1, und V1): Die Paarsuche über den Index
// liefert genau die Paare, die die Zählung über alle Regelpaare der App nach `kandidat` und den Filtern des Werkzeugs
// (`streitIn`) findet. So fällt eine Lücke wie V1 (32 Paare zweier Klassen am selben Element) ohne Einzelfall auf.
test('Selbstprüfung: Paarsuche gegen die Zählung über alle Regelpaare der App', t => {
  const quelle = arbeitsordner();
  const {regeln: alle} = regelBestand(quelle);
  const zusammen = klassenGruppen(quelle);
  const nummer = new Map(alle.map((regel, i) => [regel, i]));
  const liste = gleichstaende(alle, alle, zusammen).map(({a, b}) => `${nummer.get(a)} ${nummer.get(b)}`);
  const gemeldet = new Set(liste), erwartet = new Set(), zweige = new Map(), ohne = new Map();
  const art = regel => (schlussArt(regel.schluss) === 'keins' ? ohneArt(schlussRoh(regel.selektor).teil) : schlussArt(regel.schluss));
  const zaehle = (karte, schluessel) => karte.set(schluessel, (karte.get(schluessel) ?? 0) + 1);
  for (let i = 0; i < alle.length; i++) for (let j = 0; j < alle.length; j++) {
    const zweig = kandidat(alle[i], alle[j], zusammen);
    if (zweig === 'nein' || !streitIn(alle[i], alle[j], zusammen).length) continue;
    if (i < j) { // jedes Regelpaar einmal zählen
      zaehle(zweige, zweig);
      if (zweig === 'ohne Schlüssel') zaehle(ohne, [art(alle[i]), art(alle[j])].sort().join(' gegen '));
    }
    if (zweig === 'ja') erwartet.add(`${i} ${j}`);
  }
  const text = paar => paar.split(' ').map(i => `${alle[i].datei}:${alle[i].zeile} «${alle[i].selektor}»`).join(' gegen ');
  assert.ok(erwartet.size > 1000, `nur ${erwartet.size} Paare gezählt`);
  assert.deepEqual([...erwartet].filter(paar => !gemeldet.has(paar)).map(text), [], 'gleichstaende (scripts/css-reihenfolge.mjs) übersieht diese Paare');
  assert.deepEqual([...gemeldet].filter(paar => !erwartet.has(paar)).map(text), [], 'gleichstaende meldet Paare, die kein Element zugleich treffen');
  assert.equal(liste.length, gemeldet.size, 'gleichstaende meldet ein Paar doppelt');
  assert.equal(zweige.get('Element gegen Klasse') ?? 0, 0, 'Neue Paare „nur Element gegen nur Klasse“, die die Paarsuche nicht vergleicht: Grenze im Kopf von scripts/css-reihenfolge.mjs (heute keins) ansehen und den Fall vergleichen lassen (Code-Prüfung W, K5).');
  const aufgeschluesselt = [...ohne].sort(([, x], [, y]) => y - x).map(([paar, zahl]) => `${paar} ${zahl}`).join(', ');
  t.diagnostic(`Regelpaare verglichen: ${zweige.get('ja') ?? 0}; nicht verglichen (Grenzen): ${[...zweige].filter(([zweig]) => zweig !== 'ja').map(([zweig, zahl]) => `${zweig} ${zahl}${zweig === 'ohne Schlüssel' ? ` (${aufgeschluesselt})` : ''}`).join(', ') || 'keine'}`);
});

// Jede Art von Schluss-Teil gegen jede, beide Richtungen, mit gleicher und mit anderer Klasse (vierte Code-Runde
// PR #150, Idee 1: eine einseitige Mutation blieb sonst grün). Alle Selektoren haben die Spezifität 0,1,1.
test('Paarsuche: jede Art von Schluss-Teil gegen jede, in beiden Richtungen', () => {
  const art = klasse => ({Element: '.r p', Klasse: `div .${klasse}`, beides: `p.${klasse}`, keins: `div [data-${klasse}]`});
  const erwartet = {
    'Element Element': 1, 'Element Klasse': 0, 'Element beides': 1, 'Element keins': 0, 'Klasse Klasse': 1,
    'Klasse beides': 1, 'Klasse keins': 0, 'beides beides': 1, 'beides keins': 0, 'keins keins': 0,
  };
  for (const [paar, anzahl] of Object.entries(erwartet)) {
    const [x, y] = paar.split(' ');
    for (const [a, b] of [[x, y], [y, x]]) for (const andere of ['a', 'b']) {
      const [sa, sb] = [art('a')[a], art(andere)[b]];
      assert.equal(gleichstaende(regeln(`${sa}{color:red}`, 'a.css'), regeln(`${sb}{color:blue}`, 'b.css')).length, anzahl, `${a} «${sa}» gegen ${b} «${sb}»`);
    }
  }
  assert.equal(gleichstaende(regeln('p.a{color:red}', 'a.css'), regeln('li.a{color:blue}', 'b.css')).length, 0, 'beides, anderes Element');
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

// --- Sieger alt gegen neu (Umbau-Schritt 3, W.1): Regeln werden über Selektor, Rahmen und Eigenschaft zugeordnet,
// Paare auch innerhalb einer Datei und über die Dateien, die ein CSS-Modul per @import einbindet.
const siegerVon = (alt, neu) => siegerText(siegerVergleich(speicher(alt), speicher(neu), 'main.tsx'));
const zweiDateien = (a, b) => ({'main.tsx': "import './a.css';\nimport './b.css';", 'a.css': a, 'b.css': b});

test('Sieger alt gegen neu: Wanderung von globals.css nach kern.css', () => {
  const alt = {'main.tsx': "import './app/globals.css';", 'app/globals.css': "@import './kern/kern.css';\n.g .x{color:red}", 'app/kern/kern.css': '.k .x{color:blue}'};
  const neu = {...alt, 'app/globals.css': "@import './kern/kern.css';", 'app/kern/kern.css': '.g .x{color:red}\n.k .x{color:blue}'};
  assert.deepEqual(siegerVon(alt, alt), []);
  assert.deepEqual(siegerVon(alt, neu), [
    'Sieger wechselt (1):',
    '  «.g .x» color: red (app/kern/kern.css:1) gegen «.k .x» color: blue (app/kern/kern.css:2)',
    '    alt gewinnt «.g .x» color (app/globals.css:2), jetzt «.k .x» color (app/kern/kern.css:2)',
  ]);
  // Hinter die Regel von kern.css gewandert: Sieger bleibt, keine Meldung.
  assert.deepEqual(siegerVon(alt, {...alt, 'app/globals.css': "@import './kern/kern.css';\n.y{color:green}", 'app/kern/kern.css': '.k .x{color:blue}\n.g .x{color:red}'}), []);
});

test('Sieger alt gegen neu: Verschiebung in einer Datei', () => {
  const alt = zweiDateien('.a .x{color:red}\n.b .x{color:blue}', '');
  assert.deepEqual(siegerVon(alt, zweiDateien('.b .x{color:blue}\n.a .x{color:red}', '')), [
    'Sieger wechselt (1):',
    '  «.a .x» color: red (a.css:2) gegen «.b .x» color: blue (a.css:1)',
    '    alt gewinnt «.b .x» color (a.css:2), jetzt «.a .x» color (a.css:2)',
  ]);
  assert.deepEqual(siegerVon(alt, zweiDateien('.a .x{color:red}\n.y{color:green}\n\n.b .x{color:blue}', '')), [], 'neue Zeilen dazwischen ändern nichts');
  // Vorher zweimal da (rot vor blau vor rot): Gewinnt die letzte, fällt sie weg, wechselt der Sieger.
  const doppelt = zweiDateien('.a .x{color:red}\n.b .x{color:blue}\n.a .x{color:red}', '');
  assert.deepEqual(siegerVon(doppelt, doppelt), []);
  assert.equal(siegerVon(doppelt, alt)[2], '    alt gewinnt «.a .x» color (a.css:3), jetzt «.b .x» color (a.css:2)');
});

test('Sieger alt gegen neu: geänderte Spezifität', () => {
  const alt = zweiDateien('.k .y .x{color:red}', '.m .x{color:blue}');
  assert.deepEqual(siegerVon(alt, zweiDateien('.k .x{color:red}', '.m .x{color:blue}')), [
    'Neuer Gleichstand, verliert still (1):',
    '  «.k .x» color: red (a.css:1) gegen «.m .x» color: blue (b.css:1)',
    '    gewinnt «.m .x» color; neu oder verändert: «.k .x» color',
  ]);
  // Lädt die geänderte Regel später, gewinnt sie und überschreibt mit Absicht.
  assert.deepEqual(siegerVon(alt, {...zweiDateien('.k .x{color:red}', '.m .x{color:blue}'), 'main.tsx': "import './b.css';\nimport './a.css';"}), []);
  // Wandert die Verliererregel dafür in die andere Datei, ist auch sie verändert: gemeldet.
  assert.equal(siegerVon(alt, zweiDateien('.m .x{color:blue}', '.k .x{color:red}'))[0], 'Neuer Gleichstand, verliert still (1):');
});

test('Sieger alt gegen neu: doppelter Platz, Werte und Klickwege', () => {
  // Derselbe Selektor in zwei Dateien: Sieger nach Wert.
  const alt = zweiDateien('.x p{color:red}', '.x p{color:blue}');
  assert.deepEqual(siegerVon(alt, zweiDateien('.x p{color:blue}', '.x p{color:red}')), [
    'Sieger wechselt (1):',
    '  «.x p» color: blue (a.css:1) gegen «.x p» color: red (b.css:1)',
    '    alt gewinnt blue (b.css:1), jetzt red (b.css:1)',
  ]);
  assert.deepEqual(siegerVon(alt, zweiDateien('.x p{color:red}', '.x p{color:green}')), [], 'neuer Wert beim Sieger ist gewollt');
  assert.deepEqual(siegerVon(alt, zweiDateien('.x p{color:green}', '.x p{color:blue}')), [], 'neuer Wert beim Verlierer: kein Wechsel');
  // Zwei Teile, die nachladen: Reihenfolge offen, dann fest.
  const css = {'a.css': '.a .x{color:red}', 'b.css': '.b .x{color:blue}', 'a.tsx': "import './a.css';", 'b.tsx': "import './b.css';"};
  const offen = {...css, 'main.tsx': "const A = lazy(() => import('./a'));\nconst B = lazy(() => import('./b'));"};
  assert.deepEqual(siegerVon(offen, offen), []);
  assert.deepEqual(siegerVon(offen, {...css, 'main.tsx': "import './a';\nimport './b';"}).slice(2), ['    alt gewinnt offen, jetzt «.b .x» color (b.css:1)']);
});

test('Sieger alt gegen neu: neue Gleichstände mit und ohne Absicht', () => {
  const alt = zweiDateien('.y{color:green}', '.m .x{padding:8px}');
  const kein = (a, b, grund) => assert.deepEqual(siegerVon(alt, zweiDateien(a, b)), [], grund);
  kein('.k .x{padding:4px}\n@media (min-width:700px){.k .x{padding:12px}}', '', 'Grundregel und Bedingung dahinter, beide neu');
  kein('@media (max-width:1100px){.k .x{padding:4px}}', '@media (max-width:640px){.k .x{padding:2px}}', 'engere Breite dahinter');
  kein('.y{color:green}', '.m .x{padding:8px}\n.k .x{padding:4px}', 'neue Regel gewinnt gegen eine unveränderte');
  kein('@media print{.k .x{padding:12px}}', '@media print{@supports (gap:1px){.k .x{padding:4px}}}', 'dieselbe Bedingung und eine mehr dahinter');
  // Mehr Bedingungen, aber vorn andere: keine Absicht, gemeldet (Code-Prüfung W, K4).
  assert.deepEqual(siegerVon(alt, zweiDateien('@media print{.k .x{padding:12px}}', '@supports (gap:1px){@media (hover:hover){.k .x{padding:4px}}}'))[0], 'Neuer Gleichstand, verliert still (1):');
  // Die Regel mit Bedingung steht vorn und gilt nie: still verloren.
  assert.deepEqual(siegerVon(alt, zweiDateien('@media (min-width:700px){.k .x{padding:12px}}', '.k .x{padding:4px}')), [
    'Neuer Gleichstand, verliert still (1):',
    '  «.k .x» in @media(min-width:700px) padding: 12px (a.css:1) gegen «.k .x» padding: 4px (b.css:1)',
    '    gewinnt «.k .x» padding; neu oder verändert: «.k .x» in @media(min-width:700px) padding',
  ]);
  // Beide unverändert, aber ein neuer className bringt sie an ein Element: gemeldet.
  const regeln = {'a.css': '.x h4{font-size:20px}', 'b.css': '.y h4{font-size:18px}'};
  const getrennt = {...regeln, 'main.tsx': "import './a.css';\nimport './b.css';\nconst a = <div className=\"x\" />, b = <div className=\"y\" />;"};
  assert.deepEqual(siegerVon(getrennt, {...getrennt, 'main.tsx': "import './a.css';\nimport './b.css';\nconst a = <div className=\"x y\" />;"}), [
    'Neuer Gleichstand, verliert still (1):',
    '  «.x h4» font-size: 20px (a.css:1) gegen «.y h4» font-size: 18px (b.css:1)',
    '    gewinnt «.y h4» font-size',
  ]);
});

test('Sieger alt gegen neu: der jetzige Stand gegen sich selbst', () => {
  const quelle = arbeitsordner();
  assert.deepEqual(siegerText(siegerVergleich(quelle, quelle)), []);
});
