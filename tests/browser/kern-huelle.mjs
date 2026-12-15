// Neuer Kern: Grundlage (Schrift, Farben, Fokus) und Hülle (Kopf, Leiste, Fuß).
// Die Grundlage läuft schmal mit Touch (320 × 568) und breit (1440 × 900),
// die Hülle bei 320 und 390 px mit Touch sowie bei 768 und 1440 px; Kopf und Leiste zusätzlich in den Fällen von
// KOPF_FAELLE (360, 899, 900 und 1200 px, auch mit „Größerer Schrift“).
import assert from 'node:assert/strict';
import {withPage, ready, ladeanfragen, klickNachRuhe, festeTagesentdeckung, dialogSchliessen, bereichOeffnen} from './harness.mjs';
import {homeContrast} from './discovery-central.mjs';
import {BEREICHE} from '../../app/kern/bereiche.ts';
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {NEUIGKEITEN, aufteilen, datumLesbar} from '../../app/kern/neuigkeiten.ts';
import {HOME_MOTIFS} from '../../app/discovery-selection.ts';
import {navigationsTempo} from '../../scripts/navigation-tempo.mjs';
import {prepareAxe} from './axe-loader.mjs';
import {wortbrueche} from './umbruch.mjs';

const SCHMAL = {width: 320, height: 568, touch: true};
const BREIT = {width: 1440, height: 900};
const ANSICHTEN = [SCHMAL, {width: 390, height: 844, touch: true}, {width: 768, height: 1024}, BREIT];
const LEISTE = 'nav[aria-label="Bereiche"]';
const WARTEN = {timeout: 5000};

const leisteVon = page => page.getByRole('navigation', {name: 'Bereiche', exact: true});
const tippe = (ziel, touch) => (touch ? ziel.tap() : ziel.click());

export async function kernHuelle(ctx) {
  for (const view of ANSICHTEN) {
    const width = view.width;
    await withPage(ctx, view, async page => {
      await leiste(page, width);
      await kopfOhneZaehler(page, width);
      await fuss(page, width);
      await hilfeAufStart(page, width);
      if (width < 768) await leisteVerdecktNichts(page, width);
      if (width === 320) await dialogUeberLeiste(page);
      await updatesOhneMarkierung(page, width);
      await buchLeisteBleibtRuhig(page, width);
    });
    await withPage(ctx, view, page => leisteNavigiert(page, view));
    await withPage(ctx, view, page => zurueckNachLeiste(page, view, ctx.engine));
    if (width < 768) await withPage(ctx, view, page => zurueckOhneFokus(page, view));
    ctx.report.checks.push(`Hülle ${width}: sechs Bereiche lesbar und erreichbar, Kopf ohne Zähler, Fuß, Zurück stellt die Lesestelle her, Buchleiste springt nach Zurück nicht um`
      + (width < 768 ? ', auch nach einem Tipp ohne Fokus wie in Safari, Leiste verdeckt nichts' : '') + (width === 320 ? ', Dialoge liegen über der Leiste' : ''));
  }
  await withPage(ctx, {width: 390, height: 844, touch: true}, page => buchLeisteDrehen(page));
  if (ctx.engine === 'chromium') {
    await buchLeisteZiehen(ctx);
    ctx.report.checks.push('Buch am Rechner mit sichtbaren Scrollbalken (Chromium): Fenster von 900 auf 300 px und zurück gezogen, Bereichsleiste wechselt ohne ResizeObserver-Schleife');
    const schutz = await schutzraender(ctx);
    ctx.report.checks.push(`Schutzränder (Chromium, nachgestellt: ${SCHUTZ_FAELLE.map(f => f.name).join(', ')}): Startseite und Eisbär-Karte oben und unten, Suche, Pass mit Bestätigung „Pass neu beginnen“, Hilfe, „Für Eltern“, Sprunglink und Vorlese-Leiste liegen im sicheren Bereich, Dialoge und Vorlese-Leiste in dessen Mitte, `
      + `der Pass nutzt dessen Höhe, Kopf und Leiste am Handy reichen mit ihrer Fläche bis an den Rand und die Seite wird nicht breiter, auch bei offenem Dialog, die Vorlese-Leiste liegt über der Leiste. Abstand zum Schutzrand in px: ${JSON.stringify(schutz)}`);
  }
  ctx.report.checks.push('Buch am Handy gedreht (390 ↔ 844 px): Bereichsleiste wechselt ohne ResizeObserver-Schleife, Pfeile passen zur Leiste, gewählter Bereich (auch „Kleiner Atlas“) bleibt ganz sichtbar');
  await grosseSchrift320(ctx);
  ctx.report.checks.push('Hülle 320 mit größerer Schrift: Leiste lesbar, Beispieltexte passen, Suchfeld ganz sichtbar, Pass unverändert');
  const kopf = await kopfUndLeiste(ctx);
  ctx.report.checks.push(`Kopf in ${KOPF_FAELLE.length} Breiten (320 bis 1440, auch 899/900; 320, 360, 390 und 1200 mit größerer Schrift; geladene Schriften${ctx.engine === 'chromium' ? ', Chromium ohne Schrift-Hinting' : ''}): `
    + `Marke, Leiste und Knöpfe mindestens ${KOPF_LUFT_PX} px auseinander und im Fenster, Marke im Link und mit optischer Größe ihrer Schriftgröße, `
    + `Suche und Pass runde Knöpfe ab 48 px mit gleichlautendem Hinweis, Wort am Pass erst ab ${PASS_WORT_AB} px; `
    + `Leiste am Handy mit „Start“, „Welten“ und „Spielen“ aktiv mindestens ${LEISTE_LUFT_PX} px zwischen zwei Wörtern, jedes Wort gleich breit (± ${WORT_GLEICH_PX} px). Gemessen: ${JSON.stringify(kopf)}`);
  const systemfarben = await leisteSystemfarben(ctx);
  ctx.report.checks.push(`Leiste mit Systemfarben (390 und 1440): aktiver Bereich unterstrichen ohne Rahmen und ohne Pille, Tastaturfokus Rahmen ohne Unterstreichung, beides auf dem aktiven Bereich: ${JSON.stringify(systemfarben)}`);
  const sprung = await schriftenOhneSprung(ctx);
  ctx.report.checks.push(`Schriften verzögert geladen (320): Absatz, Überschrift und Hauptknopf behalten ihre Zeilenhöhe (± ${ZEILE_GRENZE_PX} px), die Breite des Texts ändert sich um höchstens ${SPRUNG_GRENZE * 100} %`
    + `${sprung.ohneOptischeGroesse ? ' (WebKit ohne optische Größe: Breite nur beim Absatz)' : ''}; Startseite lädt genau die drei Startdateien, keine Erweiterung. Gemessen: ${JSON.stringify(sprung)}`);
  const ruhig = await ladenOhneSprung(ctx);
  ctx.report.checks.push(`Laden ohne Sprung (Startseite 390, 1024 und 1440, Eisbär-Karte 320, Null-Karte 320 und Flugzeug-Karte 1440 mit ganz sichtbarem Bild mit und ohne Kennwort, Tierwelt 390; Fotos und Schriften festgehalten): Sobald die Überschrift steht, bleibt der Fuß bis ${FUSS_SPRUNG_PX} px an seinem Platz, auch wenn die Fotos kommen und die Seite bis unten rollt; bei Null und Flugzeug ist der Rahmen danach so hoch wie Bild und Innenabstand (bis 2 px). Gemessen: ${JSON.stringify(ruhig)}`);
  for (const view of [SCHMAL, BREIT]) {
    await withPage(ctx, view, async page => {
      const width = view.width;
      await grundlage(page, width);
      await ruhigerFokus(page, width);
      await suchfeldRahmen(page, width);
      if (width === 320) await platzhalterPassen(page, '320');
      ctx.report.checks.push(`Kern ${width}: Schriften WunderKompass Text und Bricolage (Überschrift, Hauptknopf, „Białowieża“, „Ṭ“ aus der Textschrift), Grundfarbe, ruhiger Fokus auf Überschriften, Suchfeld-Rahmen frei`
        + (width === 320 ? ', Beispieltexte passen in die Felder' : ''));
    });
    await withPage(ctx, view, async page => {
      await neuigkeiten(page, view.width);
      ctx.report.checks.push(`Was ist neu? ${view.width}: Titel ruhig fokussiert, neueste Einträge oben, „Früher“ eingeklappt, axe ohne Verstöße`);
    });
  }
  await withPage(ctx, BREIT, async page => {
    await tastaturFokus(page);
    ctx.report.checks.push('Kern 1440: sichtbarer Tastaturfokus in Petrol');
  });
  for (const view of [SCHMAL, {width: 1280, height: 900}]) {
    await withPage(ctx, view, page => bausteineUeberall(page, view.width));
    ctx.report.checks.push(`Bausteine ${view.width}: Knöpfe, Vorlesen, Antworten und Wahlknöpfe auf Start, Karte, Reise, Spiel und im Pass in den Kompass-Farben, `
      + 'mindestens 48 px hoch, Schrift fest und mit „Größerer Schrift“ eine Stufe größer, Fokusrahmen 3 px Petrol mit 2 px Luft');
  }
}

// Bausteine des Designs „Kompass“ (Umbau-Schritt 1): Haupt- und Nebenknopf, Vorlesen, Antworten und Wahlknöpfe sehen überall
// gleich aus. Gemessen wird auch in nachgeladenen Bereichen (Karte, Reise, Spiel): Deren CSS kommt nach dem Kern und setzte früher
// eigene Farben und Größen, teils mit !important (Codeprüfung M1). „Größere Schrift“ hebt die Schrift um eine feste Stufe (S7).
const KOMPASS = {petrol: 'rgb(11, 107, 115)', petrolDunkel: 'rgb(8, 86, 92)', petrolZart: 'rgb(220, 239, 239)', weiss: 'rgb(255, 255, 255)',
  tinte: 'rgb(21, 49, 74)', rand: 'rgb(120, 138, 128)', durchsichtig: 'rgba(0, 0, 0, 0)'};
const BAUSTEINE = {
  '.primary-button': {hintergrund: KOMPASS.petrol, schrift: KOMPASS.weiss, rand: KOMPASS.petrol, groesse: [17, 20]},
  '.secondary-button:not(.visual-choice *)': {hintergrund: KOMPASS.weiss, schrift: KOMPASS.petrolDunkel, rand: KOMPASS.petrol, groesse: [17, 20]},
  '.speech-button': {hintergrund: KOMPASS.durchsichtig, schrift: KOMPASS.petrolDunkel, groesse: [16, 19]},
  '.quiz-answer:not(:disabled)': {hintergrund: KOMPASS.weiss, schrift: KOMPASS.tinte, rand: KOMPASS.rand, groesse: [18, 21]},
  '.visual-choice button[aria-pressed="true"]': {hintergrund: KOMPASS.petrolZart, schrift: KOMPASS.tinte, rand: KOMPASS.petrol, groesse: [16, 19]},
};
// Gemessen wird nur im genannten Bereich: Hinter dem Pass-Dialog bleibt der Spielraum sichtbar, sonst fände die Suche dort
// zuerst „Alle Spiele“ statt eines Knopfs im Pass (Code-Prüfung Schritt 1, S1).
async function bausteine(page, wo, bereich, auswahlen) {
  // Nach einem Klick steht die Maus oft über einem Baustein, der dann seine Hover-Farbe zeigt (Spiel bei 1280 px).
  await page.mouse.move(0, 0);
  const messen = () => page.evaluate(([bereich, liste]) => liste.map(auswahl => {
    const el = [...document.querySelectorAll(bereich + ' ' + auswahl)].find(e => e.checkVisibility());
    if (!el) return null;
    const c = getComputedStyle(el);
    return {hintergrund: c.backgroundColor, schrift: c.color, rand: c.borderTopColor, groesse: parseFloat(c.fontSize), hoehe: el.getBoundingClientRect().height};
  }), [bereich, auswahlen]);
  // Wie die Pass-Einstellung: .large-reading an der App und an offenen Dialogen.
  const schalten = an => page.evaluate(an => document.querySelectorAll('.earth-app, [role="dialog"]').forEach(e => e.classList.toggle('large-reading', an)), an);
  const vorher = await page.evaluate(() => document.querySelector('.earth-app').classList.contains('large-reading'));
  try {
    await schalten(false);
    const normal = await messen();
    await schalten(true);
    const gross = await messen();
    auswahlen.forEach((auswahl, i) => {
      const soll = BAUSTEINE[auswahl], n = normal[i], g = gross[i];
      assert.ok(n && g, `bausteine ${wo}: ${bereich} ${auswahl} nicht sichtbar`);
      for (const art of ['hintergrund', 'schrift', 'rand']) if (soll[art]) assert.equal(n[art], soll[art], `bausteine ${wo}: ${auswahl}, Farbe ${art}`);
      assert.ok(n.hoehe >= 47.5, `bausteine ${wo}: ${auswahl} ist ${n.hoehe} px hoch`);
      assert.deepEqual([n.groesse, g.groesse], soll.groesse, `bausteine ${wo}: ${auswahl}, Schrift normal und groß`);
    });
  } finally {
    await schalten(vorher);
  }
}
// Fokus per Tastatur: Ein Tab setzt die Tastaturbedienung, danach bekommt der Baustein den Fokus.
async function fokusRahmen(page, wo, auswahl) {
  await page.keyboard.press('Tab');
  const rahmen = await page.evaluate(auswahl => {
    const el = [...document.querySelectorAll(auswahl)].find(e => e.checkVisibility());
    el.focus();
    const c = getComputedStyle(el);
    return {sichtbar: el.matches(':focus-visible'), art: c.outlineStyle, breite: c.outlineWidth, farbe: c.outlineColor, luft: c.outlineOffset};
  }, auswahl);
  assert.deepEqual(rahmen, {sichtbar: true, art: 'solid', breite: '3px', farbe: KOMPASS.petrol, luft: '2px'}, `fokusRahmen ${wo}: ${auswahl}`);
}
async function bausteineUeberall(page, width) {
  // Start (sofort geladen)
  await bausteine(page, `Start ${width}`, '.earth-app', ['.primary-button', '.secondary-button:not(.visual-choice *)']);
  await fokusRahmen(page, `Start ${width}`, '.primary-button');
  // Karte (nachgeladen)
  await page.evaluate(() => { location.hash = 'world/topic/animal-koala'; });
  await page.locator('.wissenskarte .rate-mal .quiz-answer').first().waitFor();
  await bausteine(page, `Karte ${width}`, '.wissenskarte', ['.secondary-button:not(.visual-choice *)', '.quiz-answer:not(:disabled)']);
  await fokusRahmen(page, `Karte ${width}`, '.wissenskarte .rate-mal .quiz-answer');
  // Reise (nachgeladen): Kapitel mit Wahlknöpfen, Vorlesen und Antworten
  await page.evaluate(() => { location.hash = 'journeys/water/1'; });
  await page.locator('.journey-reader .visual-choice button').first().waitFor();
  // Die Antworten der Kapitelfrage kommen einen Takt nach den Wahlknöpfen (fehlte bei 1280 px).
  await page.locator('.quiz-answer:not(:disabled)').first().waitFor();
  await bausteine(page, `Reise ${width}`, '.journey-reader', ['.primary-button', '.speech-button', '.quiz-answer:not(:disabled)', '.visual-choice button[aria-pressed="true"]']);
  await fokusRahmen(page, `Reise ${width}`, '.journey-reader .speech-button');
  // Spiel (nachgeladen): „Wer war das?“
  const fertig = ladeanfragen(page);
  await fertig();
  await bereichOeffnen(page, 'games');
  await page.locator('[data-game-key="world:people"]').click();
  await page.locator('.world-game-room .quiz-answers .quiz-answer').first().waitFor();
  await bausteine(page, `Spiel ${width}`, '.world-game-room', ['.speech-button', '.quiz-answer:not(:disabled)']);
  await fokusRahmen(page, `Spiel ${width}`, '.world-game-room .quiz-answer');
  // Pass (Dialog)
  await page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}).click();
  await page.locator('.passport-atlas .primary-button').first().waitFor();
  await bausteine(page, `Pass ${width}`, '.passport-atlas', ['.primary-button', '.secondary-button:not(.visual-choice *)']);
  await fokusRahmen(page, `Pass ${width}`, '.passport-atlas .primary-button');
}

