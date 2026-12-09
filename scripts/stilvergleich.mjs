#!/usr/bin/env node
// Stilvergleich der Seiten (Bauplan Hülle, W.3; Technik-Prüfung M2): Für die 17 Ansichten des Rundgangs
// (tests/browser/rundgang.mjs) bei 390 px (Handy mit Touch) und 1440 px liest das Werkzeug die berechneten Stile jedes
// Elements in `main` und in offenen Dialogen aus zwei Builds und vergleicht sie. Kopf, Leiste und Fuß liegen außerhalb.
// Wofür: Ein Umbau der Hülle (Schritt 3a) soll in den Seiten nichts ändern. Die statische Prüfung (scripts/css-reihenfolge.mjs)
// sieht Regeln und Gleichstände, dieser Vergleich sieht, was im Browser ankommt; jeder Unterschied ist ein Befund.
//
// Aufruf: node scripts/stilvergleich.mjs --alt <dist-Ordner> [--neu dist] [--nur Start,Spiel] [--karten id,…] [--breiten 390,1440]
//   --karten  zusätzlich diese Wissenskarten (IDs aus app/world-catalog.json), etwa alle Karten mit Klassen einer Regel, die
//             zwischen Startpaket und nachgeladenem Teil wandert: Solche Karten fehlten dem Vergleich in PR #148 (V1).
//             Mit `--nur ''` nur die Karten.
// Relative Pfade gelten ab der Wurzel des Repositorys, gleich aus welchem Ordner man startet (wie QA_DIST im Harness).
// Den alten Stand einmal bauen, bevor die erste CSS-Änderung kommt (Ordner im Scratchpad, nicht im Repository):
//   git worktree add --detach <ordner> origin/test-live
//   (cd <ordner> && pnpm install --frozen-lockfile --prefer-offline && pnpm run build)
//   node scripts/stilvergleich.mjs --alt <ordner>/dist
// Selbstprüfung: Derselbe Build gegen sich selbst (`--alt dist --neu dist`) ergibt 0 Unterschiede (geprobt bei W.3).
// Ergebnis auf der Konsole (gleiche Unterschiede zusammengefasst, mit Anzahl und Beispiel) und ganz in
// .qa-output/stilvergleich/bericht.json. Exit 0 ohne Unterschied, 1 mit Unterschieden, 2 bei Fehlern (Aufruf, Browserfehler,
// fehlende Ansicht).
//
// Gleiche Bedingungen auf beiden Seiten: frischer Kontext je Ansicht, fester Pass (createSave), feste Entdeckung des Tages
// (festeTagesentdeckung), Math.random mit festem Startwert (Startmotiv, Pfad, Reihenfolgen), reduzierte Bewegung, Schriften
// geladen, alle Aufklapper offen (oeffneAnsicht), Animationen am Ende (endliche) oder am Anfang (endlose).
// Zuordnung über den Weg von der Wurzel: je Stufe Tag und Klassen, bei gleichen Geschwistern eine Nummer. Ein eingefügtes
// Element verschiebt so nur Geschwister derselben Art und erscheint als „nur neu“.
// Beide Stände laufen mit den Ansichten und Hilfen des Arbeitsstands (ANSICHTEN, harness.mjs, createSave). Kopf und Leiste
// finden diese nur über Rolle und Namen („Entdeckerpass öffnen“), die Seiten über ihre eigenen Klassen. Benennt ein Umbau
// einen solchen Namen oder eine Klasse einer Seite um, findet ein Stand die Ansicht nicht, und der Vergleich endet mit
// Exit 2 statt mit einem Unterschied: dann für beide Stände einen gemeinsamen Selektor nehmen (Code-Prüfung W, S1).
// Grenzen: Zustände wie :hover, :focus-visible und :active liest der Vergleich nicht, ::before und ::after nur mit Inhalt,
// eigene Eigenschaften (--kern-*) nur über ihre Wirkung. Nur Chromium: Gezählt wird, was die Regeln ergeben, nicht wie eine
// Engine zeichnet (dafür die Suiten und die Screenshots des design-pruefer).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const BREITEN = {390: {width: 390, height: 844, touch: true}, 1440: {width: 1440, height: 900, touch: false}};
// Was gelesen wird: die Seite selbst und Dialoge (der Pass liegt als Dialog über der Startseite, außerhalb von `main`).
export const WURZELN = ['main', '[role=dialog]'];
const TRENNER = '\u0001';
// Verweise auf Kennungen aus Reacts useId (`url("#_r_16_-arrow")`, etwa Pfeilspitzen in Schaubildern) hängen davon ab, in
// welcher Reihenfolge nachgeladene Teile zeichnen; in der Selbstprüfung wechselten sie zwischen zwei Läufen desselben Builds.
// Formen: React 19.1 und später `_r_1a_`, davor `«r1a»` und `:r1a:`. Eigene Kennungen (`#pfeil`) bleiben.
export const USE_ID = /#(?:_r_[0-9a-z]+_|«r[0-9a-z]+»|:r[0-9a-z]+:)/g;
export const USE_ID_ERSATZ = '#(useId)';

