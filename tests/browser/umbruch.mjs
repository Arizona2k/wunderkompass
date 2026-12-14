// Wortbrüche und Überlauf im engsten Fall: 320 px mit „Größere Schrift“ aus dem Pass, in den Hauptansichten des
// Rundgangs (rundgang.mjs), in allen drei Engines, weil jede anders misst. Dazu 768 px: Ab 700 px wechseln Leisten
// und Raster auf mehr Spalten, dort ragte „Gespeichertes“ im Pass aus dem Knopf, bei 320 px nur knapp (01.12.2026). Seit 01.12.2026 im CI-Satz: Eine neue
// Schrift ändert jede Textbreite, und vorher sah nur „Was ist neu?“ Wörter, die mitten im Wort umbrechen; den Bruch
// „Tiergrupp/e“ im Steckbrief jeder Tierkarte sah keine Suite (Technik-Prüfung, B1,
// docs/entwurf/2026-12-01-technik-vorausdenken-fleisch1.md).
// Geprüft wird je Ansicht: kein Wort über zwei Zeilen (außer mit Silbentrennung, siehe wortbrueche), keine Seite, die
// sich waagerecht verschieben lässt, kein Knopftext, der aus dem Knopf ragt. Funde aller Ansichten kommen gesammelt.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {LAENDER} from '../../app/memory-pairs.ts';
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {ladeanfragen, ready} from './harness.mjs';
import {ANSICHTEN, oeffneAnsicht} from './rundgang.mjs';
import {textAusserhalb} from './text-geometry.mjs';

// Wörter, die über zwei Zeilen getrennt stehen, in sichtbarem Text unter `auswahl`. Mit Silbentrennung (hyphens: auto,
// der Browser setzt dann einen Strich) darf ein Wort ab 10 Buchstaben getrennt werden, wie bei „Was ist neu?“
// (hyphenate-limit-chars: 10 4 4), ebenso jedes Wort mit weichem Trennstrich; kürzere Wörter und Text ohne
// Silbentrennung nie. Erst die Rechtecke des ganzen Worts (schnell), bei mehr als einer Zeile ist es ein Fund.
// Ob dabei wirklich ein Strich steht, sieht die Prüfung nicht: Das WebKit von Playwright unter Linux trennt kein Deutsch
// und bricht dort ohne Strich. Die Silbentrennung prüfen darum Chromium und Firefox, WebKit nur den Überlauf (B5).
export async function wortbrueche(page, auswahl = 'body') {
  return (await umbruchZahlen(page, auswahl)).funde;
}

// Wie wortbrueche, zählt dazu die Wörter, die erlaubt getrennt stehen (mit Strich). Eine Obergrenze darauf fängt eine
// zu breite Silbentrennung: Für die ganze Karte unter 380 px trennte sie bei 360 px mit normaler Schrift rund 2000
// Wörter, die ganz in die nächste Zeile passten, ohne einen einzigen Fund (Schlussprüfung 01.12.2026, S1).
export function umbruchZahlen(page, auswahl = 'body') {
  return page.evaluate(auswahl => {
    const funde = [];
    let getrennt = 0;
    const bereich = document.createRange();
    for (const wurzel of document.querySelectorAll(auswahl)) {
      const gang = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
      for (let knoten = gang.nextNode(); knoten; knoten = gang.nextNode()) {
        const el = knoten.parentElement;
        if (!el?.getClientRects().length || el.closest('svg, script, style, [aria-hidden="true"], .sr-only')) continue;
        const stil = getComputedStyle(el);
        const silbentrennung = (stil.hyphens || stil.webkitHyphens) === 'auto';
        // Adressen in Bildnachweisen („https://www.burgerszoo.nl/gorilla“) sind keine Wörter und dürfen überall brechen.
        const adressen = [...knoten.textContent.matchAll(/https?:\/\/\S+|www\.\S+/g)].map(a => [a.index, a.index + a[0].length]);
        // Weiche Trennstriche (U+00AD) gehören zum Wort: An ihnen darf es brechen, der Browser setzt dann einen Strich
        // („Oberflächen-spannung“ im Kartentitel). Ohne sie im Muster zählte der Rest „spannung“ als Wortbruch. Ein Punkt
        // zwischen Buchstaben auch: Firefox trennt „Gutenberg.de“ als ein Wort mit 11 Buchstaben („Guten-berg.de“).
        for (const wort of knoten.textContent.matchAll(/[\p{L}\u00AD]+(?:\.[\p{L}\u00AD]+)*/gu)) {
          const buchstaben = wort[0].replace(/\P{L}/gu, '').length;
          const erlaubt = wort[0].includes('\u00AD') || (silbentrennung && buchstaben >= 10);
          if (adressen.some(([von, bis]) => wort.index >= von && wort.index < bis)) continue;
          bereich.setStart(knoten, wort.index);
          bereich.setEnd(knoten, wort.index + wort[0].length);
          const oben = [...bereich.getClientRects()].filter(r => r.width > 0).map(r => r.top);
          if (!(oben.length > 1 && Math.max(...oben) - Math.min(...oben) > 4)) continue;
          if (erlaubt) getrennt++;
          else {
            funde.push(`„${wort[0]}“ in <${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}>`);
          }
        }
      }
    }
    return {funde, getrennt};
  }, auswahl);
}