// Die Seite nutzt „WunderKompass Text“ für den Text, Bricolage für Überschriften und Hauptknöpfe, 18 px und das
// Kartenpapier des Designs „Kompass“ (#EDF1EA). Schriften: Umbau-Schritt 2 (docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md).
async function grundlage(page, width) {
  const info = await page.evaluate(async () => {
    await document.fonts.ready;
    const style = getComputedStyle(document.body);
    const geladen = familie => [...document.fonts].some(face => face.family.replace(/["']/g, '') === familie && face.status === 'loaded');
    const ersteSchrift = el => (el ? getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim() : 'fehlt');
    return {
      text: geladen('WunderKompass Text'),
      kopf: geladen('Bricolage Grotesque Variable'),
      fontSize: style.fontSize,
      background: style.backgroundColor,
      fontFamily: style.fontFamily,
      ueberschrift: ersteSchrift(document.querySelector('main h2')),
      knopf: ersteSchrift(document.querySelector('main .primary-button')),
    };
  });
  assert.ok(info.text, `grundlage ${width}: Schrift „WunderKompass Text“ ist nicht geladen`);
  assert.ok(info.kopf, `grundlage ${width}: Schrift „Bricolage Grotesque Variable“ ist nicht geladen`);
  assert.equal(info.fontSize, '18px', `grundlage ${width}: Fließtext`);
  assert.equal(info.background, 'rgb(237, 241, 234)', `grundlage ${width}: Seitenhintergrund`);
  assert.match(info.fontFamily, /^"?WunderKompass Text"?,/, `grundlage ${width}: Schriftliste`);
  assert.equal(info.ueberschrift, 'Bricolage Grotesque Variable', `grundlage ${width}: Schrift der Überschrift`);
  assert.equal(info.knopf, 'Bricolage Grotesque Variable', `grundlage ${width}: Schrift des Hauptknopfs`);
  // Namen wie „Białowieża“ oder „Chișinău“ bleiben in einer Schrift: Die Textschrift bringt den erweiterten lateinischen
  // Satz als eigene Datei mit (U+0100–024F), die der Browser nur bei Bedarf lädt.
  const erweitert = await page.evaluate(async () => {
    const probe = document.createElement('p');
    probe.textContent = 'Wald von Białowieża, Chișinău';
    document.querySelector('main')?.append(probe);
    probe.getBoundingClientRect();
    await document.fonts.ready;
    const geladen = [...document.fonts].some(face => face.family.replace(/["']/g, '') === 'WunderKompass Text' && /U\+0*100\b/i.test(face.unicodeRange) && face.status === 'loaded');
    probe.remove();
    return geladen;
  });
  assert.ok(erweitert, `grundlage ${width}: „Białowieża“ lädt nicht die Textschrift mit erweiterten Buchstaben`);
  // Bricolage hat kein „Ṭ“ (Rabīndranāth Ṭhākur): In Überschriften kommt es aus der Textschrift, die in der Schriftliste
  // gleich nach Bricolage steht. Gleich breit wie mit der Textschrift allein; die Gegenprobe mit system-ui muss anders
  // breit sein, sonst könnte der Vergleich nie rot werden.
  const tee = await page.evaluate(async () => {
    const main = document.querySelector('main');
    const probe = familie => {
      const el = document.createElement('h2');
      el.textContent = 'Ṭ';
      el.style.cssText = 'position:absolute;left:0;top:0;display:inline-block;margin:0;padding:0;font-size:80px;line-height:1;letter-spacing:0;white-space:nowrap';
      if (familie) el.style.fontFamily = familie;
      main.append(el);
      return el;
    };
    const proben = {kopf: probe(), text: probe('"WunderKompass Text"'), system: probe('system-ui')};
    proben.kopf.getBoundingClientRect();
    await Promise.all([document.fonts.load('700 80px "WunderKompass Text"', 'Ṭ'), document.fonts.load('700 80px "Bricolage Grotesque Variable"', 'Ṭ')]);
    await document.fonts.ready;
    const breiten = Object.fromEntries(Object.entries(proben).map(([name, el]) => [name, el.getBoundingClientRect().width]));
    for (const el of Object.values(proben)) el.remove();
    return breiten;
  });
  assert.ok(Math.abs(tee.kopf - tee.text) < 0.5, `grundlage ${width}: „Ṭ“ in einer Überschrift kommt nicht aus der Textschrift (${JSON.stringify(tee)})`);
  assert.ok(Math.abs(tee.system - tee.text) >= 0.5, `grundlage ${width}: Gegenprobe – „Ṭ“ ist in system-ui gleich breit, der Vergleich beweist nichts (${JSON.stringify(tee)})`);
}

// Beim ersten Besuch stehen die Texte erst in der Ersatzschrift, bis die echten Schriften da sind (font-display: swap).
// Die Ersatzschriften haben die Maße der echten (Bauplan E5), damit der Text beim Wechsel nicht springt. Der Test hält
// alle Schriftdateien an, misst Absatz, Überschrift und Hauptknopf in der Ersatzschrift, gibt die Dateien frei und misst
// noch einmal: Zeilenhöhe (senkrecht) und Breite des Texts in einer Zeile (waagerecht). Die Zahl der Zeilen wird nicht
// verglichen: Die Startseite zeigt jeden Tag andere Texte, und bei einem Absatz, der gerade so passt, kippt schon 1 %
// Breite eine Zeile. Dazu: Die Startseite lädt genau die drei Startdateien, keine Erweiterung (latin-ext).
// Ohne Service Worker, weil page.route Anfragen über den Worker nicht sieht. Firefox und WebKit lassen das Ereignis
// „load“ auf die Schriften warten, darum wartet goto nur auf das HTML.
// Engine-Sonderverhalten WebKit: Das WebKit unter Linux (Playwright, auch in der CI) wendet font-optical-sizing: auto
// nicht an und zeichnet Bricolage immer mit opsz 96, rund 9 % schmaler als der Ersatz, der für 17 bis 24 px abgestimmt
// ist (gemessen am 01.12.2026). Dort gilt für Überschrift und Hauptknopf nur die Gegenprobe: Zeichnet WebKit „auto“ eines
// Tages anders als opsz 96, wird der Test rot, und die Breite wird wieder verglichen. Ob Safari auf iPhone und iPad
// optisch anpasst, zeigt nur ein echtes Gerät (Vorschau).
// Engine-Sonderverhalten Firefox: Firefox lädt eine Ersatzschrift aus local() nicht von selbst, solange die echte lädt
// (siehe app/kern/ersatz-schriften.ts); der Test wartet darum erst, bis alle Ersatzschriften geladen sind, und wird rot,
// wenn das Anstoßen fehlt.
// Engine-Sonderverhalten Chromium: Unter Linux rundet Chromium mit Hinting die Breiten der Ersatzschrift (Liberation
// Sans) auf ganze Pixel, bei Knöpfen mit 17 px im Mittel 4 % schmaler als ohne (gemessen am 01.12.2026 an 48 Knöpfen:
// 0,957 mit, 1,006 ohne Hinting, Firefox 1,006). iPhone, Android und Mac runden nicht. Der Test startet darum einen
// eigenen Chromium mit --font-render-hinting=none und misst, was diese Geräte sehen.
const START_SCHRIFTEN = ['bricolage-grotesque-latin-opsz-normal', 'wk-text-latin-500', 'wk-text-latin-700'];
const SPRUNG_GRENZE = 0.05;
const ZEILE_GRENZE_PX = 1;

async function schriftenOhneSprung(ctx) {
  const eigener = ctx.engine === 'chromium'
    ? await ctx.browserType.launch({...ctx.launchOptions, args: [...(ctx.launchOptions.args ?? []), '--font-render-hinting=none']})
    : null;
  try {
    return await schriftenOhneSprungIn(ctx, eigener ?? ctx.browser);
  } finally {
    await eigener?.close();
  }
}

async function schriftenOhneSprungIn(ctx, browser) {
  const context = await browser.newContext({
    viewport: {width: 320, height: 568},
    reducedMotion: 'reduce',
    hasTouch: true,
    serviceWorkers: 'block',
    ...(ctx.engine === 'chromium' ? {isMobile: true} : {}),
  });
  try {
    await festeTagesentdeckung(context);
    let freigeben;
    const tor = new Promise(resolve => { freigeben = resolve; });
    const angefragt = [];
    // Grundname vor dem Hash von Vite: assets/wk-text-latin-500-Dg_9TLRq.woff2 → wk-text-latin-500
    const grundname = url => new URL(url).pathname.split('/').pop().replace(/-[\w-]{8}\.woff2$/, '');
    await context.route('**/*.woff2', async route => {
      angefragt.push(grundname(route.request().url()));
      await tor;
      await route.continue();
    });
    const page = await context.newPage();
    const anfragenFertig = ladeanfragen(page);
    ctx.monitor(page);
    await page.goto(ctx.base, {waitUntil: 'domcontentloaded'});
    await ready(page);
    // Firefox lädt die Ersatzschriften aus local() nicht von selbst, solange die echten fehlen, und zeichnet dann mit
    // system-ui (Zeilen 17 statt 23 px, gemessen am 01.12.2026). Die App stößt sie an (app/kern/ersatz-schriften.ts).
    const ersatz = await page.waitForFunction(() => {
      const faces = [...document.fonts].filter(face => /Ersatz/.test(face.family));
      return faces.length >= 3 && faces.every(face => face.status === 'loaded') && faces.length;
    }, null, {timeout: 5000}).then(handle => handle.jsonValue()).catch(() => 0);
    assert.ok(ersatz >= 3, 'Schriften verzögert: Ersatzschriften nicht geladen, solange die echten fehlen (ersatzSchriftenLaden)');
    const vorher = await schriftMasse(page);
    assert.equal(vorher.geladen, 0, `Schriften verzögert: vor der Freigabe ist schon eine Schrift geladen (${vorher.geladen})`);
    assert.ok(angefragt.length > 0, 'Schriften verzögert: die Seite hat noch keine Schrift angefragt, gemessen würde nichts');
    freigeben();
    const nachher = await schriftMasse(page, {warten: true});
    assert.ok(nachher.geladen >= 3, `Schriften verzögert: nach der Freigabe sind nur ${nachher.geladen} Schriften geladen`);
    const ohneOptischeGroesse = ctx.engine === 'webkit' && nachher.optischFest;
    if (ctx.engine === 'webkit') {
      assert.ok(nachher.optischFest, 'WebKit wendet font-optical-sizing jetzt an: Ausnahme in schriftenOhneSprung streichen, Breite von Überschrift und Knopf wieder vergleichen');
    }
    for (const name of ['absatz', 'ueberschrift', 'knopf']) {
      const a = vorher.masse[name], b = nachher.masse[name];
      assert.ok(a && b, `Schriften verzögert: ${name} nicht gefunden`);
      const wo = `Schriften verzögert, ${name} „${a.text}“`;
      assert.ok(Math.abs(b.zeile - a.zeile) <= ZEILE_GRENZE_PX, `${wo}: Zeilenhöhe vorher ${a.zeile}, nachher ${b.zeile}`);
      if (ohneOptischeGroesse && name !== 'absatz') continue;
      const abweichung = Math.abs(b.breite - a.breite) / a.breite;
      assert.ok(abweichung <= SPRUNG_GRENZE, `${wo}: Breite vorher ${a.breite.toFixed(1)}, nachher ${b.breite.toFixed(1)} (${(abweichung * 100).toFixed(1)} %)`);
    }
    await anfragenFertig();
    assert.deepEqual([...new Set(angefragt)].sort(), START_SCHRIFTEN, `Schriften der Startseite: ${angefragt.join(', ')}`);
    const runde = masse => Object.fromEntries(Object.entries(masse).map(([k, v]) => [k, {zeile: v.zeile, breite: Math.round(v.breite)}]));
    return {vorher: runde(vorher.masse), nachher: runde(nachher.masse), ohneOptischeGroesse};
  } finally {
    await context.close();
  }
}

// Beim Laden springt der Fuß nicht (BACKLOG „Fuß der Startseite springt“, PR #148). Teile der Startseite, die erst nach dem ersten
// Bild nachkamen, und Fotos, die bis zum Laden keinen Platz hatten, schoben den Fuß am Handy um über 2600 px und auf der Eisbär-Karte
// um 295 px (Messung 08.12.2026, docs/entwurf/2026-12-08-startseite-ruhig-laden.md). Fotos und Schriften werden festgehalten; ab der
// Überschrift zeichnet die Seite in jedem Bild die Lage des Fußes auf. Dann kommen die Fotos, und die Seite rollt bis unten (dort
// laden die übrigen Fotos). Gegen den alten Stand geprobt: rot in allen drei Engines (295 bis 2909 px), neu 0 px. Den Schriftwechsel
// prüft `schriftenOhneSprung` eigens; er verschiebt den Fuß um bis zu 33 px und bleibt hier außen vor. Grenze: Ein Pass mit
// gespeicherter Entdeckung (Karte „Weiter entdecken“, kommt erst mit dem Pass) ist hier nicht gemessen (BACKLOG).
// `foto` ist das Foto, das nach der Freigabe sicher angekommen sein muss (sonst bliebe der Fuß aus dem falschen Grund ruhig).
// 1024 px deckt die Regeln für 801 bis 1100 px (Kopfbild 50vw, Tagesentdeckung 320 px hoch) in `discovery.css`.
const TAGESFOTO = '.discovery-daily .world-photo img';
const LADEN_FAELLE = [
  {name: 'Startseite 390', hash: '', titel: '#discovery-title', foto: TAGESFOTO, view: {width: 390, height: 844, touch: true}},
  {name: 'Startseite 1024', hash: '', titel: '#discovery-title', foto: TAGESFOTO, view: {width: 1024, height: 768}},
  {name: 'Startseite 1440', hash: '', titel: '#discovery-title', foto: TAGESFOTO, view: BREIT},
  {name: 'Eisbär-Karte 320', hash: '#world/topic/animal-polar-bear', titel: '#world-topic-title', foto: '[data-foto] img', view: SCHMAL},
  // Ganz sichtbare Bilder (fit „contain“) mit Innenabstand, mit und ohne Kennwort: Firefox rechnete das Seitenverhältnis
  // vor dem Laden auf das Bild samt Innenabstand, die Null-Karte sprang bei 320 px um 43 px (Design-Prüfung PR #159).
  // Den Sprung fängt nur eine fehlende Rechnung (Maße fehlen, Höhe „auto“). Fällt eine der beiden Höhenregeln in karte.css
  // weg, gilt die feste Kopfhöhe: kein Sprung, aber leerer Rand. Darum misst `rahmenWieBild` nach dem Laden eigens, dass der
  // Rahmen so hoch ist wie Bild und Innenabstand (Gegenprobe PR #159: ohne die Regel ohne Kennwort blieb der Sprung-Fall grün).
  {name: 'Null-Karte 320', hash: '#world/topic/history-zero', titel: '#world-topic-title', foto: '.kartenbild-gross .world-photo img', view: SCHMAL, rahmenWieBild: true},
  {name: 'Flugzeug-Karte 1440', hash: '#world/topic/invention-airplane', titel: '#world-topic-title', foto: '.kartenbild-gross .world-photo img', view: BREIT, rahmenWieBild: true},
  // Die Kacheln der Welt-Übersicht tragen ihren Nachweis; er muss mit dem Kartenverzeichnis kommen, nicht mit world-photos.json.
  {name: 'Tierwelt 390', hash: '#world/animals', titel: '#world-category-title', foto: '.world-topic-tile .world-photo img', view: {width: 390, height: 844, touch: true}},
];
const FUSS_SPRUNG_PX = 2;

async function ladenOhneSprung(ctx) {
  const gemessen = {};
  for (const fall of LADEN_FAELLE) {
    const {width, height, touch = false} = fall.view;
    const context = await ctx.browser.newContext({
      viewport: {width, height},
      reducedMotion: 'reduce',
      hasTouch: touch,
      serviceWorkers: 'block',
      ...(touch && ctx.engine === 'chromium' ? {isMobile: true} : {}),
    });
    let schriftenFrei, bilderFrei;
    const schriftTor = new Promise(resolve => { schriftenFrei = resolve; });
    const bildTor = new Promise(resolve => { bilderFrei = resolve; });
    try {
      await festeTagesentdeckung(context);
      let bilder = 0;
      await context.route('**/*', async route => {
        const art = route.request().resourceType();
        if (art === 'font') await schriftTor;
        else if (art === 'image') { bilder++; await bildTor; }
        await route.continue();
      });
      await context.addInitScript(titel => {
        const spur = window.__fussSpur = [];
        const schritt = () => {
          const fuss = document.querySelector('footer.kern-fuss');
          if (fuss && document.querySelector(titel)) {
            const y = Math.round(fuss.getBoundingClientRect().top + scrollY);
            if (spur.at(-1)?.y !== y) spur.push({t: Math.round(performance.now()), y});
          }
          requestAnimationFrame(schritt);
        };
        requestAnimationFrame(schritt);
      }, fall.titel);
      const page = await context.newPage();
      ctx.monitor(page);
      await page.goto(ctx.base + fall.hash, {waitUntil: 'domcontentloaded'});
      await ready(page);
      await page.locator(fall.titel).waitFor(WARTEN);
      // Bis alle Programmteile und Daten da sind; festgehaltene Fotos und Schriften zählen nicht (scripts/seitenwechsel.mjs).
      await ladeanfragen(page)();
      assert.ok(bilder > 0, `Laden ohne Sprung, ${fall.name}: kein Foto angefragt, gemessen würde nichts`);
      bilderFrei();
      await ladeanfragen(page)();
      await page.evaluate(() => scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}));
      await ladeanfragen(page)();
      const angekommen = await page.locator(fall.foto).first().evaluate(bild => bild.complete && bild.naturalWidth > 0);
      assert.ok(angekommen, `Laden ohne Sprung, ${fall.name}: Das Foto ${fall.foto} ist nach der Freigabe nicht angekommen`);
      const spur = await page.evaluate(() => window.__fussSpur);
      assert.ok(spur.length > 0, `Laden ohne Sprung, ${fall.name}: keine Lage des Fußes aufgezeichnet`);
      const sprung = Math.max(...spur.map(punkt => Math.abs(punkt.y - spur[0].y)));
      assert.ok(sprung <= FUSS_SPRUNG_PX, `Laden ohne Sprung, ${fall.name}: Der Fuß springt nach der Überschrift um ${sprung} px`
        + ` (Spur in ms und px: ${spur.map(punkt => `${punkt.t}:${punkt.y}`).join(' ')}; ${bilder} Fotos festgehalten)`);
      gemessen[fall.name] = {sprung, fotos: bilder};
      if (fall.rahmenWieBild) {
        const rahmen = await page.locator(fall.foto).first().evaluate(bild => {
          const s = getComputedStyle(bild);
          const px = wert => parseFloat(wert) || 0;
          const innen = bild.clientWidth - px(s.paddingLeft) - px(s.paddingRight);
          const soll = innen * bild.naturalHeight / bild.naturalWidth + px(s.paddingTop) + px(s.paddingBottom);
          return {ist: Math.round(bild.getBoundingClientRect().height), soll: Math.round(soll), oben: px(s.paddingTop)};
        });
        assert.ok(Math.abs(rahmen.ist - rahmen.soll) <= 2, `Laden ohne Sprung, ${fall.name}: Der Rahmen des ganz sichtbaren Bilds ist`
          + ` ${rahmen.ist} px hoch, Bild und Innenabstand ${rahmen.soll} px (leerer Rand oder beschnittenes Bild)`);
        gemessen[fall.name].rahmen = rahmen;
      }
    } finally {
      schriftenFrei();
      bilderFrei();
      await context.close();
    }
  }
  return gemessen;
}

// Zeilenhöhe und Breite des Texts in einer Zeile für Absatz, Überschrift und Hauptknopf der Startseite. Beim ersten Aufruf
// merkt sich die Seite die Elemente (data-schrift-probe), damit der zweite Aufruf dieselben misst. Gemessen wird mit einer
// unsichtbaren Kopie des Texts im Element selbst: Sie erbt Schrift, Größe, Stärke und Laufweite.
function schriftMasse(page, {warten = false} = {}) {
  return page.evaluate(async ([warten, laden]) => {
    if (warten) {
      // Je Startschrift einzeln laden: fonts.ready allein kann sich erfüllen, bevor eine Schrift angefragt ist (WebKit).
      await Promise.all(laden.map(s => document.fonts.load(s)));
      await document.fonts.ready;
    }
    const main = document.querySelector('main');
    const merke = (name, el) => { if (el && !main.querySelector(`[data-schrift-probe="${name}"]`)) el.dataset.schriftProbe = name; };
    merke('absatz', [...main.querySelectorAll('p')].find(p => p.getClientRects().length && p.textContent.trim().length > 80));
    merke('ueberschrift', main.querySelector('h2'));
    merke('knopf', main.querySelector('.primary-button'));
    const masse = {};
    for (const name of ['absatz', 'ueberschrift', 'knopf']) {
      const el = main.querySelector(`[data-schrift-probe="${name}"]`);
      if (!el) { masse[name] = null; continue; }
      const kopie = document.createElement('span');
      kopie.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;line-height:normal';
      kopie.textContent = el.textContent.trim();
      el.append(kopie);
      const r = kopie.getBoundingClientRect();
      kopie.remove();
      masse[name] = {zeile: Math.round(r.height * 10) / 10, breite: r.width, text: el.textContent.trim().slice(0, 40)};
    }
    const geladen = [...document.fonts].filter(face => /^(WunderKompass Text|Bricolage Grotesque Variable)$/.test(face.family.replace(/["']/g, '')) && face.status === 'loaded').length;
    // Gegenprobe zur WebKit-Ausnahme: zeichnet „auto“ wie opsz 96?
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-family:"Bricolage Grotesque Variable";font-weight:740;font-size:16px';
    probe.textContent = 'Sechs Welten entdecken';
    document.body.append(probe);
    probe.style.fontOpticalSizing = 'auto';
    const auto = probe.getBoundingClientRect().width;
    probe.style.fontVariationSettings = '"opsz" 96';
    const fest = probe.getBoundingClientRect().width;
    probe.remove();
    return {masse, geladen, optischFest: Math.abs(auto - fest) < 0.5};
  }, [warten, START_SCHRIFTEN_LADEN]);
}
const START_SCHRIFTEN_LADEN = ['500 1em "WunderKompass Text"', '700 1em "WunderKompass Text"', '740 1em "Bricolage Grotesque Variable"'];

// Springt das Programm auf eine Überschrift, zeigt sie keinen Rahmen –
// auch wenn der Link per Tastatur geöffnet wurde (dann gilt sonst :focus-visible).
async function ruhigerFokus(page, width) {
  const link = page.getByRole('contentinfo').getByRole('link', {name: 'Was ist neu?', exact: true});
  await link.focus();
  await page.keyboard.press('Enter');
  const title = page.locator('#updates-title');
  await title.waitFor();
  await page.waitForFunction(() => document.activeElement?.id === 'updates-title', null, {polling: 100});
  const outline = await title.evaluate(el => getComputedStyle(el).outlineStyle);
  assert.equal(outline, 'none', `ruhigerFokus ${width}: Überschrift zeigt einen Fokusrahmen`);
  // Kopf des Spielplatzes: Sprungziel nach „Alle Spiele“, auch nach Tastaturbedienung ohne Rahmen.
  await page.evaluate(() => { location.hash = 'games'; });
  const kopf = page.locator('#playground-title');
  await kopf.waitFor();
  await page.keyboard.press('Tab');
  await kopf.evaluate(el => el.focus());
  const kopfRahmen = await kopf.evaluate(el => ({fokus: el === document.activeElement, rahmen: getComputedStyle(el).outlineStyle}));
  assert.deepEqual(kopfRahmen, {fokus: true, rahmen: 'none'}, `ruhigerFokus ${width}: Kopf des Spielplatzes zeigt einen Fokusrahmen`);
}

// Wer mit der Tastatur arbeitet, sieht einen deutlichen Rahmen.
async function tastaturFokus(page) {
  const brand = page.getByRole('link', {name: 'WunderKompass – Startseite', exact: true});
  let found = false;
  for (let i = 0; i < 3 && !found; i += 1) {
    await page.keyboard.press('Tab');
    found = await brand.evaluate(el => el === document.activeElement);
  }
  assert.ok(found, 'tastaturFokus: Markenlink nach drei Tab-Drücken nicht erreicht');
  const ring = await brand.evaluate(el => {
    const style = getComputedStyle(el);
    return {style: style.outlineStyle, width: parseFloat(style.outlineWidth), color: style.outlineColor};
  });
  assert.equal(ring.style, 'solid', 'tastaturFokus: Rahmenart');
  assert.ok(ring.width >= 2, `tastaturFokus: Rahmen zu dünn (${ring.width} px)`);
  assert.equal(ring.color, 'rgb(11, 107, 115)', 'tastaturFokus: Rahmenfarbe (Petrol)');
}

// Eine Leiste mit sechs Wörtern: groß genug, nicht abgeschnitten, gut lesbar, am richtigen Platz.
async function leiste(page, width, name = String(width)) {
  const nav = leisteVon(page);
  assert.equal(await nav.count(), 1, `leiste ${name}: genau eine Leiste „Bereiche“`);
  const daten = await nav.evaluate(el => {
    const box = el.getBoundingClientRect();
    return {
      oben: box.top,
      unten: box.bottom,
      mainOben: document.getElementById('learning-main').getBoundingClientRect().top,
      fensterHoehe: innerHeight,
      // clientWidth statt innerWidth: Chromium im Handy-Modus vergrößert innerWidth mit dem Überlauf.
      ueberlauf: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      links: [...el.querySelectorAll('a')].map(a => {
        const link = a.getBoundingClientRect(), span = a.querySelector('span');
        const wort = span ? span.getBoundingClientRect() : {width: Infinity, left: -Infinity, right: Infinity};
        return {
          wort: a.textContent.trim(),
          breite: link.width,
          hoehe: link.height,
          innen: a.clientWidth,
          wortScroll: span ? span.scrollWidth : Infinity,
          passt: wort.width <= a.clientWidth + 0.5 && wort.left >= link.left - 0.5 && wort.right <= link.right + 0.5,
          schrift: span ? parseFloat(getComputedStyle(span).fontSize) : 0,
        };
      }),
    };
  });
  assert.deepEqual(daten.links.map(link => link.wort), BEREICHE.map(b => b.wort), `leiste ${name}: Wörter und Reihenfolge`);
  for (const link of daten.links) {
    assert.ok(link.breite >= 48 && link.hoehe >= 48, `leiste ${name}: „${link.wort}“ ist kleiner als 48 × 48 px (${link.breite} × ${link.hoehe})`);
    assert.ok(link.wortScroll <= link.innen && link.passt, `leiste ${name}: „${link.wort}“ ist abgeschnitten`);
    assert.ok(link.schrift >= 14, `leiste ${name}: „${link.wort}“ hat nur ${link.schrift} px Schrift`);
  }
  assert.ok(daten.ueberlauf <= 0, `leiste ${name}: Seite läuft ${daten.ueberlauf} px waagerecht über`);
  assert.equal(await nav.locator('[aria-current="page"]').count(), 1, `leiste ${name}: genau ein aktiver Bereich`);
  for (const link of await nav.getByRole('link').all()) await homeContrast(link);
  if (width < 768) {
    assert.ok(Math.abs(daten.unten - daten.fensterHoehe) <= 1, `leiste ${name}: Leiste liegt nicht unten (${daten.unten} von ${daten.fensterHoehe})`);
  } else {
    assert.ok(daten.unten <= daten.mainOben + 0.5, `leiste ${name}: Leiste liegt nicht über dem Inhalt`);
  }
}

// Jeder Bereich öffnet sich, und genau sein Wort ist markiert. Start kommt zuletzt,
// weil die frische Seite schon auf dem Start steht.
async function leisteNavigiert(page, {width, touch}) {
  const nav = leisteVon(page);
  for (const {id, ziel, wort} of [...BEREICHE.slice(1), BEREICHE[0]]) {
    await tippe(nav.getByRole('link', {name: wort, exact: true}), touch);
    await page.waitForFunction(hash => location.hash === '#' + hash, ziel, WARTEN).catch(() => {});
    assert.equal(new URL(page.url()).hash, '#' + ziel, `leisteNavigiert ${width}: „${wort}“ führt nicht nach #${ziel}`);
    await page.waitForFunction(([auswahl, gesucht]) => {
      const aktiv = [...document.querySelectorAll(auswahl + ' [aria-current]')];
      return aktiv.length === 1 && aktiv[0].textContent.trim() === gesucht;
    }, [LEISTE, wort], WARTEN).catch(() => {});
    const aktiv = await nav.locator('[aria-current]').evaluateAll(els => els.map(el => [el.textContent.trim(), el.getAttribute('aria-current')]));
    assert.deepEqual(aktiv, [[wort, 'page']], `leisteNavigiert ${width}: Markierung nach „${wort}“`);
    if (id === 'world') {
      await page.waitForFunction(() => document.activeElement?.id === 'world-category-title', null, WARTEN).catch(() => {});
      const fokus = await page.evaluate(() => ({id: document.activeElement?.id, rahmen: getComputedStyle(document.activeElement).outlineStyle}));
      assert.deepEqual(fokus, {id: 'world-category-title', rahmen: 'none'}, `leisteNavigiert ${width}: Fokus nach „Welten“`);
    }
  }
}

// Der Kopf zeigt keine Zahlen und keinen Hilfe-Knopf; die Suche öffnet sich.
async function kopfOhneZaehler(page, width) {
  const pass = page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true});
  assert.doesNotMatch(await pass.innerText(), /\d/, `kopfOhneZaehler ${width}: Pass-Knopf zeigt einen Zähler`);
  assert.equal(await page.getByRole('button', {name: 'Hilfe öffnen', exact: true}).count(), 0, `kopfOhneZaehler ${width}: Kopf hat noch einen Hilfe-Knopf`);
  await page.getByRole('button', {name: 'Suchen', exact: true}).click();
  const suche = page.getByRole('dialog', {name: 'Suchen', exact: true});
  await suche.waitFor();
  await page.keyboard.press('Escape');
  await suche.waitFor({state: 'hidden'});
}

// Der Fuß ist ein echter Seitenfuß mit „Was ist neu?“ und „Für Eltern“.
async function fuss(page, width) {
  const fussZeile = page.getByRole('contentinfo');
  assert.equal(await fussZeile.count(), 1, `fuss ${width}: genau ein Seitenfuß`);
  const neu = fussZeile.getByRole('link', {name: 'Was ist neu?', exact: true});
  assert.equal(await neu.count(), 1, `fuss ${width}: Link „Was ist neu?“ fehlt`);
  assert.equal(await neu.getAttribute('aria-current'), null, `fuss ${width}: „Was ist neu?“ ist außerhalb der Seite als aktuell markiert`);
  const eltern = fussZeile.getByRole('button', {name: 'Für Eltern', exact: true});
  assert.equal(await eltern.count(), 1, `fuss ${width}: Knopf „Für Eltern“ fehlt`);
  // Erst klicken, wenn die Startseite fertig geladen hat (warum: siehe neuigkeiten).
  await klickNachRuhe(eltern);
  const dialog = page.locator('.parent-guide');
  await dialog.waitFor();
  await dialogSchliessen(page, dialog, eltern, `fuss ${width}: Fokus kommt nicht zu „Für Eltern“ zurück`);
}

// Auf dem Handy liegt die Leiste fest unten. Sie darf das Seitenende und den
// zurückgegebenen Fokus nicht verdecken.
async function leisteVerdecktNichts(page, width) {
  await page.evaluate(() => scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}));
  await page.waitForFunction(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (Math.abs(scrollY - max) > 1) scrollTo({top: max, behavior: 'instant'});
    return Math.abs(scrollY - max) <= 1;
  }, null, WARTEN).catch(() => {});
  const fussZeile = page.getByRole('contentinfo');
  const ende = await fussZeile.evaluate((el, auswahl) => {
    const teile = [...el.querySelectorAll('*')].filter(teil => {
      const box = teil.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && getComputedStyle(teil).visibility !== 'hidden';
    });
    return {unten: Math.max(...teile.map(teil => teil.getBoundingClientRect().bottom)), leisteOben: document.querySelector(auswahl).getBoundingClientRect().top};
  }, LEISTE);
  assert.ok(ende.unten <= ende.leisteOben + 0.5, `leisteVerdecktNichts ${width}: Fußende (${ende.unten}) liegt unter der Leiste (${ende.leisteOben})`);

  const eltern = fussZeile.getByRole('button', {name: 'Für Eltern', exact: true});
  await eltern.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('.parent-guide');
  await dialog.waitFor();
  await dialogSchliessen(page, dialog, eltern, `leisteVerdecktNichts ${width}: „Für Eltern“ hat nach dem Schließen keinen Fokus`);
  const lage = await eltern.evaluate((el, auswahl) => ({
    unten: el.getBoundingClientRect().bottom,
    leisteOben: document.querySelector(auswahl).getBoundingClientRect().top,
  }), LEISTE);
  assert.ok(lage.unten <= lage.leisteOben + 0.5, `leisteVerdecktNichts ${width}: „Für Eltern“ (${lage.unten}) liegt unter der Leiste (${lage.leisteOben})`);
}

// Suche, Pass und Eltern-Dialog liegen auf dem Handy über der Leiste.
async function dialogUeberLeiste(page) {
  const dialoge = [
    ['Suche', page.getByRole('button', {name: 'Suchen', exact: true}), '.search-dialog'],
    ['Pass', page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}), '.passport-dialog'],
    ['Eltern-Dialog', page.getByRole('contentinfo').getByRole('button', {name: 'Für Eltern', exact: true}), '.parent-guide'],
  ];
  for (const [name, knopf, auswahl] of dialoge) {
    // Nach Ruhe: „Für Eltern“ steht im Fuß, und den schieben nachgeladene Teile (Schluss-Nachprüfung 4 zu PR #144, V1).
    await klickNachRuhe(knopf);
    const dialog = page.locator(auswahl);
    await dialog.waitFor();
    const treffer = await page.evaluate(leisteAuswahl => {
      const box = document.querySelector(leisteAuswahl).getBoundingClientRect();
      const el = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      if (!el) return 'nichts';
      return el.closest(leisteAuswahl) ? 'leiste' : 'darüber';
    }, LEISTE);
    assert.equal(treffer, 'darüber', `dialogUeberLeiste: ${name} liegt nicht über der Leiste (${treffer})`);
    if (name === 'Suche') {
      await page.keyboard.press('Escape');
      await dialog.waitFor({state: 'hidden'});
    } else {
      await dialogSchliessen(page, dialog, knopf, `dialogUeberLeiste: Fokus kommt nach ${name} nicht zum Öffner zurück`);
    }
  }
}

// Mit „Größere Schrift“ im Pass bleibt die Leiste bei 320 px lesbar, und der Pass bleibt, wie er war.
async function grosseSchrift320(ctx) {
  const pass = createSave();
  pass.progress.settings.largeText = true;
  pass.progress.favorites = ['topic:animal-koala'];
  const context = await ctx.browser.newContext({
    viewport: {width: 320, height: 568},
    reducedMotion: 'reduce',
    hasTouch: true,
    ...(ctx.engine === 'chromium' ? {isMobile: true} : {}),
  });
  try {
    await passVorher(pass)(context);
    const page = await context.newPage();
    const anfragenFertig = ladeanfragen(page);
    ctx.monitor(page);
    await page.goto(ctx.base);
    await ready(page);
    await page.locator('.earth-app.large-reading').waitFor();
    await leiste(page, 320, '320 große Schrift');
    // Auf der Startseite, bevor die Platzhalter-Prüfung in andere Bereiche wechselt.
    await alleStartfragen(page, ctx.engine, anfragenFertig);
    await platzhalterPassen(page, '320 große Schrift');
    await suchfeldRahmen(page, '320 große Schrift');
    // „Was ist neu?“ mit großer Schrift: der engste Fall für ganze Wörter.
    await page.evaluate(() => { location.hash = 'updates'; });
    await page.locator('#updates-title').waitFor();
    await kurzeWoerterGanz(page, 'neuigkeiten 320 große Schrift');
    await page.locator('details[data-history-disclosure="neuigkeiten-frueher"] > summary').click();
    await kurzeWoerterGanz(page, 'neuigkeiten 320 große Schrift (Früher offen)');
    const gespeichert = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress, SAVE_KEY);
    for (const [schluessel, wert] of Object.entries(pass.progress.settings)) {
      assert.deepEqual(gespeichert.settings[schluessel], wert, `grosseSchrift320: Einstellung „${schluessel}“ hat sich verändert`);
    }
    assert.deepEqual(gespeichert.favorites, pass.progress.favorites, 'grosseSchrift320: Merkliste hat sich verändert');
  } finally {
    await context.close();
  }
}