// Läuft in der Seite (als Text übergeben, darum nur Seitenglobale): Weg und Stilwerte jedes Elements unter den Wurzeln.
// Die Werte eines Elements kommen als ein Text in der Reihenfolge von `eigenschaften`; verglichen wird erst der ganze Text.
export function stileLesen({wurzeln, trenner, useId, useIdErsatz}) {
  for (const animation of document.getAnimations()) {
    try {
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
      else { animation.pause(); animation.currentTime = 0; }
    } catch { /* eine Animation ohne Zeitachse bleibt, wie sie ist */ }
  }
  const eigenschaften = Array.from(getComputedStyle(document.documentElement)).filter(name => !name.startsWith('--')).sort();
  const kennung = new RegExp(useId, 'g');
  const werte = stil => eigenschaften.map(name => stil.getPropertyValue(name)).join(trenner).replace(kennung, useIdErsatz);
  const art = element => element.localName + Array.from(element.classList).sort().map(klasse => '.' + klasse).join('');
  const elemente = [];
  const gehe = (element, weg) => {
    elemente.push([weg, werte(getComputedStyle(element))]);
    for (const pseudo of ['::before', '::after']) {
      const stil = getComputedStyle(element, pseudo);
      if (stil.content !== 'none' && stil.content !== 'normal') elemente.push([weg + pseudo, werte(stil)]);
    }
    const gezaehlt = new Map();
    for (const kind of element.children) {
      const name = art(kind), nummer = (gezaehlt.get(name) ?? 0) + 1;
      gezaehlt.set(name, nummer);
      gehe(kind, `${weg} > ${name}${nummer > 1 ? `:${nummer}` : ''}`);
    }
  };
  for (const auswahl of wurzeln) document.querySelectorAll(auswahl).forEach((element, i) => gehe(element, auswahl + (i ? `:${i + 1}` : '')));
  return {eigenschaften, elemente};
}

// Vergleicht zwei Lesungen ({eigenschaften, elemente: [[weg, werte]]}). Gleiche Unterschiede (Eigenschaft, alt, neu) werden
// eine Gruppe mit allen Wegen; `nurAlt` und `nurNeu` sind Wege, die es nur auf einer Seite gibt. `anzahl` zählt Gruppen und
// Wege ohne Gegenstück, nicht Elemente.
export function vergleiche(alt, neu, trenner = TRENNER) {
  const altWege = new Map(alt.elemente), neuWege = new Map(neu.elemente);
  const nurAlt = [...altWege.keys()].filter(weg => !neuWege.has(weg));
  const nurNeu = [...neuWege.keys()].filter(weg => !altWege.has(weg));
  const gruppen = new Map();
  const zerlegen = (lesung, text) => new Map(text.split(trenner).map((wert, i) => [lesung.eigenschaften[i], wert]));
  for (const [weg, altText] of altWege) {
    const neuText = neuWege.get(weg);
    if (neuText === undefined || neuText === altText) continue;
    const a = zerlegen(alt, altText), n = zerlegen(neu, neuText);
    for (const eigenschaft of [...new Set([...a.keys(), ...n.keys()])].sort()) {
      const vorher = a.get(eigenschaft) ?? '(fehlt)', nachher = n.get(eigenschaft) ?? '(fehlt)';
      if (vorher === nachher) continue;
      const schluessel = [eigenschaft, vorher, nachher].join(trenner);
      if (!gruppen.has(schluessel)) gruppen.set(schluessel, {eigenschaft, alt: vorher, neu: nachher, wege: []});
      gruppen.get(schluessel).wege.push(weg);
    }
  }
  // Eine Regel ändert oft mehrere Langformen zugleich (`border-radius` sind acht): Gruppen mit gleichen Werten an genau
  // denselben Elementen werden eine, mit allen Eigenschaften.
  const zusammen = new Map();
  for (const g of gruppen.values()) {
    const schluessel = [g.alt, g.neu, ...g.wege].join(trenner);
    if (zusammen.has(schluessel)) zusammen.get(schluessel).eigenschaften.push(g.eigenschaft);
    else zusammen.set(schluessel, {eigenschaften: [g.eigenschaft], alt: g.alt, neu: g.neu, wege: g.wege});
  }
  const stil = [...zusammen.values()].sort((x, y) => y.wege.length - x.wege.length || x.eigenschaften[0].localeCompare(y.eigenschaften[0]));
  return {elemente: altWege.size, stil, nurAlt, nurNeu, anzahl: stil.length + nurAlt.length + nurNeu.length};
}

