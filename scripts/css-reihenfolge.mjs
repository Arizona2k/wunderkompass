// Statische CSS-Prüfung (BACKLOG „Statische CSS-Prüfung, vor Umbau-Schritt 3 „Hülle““; Vorausdenken zu PR #148, 9.1).
// Warum: Von zwei Regeln mit gleicher Spezifität, die zugleich gelten können, gewinnt die spätere; `@media`, `@supports`
// und `@container` geben keine Spezifität, nur `@layer` trennt. Vite legt das CSS aller Module, die der Einstieg fest
// lädt, in Ausführungsreihenfolge in eine Datei; dabei steht `app/globals.css` hinter dem CSS der Teile, die
// `app/earth-explorer.tsx` fest lädt. Nachgeladenes CSS kommt danach.
// Wird ein Teil der Startseite statisch, wandert sein CSS nach vorn und verliert still Gleichstände (PR #148:
// Nachweis der Schaubilder W1, nummerierte Legende V1; dieselbe Mechanik schon am 25.11.2026).
// Darum:
//  1. `startPaket()` liest den statischen Importgraph ab `migration/main.tsx`: die CSS-Dateien des Startpakets in
//     Vites Reihenfolge und die Pakete, die der App-Code dort direkt lädt. `tests/css-reihenfolge.test.mjs`
//     vergleicht beides mit `tests/fixtures/start-paket.json`; `build/start-paket.ts` vergleicht beim Build Vites
//     echte Liste mit derselben Datei und das CSS jedes nachgeladenen Teils mit `ordnung()` (`teileAbgleich`), so
//     fällt auf, wenn dieser Graph vom Build abweicht.
//  2. `ordnung()` bestimmt für je zwei CSS-Dateien, ob eine auf jedem Ladeweg vor der anderen steht: Startpaket in
//     Vites Reihenfolge, dann jeder nachgeladene Teil (Ziel von `import('…')`) beim ersten Öffnen, geschnitten wie von
//     Vite (`chunkModell`: CSS geteilter Chunks vor dem eigenen); schon geladenes CSS bleibt, wo es ist. Hängt das vom
//     Klickweg oder von Rolldowns innerer Ordnung ab, heißt die Beziehung „offen“. Mit Fixture gilt, was dort nicht im
//     Startpaket steht, als früher nachgeladen (je Datei ein Schein-Teil): So meldet der Unit-Test auch ein `lazy`,
//     das statisch wird, auch mehrere zugleich.
//  3. `wanderBericht()` nennt bei einer Abweichung jedes Regelpaar, dessen Sieger sich ändern kann: Paare zweier
//     Dateien, deren Beziehung sich ändert, mit gleichem Schluss-Teil, gleicher Spezifität, gleicher Wichtigkeit,
//     gleicher `@layer`, sich überschneidenden Breiten aus `@media` (min-/max-width; was sich nicht sicher lesen lässt,
//     etwa mit Komma, `not` oder `or` in jeder Schreibweise, schränkt nicht ein) und anderem Wert. Teilen sie im
//     Schluss-Teil keine Klasse (nur ein Element wie `figcaption`), bleibt ein Paar nur, wenn je eine Klasse, die nur
//     eine Seite hat, zusammen mit einer der anderen Seite in einem `className` der App steht; ebenso zwei verschiedene
//     Klassen im Schluss-Teil (`.help-dialog` gegen `.guide-dialog`, Schlussprüfung PR #150, V1). Dateien, die nur ein
//     Stand lädt, nennt der Bericht eigens (Regeln von Hand ansehen). Die Meldung ist eine Liste zum Ansehen, keine
//     Sperre: Die Liste prüft ein Mensch oder der `design-pruefer`. Zwei Selbstprüfungen im Unit-Test rechnen am ganzen
//     CSS der App nach: den Schluss-Teil jeder Regel ohne diesen Parser, und die Paarsuche (`gleichstaende`) gegen eine
//     Zählung über alle Regelpaare ohne Index (W.2; hätten W2 der Code-Nachprüfung und V1 der Schlussprüfung gefunden).
//  4. `siegerVergleich()` (`--sieger`, Umbau-Schritt 3, W.1) vergleicht zwei Stände Regel für Regel, auch innerhalb einer
//     Datei und über die Dateien, die ein CSS-Modul per `@import` einbindet. Eine Deklaration hat einen Platz (Selektor,
//     Rahmen, Eigenschaft), unabhängig von Datei und Zeile. Je Paar von Plätzen in Gleichstand ist der Sieger die
//     Deklaration, die jede Begegnung gewinnt (sonst offen; ist ein Platz doppelt da, zählt der Wert). Gemeldet wird ein
//     Wechsel des Siegers und ein neuer Gleichstand, in dem eine neue oder veränderte Regel verliert (außer gegen eine
//     mit mehr Bedingung: tieferer Rahmen oder engere Breite), beide Regeln unverändert sind (neue `className`) oder der
//     Sieger offen ist. Gewinnt eine neue Regel gegen eine unveränderte, ist das gewollt und bleibt still.
// Aufrufe:
//   node scripts/css-reihenfolge.mjs                     Startpaket jetzt gegen die Fixture, Kandidaten bei Abweichung
//   node scripts/css-reihenfolge.mjs --schreiben         dasselbe, danach die Fixture auf den jetzigen Stand setzen
//   node scripts/css-reihenfolge.mjs --alt <ref> [--neu <ref>]   zwei Git-Stände vergleichen (Gegenprobe, Rückblick)
//   node scripts/css-reihenfolge.mjs --sieger <ref> [--neu <ref>]   Sieger je Regelpaar: Stand <ref> gegen den
//                                                        Arbeitsordner (oder <ref> von --neu); vor jedem CSS-Umbau
//   node scripts/css-reihenfolge.mjs --nachgeladen       Paare zweier nachgeladener Dateien: Ihr Sieger hängt davon ab,
//                                                        welchen Bereich das Kind zuerst öffnet („Alle Wege prüfen“);
//                                                        die Liste steht in tests/fixtures/nachgeladen-paare.json; ein
//                                                        neues Paar macht den Unit-Test rot, verlängern nur mit Grund
//   node scripts/css-reihenfolge.mjs --nachgeladen --schreiben   dasselbe, danach behobene Paare aus der Fixture streichen
// Grenzen (Code-Prüfung PR #150, S1 und S2; Bauplan-Prüfung M1; Code-Nachprüfung), lieber ein Paar zu viel als eins zu
// wenig, aber:
//  - Dateien, die `app/globals.css` per `@import` einbindet, zählen mit ihr als eine Datei: Verschiebungen zwischen
//    ihnen und innerhalb einer Datei sieht `wanderBericht` nicht, dafür gibt es `--sieger`.
//  - `--sieger` kennt keine Verdeckung: Verliert ein Paar seinen Sieger, weil eine Regel mit höherer Spezifität beide
//    überschreibt, meldet es den Wechsel trotzdem (PR #148: 10 solche Wechsel neben den echten Funden W1 und V1). Ein
//    geänderter Selektor ist ein neuer Platz: Gewinnt er danach, bleibt das still. Beides zeigt der Stilvergleich der
//    Seiten (`scripts/stilvergleich.mjs`).
//  - Zwei Nachbar-Chunks in einem nachgeladenen Teil (keiner importiert den anderen) ordnet Rolldown nach einer
//    inneren Reihenfolge, die das Modell nicht kennt: Ihr CSS steht dort offen (auf 75a0a19 3 von 70 Paaren, alle in
//    `app/kern/karte/bausteine.tsx`). Gemessen an Vite 8 mit Rolldown; schneidet ein neues Vite anders, hält der Build an.
//  - Rund 230 von 3500 Regeln haben keinen Schlüssel und werden nie verglichen: Der Schluss-Teil hat weder Element
//    noch Klasse, nur ein Attribut (rund 100), `:is()`/`:where()` (rund 100), `*`, eine ID, `:root` oder eine
//    Pseudoklasse (Code-Nachprüfung PR #150, W2 und K6). Nach den übrigen Filtern sind das rund 550 Regelpaare, die
//    meisten Attribut gegen Klasse (`[data-slot=dialog-title]` gegen `.discovery-search`); die Selbstprüfung der
//    Paarsuche nennt die Zahlen je Art.
//  - Ein Schluss-Teil nur mit Element gegen einen nur mit Klasse (`.x p` gegen `section .lead`) wird nicht verglichen;
//    nach den übrigen Filtern gibt es heute kein solches Paar (Schluss-Nachprüfung PR #150, N1).
//  - Die Klassenprüfung (Paare ohne gemeinsame Klasse im Schluss-Teil) kennt nur Zeichenketten im `className` selbst,
//    keine Klassen aus Variablen, und keine ineinander geschachtelten Elemente (Klasse außen, andere Klasse innen).
//  - `:not(.x)` schließt ein Paar aus, auch wenn `.x` bei der anderen Regel an einem anderen Element steht.
//  - Breiten aus `@container` und andere Bedingungen (`@supports`, Höhe, Ausrichtung) gelten als überschneidend.
//  - Regeln mit `!important` gegen solche ohne zählen nicht (die wichtige gewinnt immer); Kurzformen nur aus der
//    Tabelle KURZFORMEN; verschachteltes CSS meldet der Parser als Fehler; jede Stelle mit `import('…')` zählt als
//    möglicher Weg, auch wenn die App sie in dieser Lage nie zeigt.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const EINSTIEG = 'migration/main.tsx';
export const FIXTURE = 'tests/fixtures/start-paket.json';
export const NACHGELADEN_FIXTURE = 'tests/fixtures/nachgeladen-paare.json';
const FRUEHER_NACHGELADEN = '(laut Fixture nachgeladen)';
const CODE = /\.(?:tsx?|mjs|js)$/;
const ENDUNGEN = ['', '.ts', '.tsx', '.mjs', '.js', '/index.ts', '/index.tsx', '/index.mjs', '/index.js'];
const CODE_ORDNER = ['app', 'components', 'lib', 'migration'];