// Waagerecht verschiebbare Seite (gegen clientWidth: Chromium im Handy-Modus vergrößert innerWidth mit dem Überlauf)
// und Knopftexte, die über den Innenraum ihres Knopfs hinausragen. Gemessen wird der Text selbst gegen den Rand plus
// Innenabstand, nicht scrollWidth: Chromium und WebKit melden bei Knöpfen keinen Überlauf, auch wenn ein Wort sichtbar
// herausragt (gemessen am 01.12.2026: „zurücksetzen“ 131 px in 116 px, scrollWidth nur in Firefox größer).
const KNOEPFE = 'button, [role="button"], [role="tab"], a.primary-button, a.secondary-button, a.kern-knopf';
export function ueberlauf(page) {
  return page.evaluate(KNOEPFE => {
    const funde = [];
    const seite = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (seite > 0) funde.push(`Seite lässt sich ${seite} px waagerecht verschieben`);
    const bereich = document.createRange();
    for (const knopf of document.querySelectorAll(KNOEPFE)) {
      if (!knopf.getClientRects().length || knopf.closest('[aria-hidden="true"]')) continue;
      const stil = getComputedStyle(knopf), rahmen = knopf.getBoundingClientRect();
      const links = rahmen.left + parseFloat(stil.borderLeftWidth) + parseFloat(stil.paddingLeft);
      const rechts = rahmen.right - parseFloat(stil.borderRightWidth) - parseFloat(stil.paddingRight);
      let zuviel = 0;
      const gang = document.createTreeWalker(knopf, NodeFilter.SHOW_TEXT);
      for (let knoten = gang.nextNode(); knoten; knoten = gang.nextNode()) {
        if (!knoten.textContent.trim() || knoten.parentElement.closest('.sr-only, svg')) continue;
        bereich.selectNodeContents(knoten);
        for (const r of bereich.getClientRects()) {
          if (r.width) zuviel = Math.max(zuviel, r.right - rechts, links - r.left);
        }
      }
      if (zuviel > 1) funde.push(`Knopf „${knopf.textContent.trim().slice(0, 40)}“: Text ragt ${Math.round(zuviel)} px heraus`);
    }
    return funde;
  }, KNOEPFE);
}

