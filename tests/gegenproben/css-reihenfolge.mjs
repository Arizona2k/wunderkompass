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
const S_WANDER = 'Sieger alt gegen neu: Wanderung';
const S_SCHIEB = 'Sieger alt gegen neu: Verschiebung';
const OHNE_GIT = 'Dateiliste ohne Git';
const MIT_GIT = 'Dateiliste mit Git: Namen mit Umlaut';
const S_SPEZ = 'Sieger alt gegen neu: geänderte Spezifität';
const S_DOPPELT = 'Sieger alt gegen neu: doppelter Platz';
const S_NEU = 'Sieger alt gegen neu: neue Gleichstände';
const CHUNKS = 'Ladewege: geteilte Chunks wie Vite';
const ABGLEICH = 'Abgleich mit dem Build: Modell gegen Vites Listen';
const BUILD_TEILE = 'Build: nachgeladene Teile wie im Plugin';
const NACH_FIX = 'Nachgeladen: Paare, deren Sieger vom Klickweg abhängt';
const SELBST_SCHLUSS = 'Selbstprüfung: Schluss-Teil jeder Regel der App';
const SELBST_PAARE = 'Selbstprüfung: Paarsuche gegen die Zählung';
const PLUGIN = 'Build-Plugin: hält bei einer Abweichung';
const ARTEN = 'Paarsuche: jede Art von Schluss-Teil gegen jede';
const B = 'build/start-paket.ts';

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
    alt: '  if (a.verneint.some(klasse => b.klassen.includes(klasse)) || b.verneint.some(klasse => a.klassen.includes(klasse))) return [];\n', neu: '', erwartet: [GEGEN] },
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
    alt: "  for (const datei of frueherNachgeladen) {\n    const wurzel = `${FRUEHER_NACHGELADEN} ${datei}`;\n    teile.push({wurzel, css: [datei], reihe: () => 'offen', module: new Set()});\n    wurzeln.set(wurzel, new Set([einstieg]));\n  }",
    neu: "  if (frueherNachgeladen.length) {\n    teile.push({wurzel: FRUEHER_NACHGELADEN, css: frueherNachgeladen, reihe: (x, y) => (frueherNachgeladen.indexOf(x) < frueherNachgeladen.indexOf(y) ? '<' : '>'), module: new Set()});\n    wurzeln.set(FRUEHER_NACHGELADEN, new Set([einstieg]));\n  }", erwartet: [MEHRERE] },
  { kennung: 'css-wege-zweimal-geladen', name: 'Schon geladenes CSS rückt im Teil neu ein', datei: S,
    alt: '      if (vorher.has(x) && vorher.has(y)) continue;\n', neu: '', erwartet: [KETTE] },
  { kennung: 'css-wege-teil-verdreht', name: 'Reihenfolge im Teil verdreht', datei: S,
    alt: '        else moeglich.add(reihe);', neu: "        else moeglich.add(reihe === '<' ? '>' : '<');", erwartet: [KETTE] },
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
  { kennung: 'css-paar-verschiedene-elemente', name: 'Klassen an verschiedenen Elementen zählen als ein Element (Schlussprüfung V1; seit W.2 in streitIn, auch `p.a` gegen `li.a`)', datei: S,
    alt: "  if (a.schluss.element && b.schluss.element && a.schluss.element !== b.schluss.element) return []; // `p.a` nie zugleich `li.a`\n", neu: '', erwartet: [ELEMENT, ARTEN] },
  { kennung: 'css-paar-element-nur-eine-seite', name: 'Klasse mit Element gegen Klasse ohne Element fehlt (Nachprüfung der Schlussprüfung, N2)', datei: S,
    alt: 'mitKlasse.filter(b => a.schluss.klassen.some(', neu: 'mitKlasse.filter(b => !a.schluss.element && a.schluss.klassen.some(', erwartet: [ELEMENT] },
  { kennung: 'css-paar-element-nur-andere-seite', name: 'Klasse ohne Element gegen Klasse mit Element fehlt (vierte Code-Runde)', datei: S,
    alt: 'mitKlasse.filter(b => a.schluss.klassen.some(', neu: 'mitKlasse.filter(b => !b.schluss.element && a.schluss.klassen.some(', erwartet: [ELEMENT] },
  { kennung: 'css-paar-nur-vorfahren-zusammen', name: 'Paar zählt, wenn nur die Vorfahren zusammenstehen (Nachprüfung der Schlussprüfung, N2)', datei: S,
    alt: 'x !== y && zusammen(x, y)))) : [];', neu: 'x !== y && true))) : [];', erwartet: [ELEMENT] },
  { kennung: 'css-breite-gross-not', name: '`NOT` in Großbuchstaben schränkt ein (Schlussprüfung K1)', datei: S,
    alt: '\\b(not|only|or)\\b/i', neu: '\\b(not|only|or)\\b/', erwartet: [GLEICH] },
  { kennung: 'css-breite-or-gelesen', name: '`or` in @media schränkt ein (Schlussprüfung K2)', datei: S,
    alt: '(not|only|or)\\b/i', neu: '(not|only)\\b/i', erwartet: [GLEICH] },
  { kennung: 'css-wander-neue-datei-still', name: 'Datei, die nur ein Stand lädt, fehlt im Wanderbericht (Schlussprüfung V2)', datei: S,
    alt: "  for (const datei of dateien) if (geladenAlt.has(datei) !== geladenNeu.has(datei)) zeilen.push(", neu: "  for (const datei of []) if (geladenAlt.has(datei) !== geladenNeu.has(datei)) zeilen.push(", erwartet: [WANDER] },
  { kennung: 'sieger-ohne-rang', name: 'Regeln im selben CSS-Modul werden nicht verglichen (Umbau-Schritt 3, W.1)', datei: S,
    alt: "a.modul === b.modul ? (a.rang < b.rang ? '<' : '>') : beziehung(a.modul, b.modul)", neu: 'beziehung(a.modul, b.modul)', erwartet: [S_WANDER, S_SCHIEB] },
  { kennung: 'sieger-rang-verdreht', name: 'Im selben CSS-Modul gewinnt die frühere Regel', datei: S,
    alt: "(a.rang < b.rang ? '<' : '>')", neu: "(a.rang > b.rang ? '<' : '>')", erwartet: [S_WANDER, S_SCHIEB] },
  { kennung: 'sieger-platz-mit-datei', name: 'Platz hängt an der Datei: Wanderung gilt als neue Regel', datei: S,
    alt: 'const platz = (regel, eigenschaft) => `«', neu: 'const platz = (regel, eigenschaft) => `${regel.datei} «', erwartet: [S_WANDER] },
  { kennung: 'sieger-ohne-offen', name: 'Offene Reihenfolge zählt als fest', datei: S,
    alt: "folge === 'offen' ? {offen: [x, y]} : ", neu: '', erwartet: [S_DOPPELT] },
  { kennung: 'sieger-erste-begegnung', name: 'Sieger ist der Gewinner der ersten Begegnung, nicht der aller Begegnungen', datei: S,
    alt: '.find(d => d && !verliert.has(d.kennung))', neu: '.find(d => d)', erwartet: [S_SCHIEB] },
  { kennung: 'sieger-neue-verlierer-still', name: 'Neue oder veränderte Regel, die verliert, wird nicht gemeldet', datei: S,
    alt: 'if (!jetzt || geaendert.length || ', neu: 'if (!jetzt || ', erwartet: [S_SPEZ, S_NEU] },
  { kennung: 'sieger-beide-unveraendert-still', name: 'Neuer Gleichstand zweier unveränderter Regeln (neue className) wird nicht gemeldet', datei: S,
    alt: ' || (verlierer.every(unveraendert) && unveraendert(jetzt))', neu: '', erwartet: [S_NEU] },
  { kennung: 'sieger-datei-egal', name: 'Regel, die in eine andere Datei wandert, gilt als unverändert', datei: S,
    alt: '`${ort}|${datei}|${wert}|${wichtig}`', neu: '`${ort}|${wert}|${wichtig}`', erwartet: [S_SPEZ] },
  { kennung: 'sieger-bedingung-egal', name: 'Neue Regel, die gegen eine mit mehr Bedingung verliert, wird gemeldet', datei: S,
    alt: ' && !(jetzt && bedingtMehr(jetzt, d))', neu: '', erwartet: [S_NEU] },
  { kennung: 'sieger-bedingung-umgekehrt', name: 'Bedingung vorn und Grundregel dahinter gilt als gewollt', datei: S,
    alt: 'bedingtMehr(jetzt, d)', neu: 'bedingtMehr(d, jetzt)', erwartet: [S_NEU] },
  { kennung: 'sieger-gleiche-breite-enger', name: 'Gleiche Breite zählt als engere', datei: S,
    alt: ' && (vonO > vonU || bisO < bisU);', neu: ';', erwartet: [S_SPEZ, S_NEU] },
  { kennung: 'sieger-doppelt-nach-platz', name: 'Doppelter Platz: Sieger nach Platz statt nach Wert', datei: S,
    alt: '(erster === zweiter ? d.wert : d.platz)', neu: 'd.platz', erwartet: [S_DOPPELT] },
  { kennung: 'sieger-neuer-wert-gemeldet', name: 'Neuer Wert beim Sieger meldet einen Wechsel', datei: S,
    alt: ' || (vorher && jetzt && !alle.some(d => name(d) === name(vorher)))', neu: '', erwartet: [S_DOPPELT] },
  { kennung: 'chunk-ohne-schnitt', name: 'Nachgeladener Teil ohne geteilte Chunks: CSS in Modulreihenfolge (W.2)', datei: S,
    alt: "const chunkVon = datei => erreicht.get(datei).join('\\n');", neu: "const chunkVon = () => '';", erwartet: [CHUNKS] },
  { kennung: 'chunk-nachbarn-fest', name: 'Zwei Nachbar-Chunks gelten als fest geordnet', datei: S,
    alt: "      return 'offen';\n    };\n    return {css, reihe};", neu: "      return rang.get(x) < rang.get(y) ? '<' : '>';\n    };\n    return {css, reihe};", erwartet: [CHUNKS, ABGLEICH] },
  { kennung: 'chunk-import-hinten', name: 'CSS eines importierten Chunks steht hinter dem eigenen', datei: S,
    alt: "      if (darunter(cy).has(cx)) return '<';", neu: "      if (darunter(cy).has(cx)) return '>';", erwartet: [CHUNKS] },
  { kennung: 'chunk-nur-direkt', name: 'Nur direkt importierte Chunks stehen vorn, nicht deren Importe', datei: S,
    alt: 'for (const tiefer of [ziel, ...darunter(ziel)])', neu: 'for (const tiefer of [ziel])', erwartet: [CHUNKS] },
  { kennung: 'chunk-rang-verdreht', name: 'Im Chunk steht das CSS gegen die Ausführungsreihenfolge', datei: S,
    alt: "if (cx === cy) return rang.get(x) < rang.get(y) ? '<' : '>';", neu: "if (cx === cy) return rang.get(x) > rang.get(y) ? '<' : '>';", erwartet: [CHUNKS] },
  { kennung: 'chunk-offen-egal', name: 'Offene Reihenfolge im Teil zählt für die Beziehung wie fest', datei: S,
    alt: "if (reihe === 'offen') moeglich.add('<').add('>');", neu: "if (reihe === 'offen') moeglich.add('<');", erwartet: [CHUNKS] },
  { kennung: 'abgleich-reihe-egal', name: 'Abgleich übersieht eine umgekehrte Reihenfolge', datei: S,
    alt: "      if (teil.reihe(beide[i], beide[j]) === '>') zeilen.push(", neu: "      if (false) zeilen.push(", erwartet: [ABGLEICH] },
  { kennung: 'abgleich-menge-egal', name: 'Abgleich übersieht CSS, das nur Vite lädt', datei: S,
    alt: "    if (nurVite.length) zeilen.push(`${wurzel}: nur bei Vite ${nurVite.join(', ')}`);\n", neu: '', erwartet: [ABGLEICH] },
  { kennung: 'abgleich-fremder-teil-egal', name: 'Abgleich übersieht einen Teil, den nur Vite nachlädt', datei: S,
    alt: '      if (css.length) zeilen.push(`${wurzel}: Vite lädt', neu: '      if (false) zeilen.push(`${wurzel}: Vite lädt', erwartet: [ABGLEICH] },
  { kennung: 'build-teile-mit-start', name: 'Plugin zählt das CSS der ersten Seite zum nachgeladenen Teil', datei: B,
    alt: '.filter(css=>!start.includes(css))', neu: '', erwartet: [BUILD_TEILE] },
  { kennung: 'build-teile-pakete', name: 'Plugin zählt nachgeladene Pakete als Teil der App', datei: B,
    alt: "||fassade.includes('/node_modules/')", neu: '', erwartet: [BUILD_TEILE] },
  { kennung: 'nachgeladen-paare-falsch', name: 'Liste `--nachgeladen` nimmt fest geordnete statt offener Paare', datei: S,
    alt: "if (beziehung(dateien[i], dateien[j]) === 'offen') paare.push(", neu: "if (beziehung(dateien[i], dateien[j]) === '<') paare.push(", erwartet: [NACH_FIX] },
  { kennung: 'nachgeladen-schluessel-mit-zeile', name: 'Schlüssel der Fixture hängt an der Zeile', datei: S,
    alt: 'export const paarSchluessel = paar => paarZeile(paar, regel => regel.datei);', neu: 'export const paarSchluessel = paar => paarZeile(paar, regel => `${regel.datei}:${regel.zeile}`);', erwartet: [NACH_FIX] },
  { kennung: 'schluss-element-ohne-ziffer', name: 'Schluss-Teil liest `h4` als `h` (W.2, Selbstprüfung)', datei: S,
    alt: "element: letzter.match(/^[a-zA-Z][\\w-]*/)", neu: "element: letzter.match(/^[a-zA-Z]+/)", erwartet: [SELBST_SCHLUSS] },
  { kennung: 'paar-index-erster-schluessel', name: 'Index kennt je Regel nur ihren ersten Schlüssel (Element gegen beides fehlt)', datei: S,
    alt: 'for (const b of regelnB) for (const s of schluessel(b))', neu: 'for (const b of regelnB) for (const s of schluessel(b).slice(0, 1))', erwartet: [ARTEN] },
  { kennung: 'paar-doppelt', name: 'Paar über zwei Schlüssel zweimal gemeldet', datei: S,
    alt: '      if (gesehen.has(b)) continue;\n', neu: '', erwartet: [ARTEN, SELBST_PAARE] },
  { kennung: 'paar-ohne-schluessel-erste-klasse', name: 'Zwei Klassen am selben Element: nur die erste Klasse von a zählt', datei: S,
    alt: 'a.schluss.klassen.some(x => b.schluss.klassen.some(y => x !== y && zusammen(x, y)))', neu: 'a.schluss.klassen.slice(0, 1).some(x => b.schluss.klassen.some(y => x !== y && zusammen(x, y)))', erwartet: [SELBST_PAARE] },
  { kennung: 'paar-ohne-schluessel-eine-klasse', name: 'Zwei Klassen am selben Element: nur Regeln mit einer Klasse im Schluss-Teil', datei: S,
    alt: 'const mitKlasse = regelnB.filter(b => b.schluss.klassen.length);', neu: 'const mitKlasse = regelnB.filter(b => b.schluss.klassen.length === 1);', erwartet: [SELBST_PAARE] },
  { kennung: 'ohne-git-kein-ersatz', name: 'Dateiliste: ohne Git bricht sie ab statt die Ordner zu durchsuchen', datei: S,
    alt: '      // weiter ohne Git\n', neu: '      throw new Error(\'kein Git\');\n', erwartet: [OHNE_GIT] },
  { kennung: 'ohne-git-ungeordnet', name: 'Dateiliste ohne Git: nicht sortiert', datei: S,
    alt: '  return gefunden.sort();', neu: '  return gefunden;', erwartet: [OHNE_GIT] },
  { kennung: 'ohne-git-flach', name: 'Dateiliste ohne Git: Unterordner fehlen', datei: S,
    alt: '      if (eintrag.isDirectory()) durchsuche(datei);\n      else if', neu: '      if', erwartet: [OHNE_GIT] },
  // Schlussprüfung W, B2: Git-Listen mit -z und sortiert.
  { kennung: 'git-ohne-z', name: 'Dateiliste mit Git: ohne -z fallen Namen mit Umlaut still heraus', datei: S,
    alt: "['ls-files', '-z', '--cached', '--others', '--exclude-standard', ...CODE_ORDNER], {cwd: wurzel, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']})\n        .split('\\0')",
    neu: "['ls-files', '--cached', '--others', '--exclude-standard', ...CODE_ORDNER], {cwd: wurzel, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']})\n        .split('\\n')", erwartet: [MIT_GIT] },
  { kennung: 'git-ungeordnet', name: 'Dateiliste mit Git: neue Dateien stehen hinter den bekannten', datei: S,
    alt: 'fs.existsSync(path.join(wurzel, datei))).sort();', neu: 'fs.existsSync(path.join(wurzel, datei)));', erwartet: [MIT_GIT] },
  { kennung: 'git-stand-ohne-z', name: 'Git-Stand: ohne -z fehlen Namen mit Umlaut', datei: S,
    alt: "['ls-tree', '-r', '-z', '--name-only', ref], {cwd: wurzel, encoding: 'utf8'}).split('\\0')",
    neu: "['ls-tree', '-r', '--name-only', ref], {cwd: wurzel, encoding: 'utf8'}).split('\\n')", erwartet: [MIT_GIT] },
  { kennung: 'sieger-bedingung-ohne-praefix', name: 'Sieger: mehr Bedingungen gelten als Absicht, auch wenn vorn andere stehen', datei: S,
    alt: 'oben_.rahmen.length > unten.rahmen.length && unten.rahmen.every((kopf, i) => oben_.rahmen[i] === kopf)', neu: 'oben_.rahmen.length > unten.rahmen.length', erwartet: [S_NEU] },
  { kennung: 'plugin-ohne-teileabgleich', name: 'Build-Plugin: Abweichung der nachgeladenen Teile hält den Build nicht an', datei: B,
    alt: '   if(abweichungen.length)this.error([', neu: '   if(false)this.error([', erwartet: [PLUGIN] },
  { kennung: 'plugin-teile-ohne-start', name: 'Build-Plugin: nachgeladene Teile zählen das CSS der ersten Seite mit', datei: B,
    alt: 'nachgeladenCss(bundle,root,css))', neu: 'nachgeladenCss(bundle,root,[]))', erwartet: [PLUGIN] },
];