// --- Dateien lesen: Arbeitsordner oder ein Git-Stand ---

// Dateien der Code-Ordner im Arbeitsordner: aus Git (mit Neuem, ohne Ignoriertes), ohne Git durch Durchsuchen der
// Ordner. Der Build ruft das auf (build/start-paket.ts), und ob Vercels Build `git` und `.git` hat, ist nicht belegt
// (Code-Prüfung W, V1). Ein Unit-Test verlangt, dass beide Wege dieselben Dateien liefern, sortiert.
// Git-Listen immer mit -z: Ohne setzt Git Namen mit Umlaut in Anführungszeichen mit Oktalfolgen (Schlussprüfung W, B2).
export function codeDateien(wurzel = WURZEL, {git = true} = {}) {
  if (git) {
    try {
      return execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', ...CODE_ORDNER], {cwd: wurzel, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']})
        .split('\0').filter(datei => datei && fs.existsSync(path.join(wurzel, datei))).sort();
    } catch {
      // weiter ohne Git
    }
  }
  const gefunden = [];
  const durchsuche = ordner => {
    for (const eintrag of fs.readdirSync(path.join(wurzel, ordner), {withFileTypes: true})) {
      const datei = `${ordner}/${eintrag.name}`;
      if (eintrag.isDirectory()) durchsuche(datei);
      else if (eintrag.isFile()) gefunden.push(datei);
    }
  };
  for (const ordner of CODE_ORDNER) if (fs.existsSync(path.join(wurzel, ordner))) durchsuche(ordner);
  return gefunden.sort();
}

export function arbeitsordner(wurzel = WURZEL) {
  const voll = datei => path.join(wurzel, datei);
  const speicher = new Map();
  return {
    lesen: datei => {
      if (!speicher.has(datei)) speicher.set(datei, fs.readFileSync(voll(datei), 'utf8'));
      return speicher.get(datei);
    },
    gibt: datei => fs.existsSync(voll(datei)) && fs.statSync(voll(datei)).isFile(),
    liste: () => codeDateien(wurzel),
  };
}

export function gitStand(ref, wurzel = WURZEL) {
  const alle = execFileSync('git', ['ls-tree', '-r', '-z', '--name-only', ref], {cwd: wurzel, encoding: 'utf8'}).split('\0').filter(Boolean);
  const menge = new Set(alle);
  const speicher = new Map();
  return {
    lesen: datei => {
      if (!speicher.has(datei)) speicher.set(datei, execFileSync('git', ['show', `${ref}:${datei}`], {cwd: wurzel, encoding: 'utf8', maxBuffer: 1e8}));
      return speicher.get(datei);
    },
    gibt: datei => menge.has(datei),
    liste: () => alle.filter(datei => CODE_ORDNER.some(ordner => datei.startsWith(`${ordner}/`))),
  };
}

// --- Importgraph ---

