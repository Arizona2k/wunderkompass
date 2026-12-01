// Wortbrüche und Überlauf im engsten Fall: 320 px mit „Größere Schrift“ aus dem Pass, in den Hauptansichten des
// Rundgangs (rundgang.mjs), in allen drei Engines, weil jede anders misst. Seit 01.12.2026 im CI-Satz: Eine neue
// Schrift ändert jede Textbreite, und vorher sah nur „Was ist neu?“ Wörter, die mitten im Wort umbrechen; den Bruch
// „Tiergrupp/e“ im Steckbrief jeder Tierkarte sah keine Suite (Technik-Prüfung, B1,
// docs/entwurf/2026-12-01-technik-vorausdenken-fleisch1.md).
// Geprüft wird je Ansicht: kein Wort über zwei Zeilen (außer mit Silbentrennung, siehe wortbrueche), keine Seite, die
// sich waagerecht verschieben lässt, kein Knopftext, der aus dem Knopf ragt. Funde aller Ansichten kommen gesammelt.
import assert from 'node:assert/strict';
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {ANSICHTEN, oeffneAnsicht} from './rundgang.mjs';

// Wörter, die über zwei Zeilen getrennt stehen, in sichtbarem Text unter `auswahl`. Mit Silbentrennung (hyphens: auto,
// der Browser setzt dann einen Strich) darf ein Wort ab 10 Buchstaben getrennt werden, wie bei „Was ist neu?“
// (hyphenate-limit-chars: 10 4 4); kürzere Wörter und Text ohne Silbentrennung nie. Erst die Rechtecke des ganzen
// Worts (schnell), bei mehr als einer Zeile ist es ein Fund.
export function wortbrueche(page, auswahl = 'body') {
  return page.evaluate(auswahl => {
    const funde = [];
    const bereich = document.createRange();
    for (const wurzel of document.querySelectorAll(auswahl)) {
      const gang = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
      for (let knoten = gang.nextNode(); knoten; knoten = gang.nextNode()) {
        const el = knoten.parentElement;
        if (!el?.getClientRects().length || el.closest('svg, script, style, [aria-hidden="true"], .sr-only')) continue;
        const stil = getComputedStyle(el);
        const silbentrennung = (stil.hyphens || stil.webkitHyphens) === 'auto';
        for (const wort of knoten.textContent.matchAll(/\p{L}+/gu)) {
          if (silbentrennung && wort[0].length >= 10) continue;
          bereich.setStart(knoten, wort.index);
          bereich.setEnd(knoten, wort.index + wort[0].length);
          const oben = [...bereich.getClientRects()].filter(r => r.width > 0).map(r => r.top);
          if (oben.length > 1 && Math.max(...oben) - Math.min(...oben) > 4) {
            funde.push(`„${wort[0]}“ in <${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}>`);
          }
        }
      }
    }
    return funde;
  }, auswahl);
}

// Waagerecht verschiebbare Seite (gegen clientWidth: Chromium im Handy-Modus vergrößert innerWidth mit dem Überlauf)
// und Knopftexte, die über den Innenraum ihres Knopfs hinausragen. Gemessen wird der Text selbst gegen den Rand plus
// Innenabstand, nicht scrollWidth: Chromium und WebKit melden bei Knöpfen keinen Überlauf, auch wenn ein Wort sichtbar
// herausragt (gemessen am 01.12.2026: „zurücksetzen“ 131 px in 116 px, scrollWidth nur in Firefox größer).
const KNOEPFE = 'button, [role="button"], [role="tab"], a.primary-button, a.secondary-button, a.kern-knopf';
function ueberlauf(page) {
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
  const context = await ctx.browser.newContext({
    viewport: {width: 320, height: 720},
    reducedMotion: 'reduce',
    hasTouch: true,
    ...(ctx.engine === 'chromium' ? {isMobile: true} : {}),
  });
  const alle = [];
  try {
    await context.addInitScript(({key, save}) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
    }, {key: SAVE_KEY, save: pass});
    for (const view of ANSICHTEN) {
      const page = await context.newPage();
      ctx.monitor(page);
      try {
        await oeffneAnsicht(page, ctx.base, view, 320);
        // Ohne große Schrift wäre der Lauf zu leicht und grün, ohne den engsten Fall zu sehen.
        assert.ok(await page.locator('.earth-app.large-reading').count(), `${view.name}: „Größere Schrift“ ist nicht an`);
        const funde = [...await wortbrueche(page), ...await ueberlauf(page)];
        alle.push(...funde.map(fund => `${view.name}: ${fund}`));
      } finally {
        await page.close();
      }
    }
    ctx.report.checks.push(`Umbruch 320 px mit großer Schrift: ${ANSICHTEN.length} Ansichten ohne Wortbruch, Seiten- und Knopfüberlauf`);
  } finally {
    await context.close();
  }
  assert.deepEqual(alle, [], 'Umbruch bei 320 px mit großer Schrift');
}