export async function umbruch(ctx) {
  const pass = createSave();
  pass.progress.settings.largeText = true;
  const alle = [];
  for (const [width, height] of [[320, 720], [768, 1024]]) {
    const context = await ctx.browser.newContext({
      viewport: {width, height},
      reducedMotion: 'reduce',
      hasTouch: true,
      ...(ctx.engine === 'chromium' ? {isMobile: true} : {}),
    });
    try {
      await context.addInitScript(({key, save}) => {
        if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
      }, {key: SAVE_KEY, save: pass});
      for (const view of ANSICHTEN) {
        const page = await context.newPage();
        ctx.monitor(page);
        try {
          await oeffneAnsicht(page, ctx.base, view, width);
          // Ohne große Schrift wäre der Lauf zu leicht und grün, ohne den engsten Fall zu sehen.
          assert.ok(await page.locator('.earth-app.large-reading').count(), `${view.name} ${width} px: „Größere Schrift“ ist nicht an`);
          // Erst messen, wenn alle Schriften da sind: Mit der Ersatzschrift brechen Wörter anders (Code-Prüfung 01.12.2026, S2).
          await page.evaluate(() => document.fonts.ready);
          const funde = [...await wortbrueche(page), ...await ueberlauf(page)];
          alle.push(...funde.map(fund => `${view.name} ${width} px: ${fund}`));
        } finally {
          await page.close();
        }
      }
      ctx.report.checks.push(`Umbruch ${width} px mit großer Schrift: ${ANSICHTEN.length} Ansichten ohne Wortbruch, Seiten- und Knopfüberlauf`);
    } finally {
      await context.close();
    }
  }
  assert.deepEqual(alle, [], 'Umbruch bei 320 und 768 px mit großer Schrift');
}

// Alle Wissenskarten: Der Rundgang zeigt nur eine Karte, aber Wortbrüche hängen am Text jeder einzelnen Karte. Am
// 01.12.2026 brachen bei 320 px mit großer Schrift auf 35 Karten Wörter mitten durch („Hand-werk“ im Titel,
// „Konzentrationsausgleich“), die keine Suite sah. Dazu 360 und 390 px (häufigste Handybreiten) mit normaler Schrift und
// 390 px mit großer: Dort brachen „Vierteldrehung“, „Sonnenabstände“ und „Widerstand“ in Modellen, und eine zu breite
// Silbentrennung trennte bei 360 px rund 2000 Wörter ohne Not; beides sah nur die Schlussprüfung (01.12.2026, S1 und S2).
// Die Obergrenze für getrennte Wörter liegt gut doppelt so hoch wie gemessen (Firefox trennt am meisten), aber weit
// unter einer kartenweiten Silbentrennung. Karten mit freiwilligem Einstieg (history.sensitive) werden geöffnet, ebenso
// alles Aufklappbare. Alle Karten einer Breite in einer Seite über den Hash, damit der Lauf kurz bleibt (rund 40 s in
// Chromium, 65 bis 75 s in Firefox und WebKit, 01.12.2026). Seit 01.12.2026 im CI-Satz: In der Vollprüfung allein kam die Klasse auf dem Schriften-Branch dreimal spät
// (Technik-Prüfung, B1, docs/entwurf/2026-12-01-schriften-technik-spaete-funde.md).
// Nicht gemessen: die Karte nach einer Antwort (Rückmeldung) und die Fragen auf Profi und Experte; gemessen wird nur
// der Anfangszustand auf der Stufe Entdecker (BACKLOG, Schritt 7, K4; Schluss-Nachprüfung 2, K3).
// WebKit zählt bei „getrennt“ auch Brüche ohne Strich mit (siehe wortbrueche); echte Safari-Geräte trennen Deutsch.
const KARTEN_FAELLE = [
  {breite: 320, gross: true, grenze: Infinity},
  {breite: 360, gross: false, grenze: 150},
  {breite: 390, gross: false, grenze: 150},
  {breite: 390, gross: true, grenze: 150},
];
export async function umbruchKarten(ctx) {
  const karten = JSON.parse(await fs.readFile(new URL('../../app/world-catalog.json', import.meta.url), 'utf8'));
  await alleSeiten(ctx, {
    name: 'Karten',
    faelle: KARTEN_FAELLE,
    seiten: karten.map(karte => ({
      id: karte.id,
      hash: 'world/topic/' + karte.id,
      oeffnen: async page => {
        await page.getByRole('heading', {name: karte.title, exact: true}).waitFor();
        if (karte.history?.sensitive) await page.getByRole('button', {name: 'Die Erklärung anschauen', exact: true}).click();
        await page.locator('.wissenskarte').waitFor();
      },
    })),
    auswahl: '.wissenskarte',
  });
}

