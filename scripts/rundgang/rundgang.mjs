#!/usr/bin/env node
// Seitenrundgang für den design-pruefer (Bauplan Hülle, Schritt W.4; BACKLOG Punkt 29): Aufnahmen und Messungen der
// Ansichten des Rundgangs (ANSICHTEN in tests/browser/rundgang.mjs, dieselben wie in `umbruch`, `kontrast` und
// scripts/stilvergleich.mjs) in mehreren Breiten, in einer Engine oder einem Geräteprofil.
//
// Aufruf: node scripts/rundgang/rundgang.mjs [--dist dist] [--ablage .qa-output/rundgang] [--breiten 320,390,768,1280,1440]
//           [--engine chromium|firefox|webkit] [--geraet "iPhone 13"] [--gross] [--ganz] [--nur Start,Spiel] [--karten id,…]
//   --geraet   Geräteprofil aus Playwright statt --breiten (WebKit, wenn --engine fehlt); so tippt der Rundgang „wie am Handy“
//   --gross    „Größere Schrift“ im Pass
//   --ganz     zusätzlich die ganze Seite, in Streifen von zwei Fensterhöhen nebeneinander gekachelt (`kachelPlan`);
//              vorher werden alle Bilder geladen und die Seite einmal durchgerollt, sonst stehen graue Flächen da
//   --nur, --karten wie in scripts/stilvergleich.mjs (`--nur ''` für nur Karten)
// Relative Pfade (--dist, --ablage) gelten ab der Wurzel des Repositorys, wie im Stilvergleich.
// Vorher und nachher: Den alten Stand baut man wie im Kopf von scripts/stilvergleich.mjs beschrieben und ruft den
// Rundgang zweimal auf, mit `--dist <alter Build> --ablage .qa-output/rundgang/alt` und ohne beides; die Bilder heißen
// gleich und liegen paarweise nebeneinander.
//
// Ablage je Engine und Breite oder Gerät: `<ansicht>-<breite>.png` (erster Bildschirm), mit --ganz `<ansicht>-<breite>-ganz-1.png`
// usw., dazu bericht.json mit allen Messungen. Die Ausgabe nennt je Ansicht Überlauf, kleine Tippflächen und kleine Schrift.
// Exit 0, wenn alles aufgenommen ist (Messfunde sind Hinweise für den design-pruefer, keine Prüfung), 2 bei Fehlern.
//
// Bedingungen wie im Stilvergleich: frischer Kontext je Ansicht, Pass aus `createSave()`, feste Tagesentdeckung, weniger
// Bewegung, Aufklapper offen (wie `umbruch` und `kontrast`; der erste Bildschirm zeigt sie also offen). Grenzen: Zustände nach
// Antworten, andere Dialoge, die übrigen Spiele, Labore und Reisen zeigt der Rundgang nicht; die prüft der design-pruefer von
// Hand. Ob Hover-Stile ohne Maus kleben, prüft schon der Build (`scripts/hover-pruefung.mjs`). Die Skripte des ersten
// Rundgangs (01.12.2026) bleiben als Unterlage in docs/entwurf/2026-12-01-design-rundgang-skripte/.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {dateiName, KACHEL_ABSTAND, kachelPlan, kurzname, messenInSeite, messZeilen, SCHRIFT, TIPPFLAECHE} from './messen.mjs';

const WURZEL = fileURLToPath(new URL('../..', import.meta.url));
export const HOEHEN = {320: 640, 360: 740, 390: 844, 414: 896, 768: 1024, 1024: 768, 1280: 800, 1440: 900};
export const TOUCH_BIS = 1024;

