import {chromium} from 'playwright';
import {createSave, SAVE_KEY} from '../../../app/progress-storage.ts';
import {ganz, go, shot, messen, log} from './lib.mjs';
const pass = createSave(); pass.progress.settings.largeText = true;
const browser = await chromium.launch();
const ctx = await browser.newContext({viewport: {width: 320, height: 640}, deviceScaleFactor: 2, isMobile: true, hasTouch: true});
await ctx.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save: pass});
const page = await ctx.newPage();
page.on('pageerror', e => log('FEHLER', e.message));
log('== Chromium 320 große Schrift');
for (const [hash, name, voll] of [['', 'c01-start', true], ['#world', 'c02-welten', true], ['#world/topic/people-ada-lovelace', 'c03-karte-ada', true], ['#games', 'c04-spiele', false], ['#labs/tides', 'c05-labor-gezeiten', true], ['#journeys/volcanoes', 'c06-reise-vulkane', true], ['#book', 'c07-buch', false], ['#globe', 'c08-globus', false], ['#updates', 'c09-neu', false]]) {
  await go(page, hash);
  log('large-reading an?', await page.locator('.earth-app.large-reading').count());
  if (name === 'c03-karte-ada') await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  if (voll) await ganz(page, name); else await shot(page, name);
  await messen(page, name);
}
// Spiel Wer frisst was? bei 320 groß
await go(page, '#games');
await page.locator('[data-game-key="world:food"]').filter({visible: true}).first().click();
await page.waitForTimeout(1500);
await shot(page, 'c10-food-320');
await page.locator('.world-game-room .quiz-answer').first().scrollIntoViewIfNeeded();
await shot(page, 'c11-food-320-antworten');
await messen(page, 'food 320');
// untere Leiste messen
log('Leiste', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('nav[aria-label="Bereiche"] a')].map(a => { const r = a.getBoundingClientRect(); const s = a.querySelector('span') ?? a; const sr = s.getBoundingClientRect(); return [a.innerText.trim(), Math.round(r.width), Math.round(r.height), Math.round(sr.width), getComputedStyle(s).fontSize]; }))));
// Pass
await go(page, '');
await page.locator('.kern-pass').first().click(); await page.waitForTimeout(1500);
await shot(page, 'c12-pass-320');
await browser.close();