// Alle 80 Kapitel der Lernreisen mit allen drei Denkstufen und die 16 Abschlussseiten („Jetzt bist du der Forscher“),
// gleich gebaut: „Landschaftsformer“ war in der Überschriftenschrift bei 320 px mit großer Schrift breiter als die Karte
// und schob die Seite seitlich. Das sah nur die Vollprüfung (journeys, 35 min, bricht beim ersten Fund ab), im CI-Satz
// prüften Reisen nur ein Kapitel (01.12.2026, Technik-Prüfung, B2). Dazu 340 px mit großer Schrift: Ab dort trennen
// Kapiteltitel nicht mehr, „Landschaftsformer“ hat nur wenige Pixel Luft (K2). Stufe 2 und 3 und die Abschlussseiten kamen
// mit der Nachprüfung (Schlussprüfung W1): Dort stehen die längsten Antwortwörter („Niederschlagsbedingungen“), und
// Antwortknöpfe brechen mit overflow-wrap:anywhere ohne Strich. Je Stufe mit aufgeklapptem Tipp (Schluss-Nachprüfung 2,
// N2). Nicht gemessen: die Rückmeldungen nach einer Antwort (720 Zustände je Fall, zu langsam für den CI-Satz; sie
// stehen in breiten Kästen, nicht in Knöpfen).
// Grenze bei 340 px: Unter 380 px trennen Antwortknöpfe mit großer Schrift gewollt (kern.css). Mit Stufe 2 und 3 und den
// Abschlussseiten zählten Chromium 73, Firefox 112 und WebKit 1 Trennungen (01.12.2026, vorher nur Stufe 1 mit Grenze 60).
// Die Grenze fängt eine Silbentrennung, die auf Fließtext übergreift; dann wären es Hunderte.
const REISE_FAELLE = [
  {breite: 320, gross: true, grenze: Infinity},
  {breite: 340, gross: true, grenze: 150},
  {breite: 360, gross: false, grenze: 60},
  {breite: 390, gross: true, grenze: 60},
];
export async function umbruchReisen(ctx) {
  const {journeys} = JSON.parse(await fs.readFile(new URL('../../app/journey-content.json', import.meta.url), 'utf8'));
  await alleSeiten(ctx, {
    name: 'Reiseseiten',
    faelle: REISE_FAELLE,
    seiten: journeys.flatMap(reise => [
      ...reise.steps.map((kapitel, index) => ({
        id: `${reise.id}/${index + 1}`,
        hash: `journeys/${reise.id}/${index + 1}`,
        oeffnen: async page => {
          await page.locator('#journey-title').filter({hasText: kapitel.title}).waitFor();
          // Kapiteltext und Aufgaben laden getrennt nach; die Aufgabe belegt zugleich das richtige Kapitel (K3).
          await page.locator(`[data-chapter-inquiry="${reise.id}:${index}"] .journey-task[data-task-level="0"]`).waitFor();
          await page.waitForFunction(() => !document.querySelector('.journey-reader')?.textContent.includes('Die Erklärung kommt gleich'));
        },
        weitere: [1, 2].map(stufe => ({
          name: `Stufe ${stufe + 1}`,
          auswahl: '.journey-task',
          tun: async page => {
            await page.locator('.journey-levels button').nth(stufe).click();
            await page.locator(`.journey-task[data-task-level="${stufe}"]`).waitFor();
          },
        })),
      })),
      {
        id: `${reise.id}/${reise.steps.length + 1}`,
        hash: `journeys/${reise.id}/${reise.steps.length + 1}`,
        oeffnen: async page => {
          await page.locator('#journey-title').filter({hasText: 'Jetzt bist du der Forscher'}).waitFor();
          await page.locator('.journey-question').waitFor();
        },
      },
    ]),
    auswahl: '.journey-reader',
  });
}