// Ein Pass, der vor dem ersten Laden im Speicher liegt (Regel 7 im Kopf von harness.mjs: vor dem Laden ohne passUmschreiben).
const passVorher = pass => context => context.addInitScript(({key, save}) => {
  if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
}, {key: SAVE_KEY, save: pass});
function grosseSchriftPass() {
  const pass = createSave();
  pass.progress.settings.largeText = true;
  return pass;
}

// Kopf und Leiste nach dem Umbau 3a (Bauplan Hülle, Punkte 1 bis 3), gemessen an den Inhalten (Rose, Wort, Links, Knöpfe), nicht
// an den Zellen des Rasters: Die Zelle der Marke ist breiter als ihr Inhalt.
// - Marke, Leiste und Knöpfe stoßen nicht aneinander, wo sie in einer Reihe stehen, und bleiben im Fenster. Engste Fälle der
//   Messung vom 14.12.2026 (die Marke ist mit fester optischer Größe in allen drei Engines gleich breit): 320 px (Marke gegen Knöpfe, 12,8 px frei)
//   und 1200 px, wo alles in einer Reihe steht (29 px, mit „Größerer Schrift“ 32 px).
// - Rose und Wort bleiben im Link der Marke (Fokusrahmen).
// - Das Wort der Marke hat die optische Größe seiner Schriftgröße, so breit wie mit „opsz“ gleich der Schriftgröße: WebKit unter
//   Linux wendet „font-optical-sizing: auto“ nicht an und setzte es rund 10 % schmaler (Fehlerliste).
// - Suche und Pass sind runde Knöpfe ab 48 px mit gleichlautendem Hinweis (title); das Wort „Entdeckerpass“ steht erst ab 900 px
//   daneben (899 und 900 px eigens).
// - Leiste am Handy („leisteLuft“): Zwischen zwei Wörtern bleiben mindestens 4 px, damit Leseanfänger sie getrennt sehen. Gemessen
//   mit „Start“, „Welten“ und „Spielen“ aktiv; dabei bleibt jedes Wort gleich breit (± 0,1 px), sonst spränge es beim Wechsel des
//   Bereichs (etwa mit fetter Schrift am aktiven Eintrag; die Textschrift hat nur 500 und 700). Engste Fälle der Messung vom
//   14.12.2026: 320 px (14 px Schrift, 4,6 px Luft) und 390 px mit „Größerer Schrift“ (17 px, 5,8 px).
// Mit geladenen Schriften; Chromium wie schriftenOhneSprung ohne Schrift-Hinting (Fehlerliste „Chromium unter Linux rundet
// Schriftbreiten“), sonst misst er schmaler als Handys.
const KOPF_LUFT_PX = 8;
const PASS_WORT_AB = 900;
const LEISTE_LUFT_PX = 4;
const WORT_GLEICH_PX = 0.1;
const KOPF_FAELLE = [
  {name: '320', view: {width: 320, height: 568, touch: true}, luft: true},
  {name: '320 große Schrift', view: {width: 320, height: 568, touch: true}, gross: true, luft: true},
  {name: '360', view: {width: 360, height: 740, touch: true}, luft: true},
  {name: '360 große Schrift', view: {width: 360, height: 740, touch: true}, gross: true, luft: true},
  {name: '390 große Schrift', view: {width: 390, height: 844, touch: true}, gross: true, luft: true},
  {name: '768', view: {width: 768, height: 1024}},
  {name: '899', view: {width: 899, height: 800}},
  {name: '900', view: {width: 900, height: 800}},
  {name: '1200', view: {width: 1200, height: 800}},
  {name: '1200 große Schrift', view: {width: 1200, height: 800}, gross: true},
  {name: '1440', view: BREIT},
];