async function aufnehmen({browser, base, view, ziel, kontextOptionen, breite, pass, harness, rundgang, monitor, ganz}) {
  const context = await browser.newContext({reducedMotion: 'reduce', ...kontextOptionen});
  try {
    await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, pass);
    await harness.festeTagesentdeckung(context);
    const page = await context.newPage();
    monitor(page);
    await rundgang.oeffneAnsicht(page, base, view, breite);
    await page.evaluate(() => document.fonts.ready);
    const datei = dateiName(view.name, breite);
    await page.screenshot({path: path.join(ziel, `${datei}.png`), scale: 'css'});
    const bilder = [`${datei}.png`];
    if (ganz) bilder.push(...await ganzeSeite({browser, page, ziel, datei, harness}));
    const messung = await page.evaluate(messenInSeite, {tippflaeche: TIPPFLAECHE, schrift: SCHRIFT});
    return {...messung, bilder};
  } finally {
    await context.close();
  }
}

async function ganzeSeite({browser, page, ziel, datei, harness}) {
  // Bilder laden (auch die mit loading=lazy) und einmal durchrollen, damit Nachgeladenes steht; dann oben weiter.
  await page.evaluate(async () => {
    for (const bild of document.images) bild.loading = 'eager';
    await Promise.all([...document.images].map(bild => bild.decode().catch(() => {})));
  });
  const {seitenHoehe, fensterHoehe, breite} = await page.evaluate(() => ({seitenHoehe: document.documentElement.scrollHeight, fensterHoehe: innerHeight, breite: innerWidth}));
  for (let y = 0; y < seitenHoehe; y += fensterHoehe) {
    await page.evaluate(y => scrollTo(0, y), y);
    await harness.bildAbwarten(page);
  }
  await harness.ladeanfragen(page)();
  await page.evaluate(() => scrollTo(0, 0));
  const plan = kachelPlan({seitenHoehe: await page.evaluate(() => document.documentElement.scrollHeight), breite, fensterHoehe});
  const leinwand = await browser.newPage({viewport: {width: 400, height: 400}});
  const dateien = [];
  try {
    for (const [nummer, streifen] of plan.bilder.entries()) {
      const teile = [];
      for (const {y, hoehe} of streifen) {
        const puffer = await page.screenshot({fullPage: true, clip: {x: 0, y, width: breite, height: hoehe}, scale: 'css'});
        teile.push(`<img src="data:image/png;base64,${puffer.toString('base64')}" width="${breite}" height="${hoehe}">`);
      }
      await leinwand.setViewportSize({width: streifen.length * (breite + KACHEL_ABSTAND) - KACHEL_ABSTAND, height: plan.hoehe});
      await leinwand.setContent(`<body style="margin:0;background:#f0f;display:flex;gap:${KACHEL_ABSTAND}px;align-items:start">${teile.join('')}</body>`);
      await leinwand.evaluate(() => Promise.all([...document.images].map(bild => bild.decode())));
      const name = `${datei}-ganz-${nummer + 1}.png`;
      await leinwand.screenshot({path: path.join(ziel, name)});
      dateien.push(name);
    }
  } finally {
    await leinwand.close();
  }
  return dateien;
}