const unterschiede = anzahl => `${anzahl} ${anzahl === 1 ? 'Unterschied' : 'Unterschiede'}`;

// Ende eines Wegs für die Konsole (die letzten drei Stufen); ganz steht er in bericht.json.
export const wegKurz = weg => {
  const stufen = weg.split(' > ');
  return stufen.length > 3 ? `… > ${stufen.slice(-3).join(' > ')}` : weg;
};

// Kurzer Text je Ansicht und Breite: eine Zeile je Gruppe, Beispiel ist der erste Weg.
export function berichtZeilen(name, breite, ergebnis, {hoechstens = 40} = {}) {
  const kopf = `${name} ${breite} px: ${ergebnis.anzahl ? unterschiede(ergebnis.anzahl) : 'gleich'} (${ergebnis.elemente} Elemente)`;
  const namen = liste => liste.length > 3 ? `${liste.slice(0, 2).join(', ')} und ${liste.length - 2} weitere` : liste.join(', ');
  const zeilen = [
    ...ergebnis.stil.map(g => `  ${namen(g.eigenschaften)}: ${g.alt} → ${g.neu} an ${g.wege.length} ${g.wege.length === 1 ? 'Element' : 'Elementen'}, z. B. ${wegKurz(g.wege[0])}`),
    ...(ergebnis.nurAlt.length ? [`  nur alt: ${ergebnis.nurAlt.length}, z. B. ${wegKurz(ergebnis.nurAlt[0])}`] : []),
    ...(ergebnis.nurNeu.length ? [`  nur neu: ${ergebnis.nurNeu.length}, z. B. ${wegKurz(ergebnis.nurNeu[0])}`] : []),
  ];
  return [kopf, ...zeilen.slice(0, hoechstens), ...(zeilen.length > hoechstens ? [`  … und ${zeilen.length - hoechstens} weitere (bericht.json)`] : [])];
}

// Eine Wissenskarte als Ansicht wie im Rundgang; der erwartete Baustein ist die Karte selbst, nicht eine eingebettete.
export const kartenAnsicht = id => ({name: `Karte ${id}`, hash: `#world/topic/${id}`, erwartet: 'article.wissenskarte:not(.wissenskarte-eingebettet)'});

// Math.random mit festem Startwert (mulberry32), als Init-Skript vor dem ersten Laden: gleiche Folge auf beiden Seiten.
function zufallFest(startwert) {
  let s = startwert;
  Math.random = () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function lesen({browser, base, view, breite, pass, harness, rundgang, monitor, fehler}) {
  const {width, height, touch} = BREITEN[breite];
  const context = await browser.newContext({viewport: {width, height}, reducedMotion: 'reduce', ...(touch ? {hasTouch: true, isMobile: true} : {})});
  try {
    await context.addInitScript(zufallFest, 0x5eed2026);
    await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: pass.key, save: pass.save});
    await harness.festeTagesentdeckung(context);
    const page = await context.newPage();
    monitor(page, base, fehler);
    await rundgang.oeffneAnsicht(page, base, view, breite);
    await page.evaluate(() => document.fonts.ready);
    return await page.evaluate(stileLesen, {wurzeln: WURZELN, trenner: TRENNER, useId: USE_ID.source, useIdErsatz: USE_ID_ERSATZ});
  } finally {
    await context.close();
  }
}