async function kopfUndLeiste(ctx) {
  const eigener = ctx.engine === 'chromium'
    ? await ctx.browserType.launch({...ctx.launchOptions, args: [...(ctx.launchOptions.args ?? []), '--font-render-hinting=none']})
    : null;
  const gemessen = {};
  try {
    for (const {name, view, gross, luft} of KOPF_FAELLE) {
      await withPage({...ctx, browser: eigener ?? ctx.browser}, {...view, vorbereiten: gross ? passVorher(grosseSchriftPass()) : undefined}, async page => {
        if (gross) await page.locator('.earth-app.large-reading').waitFor();
        await startSchriftenGeladen(page, `kopfPlatz ${name}`);
        await leiste(page, view.width, name);
        gemessen[name] = {kopf: await kopfPlatz(page, view.width, name)};
        if (!luft) return;
        const start = await leisteLuft(page, name);
        const woerter = {Start: start.messung};
        for (const id of ['world', 'games']) {
          const {wort} = BEREICHE.find(b => b.id === id);
          await bereichOeffnen(page, id, {tippen: view.touch});
          await page.waitForFunction(([auswahl, gesucht]) => document.querySelector(auswahl + ' [aria-current="page"]')?.textContent.trim() === gesucht,
            [LEISTE, wort], WARTEN);
          const wo = `${name}, „${wort}“ aktiv`;
          const danach = await leisteLuft(page, wo);
          for (const [gleich, breite] of Object.entries(start.breiten)) {
            assert.ok(Math.abs(danach.breiten[gleich] - breite) <= WORT_GLEICH_PX,
              `leisteLuft ${wo}: „${gleich}“ ist ${danach.breiten[gleich].toFixed(2)} statt ${breite.toFixed(2)} px breit, das Wort springt beim Wechsel`);
          }
          woerter[wort] = danach.messung;
        }
        gemessen[name].leiste = woerter;
      });
    }
  } finally {
    await eigener?.close();
  }
  return gemessen;
}

