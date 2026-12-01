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
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {ANSICHTEN, oeffneAnsicht} from './rundgang.mjs';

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

// Misst alle `seiten` je Fall in einer Seite über den Hash: Wortbrüche und getrennte Wörter unter `auswahl`, Seiten-
// und Knopfüberlauf. Aufklappbares wird geöffnet: Chromium misst geschlossene Teile nicht, Firefox schon. Funde aller
// Fälle kommen gesammelt.
async function alleSeiten(ctx, {name, faelle, seiten, auswahl}) {
  const alle = [];
  for (const {breite, gross, grenze} of faelle) {
    const fall = `${breite} px ${gross ? 'mit großer' : 'mit normaler'} Schrift`;
    const pass = createSave();
    pass.progress.settings.largeText = gross;
    const context = await ctx.browser.newContext({
      viewport: {width: breite, height: 720},
      reducedMotion: 'reduce',
      hasTouch: true,
      ...(ctx.engine === 'chromium' ? {isMobile: true} : {}),
    });
    let getrennt = 0;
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
        alle.push(...[...zahlen.funde, ...await ueberlauf(page)].map(fund => `${seite.id} (${fall}): ${fund}`));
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
    ctx.report.checks.push(`Umbruch aller ${seiten.length} ${name} bei ${fall}: kein Wortbruch, kein Seiten- oder Knopfüberlauf, ${getrennt} Wörter mit Strich getrennt${Number.isFinite(grenze) ? ` (höchstens ${grenze})` : ''}`);
  }
  assert.deepEqual(alle, [], `Umbruch aller ${name}`);
}
