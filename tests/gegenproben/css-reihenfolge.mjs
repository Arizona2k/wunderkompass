// Gegenproben zur statischen CSS-Prüfung (scripts/css-reihenfolge.mjs, PR #150).
// Lauf: node scripts/gegenprobe.mjs css-reihenfolge
const S = 'scripts/css-reihenfolge.mjs';
const IMPORTE = 'Importe: Reihenfolge, Typen und nachgeladene Teile';
const START = 'Startpaket: CSS in Ausführungsreihenfolge';
const FIXTURE = 'Startpaket: CSS-Reihenfolge und Pakete wie in der Fixture';
const WEGE = 'Ladewege: Reihenfolge nachgeladener Dateien';
const KETTE = 'Ladewege: Kette, schon Geladenes, Lader im Startpaket';
const ECHT = 'Echter Fall: Lernreisen fest statt nachgeladen';
const GRUPPEN = 'Klassengruppen: zusammengesetzte className';
const BUILD = 'Build: Vites Liste wie im Plugin';
const W1 = 'Fester Fall W1';
const GEGEN = 'Gegenfälle: kein Gleichstand';
const GLEICH = 'Gleichstände: Rahmen, Kurzformen, Wichtigkeit';
const MEHRERE = 'Echter Fall: mehrere Bereiche zugleich fest';
const SCHLUSS = 'Schluss-Teil: Element, Klassen, Pseudoelement';
const ELEMENT = 'Fester Fall: zwei Klassen am selben Element';
const WANDER = 'Wanderbericht: neue oder entfallene Datei';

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
  { kennung: 'css-paar-rahmen-egal', name: 'Sich ausschließende Breiten zählen als Gleichstand', datei: S,
    alt: '  return Math.max(vonA, vonB) <= Math.min(bisA, bisB);', neu: '  return true;', erwartet: [GEGEN] },
  { kennung: 'css-paar-ebene-egal', name: 'Andere @layer zählt als Gleichstand', datei: S,
    alt: '  if (ebenen(a) !== ebenen(b)) return false;\n', neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-rahmen-streng', name: '@media gegen ohne Rahmen zählt nicht (B2)', datei: S,
    alt: 'if (!rahmenTreffen(a, b) || ', neu: "if (a.rahmen.join(' ') !== b.rahmen.join(' ') || ", erwartet: [ECHT, GLEICH] },
  { kennung: 'css-paar-pseudo-egal', name: '::before gegen das Element selbst zählt', datei: S,
    alt: ' || a.schluss.pseudo !== b.schluss.pseudo', neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-not-nur-a', name: ':not zählt nur auf Seite a', datei: S,
    alt: ' || b.verneint.some(klasse => a.klassen.includes(klasse))', neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-wichtig-egal', name: '!important gegen normal zählt als Gleichstand', datei: S,
    alt: '      if (x.wichtig !== y.wichtig) continue;\n', neu: '', erwartet: [GEGEN] },
  { kennung: 'css-paar-klassen-egal', name: 'Klassen ohne gemeinsamen className zählen', datei: S,
    alt: '!nurA.some(x => nurB.some(y => zusammen(x, y)))', neu: 'false', erwartet: [W1, GEGEN] },
  { kennung: 'css-paar-ohne-kurzformen', name: 'Kurzform gegen Langform zählt nicht', datei: S,
    alt: ' : KURZFORMEN[eigenschaft]?.test(andere) || KURZFORMEN[andere]?.test(eigenschaft)', neu: ' : false', erwartet: [GLEICH] },
  { kennung: 'css-wege-ohne-bestand', name: 'Schon geladenes CSS zählt nicht', datei: S,
    alt: 'const vorher = sicher.get(teil.wurzel)', neu: 'const vorher = new Set()', erwartet: [WEGE] },
  { kennung: 'css-wege-ohne-schein-teil', name: 'Was laut Fixture nachlud, fehlt im alten Stand (B1)', datei: S,
    alt: '  for (const datei of frueherNachgeladen) {', neu: '  for (const datei of []) {', erwartet: [W1, ECHT, MEHRERE] },
  { kennung: 'css-wege-ein-schein-teil', name: 'Ein Schein-Teil für alle früher nachgeladenen Dateien (Nachprüfung W1)', datei: S,
    alt: "  for (const datei of frueherNachgeladen) {\n    const wurzel = `${FRUEHER_NACHGELADEN} ${datei}`;\n    teile.push({wurzel, css: [datei], module: new Set()});\n    wurzeln.set(wurzel, new Set([einstieg]));\n  }",
    neu: '  if (frueherNachgeladen.length) {\n    teile.push({wurzel: FRUEHER_NACHGELADEN, css: frueherNachgeladen, module: new Set()});\n    wurzeln.set(FRUEHER_NACHGELADEN, new Set([einstieg]));\n  }', erwartet: [MEHRERE] },
  { kennung: 'css-wege-zweimal-geladen', name: 'Schon geladenes CSS rückt im Teil neu ein', datei: S,
    alt: '      if (vorher.has(x) && vorher.has(y)) continue;\n', neu: '', erwartet: [KETTE] },
  { kennung: 'css-wege-teil-verdreht', name: 'Reihenfolge im Teil verdreht', datei: S,
    alt: "moeglich.add(rx < ry ? '<' : '>')", neu: "moeglich.add(rx < ry ? '>' : '<')", erwartet: [KETTE] },
  { kennung: 'css-wege-geladen-zieht-mit', name: 'Schon geladenes CSS zieht hinter Neues', datei: S,
    alt: "      if (vorher.has(x)) { if (ry >= 0) moeglich.add('<'); }\n      else if (vorher.has(y))", neu: '      if (vorher.has(y))', erwartet: [KETTE] },
  { kennung: 'css-wege-eine-runde', name: 'Sicherer Bestand nach nur einer Runde', datei: S,
    alt: 'for (let geaendert = true; geaendert;) {', neu: 'for (let geaendert = true, runde = 0; geaendert && runde++ < 1;) {', erwartet: [KETTE] },
  { kennung: 'css-wege-lader-im-start', name: 'Lader im Startpaket zählt nur über andere Teile', datei: S,
    alt: 'const wege = paket.module.has(lader) ? [new Set()] : ', neu: 'const wege = ', erwartet: [KETTE] },
  { kennung: 'css-wege-start-hinten', name: 'Startpaket hinter Nachgeladenem (andere Seite)', datei: S,
    alt: "if (sy >= 0) return alle.has(x) ? '>' : null;", neu: "if (sy >= 0) return alle.has(x) ? '<' : null;", erwartet: [WEGE, KETTE] },
  { kennung: 'css-gruppen-ohne-vorlage', name: 'Klassen aus `${…}` fehlen in der Gruppe', datei: S,
    alt: ' texte.push(...innen.texte);', neu: '', erwartet: [GRUPPEN] },
  { kennung: 'css-build-ohne-importe', name: 'Plugin übersieht das CSS importierter Chunks', datei: 'build/start-paket.ts',
    alt: '  (teil.imports??[]).forEach(besuche);\n', neu: '', erwartet: [BUILD] },
  { kennung: 'css-build-node-modules', name: 'Plugin zählt CSS aus Paketen mit', datei: 'build/start-paket.ts',
    alt: "||pfad.includes('/node_modules/')", neu: '', erwartet: [BUILD] },
  { kennung: 'css-wege-nachgeladen-vorn', name: 'Nachgeladenes CSS steht vor dem Startpaket', datei: S,
    alt: "if (sx >= 0) return alle.has(y) ? '<' : null;", neu: "if (sx >= 0) return alle.has(y) ? '>' : null;", erwartet: [WEGE, W1] },
  { kennung: 'css-schluss-klammer-trennt', name: 'Klammern teilen den Schluss-Teil (Nachprüfung W2)', datei: S,
    alt: "rest += '()'; }", neu: "rest += ' '; }", erwartet: [SCHLUSS, GLEICH] },
  { kennung: 'css-breite-not-gelesen', name: '`not` in @media schränkt ein (Nachprüfung K2)', datei: S,
    alt: '\\b(not|only|or)\\b', neu: '\\b(only|or)\\b', erwartet: [GLEICH] },
  { kennung: 'css-breite-komma-gelesen', name: 'Komma in @media schränkt ein (Nachprüfung K2)', datei: S,
    alt: '/,|\\b(not|only|or)\\b/', neu: '/\\b(not|only|or)\\b/', erwartet: [GLEICH] },
  { kennung: 'css-breite-em-als-px', name: 'em in @media gelesen wie px (Nachprüfung K4)', datei: S,
    alt: '-width:([\\d.]+)px\\)/g', neu: '-width:([\\d.]+)(?:px|r?em)\\)/g', erwartet: [GLEICH] },
  { kennung: 'css-gruppen-ohne-tiefe', name: 'Ausdruck endet an der ersten inneren Klammer (Nachprüfung K3)', datei: S,
    alt: "zeichen === '{' || zeichen === '(' || zeichen === '[') tiefe++;", neu: "zeichen === '{' || zeichen === '(' || zeichen === '[') {}", erwartet: [GRUPPEN] },
  { kennung: 'css-paar-ohne-schluessel', name: 'Zwei Klassen am selben Element ohne gemeinsamen Schlüssel fehlen (Schlussprüfung V1)', datei: S,
    alt: '    for (const b of [...schluessel(a).flatMap(s => index.get(s) ?? []), ...ohneSchluessel]) {', neu: '    for (const b of schluessel(a).flatMap(s => index.get(s) ?? [])) {', erwartet: [ELEMENT] },
  { kennung: 'css-paar-verschiedene-elemente', name: 'Klassen an verschiedenen Elementen zählen als ein Element (Schlussprüfung V1)', datei: S,
    alt: '!(a.schluss.element && b.schluss.element) && ', neu: '', erwartet: [ELEMENT] },
  { kennung: 'css-paar-element-nur-eine-seite', name: 'Klasse mit Element gegen Klasse ohne Element fehlt (Nachprüfung der Schlussprüfung, N2)', datei: S,
    alt: 'mitKlasse.filter(b => !(a.schluss.element', neu: 'mitKlasse.filter(b => !a.schluss.element && !(a.schluss.element', erwartet: [ELEMENT] },
  { kennung: 'css-paar-element-nur-andere-seite', name: 'Klasse ohne Element gegen Klasse mit Element fehlt (vierte Code-Runde)', datei: S,
    alt: 'mitKlasse.filter(b => !(a.schluss.element', neu: 'mitKlasse.filter(b => !b.schluss.element && !(a.schluss.element', erwartet: [ELEMENT] },
  { kennung: 'css-paar-nur-vorfahren-zusammen', name: 'Paar zählt, wenn nur die Vorfahren zusammenstehen (Nachprüfung der Schlussprüfung, N2)', datei: S,
    alt: 'x !== y && zusammen(x, y)))) : [];', neu: 'x !== y && true))) : [];', erwartet: [ELEMENT] },
  { kennung: 'css-breite-gross-not', name: '`NOT` in Großbuchstaben schränkt ein (Schlussprüfung K1)', datei: S,
    alt: '\\b(not|only|or)\\b/i', neu: '\\b(not|only|or)\\b/', erwartet: [GLEICH] },
  { kennung: 'css-breite-or-gelesen', name: '`or` in @media schränkt ein (Schlussprüfung K2)', datei: S,
    alt: '(not|only|or)\\b/i', neu: '(not|only)\\b/i', erwartet: [GLEICH] },
  { kennung: 'css-wander-neue-datei-still', name: 'Datei, die nur ein Stand lädt, fehlt im Wanderbericht (Schlussprüfung V2)', datei: S,
    alt: "  for (const datei of dateien) if (geladenAlt.has(datei) !== geladenNeu.has(datei)) zeilen.push(", neu: "  for (const datei of []) if (geladenAlt.has(datei) !== geladenNeu.has(datei)) zeilen.push(", erwartet: [WANDER] },
];