// Alle Spielräume (Memory-PR, 14.12.2026): In beiden Memorys brachen „Deutschland“, „Frankreich“, „Australien“ und
// „Canberra“ mitten im Wort, bei 320 bis 390 px und im Länder-Memory wieder ab 561 px (rot belegt in allen Engines,
// docs/entwurf/2026-12-14-memory-pr-bericht.md); keine Suite öffnete ein Spiel außer `world:people` (Rundgang). Erster Teil: jedes Spiel mit Spielraum im Anfangszustand, bei 320 px mit
// großer und 360 px mit normaler Schrift. Welche Spiele es gibt, zählt die App (Kacheln im Spielplatz) gegen
// app/game-index.json. Quiz und Weltkugel-Jagd haben keinen Spielraum (app/spiel-adresse.ts); das Quiz misst `umbruch`
// im Rundgang, die Jagd läuft auf dem Globus. Viele Spiele mischen beim Öffnen: Gemessen wird je Lauf eine zufällige
// Anfangsrunde. Nicht gemessen: Rückmeldungen nach Antworten und Endkarten (außer im Memory).
// Zweiter Teil: beide Memorys mit allen zwölf Namen aufgedeckt (Pass-Stände mit Paaren 1 bis 6 und 7 bis 12, denn
// sanitizeMemorySession in app/game-state.ts verlangt 12 Karten und 6 Paare), an den Rändern jedes Rasters (2 Spalten bis
// 429 px, mit großer Schrift bis 479 px, 3 bis 699 px, 4 ab 700 px; app/globals.css) und bei den häufigsten
// Handybreiten. Dazu Text, der über den Rand einer Karte ragt: Er läge über der Nachbarkarte, und der Wortbruch-Test
// sieht ihn nicht.
const SPIEL_FAELLE = [
  {breite: 320, gross: true, grenze: Infinity},
  // Gemessen 0 getrennte Wörter in allen Engines (14.12.2026); die Spielräume zeigen am Anfang wenig Text.
  {breite: 360, gross: false, grenze: 5},
];
const MEMORY_FAELLE = [
  {breite: 320, gross: true}, {breite: 360, gross: false}, {breite: 390, gross: true}, {breite: 429, gross: false},
  {breite: 430, gross: false}, {breite: 479, gross: true}, {breite: 480, gross: true}, {breite: 561, gross: false},
  {breite: 699, gross: false}, {breite: 700, gross: false}, {breite: 700, gross: true},
].flatMap(fall => [0, 6].map(ab => ({...fall, ab, grenze: 0, name: `Paare ${ab + 1} bis ${ab + 6}`})));
const flagge = iso => String.fromCodePoint(...[...iso].map(c => 127397 + c.charCodeAt(0))); // wie flag() in app/earth-data.ts

// Gespeicherte Memory-Runden mit den sechs Ländern ab `ab`, alle Paare gefunden: So stehen alle Namen offen da.
function memoryRunden(ab) {
  const laender = LAENDER.slice(ab, ab + 6);
  return {
    memory: {cards: laender.flatMap(({land, hauptstadt}, i) => [{id: 2 * i, pair: i, label: land, type: 'Land'}, {id: 2 * i + 1, pair: i, label: hauptstadt, type: 'Hauptstadt'}]), open: [], matched: [0, 1, 2, 3, 4, 5]},
    'flag-memory': {cards: laender.flatMap(({iso, land}, i) => [{id: 2 * i, pair: i, text: flagge(iso), kind: 'Flagge'}, {id: 2 * i + 1, pair: i, text: land, kind: 'Land'}]), open: [], found: [0, 1, 2, 3, 4, 5]},
  };
}