async function startSchriftenGeladen(page, wo) {
  const geladen = await page.evaluate(async laden => {
    await Promise.all(laden.map(s => document.fonts.load(s)));
    await document.fonts.ready;
    return [...document.fonts].filter(face => /^(WunderKompass Text|Bricolage Grotesque Variable)$/.test(face.family.replace(/["']/g, '')) && face.status === 'loaded').length;
  }, START_SCHRIFTEN_LADEN);
  assert.ok(geladen >= 3, `${wo}: nur ${geladen} Startschriften geladen, gemessen würde in der Ersatzschrift`);
}

async function kopfPlatz(page, width, name) {
  const kopf = await page.evaluate(() => {
    const flaeche = els => {
      const boxen = els.filter(Boolean).map(el => el.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0);
      return {links: Math.min(...boxen.map(r => r.left)), rechts: Math.max(...boxen.map(r => r.right)),
        oben: Math.min(...boxen.map(r => r.top)), unten: Math.max(...boxen.map(r => r.bottom))};
    };
    const kopf = document.querySelector('.kern-kopf');
    const rose = kopf.querySelector('.kern-marke .kern-rose');
    const knoepfe = [...kopf.querySelectorAll('.kern-knoepfe button')];
    // Breite des Worts, so wie es steht und mit „opsz“ gleich der Schriftgröße (danach wieder wie vorher).
    const wort = kopf.querySelector('.kern-marke-wort');
    const optisch = {groesse: parseFloat(getComputedStyle(wort).fontSize), breite: wort.getBoundingClientRect().width};
    const vorher = wort.style.fontVariationSettings;
    wort.style.fontVariationSettings = `"opsz" ${optisch.groesse}`;
    optisch.soll = wort.getBoundingClientRect().width;
    wort.style.fontVariationSettings = vorher;
    return {
      optisch,
      fenster: document.documentElement.clientWidth,
      teile: {
        Marke: flaeche([rose, kopf.querySelector('.kern-marke-wort')]),
        Leiste: flaeche([...kopf.querySelectorAll('nav[aria-label="Bereiche"] a')]),
        Knöpfe: flaeche(knoepfe),
      },
      rose: rose?.getBoundingClientRect().width ?? 0,
      link: (({left, right}) => ({left, right}))(kopf.querySelector('.kern-marke').getBoundingClientRect()),
      knoepfe: knoepfe.map(knopf => {
        const r = knopf.getBoundingClientRect();
        return {name: knopf.getAttribute('aria-label'), titel: knopf.getAttribute('title'), breite: r.width, hoehe: r.height,
          rund: parseFloat(getComputedStyle(knopf).borderTopLeftRadius) >= r.height / 2};
      }),
      passWort: Boolean(kopf.querySelector('.kern-pass span')?.checkVisibility()),
    };
  });
  const wo = `kopfPlatz ${name}`;
  assert.ok(kopf.rose >= 32, `${wo}: Kompass-Rose fehlt oder ist kleiner als 32 px (${kopf.rose})`);
  // Rose und Wort liegen ganz im Link der Marke, sonst schneidet der Fokusrahmen das Wort (320 px vor dem Zwei-Spalten-Raster).
  const {Marke} = kopf.teile;
  assert.ok(Marke.links >= kopf.link.left - 0.5 && Marke.rechts <= kopf.link.right + 0.5,
    `${wo}: Marke ragt aus ihrem Link (${Marke.links.toFixed(1)} bis ${Marke.rechts.toFixed(1)}, Link ${kopf.link.left.toFixed(1)} bis ${kopf.link.right.toFixed(1)})`);
  const {optisch} = kopf;
  assert.ok(Math.abs(optisch.breite - optisch.soll) <= 0.5,
    `${wo}: Wort der Marke ${optisch.breite.toFixed(1)} px breit, mit „opsz“ ${optisch.groesse} wären es ${optisch.soll.toFixed(1)} px (optische Größe fehlt)`);
  let kleinsteLuft = Infinity;
  const teile = Object.entries(kopf.teile);
  for (const [i, [a, boxA]] of teile.entries()) {
    assert.ok(boxA.links >= -0.5 && boxA.rechts <= kopf.fenster + 0.5, `${wo}: ${a} ragt aus dem Fenster (${boxA.links.toFixed(1)} bis ${boxA.rechts.toFixed(1)} von ${kopf.fenster})`);
    for (const [b, boxB] of teile.slice(i + 1)) {
      if (!(boxA.oben < boxB.unten && boxB.oben < boxA.unten)) continue;
      const luft = Math.max(boxB.links - boxA.rechts, boxA.links - boxB.rechts);
      assert.ok(luft >= KOPF_LUFT_PX, `${wo}: zwischen ${a} und ${b} nur ${luft.toFixed(1)} px`);
      kleinsteLuft = Math.min(kleinsteLuft, luft);
    }
  }
  assert.deepEqual(kopf.knoepfe.map(knopf => knopf.name), ['Suchen', 'Entdeckerpass öffnen'], `${wo}: Knöpfe im Kopf`);
  for (const knopf of kopf.knoepfe) {
    assert.ok(knopf.breite >= 48 && knopf.hoehe >= 48, `${wo}: „${knopf.name}“ ist kleiner als 48 × 48 px (${knopf.breite} × ${knopf.hoehe})`);
    assert.ok(knopf.rund, `${wo}: „${knopf.name}“ ist nicht rund`);
    assert.equal(knopf.titel, knopf.name, `${wo}: „${knopf.name}“ ohne gleichlautenden Hinweis beim Darüberfahren (title)`);
  }
  const [suche, pass] = kopf.knoepfe;
  assert.ok(Math.abs(suche.breite - suche.hoehe) <= 0.5, `${wo}: „Suchen“ ist kein Kreis (${suche.breite} × ${suche.hoehe})`);
  assert.equal(kopf.passWort, width >= PASS_WORT_AB, `${wo}: Wort „Entdeckerpass“ ${kopf.passWort ? 'sichtbar' : 'fehlt'}`);
  if (!kopf.passWort) assert.ok(Math.abs(pass.breite - pass.hoehe) <= 0.5, `${wo}: Pass ohne Wort ist kein Kreis (${pass.breite} × ${pass.hoehe})`);
  return Math.round(kleinsteLuft * 10) / 10;
}

// Gibt die Messung für den Bericht und die Breite jedes Worts für den Vergleich zwischen zwei aktiven Bereichen zurück.
async function leisteLuft(page, wo) {
  const woerter = await leisteVon(page).evaluate(nav => [...nav.querySelectorAll('a span')].map(span => {
    const r = span.getBoundingClientRect();
    return {wort: span.textContent.trim(), links: r.left, rechts: r.right, breite: r.width, schrift: parseFloat(getComputedStyle(span).fontSize)};
  }));
  assert.equal(woerter.length, BEREICHE.length, `leisteLuft ${wo}: Wörter der Leiste`);
  let kleinste = {luft: Infinity};
  for (let i = 1; i < woerter.length; i++) {
    const luft = woerter[i].links - woerter[i - 1].rechts;
    if (luft < kleinste.luft) kleinste = {luft, zwischen: `${woerter[i - 1].wort}/${woerter[i].wort}`};
  }
  assert.ok(kleinste.luft >= LEISTE_LUFT_PX, `leisteLuft ${wo}: zwischen „${kleinste.zwischen}“ nur ${kleinste.luft.toFixed(1)} px`);
  return {messung: {luft: Math.round(kleinste.luft * 10) / 10, zwischen: kleinste.zwischen, schrift: woerter[0].schrift},
    breiten: Object.fromEntries(woerter.map(({wort, breite}) => [wort, breite]))};
}

// Systemfarben („leisteSystemfarben“, Bauplan Hülle, Punkt 3): Mit erzwungenen Farben (etwa Kontrastdesign unter Windows) ist der
// aktive Bereich unterstrichen und ohne Rahmen, der Tastaturfokus ist ein Rahmen ohne Unterstreichung; liegt der Fokus auf dem
// aktiven Bereich, zeigt er beides. Vorher war der aktive Bereich ein Rahmen wie der Fokus. Die Pille hinter dem Symbol fällt weg
// (Chromium zwingt Farben am SVG nicht um, sie bliebe hellgrün). Nachgestellt mit emulateMedia; greift
// die Nachstellung in einer Engine nicht (matchMedia bleibt aus), steht das ehrlich im Bericht statt einer Prüfung.
async function leisteSystemfarben(ctx) {
  const ergebnis = {};
  for (const view of [{width: 390, height: 844}, BREIT]) {
    await withPage(ctx, view, async page => {
      await page.emulateMedia({forcedColors: 'active'});
      if (!await page.evaluate(() => matchMedia('(forced-colors: active)').matches)) {
        ergebnis[view.width] = 'in dieser Engine nicht nachstellbar';
        return;
      }
      const wo = `leisteSystemfarben ${view.width}`;
      const nav = leisteVon(page);
      const start = nav.getByRole('link', {name: 'Start', exact: true});
      const welten = nav.getByRole('link', {name: 'Welten', exact: true});
      const zustand = link => link.evaluate(el => {
        const stil = getComputedStyle(el);
        return {unterstrichen: getComputedStyle(el.querySelector('span')).textDecorationLine.includes('underline'),
          rahmen: stil.outlineStyle !== 'none' && parseFloat(stil.outlineWidth) >= 2,
          pille: !['rgba(0, 0, 0, 0)', 'transparent'].includes(getComputedStyle(el.querySelector('svg')).backgroundColor)};
      });
      await page.evaluate(() => document.activeElement?.blur());
      assert.deepEqual(await zustand(start), {unterstrichen: true, rahmen: false, pille: false}, `${wo}: aktiver Bereich ohne Fokus`);
      assert.deepEqual(await zustand(welten), {unterstrichen: false, rahmen: false, pille: false}, `${wo}: anderer Bereich ohne Fokus`);
      // Erst eine Taste, dann der Fokus: So zählt er als Tastaturfokus (:focus-visible), wie in discovery-central.
      await page.keyboard.press('Tab');
      for (const [link, erwartet, was] of [[welten, {unterstrichen: false, rahmen: true, pille: false}, 'Fokus auf einem anderen Bereich'],
        [start, {unterstrichen: true, rahmen: true, pille: false}, 'Fokus auf dem aktiven Bereich']]) {
        await link.focus();
        assert.ok(await link.evaluate(el => el.matches(':focus-visible')), `${wo}: ${was} zählt nicht als Tastaturfokus`);
        assert.deepEqual(await zustand(link), erwartet, `${wo}: ${was}`);
      }
      assert.deepEqual(await zustand(welten), {unterstrichen: false, rahmen: false, pille: false}, `${wo}: anderer Bereich nach dem Fokus`);
      ergebnis[view.width] = 'geprüft';
    });
  }
  return ergebnis;
}

// Nach einem Tipp in der Leiste bringt „Zurück“ die Lesestelle und die Markierung zurück.
async function zurueckNachLeiste(page, {width, touch}, engine) {
  const nav = leisteVon(page);
  await tippe(nav.getByRole('link', {name: 'Welten', exact: true}), touch);
  await page.locator('.world-view').waitFor();
  await page.waitForFunction(() => document.activeElement?.id === 'world-category-title', null, WARTEN).catch(() => {});
  // Handy: Leiste klebt unten, also mitten im Lesen tippen. Ab 768 px scrollt der Kopf mit;
  // dort liegt die Lesestelle so tief, dass „Spielen“ noch 16 px unter dem oberen Rand sichtbar ist
  // (die App rückt Fokus mit weniger als 8 px Abstand absichtlich zur Mitte).
  const ziel = await page.evaluate(breit => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (breit) {
      const spielen = [...document.querySelectorAll('nav[aria-label="Bereiche"] a')].find(a => a.textContent.trim() === 'Spielen');
      return Math.max(0, Math.min(max, Math.floor(spielen.getBoundingClientRect().top + scrollY - 16)));
    }
    return max >= 600 ? 600 : Math.floor(max / 2);
  }, width >= 768);
  await page.evaluate(y => scrollTo({top: y, behavior: 'instant'}), ziel);
  await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, ziel, WARTEN);
  const gemerkt = await page.evaluate(() => scrollY);

  await tippe(nav.getByRole('link', {name: 'Spielen', exact: true}), touch);
  await page.waitForFunction(() => location.hash === '#games', null, WARTEN);
  await page.locator('.game-tile').first().waitFor();
  await page.goBack();
  await page.waitForFunction(() => location.hash === '#world', null, WARTEN);
  await page.locator('.world-view').waitFor();
  await page.waitForFunction(y => Math.abs(scrollY - y) <= 2, gemerkt, WARTEN).catch(() => {});
  const y = await page.evaluate(() => scrollY);
  assert.ok(Math.abs(y - gemerkt) <= 2, `zurueckNachLeiste ${width}: Lesestelle war ${gemerkt}, nach „Zurück“ ${y}`);
  const aktiv = await nav.locator('[aria-current="page"]').allTextContents();
  assert.deepEqual(aktiv.map(text => text.trim()), ['Welten'], `zurueckNachLeiste ${width}: Markierung nach „Zurück“`);
  if (engine === 'chromium') {
    await page.waitForFunction(() => document.activeElement?.dataset.routeFocus === 'home-nav-games', null, WARTEN).catch(() => {});
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.routeFocus), 'home-nav-games', `zurueckNachLeiste ${width}: „Spielen“ hat nach „Zurück“ keinen Fokus`);
  }
}