// Statische Importe und Re-Exporte einer Code-Datei in ihrer Reihenfolge. `import('…')` zählt nicht (nachgeladen),
// reine Typ-Importe auch nicht (der Build lässt sie weg).
export function importe(text) {
  const funde = [];
  const muster = /^[ \t]*(?:(import|export)\b\s*(type\s+)?([^;'"`]*?)\s*\bfrom\s*|import\s*)['"]([^'"\n]+)['"]/gm;
  for (const [, , nurTyp, klausel, ziel] of text.matchAll(muster)) {
    if (nurTyp) continue;
    const klammer = klausel?.trim().match(/^\{([^}]*)\}$/);
    if (klammer && klammer[1].split(',').map(teil => teil.trim()).filter(Boolean).every(teil => teil.startsWith('type '))) continue;
    funde.push(ziel);
  }
  return funde;
}

export function aufloesen(von, ziel, gibt) {
  if (ziel.includes('?') || ziel.startsWith('node:')) return {art: 'sonst'};
  let basis;
  if (ziel.startsWith('.')) basis = path.posix.join(path.posix.dirname(von), ziel);
  else if (ziel.startsWith('@/')) basis = ziel.slice(2);
  else return {art: 'paket', name: ziel.split('/').slice(0, ziel.startsWith('@') ? 2 : 1).join('/')};
  if (basis.endsWith('.css')) return {art: 'css', datei: basis};
  for (const endung of ENDUNGEN) if (CODE.test(basis + endung) && gibt(basis + endung)) return {art: 'code', datei: basis + endung};
  return {art: 'sonst'};
}

// CSS in Ausführungsreihenfolge: Ein Modul läuft nach seinen Importen, ein CSS-Modul hat keine eigenen; darum zählt es
// beim ersten Import, nachdem alle früheren Importe ganz durchlaufen sind. So ordnet auch Vite das CSS des Startpakets.
export function startPaket(quelle = arbeitsordner(), einstieg = EINSTIEG) {
  const besucht = new Set(), css = [], pakete = new Set();
  const besuche = datei => {
    if (besucht.has(datei)) return;
    besucht.add(datei);
    for (const ziel of importe(quelle.lesen(datei))) {
      const treffer = aufloesen(datei, ziel, quelle.gibt);
      if (treffer.art === 'css') { if (!css.includes(treffer.datei)) css.push(treffer.datei); }
      else if (treffer.art === 'paket') pakete.add(treffer.name);
      else if (treffer.art === 'code') besuche(treffer.datei);
    }
  };
  besuche(einstieg);
  return {css, pakete: [...pakete].sort(), module: besucht};
}

// Ziele von `import('…')`, also nachgeladene Teile; `import('…').Typ` in Typangaben zählt nicht.
export function nachgeladeneImporte(text) {
  return [...text.matchAll(/\bimport\(\s*['"]([^'"\n]+)['"]\s*\)(?!\s*\.(?!then\b))/g)].map(([, ziel]) => ziel);
}

// Alle CSS-Dateien, die irgendein Code-Modul importiert (fest oder in einem nachgeladenen Teil).
export function cssModule(quelle) {
  const dateien = new Set();
  for (const datei of quelle.liste().filter(datei => CODE.test(datei))) {
    for (const ziel of importe(quelle.lesen(datei))) {
      const treffer = aufloesen(datei, ziel, quelle.gibt);
      if (treffer.art === 'css') dateien.add(treffer.datei);
    }
  }
  return [...dateien].sort();
}

// --- CSS zerlegen ---

const RAHMEN = new Set(['media', 'supports', 'container', 'layer']);
const ALTE_PSEUDOELEMENTE = new Set(['before', 'after', 'first-line', 'first-letter']);
const LISTEN_PSEUDO = new Set(['is', 'not', 'has', 'matches', '-webkit-any', '-moz-any']);

function zeichenkettenEnde(text, i) {
  const zeichen = text[i];
  for (let j = i + 1; j < text.length; j++) {
    if (text[j] === '\\') j++;
    else if (text[j] === zeichen) return j + 1;
  }
  return text.length;
}

function klammerEnde(text, i, auf, zu) {
  let tiefe = 0;
  for (let j = i; j < text.length; j++) {
    const zeichen = text[j];
    if (zeichen === '"' || zeichen === "'") { j = zeichenkettenEnde(text, j) - 1; continue; }
    if (zeichen === '\\') { j++; continue; }
    if (zeichen === auf) tiefe++;
    else if (zeichen === zu && --tiefe === 0) return j + 1;
  }
  return text.length;
}

function bezeichnerEnde(text, i) {
  let j = i;
  while (j < text.length && (/[\w-]/.test(text[j]) || text.charCodeAt(j) > 127 || text[j] === '\\')) j += text[j] === '\\' ? 2 : 1;
  return j;
}

// Teilt an Zeichen auf oberster Ebene (nicht in Klammern oder Zeichenketten).
function oben(text, trenner) {
  const teile = [];
  let tiefe = 0, anfang = 0;
  for (let i = 0; i < text.length; i++) {
    const zeichen = text[i];
    if (zeichen === '"' || zeichen === "'") { i = zeichenkettenEnde(text, i) - 1; continue; }
    if (zeichen === '\\') { i++; continue; }
    if (zeichen === '(' || zeichen === '[') tiefe++;
    else if (zeichen === ')' || zeichen === ']') tiefe--;
    else if (tiefe === 0 && trenner.test(zeichen)) { teile.push(text.slice(anfang, i)); anfang = i + 1; }
  }
  teile.push(text.slice(anfang));
  return teile.map(teil => teil.trim()).filter(Boolean);
}

function vergleich(x, y) { return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }

// Spezifität nach Selectors Level 4: [IDs, Klassen/Attribute/Pseudoklassen, Elemente/Pseudoelemente].
export function spezifitaet(selektor) {
  const wert = [0, 0, 0];
  const dazu = teil => { wert[0] += teil[0]; wert[1] += teil[1]; wert[2] += teil[2]; };
  const groesste = liste => oben(liste, /,/).map(spezifitaet).sort(vergleich).at(-1) ?? [0, 0, 0];
  for (let i = 0; i < selektor.length;) {
    const zeichen = selektor[i];
    if (zeichen === '#') { wert[0]++; i = bezeichnerEnde(selektor, i + 1); }
    else if (zeichen === '.') { wert[1]++; i = bezeichnerEnde(selektor, i + 1); }
    else if (zeichen === '[') { wert[1]++; i = klammerEnde(selektor, i, '[', ']'); }
    else if (zeichen === ':') {
      const doppelt = selektor[i + 1] === ':';
      const nameEnde = bezeichnerEnde(selektor, i + (doppelt ? 2 : 1));
      const name = selektor.slice(i + (doppelt ? 2 : 1), nameEnde).toLowerCase();
      let ende = nameEnde, argument = null;
      if (selektor[ende] === '(') { const zu = klammerEnde(selektor, ende, '(', ')'); argument = selektor.slice(ende + 1, zu - 1); ende = zu; }
      if (doppelt || ALTE_PSEUDOELEMENTE.has(name)) wert[2]++;
      else if (name === 'where') { /* zählt nicht */ }
      else if (LISTEN_PSEUDO.has(name) && argument !== null) dazu(groesste(argument));
      else if (/^nth-(last-)?child$/.test(name) && argument && /\sof\s/i.test(argument)) { wert[1]++; dazu(groesste(argument.split(/\sof\s/i).slice(1).join(' of '))); }
      else wert[1]++;
      i = ende;
    } else if (/[a-zA-Z_]/.test(zeichen) || zeichen === '\\' || selektor.charCodeAt(i) > 127) { wert[2]++; i = bezeichnerEnde(selektor, i); }
    else i++;
  }
  return wert;
}

function ohneKlammern(text) {
  let rest = '';
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(' || text[i] === '[') { i = klammerEnde(text, i, text[i], text[i] === '(' ? ')' : ']') - 1; rest += '()'; }
    else rest += text[i];
  }
  return rest;
}

function klassenIn(text) { return [...text.matchAll(/\.((?:[\w-]|\\.)+)/g)].map(([, klasse]) => klasse); }

// Schluss-Teil: der letzte zusammengesetzte Teil (nach dem letzten Kombinator), daraus Element, Klassen, Pseudoelement.
export function schlussTeil(selektor) {
  const flach = ohneKlammern(selektor);
  const teile = flach.split(/\s*[>+~]\s*|\s+/).filter(Boolean);
  const letzter = teile.at(-1) ?? '';
  const pseudo = letzter.match(/::?([\w-]+)/g)?.map(teil => teil.replace(/^::?/, '').toLowerCase()).find(name => letzter.includes(`::${name}`) || ALTE_PSEUDOELEMENTE.has(name)) ?? '';
  return {element: letzter.match(/^[a-zA-Z][\w-]*/)?.[0].toLowerCase() ?? '', klassen: klassenIn(letzter.replace(/::?[\w-]+/g, '')), pseudo};
}

function verneinteKlassen(selektor) {
  return [...selektor.matchAll(/:not\(/g)].flatMap(treffer => {
    const anfang = treffer.index + 4;
    return klassenIn(selektor.slice(anfang, klammerEnde(selektor, anfang, '(', ')') - 1));
  });
}

function zeilenZaehler(text) {
  const anfaenge = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === '\n') anfaenge.push(i + 1);
  return stelle => {
    let unten = 0, oben_ = anfaenge.length - 1;
    while (unten < oben_) { const mitte = (unten + oben_ + 1) >> 1; if (anfaenge[mitte] <= stelle) unten = mitte; else oben_ = mitte - 1; }
    return unten + 1;
  };
}

function deklarationen(inhalt) {
  const karte = new Map();
  for (const teil of oben(inhalt, /;/)) {
    const doppelpunkt = teil.indexOf(':');
    if (doppelpunkt < 1) continue;
    let wert = teil.slice(doppelpunkt + 1).trim().replace(/\s+/g, ' ');
    const wichtig = /!\s*important$/i.test(wert);
    if (wichtig) wert = wert.replace(/\s*!\s*important$/i, '');
    karte.set(teil.slice(0, doppelpunkt).trim().toLowerCase(), {wert, wichtig});
  }
  return karte;
}

// Regeln einer CSS-Datei in Reihenfolge, @import eigener Dateien an ihrer Stelle eingesetzt (Pakete wie `tailwindcss`
// nicht: ihr CSS steht in @layer und verliert gegen jede Regel ohne Ebene).
export function cssRegeln(datei, quelle, kette = []) {
  if (kette.includes(datei)) throw new Error(`@import im Kreis: ${[...kette, datei].join(' → ')}`);
  const roh = quelle.lesen(datei);
  const text = roh.replace(/\/\*[\s\S]*?\*\//g, kommentar => kommentar.replace(/[^\n]/g, ' '));
  const zeile = zeilenZaehler(text);
  const regeln = [];
  const abschnitt = (von, bis, rahmen) => {
    let anfang = von;
    for (let i = von; i < bis; i++) {
      const zeichen = text[i];
      if (zeichen === '"' || zeichen === "'") { i = zeichenkettenEnde(text, i) - 1; continue; }
      if (zeichen === ';') {
        const kopf = text.slice(anfang, i).trim();
        const einbinden = kopf.match(/^@import\s+(?:url\(\s*)?['"]([^'"]+)['"]\s*\)?\s*([\s\S]*)$/);
        if (einbinden && einbinden[1].startsWith('.')) {
          if (einbinden[2]) throw new Error(`${datei}:${zeile(i)}: @import mit Ebene oder Bedingung wird nicht unterstützt: ${kopf}`);
          regeln.push(...cssRegeln(path.posix.join(path.posix.dirname(datei), einbinden[1]), quelle, [...kette, datei]).map(regel => ({...regel, rahmen: [...rahmen, ...regel.rahmen]})));
        }
        anfang = i + 1;
      } else if (zeichen === '{') {
        const kopf = text.slice(anfang, i).trim();
        const ende = klammerEnde(text, i, '{', '}');
        if (kopf.startsWith('@')) {
          const name = kopf.match(/^@([\w-]+)/)?.[1].toLowerCase();
          if (RAHMEN.has(name)) abschnitt(i + 1, ende - 1, [...rahmen, kopf.replace(/\s+/g, ' ').replace(/\s*([():,])\s*/g, '$1')]);
          // @keyframes, @font-face, @theme, @utility, @property, @custom-variant: keine Selektoren
        } else {
          const inhalt = text.slice(i + 1, ende - 1);
          if (inhalt.includes('{')) throw new Error(`${datei}:${zeile(i)}: verschachteltes CSS wird nicht unterstützt (${kopf.slice(0, 60)})`);
          const dekl = deklarationen(inhalt);
          if (dekl.size) for (const selektor of oben(kopf, /,/)) regeln.push(regelAus(selektor, dekl, datei, zeile(anfang + text.slice(anfang, i).search(/\S/)), rahmen));
        }
        i = ende - 1;
        anfang = ende;
      } else if (zeichen === '}') anfang = i + 1;
    }
  };
  abschnitt(0, text.length, []);
  return regeln;
}

function regelAus(selektor, dekl, datei, zeile, rahmen) {
  const schluss = schlussTeil(selektor);
  const verneint = verneinteKlassen(selektor);
  const ohneNot = selektor.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '');
  return {datei, zeile, selektor, rahmen, dekl, spez: spezifitaet(selektor), schluss, klassen: klassenIn(ohneNot), verneint};
}

// --- Gleichstände ---

// Kurzformen, die ihre Langformen überschreiben (für die Frage „setzen beide dieselbe Eigenschaft?“).
const KURZFORMEN = {
  margin: /^margin-(top|right|bottom|left|block|inline)/, padding: /^padding-(top|right|bottom|left|block|inline)/,
  inset: /^(top|right|bottom|left|inset-)/, background: /^background-/, font: /^(font-(size|family|weight|style|variant|stretch)|line-height)$/,
  'margin-inline': /^margin-(left|right|inline-(start|end))$/, 'margin-block': /^margin-(top|bottom|block-(start|end))$/,
  'padding-inline': /^padding-(left|right|inline-(start|end))$/, 'padding-block': /^padding-(top|bottom|block-(start|end))$/,
  'inset-inline': /^(left|right|inset-inline-(start|end))$/, 'inset-block': /^(top|bottom|inset-block-(start|end))$/,
  gap: /^(row|column)-gap$/, border: /^border-(top|right|bottom|left)?-?(width|style|color)$|^border-(top|right|bottom|left)$/,
  'border-width': /^border-(top|right|bottom|left|block|inline)(-(start|end))?-width$/,
  'border-style': /^border-(top|right|bottom|left|block|inline)(-(start|end))?-style$/,
  'border-color': /^border-(top|right|bottom|left|block|inline)(-(start|end))?-color$/,
  'border-top': /^border-top-(width|style|color)$/, 'border-right': /^border-right-(width|style|color)$/,
  'border-bottom': /^border-bottom-(width|style|color)$/, 'border-left': /^border-left-(width|style|color)$/,
  'border-radius': /^border-.*-radius$/, overflow: /^overflow-[xy]$/, outline: /^outline-/, transition: /^transition-/,
  animation: /^animation-/, 'list-style': /^list-style-/, 'text-decoration': /^text-decoration-/, flex: /^flex-(grow|shrink|basis)$/,
  'flex-flow': /^flex-(direction|wrap)$/, grid: /^grid-/, 'grid-template': /^grid-template-/, 'grid-area': /^grid-(row|column)/,
  'grid-row': /^grid-row-/, 'grid-column': /^grid-column-/, 'place-items': /^(align|justify)-items$/, 'place-content': /^(align|justify)-content$/,
  'place-self': /^(align|justify)-self$/, columns: /^column-(width|count)$/,
};

// Deklarationen zweier Regeln, die sich streiten: dieselbe Eigenschaft mit anderem Wert oder Kurz- gegen Langform;
// `!important` gegen normal nicht (die wichtige gewinnt immer). Liefert Paare [Eigenschaft in a, Eigenschaft in b].
function streitPaare(a, b) {
  const paare = [];
  for (const [eigenschaft, x] of a.dekl) {
    for (const [andere, y] of b.dekl) {
      if (x.wichtig !== y.wichtig) continue;
      if (eigenschaft === andere ? x.wert !== y.wert : KURZFORMEN[eigenschaft]?.test(andere) || KURZFORMEN[andere]?.test(eigenschaft)) {
        paare.push([eigenschaft, andere]);
      }
    }
  }
  return paare;
}

const streitFelder = (a, b) => streitPaare(a, b).map(([eigenschaft, andere]) => eigenschaft === andere ? eigenschaft : `${eigenschaft}/${andere}`);

// Rahmen: Eine andere @layer ordnet anders, darum zählen nur Paare in derselben Ebene. Bedingungen (@media, @supports,
// @container) geben keine Spezifität: Gelten beide, entscheidet die Reihenfolge, auch gegen eine Regel ohne Bedingung.
// Ein Paar fällt nur weg, wenn sich die Breiten aus @media ausschließen (max-width:560px gegen min-width:561px); was
// sich nicht sicher lesen lässt (Komma, not, only, or), schränkt nicht ein (Code-Prüfung PR #150, B2). Gelesen werden
// nur Breiten in px: em und rem hängen in @media an der Grundschrift des Browsers (Code-Nachprüfung, K4).
const ebenen = regel => regel.rahmen.filter(kopf => kopf.startsWith('@layer')).join(' ');

function breite(regel) {
  let [von, bis] = [0, Infinity];
  for (const kopf of regel.rahmen) {
    const bedingung = kopf.match(/^@media\s*(.*)$/)?.[1];
    if (bedingung === undefined || /,|\b(not|only|or)\b/i.test(bedingung)) continue;
    for (const [, art, zahl] of bedingung.matchAll(/\((min|max)-width:([\d.]+)px\)/g)) {
      if (art === 'min') von = Math.max(von, Number(zahl));
      else bis = Math.min(bis, Number(zahl));
    }
  }
  return [von, bis];
}

export function rahmenTreffen(a, b) {
  if (ebenen(a) !== ebenen(b)) return false;
  const [vonA, bisA] = breite(a), [vonB, bisB] = breite(b);
  return Math.max(vonA, vonB) <= Math.min(bisA, bisB);
}

function schluessel(regel) {
  return [...regel.schluss.klassen.map(klasse => `.${klasse}`), ...(regel.schluss.element ? [regel.schluss.element] : [])];
}

// Paare (a aus A, b aus B), deren Sieger nur die Reihenfolge entscheidet. `zusammen(x, y)` sagt, ob zwei Klassen in
// einem `className` der App vorkommen; nur für Paare, die im Schluss-Teil keine Klasse teilen.
export function gleichstaende(regelnA, regelnB, zusammen = () => true) {
  const index = new Map();
  for (const b of regelnB) for (const s of schluessel(b)) { if (!index.has(s)) index.set(s, []); index.get(s).push(b); }
  const mitKlasse = regelnB.filter(b => b.schluss.klassen.length);
  const paare = [];
  for (const a of regelnA) {
    const gesehen = new Set();
    // Zwei verschiedene Klassen am selben Element (`className="help-dialog guide-dialog"`) teilen keinen Schlüssel:
    // Solche Paare zählen, wenn je eine Klasse der beiden Schluss-Teile zusammen in einem `className` steht.
    const ohneSchluessel = a.schluss.klassen.length ? mitKlasse.filter(b => a.schluss.klassen.some(x => b.schluss.klassen.some(y => x !== y && zusammen(x, y)))) : [];
    for (const b of [...schluessel(a).flatMap(s => index.get(s) ?? []), ...ohneSchluessel]) {
      if (gesehen.has(b)) continue;
      gesehen.add(b);
      const felder = streitIn(a, b, zusammen);
      if (felder.length) paare.push({a, b, felder});
    }
  }
  return paare;
}

// Die Felder, um die zwei Regeln in Gleichstand streiten (leer, wenn nicht), ohne die Suche nach Kandidaten: So prüft
// der Unit-Test die Suche gegen eine Zählung ohne Index (Selbstprüfung „Klassen am selben Element“, W.2).
export function streitIn(a, b, zusammen = () => true) {
  if (a.schluss.element && b.schluss.element && a.schluss.element !== b.schluss.element) return []; // `p.a` nie zugleich `li.a`
  if (!rahmenTreffen(a, b) || vergleich(a.spez, b.spez) !== 0 || a.schluss.pseudo !== b.schluss.pseudo) return [];
  if (a.verneint.some(klasse => b.klassen.includes(klasse)) || b.verneint.some(klasse => a.klassen.includes(klasse))) return [];
  // Teilen sie im Schluss-Teil keine Klasse, zählen nur die Klassen, die eine Seite allein hat: `.large-reading .x h4`
  // und `.large-reading .y h4` treffen dasselbe `h4` nur, wenn `x` und `y` zusammen an einem Element stehen.
  const gemeinsam = a.schluss.klassen.some(klasse => b.schluss.klassen.includes(klasse));
  const nurA = a.klassen.filter(klasse => !b.klassen.includes(klasse)), nurB = b.klassen.filter(klasse => !a.klassen.includes(klasse));
  if (!gemeinsam && nurA.length && nurB.length && !nurA.some(x => nurB.some(y => zusammen(x, y)))) return [];
  return streitFelder(a, b);
}

// Zeichenketten in einem JS-Ausdruck ab `start` bis zur schließenden Klammer: Literale in '…' und "…", die festen Teile
// von Vorlagen `…` und die Zeichenketten in deren `${…}`. Liefert die Texte und die Stelle hinter dem Ausdruck.
function ausdruckTexte(text, start) {
  const texte = [];
  let tiefe = 0;
  for (let i = start; i < text.length; i++) {
    const zeichen = text[i];
    if (zeichen === '"' || zeichen === "'") { const ende = zeichenkettenEnde(text, i); texte.push(text.slice(i + 1, ende - 1)); i = ende - 1; }
    else if (zeichen === '`') {
      let teil = '';
      for (i++; i < text.length && text[i] !== '`'; i++) {
        if (text[i] === '\\') { teil += text[i + 1] ?? ''; i++; }
        else if (text[i] === '$' && text[i + 1] === '{') { const innen = ausdruckTexte(text, i + 2); texte.push(...innen.texte); i = innen.ende - 1; teil += ' '; }
        else teil += text[i];
      }
      texte.push(teil);
    } else if (zeichen === '{' || zeichen === '(' || zeichen === '[') tiefe++;
    else if (zeichen === '}' || zeichen === ')' || zeichen === ']') { if (tiefe-- === 0) return {texte, ende: i + 1}; }
  }
  return {texte, ende: text.length};
}

// Klassen, die zusammen in einem `className` stehen: `className="a b"`, `className={'a b'+(x?' c':'')}`, Vorlagen
// `className={`a ${x?'b':''}`}` und `cn('a', x && 'b')`; alle Zeichenketten des Ausdrucks bilden eine Gruppe (auch
// Klassen, die sich ausschließen: lieber ein Paar zu viel; Code-Prüfung PR #150, S1b).
export function klassenGruppen(quelle) {
  const gruppen = [];
  for (const datei of quelle.liste().filter(datei => /\.(tsx|ts|mjs|js)$/.test(datei))) {
    const text = quelle.lesen(datei);
    for (const treffer of text.matchAll(/className=(["'{])/g)) {
      const anfang = treffer.index + treffer[0].length - 1;
      const texte = treffer[1] === '{' ? ausdruckTexte(text, anfang + 1).texte : [text.slice(anfang + 1, zeichenkettenEnde(text, anfang) - 1)];
      const klassen = new Set(texte.join(' ').match(/[a-zA-Z][\w-]*/g) ?? []);
      if (klassen.size > 1) gruppen.push(klassen);
    }
  }
  const partner = new Map();
  for (const gruppe of gruppen) for (const x of gruppe) { if (!partner.has(x)) partner.set(x, new Set()); for (const y of gruppe) partner.get(x).add(y); }
  return (x, y) => partner.get(x)?.has(y) ?? false;
}

function paarZeile({a, b, felder}, ort) {
  const rahmen = [a, b].map(regel => regel.rahmen.join(' ') || 'ohne Rahmen');
  const wo = rahmen[0] === rahmen[1] ? (a.rahmen.length ? ` in ${rahmen[0]}` : '') : ` in ${rahmen[0]} gegen ${rahmen[1]}`;
  return `${ort(a)} «${a.selektor}» gegen ${ort(b)} «${b.selektor}» [${a.spez.join(',')}${wo}]: ${felder.join(', ')}`;
}
export const paarText = paar => paarZeile(paar, regel => `${regel.datei}:${regel.zeile}`);
// Ohne Zeilen: bleibt gleich, wenn weiter oben eine Regel dazukommt (Fixture der Liste `--nachgeladen`).
export const paarSchluessel = paar => paarZeile(paar, regel => regel.datei);

// --- Reihenfolge der CSS-Dateien auf allen Ladewegen ---

// Wie der Build nachgeladene Teile schneidet (gemessen an Vite 8 mit Rolldown, Umbau-Schritt 3, W.2): Jedes Modul
// außerhalb des Startpakets kommt in einen Chunk je Menge der nachgeladenen Teile, die es fest erreichen; was zwei Teile
// teilen, steht so in einem eigenen Chunk. Öffnet das Kind einen Teil, setzt Vite das CSS der Chunks, die dessen Chunk
// importiert (je Chunk erst dessen Importe), vor das eigene; in einem Chunk steht das CSS in Ausführungsreihenfolge.
// Zwei Chunks, von denen keiner den anderen importiert, ordnet Rolldown nach einer inneren Reihenfolge, die sich mit
// jedem neuen Modul verschieben kann: Ihr CSS steht zueinander offen. Liefert je Teil sein CSS in einer möglichen
// Reihenfolge und `reihe(x, y)` mit '<', '>' oder 'offen'. `build/start-paket.ts` hält den Build an, wenn Vite dem
// widerspricht.
function chunkModell(quelle, paket, einstieg) {
  const kantenSpeicher = new Map();
  const kanten = datei => {
    if (!kantenSpeicher.has(datei)) {
      const fest = [], spaeter = [];
      if (CODE.test(datei)) {
        const text = quelle.lesen(datei);
        for (const ziel of importe(text)) {
          const treffer = aufloesen(datei, ziel, quelle.gibt);
          if (treffer.art === 'code' || treffer.art === 'css') fest.push(treffer.datei);
        }
        for (const ziel of nachgeladeneImporte(text)) {
          const treffer = aufloesen(datei, ziel, quelle.gibt);
          if (treffer.art === 'code') spaeter.push(treffer.datei);
        }
      }
      kantenSpeicher.set(datei, {fest, spaeter});
    }
    return kantenSpeicher.get(datei);
  };
  // Ausführungsreihenfolge: ein Modul nach seinen festen Importen; nachgeladene Ziele nach allem, was fest lädt, in der
  // Reihenfolge, in der sie auftauchen.
  const rang = new Map(), ziele = new Set([einstieg]), besucht = new Set();
  const analyse = datei => {
    if (besucht.has(datei)) return;
    besucht.add(datei);
    for (const ziel of kanten(datei).fest) analyse(ziel);
    for (const ziel of kanten(datei).spaeter) ziele.add(ziel);
    rang.set(datei, rang.size);
  };
  for (const ziel of ziele) analyse(ziel);
  const startCss = new Set(paket.css);
  const erreicht = new Map(); // Modul → Teile, die es fest erreichen (in der Reihenfolge von `ziele`)
  for (const teil of [...ziele].filter(ziel => ziel !== einstieg && !paket.module.has(ziel))) {
    const stapel = [teil], gesehen = new Set();
    while (stapel.length) {
      const datei = stapel.pop();
      if (gesehen.has(datei) || paket.module.has(datei) || startCss.has(datei)) continue;
      gesehen.add(datei);
      if (!erreicht.has(datei)) erreicht.set(datei, []);
      erreicht.get(datei).push(teil);
      stapel.push(...kanten(datei).fest);
    }
  }
  const chunkVon = datei => erreicht.get(datei).join('\n');
  const chunks = new Map(); // Schlüssel → CSS in Ausführungsreihenfolge und importierte Chunks
  for (const datei of [...erreicht.keys()].sort((a, b) => rang.get(a) - rang.get(b))) {
    const schluessel = chunkVon(datei);
    if (!chunks.has(schluessel)) chunks.set(schluessel, {css: [], importe: new Set()});
    const chunk = chunks.get(schluessel);
    if (datei.endsWith('.css')) chunk.css.push(datei);
    for (const ziel of kanten(datei).fest) if (erreicht.has(ziel) && chunkVon(ziel) !== schluessel) chunk.importe.add(chunkVon(ziel));
  }
  // Chunks bilden keinen Kreis: Importiert A B, erreicht jeder Teil, der A erreicht, auch B; umgekehrt wären beide gleich.
  const unter = new Map();
  const darunter = schluessel => {
    if (!unter.has(schluessel)) {
      const menge = new Set();
      for (const ziel of chunks.get(schluessel).importe) for (const tiefer of [ziel, ...darunter(ziel)]) menge.add(tiefer);
      unter.set(schluessel, menge);
    }
    return unter.get(schluessel);
  };
  return wurzel => {
    if (!erreicht.has(wurzel)) { // im Startpaket (kein eigenes CSS) oder ohne Weg vom Einstieg (baut Vite nicht)
      const css = startPaket(quelle, wurzel).css.filter(datei => !startCss.has(datei));
      return {css, reihe: (x, y) => (css.indexOf(x) < css.indexOf(y) ? '<' : '>')};
    }
    const css = [], ort = new Map(), gesehen = new Set();
    const besuche = schluessel => {
      if (gesehen.has(schluessel)) return;
      gesehen.add(schluessel);
      chunks.get(schluessel).importe.forEach(besuche);
      for (const datei of chunks.get(schluessel).css) { css.push(datei); ort.set(datei, schluessel); }
    };
    besuche(chunkVon(wurzel));
    const reihe = (x, y) => {
      const [cx, cy] = [ort.get(x), ort.get(y)];
      if (cx === cy) return rang.get(x) < rang.get(y) ? '<' : '>';
      if (darunter(cy).has(cx)) return '<';
      if (darunter(cx).has(cy)) return '>';
      return 'offen';
    };
    return {css, reihe};
  };
}

// Ein nachgeladener Teil (Ziel von `import('…')`) hängt beim ersten Öffnen das CSS seiner festen Importe in
// Ausführungsreihenfolge an; schon geladenes CSS bleibt, wo es steht. Darum zählt je Teil, was sicher schon geladen ist:
// das, was jeder Weg zu ihm vorher lädt (Teile, deren Code ihn nachlädt, und deren sicherer Bestand). Liefert
// `beziehung(x, y)`: '<' oder '>', wenn x auf jedem Weg vor bzw. hinter y steht, 'offen', wenn das vom Klickweg abhängt,
// null, wenn eine der beiden Dateien nie geladen wird. `start` ersetzt die Startliste (Vergleich mit der Fixture).
export function ordnung(quelle = arbeitsordner(), start = null, einstieg = EINSTIEG) {
  const paket = startPaket(quelle, einstieg);
  const startCss = start ?? paket.css;
  const code = quelle.liste().filter(datei => CODE.test(datei));
  const wurzeln = new Map(); // Teil → Dateien, deren Code ihn nachlädt
  for (const datei of code) for (const ziel of nachgeladeneImporte(quelle.lesen(datei))) {
    const treffer = aufloesen(datei, ziel, quelle.gibt);
    if (treffer.art !== 'code') continue;
    if (!wurzeln.has(treffer.datei)) wurzeln.set(treffer.datei, new Set());
    wurzeln.get(treffer.datei).add(datei);
  }
  const chunks = chunkModell(quelle, paket, einstieg);
  const teile = [...wurzeln.keys()].sort().map(wurzel => {
    const {css, reihe} = chunks(wurzel);
    return {wurzel, css: css.filter(datei => !startCss.includes(datei)), reihe, module: startPaket(quelle, wurzel).module};
  });
  // Vergleich mit der Fixture: Was jetzt fest lädt, dort aber fehlt, kam früher erst nach dem Startpaket (z. B. ein
  // `lazy(() => import('./x'))`, das zu `import './x'` wurde). Den alten Teil gibt es im jetzigen Code nicht mehr; je
  // Datei steht ein Schein-Teil, den das Startpaket nachlädt, für ihn (sonst fehlte die Datei im alten Stand ganz, und
  // der Bericht übersähe gerade diesen Fall; Code-Prüfung PR #150, B1). Je Datei, nicht einer für alle: Kamen zwei
  // Dateien aus verschiedenen Teilen, war ihre Reihenfolge offen, und ein gemeinsamer Schein-Teil gäbe ihnen schon die
  // neue (Code-Nachprüfung PR #150, W1). Dateien aus demselben alten Teil gelten so auch als offen: ein Paar zu viel.
  const frueherNachgeladen = start ? paket.css.filter(datei => !start.includes(datei)) : [];
  for (const datei of frueherNachgeladen) {
    const wurzel = `${FRUEHER_NACHGELADEN} ${datei}`;
    teile.push({wurzel, css: [datei], reihe: () => 'offen', module: new Set()});
    wurzeln.set(wurzel, new Set([einstieg]));
  }
  const alle = new Set(teile.flatMap(teil => teil.css));
  const sicher = new Map(teile.map(teil => [teil.wurzel, new Set(alle)]));
  for (let geaendert = true; geaendert;) {
    geaendert = false;
    for (const teil of teile) {
      let schnitt = null;
      for (const lader of wurzeln.get(teil.wurzel)) {
        const wege = paket.module.has(lader) ? [new Set()] : teile.filter(anderer => anderer.module.has(lader)).map(anderer => new Set([...sicher.get(anderer.wurzel), ...anderer.css]));
        for (const weg of wege) schnitt = schnitt ? new Set([...schnitt].filter(datei => weg.has(datei))) : weg;
      }
      schnitt ??= new Set();
      if (schnitt.size !== sicher.get(teil.wurzel).size) { sicher.set(teil.wurzel, schnitt); geaendert = true; }
    }
  }
  const beziehung = (x, y) => {
    const sx = startCss.indexOf(x), sy = startCss.indexOf(y);
    if (sx >= 0 && sy >= 0) return sx < sy ? '<' : '>';
    if (sx >= 0) return alle.has(y) ? '<' : null;
    if (sy >= 0) return alle.has(x) ? '>' : null;
    if (!alle.has(x) || !alle.has(y)) return null;
    const moeglich = new Set();
    for (const teil of teile) {
      const vorher = sicher.get(teil.wurzel), rx = teil.css.indexOf(x), ry = teil.css.indexOf(y);
      if (vorher.has(x) && vorher.has(y)) continue;
      if (vorher.has(x)) { if (ry >= 0) moeglich.add('<'); }
      else if (vorher.has(y)) { if (rx >= 0) moeglich.add('>'); }
      else if (rx >= 0 && ry >= 0) {
        const reihe = teil.reihe(x, y);
        if (reihe === 'offen') moeglich.add('<').add('>');
        else moeglich.add(reihe);
      }
      else if (rx >= 0) moeglich.add('<');
      else if (ry >= 0) moeglich.add('>');
    }
    return moeglich.size === 2 ? 'offen' : [...moeglich][0] ?? null;
  };
  return {start: startCss, teile, sicher, beziehung};
}

// Abgleich mit dem Build (`build/start-paket.ts`): `vite` ordnet jedem nachgeladenen Teil das CSS zu, das Vite beim
// ersten Öffnen anhängt (ohne Startpaket). Je Teil müssen dieselben Dateien stehen, und keine Reihenfolge, die das
// Modell für sicher hält, darf bei Vite umgekehrt stehen; offene Paare darf Vite so oder so setzen.
export function teileAbgleich({teile}, vite) {
  const zeilen = [];
  for (const [wurzel, css] of vite) {
    const teil = teile.find(anderer => anderer.wurzel === wurzel);
    if (!teil) {
      if (css.length) zeilen.push(`${wurzel}: Vite lädt den Teil nach, das Modell kennt ihn nicht (${css.join(', ')})`);
      continue;
    }
    const nurVite = css.filter(datei => !teil.css.includes(datei)), nurModell = teil.css.filter(datei => !css.includes(datei));
    if (nurVite.length) zeilen.push(`${wurzel}: nur bei Vite ${nurVite.join(', ')}`);
    if (nurModell.length) zeilen.push(`${wurzel}: nur im Modell ${nurModell.join(', ')}`);
    const beide = css.filter(datei => teil.css.includes(datei));
    for (let i = 0; i < beide.length; i++) for (let j = i + 1; j < beide.length; j++) {
      if (teil.reihe(beide[i], beide[j]) === '>') zeilen.push(`${wurzel}: Vite setzt ${beide[i]} vor ${beide[j]}, das Modell umgekehrt`);
    }
  }
  for (const teil of teile) if (teil.css.length && !vite.has(teil.wurzel)) zeilen.push(`${teil.wurzel}: Das Modell lädt den Teil nach, Vite nicht (${teil.css.join(', ')})`);
  return zeilen;
}

// --- Berichte ---

function regelSpeicher(quelle) {
  const speicher = new Map();
  return datei => {
    if (!speicher.has(datei)) speicher.set(datei, quelle.gibt(datei) ? cssRegeln(datei, quelle) : []);
    return speicher.get(datei);
  };
}

// Paare zweier Dateien, deren Reihenfolge sich zwischen zwei Ständen ändert, und deren Gleichstände.
export function wanderBericht({alt, neu, quelleAlt, quelleNeu}) {
  const dateien = [...new Set([...cssModule(quelleAlt), ...cssModule(quelleNeu), ...alt.start, ...neu.start])].sort();
  const regelnAlt = regelSpeicher(quelleAlt), regelnNeu = regelSpeicher(quelleNeu);
  const zusammen = klassenGruppen(quelleNeu);
  const zeilen = [];
  for (let i = 0; i < dateien.length; i++) for (let j = i + 1; j < dateien.length; j++) {
    const [x, y] = [dateien[i], dateien[j]];
    const vorher = alt.beziehung(x, y), nachher = neu.beziehung(x, y);
    if (vorher === nachher || vorher === null || nachher === null) continue;
    const regeln = quelleNeu.gibt(x) && quelleNeu.gibt(y) ? regelnNeu : regelnAlt;
    const paare = gleichstaende(regeln(x), regeln(y), zusammen);
    if (paare.length) zeilen.push(`${x} ${vorher} ${y} wird ${nachher}:`, ...paare.map(paar => `  ${paarText(paar)}`));
  }
  // Eine Datei, die nur ein Stand lädt (neu oder entfallen), hat dort keine Beziehung: Ihre Regeln vergleicht dieser
  // Bericht nicht, darum nennt er sie, statt „keine Regelpaare“ zu sagen (Schlussprüfung PR #150, V2).
  const geladen = stand => new Set([...stand.start, ...stand.teile.flatMap(teil => teil.css)]);
  const geladenAlt = geladen(alt), geladenNeu = geladen(neu);
  for (const datei of dateien) if (geladenAlt.has(datei) !== geladenNeu.has(datei)) zeilen.push(`Nicht verglichen, nur ${geladenNeu.has(datei) ? 'neu' : 'alt'} geladen (Regeln von Hand ansehen): ${datei}`);
  return zeilen;
}

// Gleichstände zweier Dateien, deren Reihenfolge vom Klickweg abhängt („Alle Wege prüfen“). Die Liste steht in
// `tests/fixtures/nachgeladen-paare.json`; ein neues Paar macht den Unit-Test rot, verlängern nur mit Grund im PR
// (Code-Prüfung PR #150, Idee 1; Schlussprüfung W, V2).
export function nachgeladenPaare(quelle = arbeitsordner()) {
  const {teile, beziehung} = ordnung(quelle);
  const dateien = [...new Set(teile.flatMap(teil => teil.css))].sort();
  const regeln = regelSpeicher(quelle);
  const zusammen = klassenGruppen(quelle);
  const paare = [];
  for (let i = 0; i < dateien.length; i++) for (let j = i + 1; j < dateien.length; j++) {
    if (beziehung(dateien[i], dateien[j]) === 'offen') paare.push(...gleichstaende(regeln(dateien[i]), regeln(dateien[j]), zusammen));
  }
  return paare;
}

export function festeNachgeladen(wurzel = WURZEL) {
  return JSON.parse(fs.readFileSync(path.join(wurzel, NACHGELADEN_FIXTURE), 'utf8'));
}

// --- Sieger alt gegen neu (Umbau-Schritt 3, W.1; Bauplan-Prüfung M1) ---

// Ein Platz ist Selektor, Rahmen und Eigenschaft einer Deklaration, nicht Datei und Zeile: So bleibt sie dieselbe, wenn
// sie in eine andere Datei oder an eine andere Stelle wandert.
const selektorForm = selektor => selektor.trim().replace(/\s+/g, ' ').replace(/\s*([>+~])\s*/g, '$1');
const platz = (regel, eigenschaft) => `«${selektorForm(regel.selektor)}»${regel.rahmen.length ? ` in ${regel.rahmen.join(' ')}` : ''} ${eigenschaft}`;

// Alle Regeln aller geladenen CSS-Module mit Rang: Modul (CSS-Datei, die der Code importiert) und Stelle darin. Was ein
// Modul per @import einbindet, steht an der Stelle des @import; `datei` bleibt die Datei, in der die Regel steht.
export function regelBestand(quelle, einstieg = EINSTIEG) {
  const stand = ordnung(quelle, null, einstieg);
  const module = [...new Set([...stand.start, ...stand.teile.flatMap(teil => teil.css)])].filter(datei => quelle.gibt(datei));
  return {regeln: module.flatMap(modul => cssRegeln(modul, quelle).map((regel, rang) => ({...regel, modul, rang}))), beziehung: stand.beziehung};
}

function deklaration(regel, eigenschaft, nummer) {
  const {wert, wichtig} = regel.dekl.get(eigenschaft);
  return {kennung: `${nummer} ${eigenschaft}`, platz: platz(regel, eigenschaft), wert, wichtig, datei: regel.datei, zeile: regel.zeile, rahmen: regel.rahmen};
}

// Streitfälle eines Stands: Deklarationen zweier Regeln, die zugleich gelten können und deren Sieger nur die
// Reihenfolge entscheidet (wie in `gleichstaende`, hier über alle Dateien und auch innerhalb einer Datei). Schlüssel
// sind die beiden Plätze; je Paar von Regeln eine Begegnung mit Sieger und Verlierer, oder offen, wenn das vom
// Klickweg abhängt.
export function streitfaelle({regeln, beziehung}, zusammen = () => true) {
  const nummer = new Map(regeln.map((regel, i) => [regel, i]));
  const faelle = new Map(), gesehen = new Set();
  for (const {a, b} of gleichstaende(regeln, regeln, zusammen)) {
    const [na, nb] = [nummer.get(a), nummer.get(b)];
    const paar = na < nb ? `${na} ${nb}` : `${nb} ${na}`;
    if (a.dekl === b.dekl || gesehen.has(paar)) continue; // dieselbe Regel (auch `.x, .y { … }`); jedes Paar einmal
    gesehen.add(paar);
    const folge = a.modul === b.modul ? (a.rang < b.rang ? '<' : '>') : beziehung(a.modul, b.modul);
    if (!folge) continue; // nie beide geladen
    for (const [eigenschaft, andere] of streitPaare(a, b)) {
      const x = deklaration(a, eigenschaft, na), y = deklaration(b, andere, nb);
      const schluessel = [x.platz, y.platz].sort().join('\n');
      if (!faelle.has(schluessel)) faelle.set(schluessel, []);
      faelle.get(schluessel).push(folge === 'offen' ? {offen: [x, y]} : folge === '<' ? {sieger: y, verlierer: x} : {sieger: x, verlierer: y});
    }
  }
  return faelle;
}

// Sieger eines Streitfalls: die Deklaration, die jede ihrer Begegnungen gewinnt (steht ein Platz doppelt, die letzte);
// null, wenn das vom Klickweg abhängt.
export function sieger(begegnungen) {
  const verliert = new Set(begegnungen.flatMap(begegnung => begegnung.offen ?? [begegnung.verlierer]).map(d => d.kennung));
  return begegnungen.map(begegnung => begegnung.sieger).find(d => d && !verliert.has(d.kennung)) ?? null;
}

const reihe = (x, y) => (x < y ? -1 : x > y ? 1 : 0);
const beteiligte = begegnungen => [...new Map(begegnungen.flatMap(begegnung => begegnung.offen ?? [begegnung.sieger, begegnung.verlierer]).map(d => [d.kennung, d])).values()]
  .sort((x, y) => reihe(x.platz, y.platz) || reihe(x.wert, y.wert) || reihe(x.datei, y.datei) || x.zeile - y.zeile);
// Gewinnt die Regel mit einer Bedingung mehr (`.x` gegen `@media (…) { .x }` dahinter) oder mit engeren Breiten
// (`max-width:1100px` gegen `max-width:640px` dahinter), überschreibt sie mit Absicht.
function bedingtMehr(oben_, unten) {
  if (oben_.rahmen.length > unten.rahmen.length && unten.rahmen.every((kopf, i) => oben_.rahmen[i] === kopf)) return true;
  const [vonO, bisO] = breite(oben_), [vonU, bisU] = breite(unten);
  return vonO >= vonU && bisO <= bisU && (vonO > vonU || bisO < bisU);
}

// Vergleicht die Streitfälle zweier Stände. `wechsel`: Streitfälle in beiden Ständen, deren Sieger wechselt (bei zwei
// Plätzen nach Platz, bei einem doppelten Platz nach Wert; bekommt der Sieger eines doppelten Platzes nur einen neuen
// Wert, ist das gewollt). `verloren`: neue Streitfälle, in denen eine neue oder veränderte Deklaration verliert (nicht
// gegen eine Regel mit einer Bedingung mehr), deren beide Seiten unverändert sind (dann hat sich etwas anderes
// geändert, etwa ein `className` oder ein Import) oder deren Sieger vom Klickweg abhängt. Gewinnt eine neue
// Deklaration gegen eine unveränderte, überschreibt sie mit Absicht und bleibt ungemeldet.
export function siegerBericht({alt, neu}) {
  const merkmal = (ort, datei, wert, wichtig) => `${ort}|${datei}|${wert}|${wichtig}`;
  const vorhanden = new Set(alt.regeln.flatMap(regel => [...regel.dekl].map(([eigenschaft, {wert, wichtig}]) => merkmal(platz(regel, eigenschaft), regel.datei, wert, wichtig))));
  const unveraendert = d => vorhanden.has(merkmal(d.platz, d.datei, d.wert, d.wichtig));
  const wechsel = [], verloren = [];
  for (const [schluessel, begegnungen] of neu.faelle) {
    const [erster, zweiter] = schluessel.split('\n');
    const name = d => d ? (erster === zweiter ? d.wert : d.platz) : 'offen';
    const jetzt = sieger(begegnungen), alle = beteiligte(begegnungen);
    if (alt.faelle.has(schluessel)) {
      const vorher = sieger(alt.faelle.get(schluessel));
      if (name(vorher) === name(jetzt) || (vorher && jetzt && !alle.some(d => name(d) === name(vorher)))) continue;
      wechsel.push({vorher, jetzt, beteiligt: alle, name});
    } else {
      const verlierer = alle.filter(d => !jetzt || name(d) !== name(jetzt));
      const geaendert = verlierer.filter(d => !unveraendert(d) && !(jetzt && bedingtMehr(jetzt, d)));
      if (!jetzt || geaendert.length || (verlierer.every(unveraendert) && unveraendert(jetzt))) verloren.push({jetzt, beteiligt: alle, geaendert, name});
    }
  }
  return {wechsel, verloren};
}

export function siegerVergleich(quelleAlt, quelleNeu, einstieg = EINSTIEG) {
  const stand = quelle => { const bestand = regelBestand(quelle, einstieg); return {...bestand, faelle: streitfaelle(bestand, klassenGruppen(quelle))}; };
  return siegerBericht({alt: stand(quelleAlt), neu: stand(quelleNeu)});
}

const deklText = d => `${d.platz}: ${d.wert}${d.wichtig ? ' !important' : ''} (${d.datei}:${d.zeile})`;
const ortText = d => d ? ` (${d.datei}:${d.zeile})` : '';

export function siegerText({wechsel, verloren}) {
  const zeilen = [];
  if (wechsel.length) zeilen.push(`Sieger wechselt (${wechsel.length}):`, ...wechsel.flatMap(({vorher, jetzt, beteiligt, name}) => [
    `  ${beteiligt.map(deklText).join(' gegen ')}`, `    alt gewinnt ${name(vorher)}${ortText(vorher)}, jetzt ${name(jetzt)}${ortText(jetzt)}`]));
  if (verloren.length) zeilen.push(`Neuer Gleichstand, verliert still (${verloren.length}):`, ...verloren.flatMap(({jetzt, beteiligt, geaendert, name}) => [
    `  ${beteiligt.map(deklText).join(' gegen ')}`, `    gewinnt ${name(jetzt)}${geaendert.length ? `; neu oder verändert: ${geaendert.map(name).join(', ')}` : ''}`]));
  return zeilen;
}

export function festerStand(wurzel = WURZEL) {
  return JSON.parse(fs.readFileSync(path.join(wurzel, FIXTURE), 'utf8'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argumente = process.argv.slice(2);
  const wert = name => { const stelle = argumente.indexOf(name); return stelle < 0 ? null : argumente[stelle + 1]; };
  if (argumente.includes('--sieger')) {
    const ref = wert('--sieger');
    if (!ref || ref.startsWith('--')) throw new Error('--sieger braucht einen Git-Stand, z. B. --sieger origin/test-live');
    const zeilen = siegerText(siegerVergleich(gitStand(ref), wert('--neu') ? gitStand(wert('--neu')) : arbeitsordner()));
    console.log(zeilen.length ? zeilen.join('\n') : 'Kein Sieger wechselt, keine neue Regel verliert still.');
  } else if (argumente.includes('--nachgeladen')) {
    const paare = nachgeladenPaare(), fest = festeNachgeladen();
    const neu = paare.filter(paar => !fest.includes(paarSchluessel(paar)));
    console.log(paare.length ? paare.map(paarText).join('\n') : 'Keine Gleichstände zwischen nachgeladenen Dateien.');
    if (neu.length) console.log(`\nNicht in ${NACHGELADEN_FIXTURE} (beheben, etwa mit eigener Klasse oder mehr Spezifität; die Liste verlängert nur, wer es im PR begründet):\n${neu.map(paarText).join('\n')}`);
    if (argumente.includes('--schreiben')) {
      const bleiben = [...new Set(paare.map(paarSchluessel))].filter(schluessel => fest.includes(schluessel)).sort();
      fs.writeFileSync(path.join(WURZEL, NACHGELADEN_FIXTURE), `${JSON.stringify(bleiben, null, 2)}\n`);
      console.log(`${NACHGELADEN_FIXTURE}: ${fest.length - bleiben.length} behobene Paare gestrichen, ${bleiben.length} bleiben.`);
    }
  } else {
    const quelleNeu = wert('--neu') ? gitStand(wert('--neu')) : arbeitsordner();
    const quelleAlt = wert('--alt') ? gitStand(wert('--alt')) : arbeitsordner();
    const fest = wert('--alt') ? startPaket(quelleAlt) : festerStand();
    const neuPaket = startPaket(quelleNeu);
    console.log(`Startpaket alt: ${fest.css.join(', ')}\nStartpaket neu: ${neuPaket.css.join(', ')}`);
    const pakete = [...neuPaket.pakete.filter(name => !fest.pakete.includes(name)).map(name => `+${name}`), ...fest.pakete.filter(name => !neuPaket.pakete.includes(name)).map(name => `-${name}`)];
    if (pakete.length) console.log(`Pakete im Startpaket: ${pakete.join(', ')}`);
    const zeilen = wanderBericht({alt: ordnung(quelleAlt, fest.css), neu: ordnung(quelleNeu), quelleAlt, quelleNeu});
    console.log(zeilen.length ? zeilen.join('\n') : 'Keine Regelpaare, die ihren Sieger wechseln können.');
    if (argumente.includes('--schreiben')) {
      fs.writeFileSync(path.join(WURZEL, FIXTURE), `${JSON.stringify({css: neuPaket.css, pakete: neuPaket.pakete}, null, 2)}\n`);
      console.log(`${FIXTURE} neu geschrieben.`);
    }
  }
}