async function main() {
  const {values} = parseArgs({options: {
    dist: {type: 'string', default: 'dist'}, ablage: {type: 'string', default: '.qa-output/rundgang'},
    breiten: {type: 'string', default: '320,390,768,1280,1440'}, engine: {type: 'string'}, geraet: {type: 'string'},
    gross: {type: 'boolean', default: false}, ganz: {type: 'boolean', default: false}, nur: {type: 'string'}, karten: {type: 'string'},
  }});
  const dist = path.resolve(WURZEL, values.dist);
  if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error(`--dist: kein Build in ${dist} (erst pnpm run build)`);

  const playwright = await import('playwright');
  const harness = await import('../../tests/browser/harness.mjs');
  const rundgang = await import('../../tests/browser/rundgang.mjs');
  const {kartenAnsicht} = await import('../stilvergleich.mjs');
  const {createSave, SAVE_KEY} = await import('../../app/progress-storage.ts');
  const {browserErrorArrays, browserErrorsComplete, browserErrorsSettled, browserErrorText, monitorBrowserErrors} = await import('../browser-errors.mjs');
  const {installiereSeitenwechsel} = await import('../seitenwechsel.mjs');

  const engine = values.engine ?? (values.geraet ? 'webkit' : 'chromium');
  if (!['chromium', 'firefox', 'webkit'].includes(engine)) throw new Error(`Unbekannte Engine: ${engine} (chromium, firefox, webkit)`);
  let laeufe;
  if (values.geraet) {
    const geraet = playwright.devices[values.geraet];
    if (!geraet) throw new Error(`Unbekanntes Gerät: ${values.geraet} (Namen wie in Playwright, etwa „iPhone 13“)`);
    const {defaultBrowserType: _standard, ...optionen} = geraet;
    if (engine === 'firefox') delete optionen.isMobile;
    laeufe = [{breite: geraet.viewport.width, kontextOptionen: optionen, ordner: `${engine}-${kurzname(values.geraet)}`}];
  } else {
    const breiten = values.breiten.split(',').map(Number);
    const unbekannt = breiten.filter(breite => !HOEHEN[breite]);
    if (unbekannt.length) throw new Error(`Unbekannte Breite: ${unbekannt.join(', ')} (vorhanden: ${Object.keys(HOEHEN).join(', ')})`);
    laeufe = breiten.map(breite => {
      const touch = breite <= TOUCH_BIS;
      return {breite, ordner: `${engine}-${breite}`, kontextOptionen: {
        viewport: {width: breite, height: HOEHEN[breite]},
        ...(touch ? {hasTouch: true} : {}), ...(touch && engine !== 'firefox' ? {isMobile: true} : {}),
      }};
    });
  }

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

  const save = createSave();
  if (values.gross) save.progress.settings.largeText = true;
  const pass = {key: SAVE_KEY, save};
  const ablage = path.resolve(WURZEL, values.ablage);
  const server = await harness.startPreview({dist});
  const browser = await playwright[engine].launch();
  const fehler = browserErrorArrays();
  const bericht = {dist, engine, gross: values.gross, laeufe: []};
  try {
    await installiereSeitenwechsel(browser);
    for (const lauf of laeufe) {
      const ziel = path.join(ablage, values.gross ? `${lauf.ordner}-gross` : lauf.ordner);
      fs.mkdirSync(ziel, {recursive: true});
      const ergebnisse = [];
      for (const view of ansichten) {
        const ergebnis = await aufnehmen({
          browser, base: server.base, view, ziel, kontextOptionen: lauf.kontextOptionen, breite: lauf.breite, pass, harness, rundgang,
          monitor: page => monitorBrowserErrors(page, server.base, fehler, {engine}), ganz: values.ganz,
        });
        console.log(messZeilen(view.name, lauf.breite, ergebnis).join('\n'));
        ergebnisse.push({name: view.name, ...ergebnis});
      }
      bericht.laeufe.push({ordner: ziel.startsWith(WURZEL) ? path.relative(WURZEL, ziel) : ziel, breite: lauf.breite, ansichten: ergebnisse});
    }
  } finally {
    await browser.close();
    await server.stop();
  }
  await browserErrorsSettled(fehler);
  if (!browserErrorsComplete(fehler)) throw new Error(`Browserfehler: ${browserErrorText(fehler)}`);
  fs.mkdirSync(ablage, {recursive: true});
  fs.writeFileSync(path.join(ablage, 'bericht.json'), `${JSON.stringify(bericht, null, 1)}\n`);
  const zahl = bericht.laeufe.reduce((summe, lauf) => summe + lauf.ansichten.reduce((s, view) => s + view.bilder.length, 0), 0);
  const zeige = ordner => (ordner.startsWith(WURZEL) ? path.relative(WURZEL, ordner) : ordner);
  console.log(`\n${zahl} ${zahl === 1 ? 'Bild' : 'Bilder'} in ${zeige(ablage)}/ (${bericht.laeufe.map(lauf => path.basename(lauf.ordner)).join(', ')}); Messungen in bericht.json`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then(code => { process.exitCode = code; }, fehler => {
    console.error(fehler instanceof Error ? fehler.message : fehler);
    process.exitCode = 2;
  });
}