// Safari (auch jeder Browser auf dem iPhone) fokussiert einen Link beim Antippen nicht.
// Auch dann bringt „Zurück“ die Lesestelle zurück: nach „Spielen“ in der Leiste mitten im Lesen
// und nach „Was ist neu?“ ganz unten im Fuß. HTMLElement.click() klickt wie Safari, ohne Fokus.
async function zurueckOhneFokus(page, {width, touch}) {
  const nav = leisteVon(page);
  await tippe(nav.getByRole('link', {name: 'Welten', exact: true}), touch);
  await page.locator('.world-view').waitFor();
  await page.waitForFunction(() => document.activeElement?.id === 'world-category-title', null, WARTEN).catch(() => {});
  const faelle = [
    ['Spielen', nav.getByRole('link', {name: 'Spielen', exact: true}), '#games', false],
    ['Was ist neu?', page.getByRole('contentinfo').getByRole('link', {name: 'Was ist neu?', exact: true}), '#updates', true],
  ];
  for (const [name, link, hash, ganzUnten] of faelle) {
    // Wie nach dem Ankommen: Der Fokus liegt auf der Überschrift, nicht auf dem Link.
    await page.evaluate(() => document.getElementById('world-category-title')?.focus({preventScroll: true}));
    const stelle = await page.evaluate(unten => {
      const max = document.documentElement.scrollHeight - innerHeight;
      return unten ? max : Math.min(600, Math.floor(max / 2));
    }, ganzUnten);
    await page.evaluate(y => scrollTo({top: y, behavior: 'instant'}), stelle);
    await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, stelle, WARTEN);
    const gemerkt = await page.evaluate(() => scrollY);
    await link.evaluate(element => element.click());
    await page.waitForFunction(ziel => location.hash === ziel, hash, WARTEN);
    await page.goBack();
    await page.waitForFunction(() => location.hash === '#world', null, WARTEN);
    await page.locator('.world-view').waitFor();
    await page.waitForFunction(y => Math.abs(scrollY - y) <= 2, gemerkt, WARTEN).catch(() => {});
    const y = await page.evaluate(() => scrollY);
    assert.ok(Math.abs(y - gemerkt) <= 2, `zurueckOhneFokus ${width} (${name}): Lesestelle war ${gemerkt}, nach „Zurück“ ${y}`);
  }
}

// Auf „Was ist neu?“ ist kein Bereich markiert.
async function updatesOhneMarkierung(page, width) {
  await page.evaluate(() => { location.hash = 'updates'; });
  await page.locator('#updates-title').waitFor();
  assert.equal(await leisteVon(page).locator('[aria-current]').count(), 0, `updatesOhneMarkierung ${width}: ein Bereich ist markiert`);
  // Der Fuß-Link führt dorthin, wo man schon ist: Er zeigt das, statt wie ein Ziel auszusehen.
  const neu = page.getByRole('contentinfo').getByRole('link', {name: 'Was ist neu?', exact: true});
  assert.equal(await neu.getAttribute('aria-current'), 'page', `updatesOhneMarkierung ${width}: „Was ist neu?“ im Fuß ist nicht als aktuelle Seite markiert`);
}

// Das Buch bleibt versteckt geladen, während ein Kind eine Karte liest. Kommt es zurück,
// darf die Bereichsleiste im Buch nicht umspringen. Sonst meldet der Browser eine
// ResizeObserver-Schleife (WebKit wertet sie als Seitenfehler, Chromium nur leise).
async function buchLeisteBleibtRuhig(page, width) {
  await page.evaluate(() => {
    window.__roSchleifen = [];
    addEventListener('error', event => { if (/ResizeObserver loop/.test(event.message)) window.__roSchleifen.push(location.hash); });
  });
  await page.evaluate(() => { location.hash = 'book/words/Schwerkraft'; });
  const buchLeiste = page.locator('.book-navigation');
  await buchLeiste.waitFor(WARTEN);
  const vorher = await buchLeiste.getAttribute('data-strip-overflow');
  for (let runde = 0; runde < 2; runde++) {
    await page.evaluate(() => { location.hash = 'world/topic/science-tides'; });
    await page.locator('.wissenskarte').first().waitFor(WARTEN);
    await page.goBack();
    await buchLeiste.waitFor({state: 'visible', ...WARTEN});
    await page.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(ok, 100)))));
  }
  assert.deepEqual(await page.evaluate(() => window.__roSchleifen), [], `buchLeisteBleibtRuhig ${width}: ResizeObserver-Schleife nach Zurück ins Buch`);
  assert.equal(await buchLeiste.getAttribute('data-strip-overflow'), vorher, `buchLeisteBleibtRuhig ${width}: Bereichsleiste im Buch hat ihre Form gewechselt`);
}

// Dreht ein Kind das Handy, wechselt die Bereichsleiste im Buch zwischen „mit Pfeilen“ (390 px) und
// „ohne Pfeile“ (844 px). Das darf keine ResizeObserver-Schleife auslösen (WebKit wertet sie als
// Seitenfehler). Danach passen die Pfeile zur Leiste („zurück“ ist nur ganz links aus, „weiter“ nur
// ganz rechts), und der gewählte Bereich steht ganz in der Leiste, auch der letzte („Kleiner Atlas“).
async function buchLeisteDrehen(page) {
  await page.evaluate(() => {
    window.__roSchleifen = [];
    addEventListener('error', event => { if (/ResizeObserver loop/.test(event.message)) window.__roSchleifen.push(innerWidth); });
  });
  await page.evaluate(() => { location.hash = 'book/words/Meter'; });
  const buchLeiste = page.locator('.book-navigation');
  await buchLeiste.waitFor(WARTEN);
  const drehen = async (width, height, pfeile) => {
    await page.setViewportSize({width, height});
    // Warten, bis die Leiste umgestellt hat; danach zwei Bilder Zeit für eine mögliche Schleifenmeldung.
    // Stellt sie nicht um, meldet das die Prüfung darunter.
    await page.waitForFunction(erwartet => document.querySelector('.book-navigation')?.dataset.stripOverflow === erwartet, pfeile, {timeout: 5000}).catch(() => {});
    await page.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))));
    const stand = await buchLeiste.evaluate(nav => {
      const liste = nav.querySelector('.book-tabs'), [zurueck, weiter] = nav.querySelectorAll(':scope > .area-scroll');
      const aktiv = liste.querySelector('[data-state=active]'), l = liste.getBoundingClientRect(), a = aktiv.getBoundingClientRect();
      return {
        pfeile: nav.dataset.stripOverflow, zurueck: zurueck.disabled, weiter: weiter.disabled,
        ganzLinks: liste.scrollLeft <= 1, ganzRechts: liste.scrollLeft + liste.clientWidth >= liste.scrollWidth - 1,
        aktiv: aktiv.textContent.trim(), aktivLinks: Math.round(a.left - l.left), aktivRechts: Math.round(l.right - a.right),
      };
    });
    const wo = `buchLeisteDrehen ${width} („${stand.aktiv}“)`;
    assert.equal(stand.pfeile, pfeile, `${wo}: Pfeile ${pfeile === 'true' ? 'fehlen' : 'stehen da'}, obwohl die Leiste ${pfeile === 'true' ? 'nicht ' : ''}hineinpasst`);
    if (pfeile === 'true') assert.deepEqual([stand.zurueck, stand.weiter], [stand.ganzLinks, stand.ganzRechts], `${wo}: Pfeile passen nicht zur Leiste ${JSON.stringify(stand)}`);
    assert(stand.aktivLinks >= -1 && stand.aktivRechts >= -1, `${wo}: gewählter Bereich ragt aus der Leiste ${JSON.stringify(stand)}`);
  };
  for (const [width, height, pfeile] of [[844, 390, 'false'], [390, 844, 'true'], [844, 390, 'false'], [390, 844, 'true']]) await drehen(width, height, pfeile);
  await drehen(844, 390, 'false');
  await buchLeiste.getByRole('tab', {name: 'Kleiner Atlas', exact: true}).click();
  await buchLeiste.locator('.book-tabs [data-state=active]', {hasText: 'Kleiner Atlas'}).waitFor(WARTEN);
  for (const [width, height, pfeile] of [[390, 844, 'true'], [844, 390, 'false'], [390, 844, 'true']]) await drehen(width, height, pfeile);
  assert.deepEqual(await page.evaluate(() => window.__roSchleifen), [], 'buchLeisteDrehen: ResizeObserver-Schleife beim Drehen');
}

// Am Rechner mit klassischen Scrollbalken ändert die Bereichsleiste beim Umschalten der Pfeile auch ihre Höhe.
// Stellte die App die Pfeile im ResizeObserver um, meldete Chromium beim Fensterziehen eine Schleife.
// Playwright versteckt Scrollbalken in Chromium (--hide-scrollbars); dieser Fall startet deshalb einen eigenen
// Browser ohne den Schalter. Firefox und WebKit zeigen im Test keine klassischen Scrollbalken.
async function buchLeisteZiehen(ctx) {
  const browser = await ctx.browserType.launch({...ctx.launchOptions, ignoreDefaultArgs: ['--hide-scrollbars']});
  try {
    const page = await (await browser.newContext({viewport: {width: 900, height: 800}, reducedMotion: 'reduce'})).newPage();
    ctx.monitor(page);
    await page.goto(ctx.base + '/#book/words/Meter');
    await ready(page);
    const buchLeiste = page.locator('.book-navigation');
    await buchLeiste.waitFor(WARTEN);
    await page.evaluate(() => {
      window.__roSchleifen = [];
      addEventListener('error', event => { if (/ResizeObserver loop/.test(event.message)) window.__roSchleifen.push(innerWidth); });
    });
    const breiten = [];
    for (let width = 900; width >= 300; width -= 8) breiten.push(width);
    for (let width = 300; width <= 900; width += 8) breiten.push(width);
    const zustaende = new Set();
    let balken = 0;
    for (const width of breiten) {
      await page.setViewportSize({width, height: 800});
      await page.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))));
      const stand = await buchLeiste.evaluate(nav => {
        const liste = nav.querySelector('.book-tabs');
        return {pfeile: nav.dataset.stripOverflow, balken: liste.offsetHeight - liste.clientHeight};
      });
      zustaende.add(stand.pfeile);
      balken = Math.max(balken, stand.balken);
    }
    // Ohne Pfeilwechsel prüft der Fall nichts; ohne Scrollbalken ist es der falsche Fall.
    assert.deepEqual([...zustaende].sort(), ['false', 'true'], 'buchLeisteZiehen: Die Pfeile wechseln beim Ziehen nicht');
    assert(balken > 0, `buchLeisteZiehen: Die Leiste zeigt nie einen Scrollbalken, der Fall prüft so nichts`);
    assert.deepEqual(await page.evaluate(() => window.__roSchleifen), [], 'buchLeisteZiehen: ResizeObserver-Schleife beim Fensterziehen');
  } finally {
    await browser.close();
  }
}

// Die Hilfe „So geht’s“ steht auf der Startseite in jeder Breite (der alte Hilfe-Knopf im Kopf ist weg).
async function hilfeAufStart(page, width) {
  await page.evaluate(() => { location.hash = 'home'; });
  await page.locator('.discovery-hero').waitFor();
  const hilfe = page.getByRole('button', {name: 'So geht’s', exact: true});
  assert.equal(await hilfe.isVisible(), true, `hilfeAufStart ${width}: „So geht’s“ ist auf der Startseite nicht zu sehen`);
  const box = await hilfe.boundingBox();
  assert.ok(box.height >= 44, `hilfeAufStart ${width}: „So geht’s“ ist nur ${box.height} px hoch`);
  await hilfe.click();
  await page.locator('.help-start').waitFor();
  // Danach rollt `leisteVerdecktNichts` ans Seitenende; die Hilfe holt „So geht’s“ erst einen Takt nach dem
  // Schließen zurück ins Bild und darf das nicht mehr mitten in der Messung tun.
  await dialogSchliessen(page, page.locator('.help-dialog'), hilfe, `hilfeAufStart ${width}: Fokus kommt nicht zu „So geht’s“ zurück`);
}

// Der Fokusrahmen des Suchfelds im Suchdialog liegt ganz frei, nichts schneidet ihn ab.
async function suchfeldRahmen(page, width) {
  await page.getByRole('button', {name: 'Suchen', exact: true}).click();
  const feld = page.getByRole('dialog').locator('input');
  await feld.waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === 'INPUT');
  // Die Trefferliste kann nach dem Öffnen noch rollen; erst danach messen.
  await page.evaluate(() => new Promise(fertig => requestAnimationFrame(() => requestAnimationFrame(fertig))));
  const rahmen = await page.evaluate(() => {
    const input = document.activeElement;
    const traeger = [input, input.parentElement].find(e => getComputedStyle(e).outlineStyle !== 'none');
    if (!traeger) return {rahmen: false, abgeschnitten: null};
    const s = getComputedStyle(traeger), rand = parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset);
    const r = traeger.getBoundingClientRect();
    for (let a = traeger.parentElement; a; a = a.parentElement) {
      const o = getComputedStyle(a);
      if (o.overflowX === 'visible' && o.overflowY === 'visible') continue;
      const q = a.getBoundingClientRect();
      if (r.top - rand < q.top - .5 || r.left - rand < q.left - .5 || r.right + rand > q.right + .5 || r.bottom + rand > q.bottom + .5)
        return {rahmen: true, abgeschnitten: a.className || a.tagName};
    }
    return {rahmen: true, abgeschnitten: null};
  });
  assert.deepEqual(rahmen, {rahmen: true, abgeschnitten: null}, `suchfeldRahmen ${width}: Fokusrahmen des Suchfelds fehlt oder ist abgeschnitten`);
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({state: 'detached'});
}