// Der Haken einer gefundenen Karte sitzt oben in der Ecke. Wird es eng, legt er sich über die Zeile „Land“ oder
// „Hauptstadt“ (320 px mit großer Schrift, im Memory-PR auf den Bildern gesehen). Gemessen an den Zeilen des Texts:
// Sein Kasten kann breiter sein als die Schrift. Jede gefundene Karte hat genau einen Haken: Fehlt er (Klasse umbenannt,
// Haken wieder im Textfluss), bliebe die Prüfung sonst still grün (Code-Prüfung K1,
// docs/entwurf/2026-12-14-memory-code-pruefung.md). Läuft in der Seite, darum ohne Hilfen von außen.
function hakenUeberText(karten) {
  const funde = [];
  for (const karte of karten) {
    const anzahl = karte.querySelectorAll('.memory-haken').length;
    if (karte.classList.contains('matched') && anzahl !== 1) funde.push({text: karte.getAttribute('aria-label'), haken: anzahl});
    const haken = karte.querySelector('.memory-haken')?.getBoundingClientRect();
    if (!haken) continue;
    for (const text of karte.querySelectorAll('.memory-card-back small, .memory-card-back strong')) {
      const bereich = document.createRange();
      bereich.selectNodeContents(text);
      for (const zeile of bereich.getClientRects()) {
        const breit = Math.min(zeile.right, haken.right) - Math.max(zeile.left, haken.left);
        const hoch = Math.min(zeile.bottom, haken.bottom) - Math.max(zeile.top, haken.top);
        if (breit > 0 && hoch > 0) funde.push({text: text.textContent, ueberlappt: `${Math.round(breit)} × ${Math.round(hoch)} px`});
      }
    }
  }
  return funde;
}

async function spielOeffnen(page, name) {
  await page.locator('.game-room-header h1').filter({hasText: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)}).waitFor();
  await ready(page);
  // Manche Spiele laden Daten nach (Weltkarte, Fotos), bevor sie ihr Brett zeigen.
  await ladeanfragen(page)();
}

export async function umbruchSpiele(ctx) {
  const spiele = JSON.parse(await fs.readFile(new URL('../../app/game-index.json', import.meta.url), 'utf8'));
  const context = await ctx.browser.newContext({viewport: {width: 1024, height: 768}, reducedMotion: 'reduce'});
  let kacheln;
  try {
    const page = await context.newPage();
    ctx.monitor(page);
    await page.goto(ctx.base + '#games');
    await ready(page);
    await page.locator('.playground-grid [data-game-key]').first().waitFor();
    kacheln = await page.locator('.playground-grid [data-game-key]').evaluateAll(alle => alle.map(k => k.dataset.gameKey).sort());
  } finally {
    await context.close();
  }
  assert.deepEqual(kacheln, spiele.map(s => `${s.family}:${s.id}`).sort(), 'Spiele im Spielplatz und in app/game-index.json');
  const imRaum = spiele.filter(s => !(s.family === 'classic' && ['quiz', 'hunt'].includes(s.id)));
  await alleSeiten(ctx, {
    name: 'Spielräume',
    faelle: SPIEL_FAELLE,
    seiten: imRaum.map(spiel => ({id: `${spiel.family}/${spiel.id}`, hash: `games/${spiel.family}/${spiel.id}`, oeffnen: page => spielOeffnen(page, spiel.name)})),
    auswahl: '.game-room',
  });
  const memorys = spiele.filter(s => ['classic:memory', 'extra:flag-memory'].includes(`${s.family}:${s.id}`));
  assert.equal(memorys.length, 2, 'beide Memorys in app/game-index.json');
  await alleSeiten(ctx, {
    name: 'Memory-Namen',
    faelle: MEMORY_FAELLE,
    vorbereiten: (pass, fall) => Object.assign(pass.progress.gameSessions, memoryRunden(fall.ab)),
    seiten: memorys.map(spiel => ({
      id: `${spiel.family}/${spiel.id}`,
      hash: `games/${spiel.family}/${spiel.id}`,
      oeffnen: async page => {
        await spielOeffnen(page, spiel.name);
        await page.locator('.memory-card.matched').nth(11).waitFor();
      },
      zusatz: async page => [
        ...(await page.locator('.memory-card').evaluateAll(textAusserhalb)).map(fund => `Text ragt aus der Karte: ${JSON.stringify(fund)}`),
        ...(await page.locator('.memory-card').evaluateAll(hakenUeberText)).map(fund => `${'haken' in fund ? 'Gefundene Karte ohne genau einen Haken' : 'Haken liegt über dem Text'}: ${JSON.stringify(fund)}`),
      ],
    })),
    auswahl: '.memory-grid',
  });
}