async function main() {
  const {values} = parseArgs({options: {alt: {type: 'string'}, neu: {type: 'string', default: 'dist'}, nur: {type: 'string'}, karten: {type: 'string'}, breiten: {type: 'string', default: '390,1440'}}});
  if (!values.alt) throw new Error('--alt <dist-Ordner> fehlt (alter Stand, gebaut wie im Kopf dieser Datei beschrieben)');
  const ordner = {alt: path.resolve(WURZEL, values.alt), neu: path.resolve(WURZEL, values.neu)};
  for (const [seite, dist] of Object.entries(ordner)) if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error(`--${seite}: kein Build in ${dist}`);
  const breiten = values.breiten.split(',').map(Number);
  const unbekannteBreite = breiten.filter(b => !BREITEN[b]);
  if (unbekannteBreite.length) throw new Error(`Unbekannte Breite: ${unbekannteBreite.join(', ')} (vorhanden: ${Object.keys(BREITEN).join(', ')})`);

  const harness = await import('../tests/browser/harness.mjs');
  const rundgang = await import('../tests/browser/rundgang.mjs');
  const {createSave, SAVE_KEY} = await import('../app/progress-storage.ts');
  const {browserErrorArrays, browserErrorsComplete, browserErrorsSettled, browserErrorText, monitorBrowserErrors} = await import('./browser-errors.mjs');
  const {installiereSeitenwechsel} = await import('./seitenwechsel.mjs');
  const {chromium} = await import('playwright');

  const liste = text => text.split(',').map(teil => teil.trim()).filter(Boolean);
  const namen = values.nur === undefined ? rundgang.ANSICHTEN.map(view => view.name) : liste(values.nur);
  const unbekannt = namen.filter(name => !rundgang.ANSICHTEN.some(view => view.name === name));
  if (unbekannt.length) throw new Error(`Unbekannte Ansicht: ${unbekannt.join(', ')} (vorhanden: ${rundgang.ANSICHTEN.map(view => view.name).join(', ')})`);
  const karten = values.karten ? liste(values.karten) : [];
  const katalog = new Set(JSON.parse(fs.readFileSync(path.join(WURZEL, 'app', 'world-catalog.json'), 'utf8')).map(karte => karte.id));
  const fremd = karten.filter(id => !katalog.has(id));
  if (fremd.length) throw new Error(`Unbekannte Karte: ${fremd.join(', ')} (IDs aus app/world-catalog.json)`);
  const ansichten = [...rundgang.ANSICHTEN.filter(view => namen.includes(view.name)), ...karten.map(kartenAnsicht)];
  if (!ansichten.length) throw new Error('Keine Ansicht gewählt');

  const pass = {key: SAVE_KEY, save: createSave()};
  const server = {alt: await harness.startPreview({dist: ordner.alt}), neu: await harness.startPreview({dist: ordner.neu})};
  const browser = await chromium.launch();
  const fehler = {alt: browserErrorArrays(), neu: browserErrorArrays()};
  const monitor = (page, base, bericht) => monitorBrowserErrors(page, base, bericht, {engine: 'chromium'});
  const bericht = {alt: ordner.alt, neu: ordner.neu, ansichten: []};
  let summe = 0;
  try {
    await installiereSeitenwechsel(browser);
    for (const breite of breiten) {
      for (const view of ansichten) {
        const gemeinsam = {browser, view, breite, pass, harness, rundgang, monitor};
        const alt = await lesen({...gemeinsam, base: server.alt.base, fehler: fehler.alt});
        const neu = await lesen({...gemeinsam, base: server.neu.base, fehler: fehler.neu});
        const ergebnis = vergleiche(alt, neu);
        summe += ergebnis.anzahl;
        console.log(berichtZeilen(view.name, breite, ergebnis).join('\n'));
        bericht.ansichten.push({name: view.name, breite, ...ergebnis});
      }
    }
  } finally {
    await browser.close();
    await Promise.all([server.alt.stop(), server.neu.stop()]);
  }
  for (const seite of ['alt', 'neu']) {
    await browserErrorsSettled(fehler[seite]);
    if (!browserErrorsComplete(fehler[seite])) throw new Error(`Seite ${seite}: ${browserErrorText(fehler[seite])}`);
  }
  const ziel = path.join(WURZEL, '.qa-output', 'stilvergleich');
  fs.mkdirSync(ziel, {recursive: true});
  fs.writeFileSync(path.join(ziel, 'bericht.json'), `${JSON.stringify(bericht, null, 1)}\n`);
  console.log(`\n${summe ? unterschiede(summe) : 'Keine Unterschiede'} in ${ansichten.length} ${ansichten.length === 1 ? 'Ansicht' : 'Ansichten'} bei ${breiten.join(' und ')} px; ganz in ${path.relative(WURZEL, ziel)}/bericht.json`);
  return summe ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then(code => { process.exitCode = code; }, fehler => {
    console.error(fehler instanceof Error ? fehler.message : fehler);
    process.exitCode = 2;
  });
}