// Beispieltexte in Suchfeldern enden nicht mitten im Wort: Suchdialog, Labore, Reisen, Wissensbuch.
async function platzhalterPassen(page, wo) {
  const zuLang = () => page.evaluate(() => [...document.querySelectorAll('input[placeholder]')].filter(i => i.offsetParent).flatMap(i => {
    const alt = i.value;
    i.value = i.placeholder;
    const ueber = i.scrollWidth > i.clientWidth;
    i.value = alt;
    return ueber ? [i.placeholder] : [];
  }));
  const gefunden = [];
  await page.getByRole('button', {name: 'Suchen', exact: true}).click();
  await page.getByRole('dialog').locator('input').waitFor();
  gefunden.push(...await zuLang());
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({state: 'detached'});
  for (const [ziel, feld] of [['labs', '.lab-search input'], ['journeys', '.journey-filters input'], ['book', '.book-search input']]) {
    await page.evaluate(hash => { location.hash = hash; }, ziel);
    await page.locator(feld).waitFor();
    gefunden.push(...await zuLang());
  }
  assert.deepEqual(gefunden, [], `platzhalterPassen ${wo}: Beispieltexte passen nicht ins Feld`);
}

// „Was ist neu?“: Titel ruhig fokussiert, neueste Einträge oben, ältere unter „Früher“ eingeklappt.
async function neuigkeiten(page, width) {
  // Erst klicken, wenn die Startseite fertig geladen hat. Kommen ihre nachgeladenen Teile, rutscht der Fuß um über
  // 1000 px nach unten. Fiel das zwischen Drücken und Loslassen, traf das Loslassen ein Bild, und der Klick verpuffte;
  // Playwright prüft nur, was beim Drücken unter dem Zeiger liegt (CI-Lauf 45397127026, Firefox, 24.11.2026;
  // nachgestellt mit verzögertem Nachladen: ohne dieses Warten 8 von 8 Klicks verpufft, mit Warten keiner).
  await klickNachRuhe(page.getByRole('contentinfo').getByRole('link', {name: 'Was ist neu?', exact: true}));
  const titel = page.locator('#updates-title');
  await titel.waitFor();
  await page.waitForFunction(() => document.activeElement?.id === 'updates-title', null, {polling: 100});
  assert.equal(await titel.evaluate(el => getComputedStyle(el).outlineStyle), 'none', `neuigkeiten ${width}: Titel zeigt einen Fokusrahmen`);
  assert.equal((await titel.innerText()).trim(), 'Was ist neu?', `neuigkeiten ${width}: Titel`);
  const ansicht = page.locator('.kern-neuigkeiten');
  assert.deepEqual(await ansicht.locator('li[data-neuigkeit]').evaluateAll(eintraege => eintraege.map(e => e.dataset.neuigkeit)),
    NEUIGKEITEN.map(e => e.id), `neuigkeiten ${width}: Einträge oder Reihenfolge stimmen nicht`);
  const {neu, frueher} = aufteilen();
  assert.equal(await ansicht.locator(':scope > ol > li').count(), neu.length, `neuigkeiten ${width}: Zahl der Einträge oben`);
  const erster = ansicht.locator('li[data-neuigkeit]').first();
  const ueberschrift = erster.getByRole('heading', {level: 2});
  assert.equal((await ueberschrift.innerText()).trim(), NEUIGKEITEN[0].titel, `neuigkeiten ${width}: Titel des ersten Eintrags`);
  const zeit = erster.locator('time');
  assert.equal(await zeit.getAttribute('datetime'), NEUIGKEITEN[0].datum, `neuigkeiten ${width}: datetime`);
  assert.equal((await zeit.innerText()).trim(), datumLesbar(NEUIGKEITEN[0].datum), `neuigkeiten ${width}: lesbares Datum`);
  await kurzeWoerterGanz(page, `neuigkeiten ${width}`);
  // Ohne Scrollen sichtbar, auch über der Leiste unten am Handy.
  const sichtbar = await ueberschrift.evaluate((el, leiste) => {
    const r = el.getBoundingClientRect(), nav = document.querySelector(leiste).getBoundingClientRect();
    const unten = nav.top > innerHeight / 2 ? nav.top : innerHeight;
    return r.top >= 0 && r.bottom <= unten;
  }, LEISTE);
  assert.ok(sichtbar, `neuigkeiten ${width}: erster Eintrag ist ohne Scrollen nicht zu sehen`);
  const frueherBox = ansicht.locator('details[data-history-disclosure="neuigkeiten-frueher"]');
  assert.equal((await frueherBox.locator(':scope > summary').innerText()).trim(), 'Früher', `neuigkeiten ${width}: Knopf „Früher“`);
  assert.equal(await frueherBox.evaluate(el => el.open), false, `neuigkeiten ${width}: „Früher“ ist zu Beginn offen`);
  assert.equal(await frueherBox.locator('li[data-neuigkeit]').count(), frueher.length, `neuigkeiten ${width}: Zahl der Einträge unter „Früher“`);
  await axeOhneVerstoss(page, `neuigkeiten ${width}`);
  await frueherBox.locator(':scope > summary').click();
  assert.equal(await frueherBox.evaluate(el => el.open), true, `neuigkeiten ${width}: „Früher“ öffnet nicht`);
  await axeOhneVerstoss(page, `neuigkeiten ${width} (Früher offen)`);
  await kurzeWoerterGanz(page, `neuigkeiten ${width} (Früher offen)`);
}

// Leseanfänger stolpern über getrennte Wörter („ei-ner“). Im Fließtext gibt es keine Silbentrennung, ein Bruch hätte
// dort nicht einmal einen Bindestrich: kein Wort darf über zwei Zeilen laufen. Überschriften trennen lange Wörter, aber
// keins unter 10 Buchstaben. Dieselbe Regel prüft die Suite umbruch in allen Hauptansichten.
async function kurzeWoerterGanz(page, wo) {
  assert.deepEqual(await wortbrueche(page, '.kern-neuigkeiten li :is(h2, p)'), [], `${wo}: Wörter über zwei Zeilen getrennt`);
}

// Die Startfrage wechselt bei jedem Besuch zufällig. Mit großer Schrift bei 320 px (dem engsten Fall)
// muss jede passen: kein Wort über zwei Zeilen getrennt, keine waagerecht verschiebbare Seite.
// Bis November 2026 ragte eine Frage mit langem Wort samt Pfeil 7 bis 10 px über den Rand;
// das fiel nur auf, wenn der Zufall sie traf. Jede Frage kommt über den echten Rückweg der App auf die
// Seite: Motiv im Verlaufseintrag der Startseite (history.state.wunderHero), kurz weg, dann Zurück.
// Neuladen taugt dafür nicht: Beim Verlassen (pagehide) schreibt die App das angezeigte Motiv zurück.
// Vor dem Weggehen lädt alles fertig (Abbrüche zählen sonst als Browserfehler, siehe ladeanfragen).
// Gemessen wird gegen documentElement.clientWidth, nicht innerWidth: Chromium im Handy-Modus (isMobile)
// vergrößert innerWidth mit dem Überlauf, die Prüfung wäre dort blind.
async function alleStartfragen(page, engine, anfragenFertig) {
  const funde = [];
  for (const motiv of HOME_MOTIFS) {
    await page.evaluate(id => history.replaceState({...history.state, wunderHero: id}, '', location.href), motiv.id);
    await anfragenFertig();
    await navigationsTempo(page, engine);
    await page.evaluate(() => { location.hash = 'updates'; });
    await page.locator('#updates-title').waitFor(WARTEN);
    await navigationsTempo(page, engine);
    await page.goBack();
    await page.locator('[data-discovery-hero] .discovery-feature > a').waitFor(WARTEN);
    const stand = await page.evaluate(() => {
      const link = document.querySelector('.discovery-feature > a');
      const geteilt = [];
      const gang = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
      for (let knoten = gang.nextNode(); knoten; knoten = gang.nextNode()) {
        for (const wort of knoten.textContent.matchAll(/\p{L}+/gu)) {
          const zeilen = new Set(), bereich = document.createRange();
          for (let i = 0; i < wort[0].length; i++) {
            bereich.setStart(knoten, wort.index + i);
            bereich.setEnd(knoten, wort.index + i + 1);
            const r = bereich.getBoundingClientRect();
            if (r.width) zeilen.add(Math.round(r.top));
          }
          if (zeilen.size > 1) geteilt.push(wort[0]);
        }
      }
      return {
        motiv: document.querySelector('[data-discovery-hero]')?.dataset.discoveryHero,
        ueberlauf: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        geteilt,
      };
    });
    assert.equal(stand.motiv, motiv.id, `alleStartfragen: Rückweg zeigt ${stand.motiv} statt ${motiv.id}`);
    if (stand.ueberlauf > 0 || stand.geteilt.length) funde.push(`${motiv.id}: ${stand.ueberlauf > 0 ? `${stand.ueberlauf} px Überlauf` : ''}${stand.geteilt.length ? ` getrennt: ${stand.geteilt.join(', ')}` : ''}`);
  }
  assert.deepEqual(funde, [], 'alleStartfragen 320 große Schrift: Startfragen passen nicht');
}

async function axeOhneVerstoss(page, wo) {
  await prepareAxe(page);
  const verstoesse = await page.evaluate(async () => (await window.axe.run('.kern-neuigkeiten', {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']}}))
    .violations.map(v => ({id: v.id, ziele: v.nodes.map(n => n.target)})));
  assert.deepEqual(verstoesse, [], `${wo}: axe meldet Verstöße`);
}

// Schutzränder (BACKLOG Phase 1, Punkt 14): Am iPhone lag der Home-Balken über den Wörtern der Leiste, die runden Ecken schnitten
// an „Start“ und „Buch“ (Bild des Nutzers, 14.12.2026). Mit `viewport-fit=cover` reicht die Seite bis an alle Ränder; Kopf, Inhalt,
// Fuß, Leiste, Dialoge, Sprunglink und Vorlese-Leiste halten die Schutzränder frei (`env(safe-area-inset-*)`, app/kern/kern.css).
// Nur Chromium: Nur dort stellt Playwright Schutzränder nach (CDP `Emulation.setSafeAreaInsetsOverride`). Chromium setzt sie dabei
// auch ohne `viewport-fit=cover`; das Meta selbst prüft tests/marke.test.mjs. Ob Safari die Ränder so meldet, zeigt nur ein echtes
// Gerät (Vorschau am iPhone des Nutzers). Werte wie am iPhone 16 Pro (hochkant oben 62, unten 34; quer seitlich 62, unten 21) und
// ein Android-Handy quer mit Kamera links (32 px), Gestenleiste (16 px) und fester Leiste unten (unter 768 px breit), dazu ein
// kleineres (660 px): Nur dort sind Hilfe und „Für Eltern“ so breit, dass ihre Breitenregel greift (Code-Prüfung PR #155, K2).
// Dialoge und Vorlese-Leiste stehen in der Mitte des sicheren Bereichs; der Pass nutzt dessen Höhe bis auf 12 px oben und unten.
// Ungemessen, weil sie in diesen vier Fällen nichts ändern (Mutation je Regel, Schlussprüfung PR #155, V1; BACKLOG Punkt 14):
// `padding-bottom` von `.earth-app` ab 768 px, `min-height` des Kopfs, Breite und Höhe der Suche, `max-width` der Vorlese-Leiste
// und `max-height` der Bestätigung „Pass neu beginnen“.
// Gemessen werden Text, Links, Knöpfe, Felder, Bilder und Zeichen im Fenster, beschnitten von Rollbereichen darüber: seitlich
// immer; Inhalt im Fluss oben ganz oben auf der Seite und unten am Seitenende (dazwischen rollt er unter den Rand, das ist richtig);
// feste Teile (Leiste, Dialoge, Vorlese-Leiste) oben und unten immer. Die feste Leiste reicht mit ihrer Fläche bis an den Rand.
const SCHUTZ_FAELLE = [
  {name: 'iPhone hochkant', view: {width: 402, height: 874, touch: true}, rand: {top: 62, right: 0, bottom: 34, left: 0}},
  {name: 'iPhone quer', view: {width: 874, height: 402, touch: true}, rand: {top: 0, right: 62, bottom: 21, left: 62}},
  {name: 'Android quer', view: {width: 740, height: 360, touch: true}, rand: {top: 0, right: 0, bottom: 16, left: 32}},
  {name: 'Android klein quer', view: {width: 660, height: 360, touch: true}, rand: {top: 0, right: 0, bottom: 16, left: 32}},
];
const SCHUTZ_DIALOGE = [
  ['Suche', page => page.getByRole('button', {name: 'Suchen', exact: true}), '.search-dialog'],
  ['Pass', page => page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}), '.passport-dialog'],
  ['Hilfe', page => page.getByRole('button', {name: 'So geht’s', exact: true}), '.help-dialog'],
  ['Für Eltern', page => page.getByRole('contentinfo').getByRole('button', {name: 'Für Eltern', exact: true}), '.parent-guide'],
];
const SCHUTZ_KARTE = 'world/topic/animal-polar-bear';

export async function schutzraender(ctx) {
  const gemessen = {};
  for (const {name, view, rand} of SCHUTZ_FAELLE) {
    const vorbereiten = async context => {
      await festeTagesentdeckung(context);
      await context.addInitScript(vorleseOhneEnde);
    };
    await withPage(ctx, {...view, vorbereiten}, async page => {
      await schutzSetzen(page, rand);
      await page.locator('.discovery-hero').waitFor();
      const start = await schutzSeite(page, view, rand, `${name}, Startseite`);
      const sprung = page.locator('.skip-link');
      await sprung.focus();
      await page.waitForFunction(() => document.activeElement?.classList.contains('skip-link'), null, WARTEN);
      schutzKasten(await sprung.boundingBox(), view, rand, `${name}: Sprunglink „Zum Entdecken“`);
      await sprung.blur();
      for (const [was, knopf, auswahl] of SCHUTZ_DIALOGE) {
        await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
        const oeffner = knopf(page);
        // Nach Ruhe: „Für Eltern“ steht im Fuß, und den schieben nachgeladene Teile (Regel 3).
        await klickNachRuhe(oeffner);
        const dialog = page.locator(auswahl);
        await dialog.waitFor();
        // Die Suche wächst noch, bis die Kapiteltexte da sind (wie inSucheTippen in harness.mjs; Regel 8).
        if (was === 'Suche') await dialog.getByText('Kapiteltexte werden noch ergänzt …', {exact: true}).waitFor({state: 'detached'});
        await page.evaluate(() => new Promise(fertig => requestAnimationFrame(() => requestAnimationFrame(fertig))));
        const kasten = await dialog.boundingBox();
        schutzKasten(kasten, view, rand, `${name}: Dialog ${was}`);
        schutzMitte(kasten, view, rand, `${name}: Dialog ${was}`);
        await flaecheBisRand(page, view, `${name}, Dialog ${was} offen`);
        if (was === 'Pass') {
          const soll = view.height - 24 - rand.top - rand.bottom;
          assert.ok(kasten.height >= soll - 1, `schutzraender ${name}: Der Pass ist ${kasten.height} px hoch, der sichere Bereich lässt ${soll} px (Rand doppelt abgezogen?)`);
          // Die Bestätigung „Pass neu beginnen“ liegt als zweiter Dialog über dem Pass; „Weiter sammeln“ bricht ab (Code-Prüfung PR #155, K6).
          await dialog.getByRole('button', {name: 'Pass neu beginnen', exact: true}).click();
          const bestaetigung = page.locator('.pass-confirmation');
          await bestaetigung.waitFor();
          await page.evaluate(() => new Promise(fertig => requestAnimationFrame(() => requestAnimationFrame(fertig))));
          const bestaetigungKasten = await bestaetigung.boundingBox();
          schutzKasten(bestaetigungKasten, view, rand, `${name}: Bestätigung „Pass neu beginnen“`);
          schutzMitte(bestaetigungKasten, view, rand, `${name}: Bestätigung „Pass neu beginnen“`);
          await bestaetigung.getByRole('button', {name: 'Weiter sammeln', exact: true}).click();
          await bestaetigung.waitFor({state: 'detached'});
        }
        if (was === 'Suche') {
          await page.keyboard.press('Escape');
          await dialog.waitFor({state: 'hidden'});
        } else {
          await dialogSchliessen(page, dialog, oeffner, `schutzraender ${name}: Fokus kommt nach ${was} nicht zum Öffner zurück`);
        }
      }
      await ladeanfragen(page)();
      await page.evaluate(ziel => { location.hash = ziel; }, SCHUTZ_KARTE);
      await page.locator('#world-topic-title').waitFor(WARTEN);
      const karte = await schutzSeite(page, view, rand, `${name}, Eisbär-Karte`);
      await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
      await page.locator('.wissenskarte-kopf').getByRole('button', {name: 'Vorlesen', exact: true}).tap();
      const spieler = page.locator('.speech-player');
      await spieler.waitFor(WARTEN);
      const leisteOben = await page.locator(LEISTE).evaluate(nav => (getComputedStyle(nav).position === 'fixed' ? nav.getBoundingClientRect().top : Infinity));
      const vorlesen = await spieler.boundingBox();
      schutzKasten(vorlesen, view, rand, `${name}: Vorlese-Leiste`);
      schutzMitte(vorlesen, view, rand, `${name}: Vorlese-Leiste`, {senkrecht: false});
      assert.ok(vorlesen.y + vorlesen.height <= leisteOben + 0.5, `schutzraender ${name}: Vorlese-Leiste (unten ${vorlesen.y + vorlesen.height}) liegt auf der Leiste (oben ${leisteOben})`);
      gemessen[name] = {start, karte};
    });
  }
  return gemessen;
}

async function schutzSetzen(page, rand) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: rand});
  // Erst messen, wenn die Seite die Ränder übernommen hat: Ein Probe-Element liest sie zurück.
  await page.waitForFunction(soll => {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
    document.body.append(probe);
    const stil = getComputedStyle(probe);
    const ist = [stil.paddingTop, stil.paddingRight, stil.paddingBottom, stil.paddingLeft].map(parseFloat);
    probe.remove();
    return ist.join() === [soll.top, soll.right, soll.bottom, soll.left].join();
  }, rand, WARTEN);
}