// Misst alle `seiten` je Fall in einer Seite über den Hash: Wortbrüche und getrennte Wörter unter `auswahl`, Seiten-
// und Knopfüberlauf, dazu was `seite.zusatz` meldet. Aufklappbares wird geöffnet: Chromium misst geschlossene Teile
// nicht, Firefox schon. `vorbereiten(pass, fall)` ändert den Pass je Fall vor dem ersten Laden. Funde aller Fälle kommen
// gesammelt.
async function alleSeiten(ctx, {name, faelle, seiten, auswahl, vorbereiten}) {
  const alle = [];
  for (const eintrag of faelle) {
    const {breite, gross, grenze} = eintrag;
    const fall = `${breite} px ${gross ? 'mit großer' : 'mit normaler'} Schrift${eintrag.name ? ', ' + eintrag.name : ''}`;
    const pass = createSave();
    pass.progress.settings.largeText = gross;
    vorbereiten?.(pass, eintrag);
    const context = await ctx.browser.newContext({
      viewport: {width: breite, height: 720},
      reducedMotion: 'reduce',
      hasTouch: true,
      ...(ctx.engine === 'chromium' ? {isMobile: true} : {}),
    });
    let getrennt = 0;
    const funde = alle.length;
    try {
      await context.addInitScript(({key, save}) => {
        if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
      }, {key: SAVE_KEY, save: pass});
      const page = await context.newPage();
      ctx.monitor(page);
      await page.goto(ctx.base + '#' + seiten[0].hash);
      await seiten[0].oeffnen(page);
      assert.equal(await page.locator('.earth-app.large-reading').count(), gross ? 1 : 0, `${name} ${fall}: Schriftgröße aus dem Pass nicht übernommen`);
      await page.evaluate(() => document.fonts.ready);
      for (const seite of seiten) {
        await page.evaluate(hash => { location.hash = hash; }, seite.hash);
        await seite.oeffnen(page);
        // Aufklappbares öffnen („Mehr erfahren“, „Für Große“, Quellen).
        await page.evaluate(auswahl => { for (const teil of document.querySelectorAll(auswahl + ' details')) teil.open = true; }, auswahl);
        await page.evaluate(() => document.fonts.ready);
        const zahlen = await umbruchZahlen(page, auswahl);
        getrennt += zahlen.getrennt;
        alle.push(...[...zahlen.funde, ...await ueberlauf(page), ...await seite.zusatz?.(page) ?? []].map(fund => `${seite.id} (${fall}): ${fund}`));
        // Weitere Zustände derselben Seite (z. B. die Denkstufen eines Reisekapitels): nur den Teil messen, der wechselt.
        // Aufklappbares danach noch einmal öffnen: Der Tipp eines Reisekapitels entsteht beim Stufenwechsel neu und ist
        // dann wieder zu (React-key je Stufe in app/journey-inquiry.tsx; Schluss-Nachprüfung 2, N2).
        for (const zustand of seite.weitere ?? []) {
          await zustand.tun(page);
          await page.evaluate(auswahl => { for (const teil of document.querySelectorAll(auswahl + ' details')) teil.open = true; }, zustand.auswahl);
          await page.evaluate(() => document.fonts.ready);
          const teil = await umbruchZahlen(page, zustand.auswahl);
          getrennt += teil.getrennt;
          alle.push(...[...teil.funde, ...await ueberlauf(page)].map(fund => `${seite.id}, ${zustand.name} (${fall}): ${fund}`));
        }
      }
    } finally {
      await context.close();
    }
    if (getrennt > grenze) alle.push(`${fall}: ${getrennt} Wörter getrennt (höchstens ${grenze}), Silbentrennung zu breit?`);
    const neu = alle.length - funde;
    ctx.report.checks.push(`Umbruch aller ${seiten.length} ${name} bei ${fall}: ${neu ? `${neu} Funde` : 'kein Wortbruch, kein Seiten- oder Knopfüberlauf'}, ${getrennt} Wörter mit Strich getrennt${Number.isFinite(grenze) ? ` (höchstens ${grenze})` : ''}`);
  }
  assert.deepEqual(alle, [], `Umbruch aller ${name}`);
}
