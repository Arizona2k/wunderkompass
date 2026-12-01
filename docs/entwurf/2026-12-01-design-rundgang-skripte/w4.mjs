import {webkit, devices} from 'playwright';
import {ganz, go, shot, messen, hoverStand, log} from './lib.mjs';
const browser = await webkit.launch();
const ctx = await browser.newContext({...devices['iPhone 13']});
const page = await ctx.newPage();
page.on('pageerror', e => log('FEHLER', e.message));
log('== WebKit Teil 4: Wer frisst was?');
await go(page, '');
await page.getByRole('navigation', {name: 'Bereiche', exact: true}).getByRole('link', {name: 'Spielen', exact: true}).tap();
await page.waitForTimeout(1200);
log('URL Spielplatz', page.url(), 'history', await page.evaluate(() => history.length));
const t = page.locator('[data-game-key="world:food"]').filter({visible: true}).first();
await t.scrollIntoViewIfNeeded();
await t.tap();
await page.waitForTimeout(1500);
log('URL im Spiel', page.url(), 'history', await page.evaluate(() => history.length));
await shot(page, 'w13-food-start');
await messen(page, 'Wer frisst was Start');
let schritt = 0, falschGezeigt = false, richtigGezeigt = false;
for (let runde = 0; runde < 30; runde++) {
  if (await page.locator('.world-game-finish').isVisible()) break;
  // Stufenwahl?
  const answers = page.locator('.world-game-room .quiz-answer:not([disabled])');
  const n = await answers.count();
  if (!n) { log('keine Antworten sichtbar; Text:', (await page.locator('.world-game-room').innerText()).slice(0, 300).replace(/\n/g, ' | ')); break; }
  let geloest = false;
  for (let i = 0; i < n && !geloest; i++) {
    const a = page.locator('.world-game-room .quiz-answer').nth(i);
    if (await a.isDisabled()) continue;
    await a.scrollIntoViewIfNeeded();
    await a.tap();
    await page.waitForTimeout(500);
    const txt = await page.locator('.world-game-room .lab-feedback strong').first().innerText().catch(() => '');
    if (txt.startsWith('Richtig')) {
      geloest = true;
      if (!richtigGezeigt) { richtigGezeigt = true; await shot(page, 'w15-food-richtig'); await hoverStand(page, 'nach richtiger Antwort'); }
    } else if (!falschGezeigt) { falschGezeigt = true; await shot(page, 'w14-food-falsch'); await hoverStand(page, 'nach falscher Antwort');
      log('Falsch-Knopf Stil', await a.evaluate(e => getComputedStyle(e).backgroundColor + ' ' + getComputedStyle(e).borderColor));
    }
  }
  const weiter = page.locator('.world-game-room .lab-feedback button').filter({hasText: /Nächste|Weiter|Fertig|Runde/}).first();
  if (await weiter.count()) { log('Weiter-Knopf:', await weiter.innerText()); await weiter.tap(); await page.waitForTimeout(700); }
  else { log('kein Weiter-Knopf; Kasten:', (await page.locator('.world-game-room .lab-feedback').innerText()).replace(/\n/g, ' | ')); break; }
  schritt++;
}
log('Schritte', schritt);
await page.waitForTimeout(800);
await shot(page, 'w16-food-ende');
await ganz(page, 'w17-food-ende-ganz');
await messen(page, 'Wer frisst was Ende');
// Zurück-Geste
await page.goBack(); await page.waitForTimeout(1500);
log('URL nach Zurück aus Spielende', page.url());
await browser.close();