// Ganz oben und am Seitenende: alle Inhalte im Fenster gegen die Schutzränder. Gibt die engsten Abstände zurück.
async function schutzSeite(page, view, rand, wo) {
  await ladeanfragen(page)();
  await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
  await page.waitForFunction(() => scrollY === 0, null, WARTEN);
  const oben = await page.evaluate(inhaltsKaesten);
  await page.evaluate(() => scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}));
  await page.waitForFunction(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (Math.abs(scrollY - max) > 1) scrollTo({top: max, behavior: 'instant'});
    return Math.abs(scrollY - max) <= 1;
  }, null, WARTEN);
  const unten = await page.evaluate(inhaltsKaesten);
  // Ohne gemessene Inhalte bliebe die Prüfung still grün (etwa wenn `checkVisibility` einmal alles ausblendet).
  assert.ok(oben.some(k => k.was.includes('(span.kern-marke-wort)')) && unten.length > 0,
    `schutzraender ${wo}: zu wenig gemessen (oben ${oben.length} Kästen ohne das Wort der Marke oder unten ${unten.length})`);
  const leisteKasten = await flaecheBisRand(page, view, wo);
  const funde = [];
  const rechts = view.width - rand.right, boden = view.height - rand.bottom;
  for (const [lage, kaesten] of [['oben', oben], ['unten', unten]]) {
    for (const k of kaesten) {
      if (k.left < rand.left - 0.5 || k.right > rechts + 0.5) funde.push(`${lage}: ${k.was} seitlich ${k.left.toFixed(1)} bis ${k.right.toFixed(1)}`);
      if ((k.fest || lage === 'oben') && k.top < rand.top - 0.5) funde.push(`${lage}: ${k.was} oben bei ${k.top.toFixed(1)}`);
      if ((k.fest || lage === 'unten') && k.bottom > boden + 0.5) funde.push(`${lage}: ${k.was} unten bei ${k.bottom.toFixed(1)}`);
      if (lage === 'unten' && leisteKasten && !k.fest && k.bottom > leisteKasten.top + 0.5) funde.push(`unten: ${k.was} unter der Leiste (${k.bottom.toFixed(1)} > ${leisteKasten.top.toFixed(1)})`);
    }
  }
  assert.deepEqual(funde.slice(0, 8), [], `schutzraender ${wo}: ${funde.length} Inhalte liegen im Schutzrand ${JSON.stringify(rand)}`);
  const alle = [...oben, ...unten];
  return {
    inhalte: alle.length,
    links: Math.round(Math.min(...alle.map(k => k.left)) - rand.left),
    rechts: Math.round(rechts - Math.max(...alle.map(k => k.right))),
    // Luft zwischen den Wörtern der Leiste und dem Schutzrand unten (dort liegt der Home-Balken).
    ...(leisteKasten ? {leisteWortUnten: Math.round(boden - Math.max(...unten.filter(k => k.fest && k.was.startsWith('Text')).map(k => k.bottom)))} : {}),
  };
}

// Flächen bis an den Rand, auch bei offenem Dialog (dann nimmt die Scroll-Sperre body die Abstände): Die Seite wird nicht breiter
// als das Fenster, der Kopf reicht links und rechts bis an den Rand, die feste Leiste (unter 768 px) auch unten (Code-Prüfung
// PR #155, K1 und K5). Gibt den Kasten der festen Leiste zurück, sonst null.
async function flaecheBisRand(page, view, wo) {
  const lage = await page.evaluate(leisteWahl => {
    const kasten = el => { const r = el.getBoundingClientRect(); return {left: r.left, top: r.top, right: r.right, bottom: r.bottom}; };
    const leiste = document.querySelector(leisteWahl);
    const {scrollWidth, clientWidth} = document.documentElement;
    return {scrollWidth, clientWidth, kopf: kasten(document.querySelector('.kern-kopf')), leiste: getComputedStyle(leiste).position === 'fixed' ? kasten(leiste) : null};
  }, LEISTE);
  assert.ok(lage.scrollWidth <= lage.clientWidth && lage.clientWidth === view.width,
    `schutzraender ${wo}: Die Seite ist breiter als das Fenster (scrollWidth ${lage.scrollWidth}, clientWidth ${lage.clientWidth}, Fenster ${view.width})`);
  assert.ok(lage.kopf.left <= 0.5 && lage.kopf.right >= view.width - 0.5,
    `schutzraender ${wo}: Die Fläche des Kopfs reicht nicht bis an den Rand (${JSON.stringify(lage.kopf)})`);
  if (lage.leiste) {
    assert.ok(Math.abs(lage.leiste.bottom - view.height) <= 0.5 && lage.leiste.left <= 0.5 && Math.abs(lage.leiste.right - view.width) <= 0.5,
      `schutzraender ${wo}: Die Fläche der Leiste reicht nicht bis an den Rand (${JSON.stringify(lage.leiste)})`);
  }
  return lage.leiste;
}

function schutzKasten(box, view, rand, wo) {
  assert.ok(box, `schutzraender ${wo}: nicht sichtbar`);
  const lage = {links: box.x, oben: box.y, rechts: box.x + box.width, unten: box.y + box.height};
  assert.ok(lage.links >= rand.left - 0.5 && lage.rechts <= view.width - rand.right + 0.5
    && lage.oben >= rand.top - 0.5 && lage.unten <= view.height - rand.bottom + 0.5,
  `schutzraender ${wo} liegt im Schutzrand ${JSON.stringify(rand)}: ${JSON.stringify(lage)}`);
}

// In der Mitte des sicheren Bereichs, nicht nur darin: Ohne die Mitte-Regel in app/kern/kern.css rückt etwa die Vorlese-Leiste
// bei ungleichen Rändern um deren halben Unterschied zur Seite und bleibt trotzdem im sicheren Bereich (Schlussprüfung PR #155, V1).
function schutzMitte(box, view, rand, wo, {senkrecht = true} = {}) {
  const ab = [box.x + box.width / 2 - (rand.left + view.width - rand.right) / 2];
  if (senkrecht) ab.push(box.y + box.height / 2 - (rand.top + view.height - rand.bottom) / 2);
  assert.ok(ab.every(d => Math.abs(d) <= 1),
    `schutzraender ${wo} steht nicht in der Mitte des sicheren Bereichs ${JSON.stringify(rand)}: Abweichung ${ab.map(d => d.toFixed(1)).join(' / ')} px`);
}

// Läuft in der Seite (als Text übergeben, darum nur Seitenglobale): Kästen aller sichtbaren Inhalte im Fenster, beschnitten von
// Rollbereichen darüber; `fest` heißt: in einem Teil mit `position: fixed` (rollt nicht mit). Unsichtbar ist auch der Inhalt eines
// zugeklappten <details>: Chromium gibt ihm Kästen, obwohl er nicht gezeichnet wird (`checkVisibility` weiß es).
function inhaltsKaesten() {
  const sichtbar = new Map();
  const zuSehen = el => {
    if (!sichtbar.has(el)) sichtbar.set(el, el.checkVisibility({visibilityProperty: true, opacityProperty: true}));
    return sichtbar.get(el);
  };
  const lagen = new Map();
  const ohneGrenze = {left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity};
  const lage = el => {
    if (!el || el === document.body || el === document.documentElement) return {versteckt: false, fest: false, grenze: ohneGrenze};
    if (lagen.has(el)) return lagen.get(el);
    const eltern = lage(el.parentElement);
    const stil = getComputedStyle(el);
    const fest = stil.position === 'fixed';
    // Ein fester Teil entkommt dem Beschnitt seiner Vorfahren (keiner von ihnen hat transform).
    const grenze = {...(fest ? ohneGrenze : eltern.grenze)};
    if (stil.overflowX !== 'visible' && el.getClientRects().length) {
      const b = el.getBoundingClientRect();
      grenze.left = Math.max(grenze.left, b.left); grenze.top = Math.max(grenze.top, b.top);
      grenze.right = Math.min(grenze.right, b.right); grenze.bottom = Math.min(grenze.bottom, b.bottom);
    }
    const wert = {versteckt: eltern.versteckt || stil.clipPath !== 'none', fest: eltern.fest || fest, grenze};
    lagen.set(el, wert);
    return wert;
  };
  const kaesten = [];
  const nimm = (el, r, was) => {
    const {versteckt, fest, grenze} = lage(el);
    if (versteckt || !zuSehen(el)) return;
    const k = {left: Math.max(r.left, grenze.left), top: Math.max(r.top, grenze.top), right: Math.min(r.right, grenze.right), bottom: Math.min(r.bottom, grenze.bottom)};
    if (k.right - k.left < 1 || k.bottom - k.top < 1) return;
    // Fenster aus clientWidth: innerWidth wächst am Handy mit einem Überlauf mit (tests/browser-suites.test.mjs).
    const {clientWidth: breite, clientHeight: hoehe} = document.documentElement;
    if (k.right <= 0 || k.left >= breite || k.bottom <= 0 || k.top >= hoehe) return;
    kaesten.push({...k, fest, was});
  };
  const name = el => `${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/)[0] : ''}`;
  const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let knoten = gang.nextNode(); knoten; knoten = gang.nextNode()) {
    const text = knoten.data.trim();
    const el = knoten.parentElement;
    if (!text || !el || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(el.tagName)) continue;
    const bereich = document.createRange();
    bereich.selectNodeContents(knoten);
    for (const r of bereich.getClientRects()) nimm(el, r, `Text „${text.slice(0, 30)}“ (${name(el)})`);
  }
  for (const el of document.body.querySelectorAll('a, button, input, select, textarea, img, svg, video, canvas, [role=button]')) {
    if (el.parentElement?.closest('svg')) continue;
    const titel = (el.getAttribute('aria-label') ?? el.getAttribute('alt') ?? el.textContent ?? '').trim().slice(0, 30);
    for (const r of el.getClientRects()) nimm(el, r, `${name(el)}${titel ? ` „${titel}“` : ''}`);
  }
  return kaesten;
}

// Sprachausgabe, die nie fertig wird: Die Vorlese-Leiste bleibt stehen, bis der Test sie misst.
function vorleseOhneEnde() {
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  Object.defineProperty(window, 'speechSynthesis', {value: {
    cancel() {}, addEventListener() {}, removeEventListener() {}, speak() {},
    getVoices() { return [{lang: 'de-DE', localService: true, voiceURI: 'test-lokal'}]; },
  }});
}
