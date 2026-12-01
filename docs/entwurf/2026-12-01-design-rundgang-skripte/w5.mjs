import {webkit, devices} from 'playwright';
import {ganz, go, shot, hoverStand, log} from './lib.mjs';
import {weltSpielLoesen} from './spiel.mjs';
const browser = await webkit.launch();
const ctx = await browser.newContext({...devices['iPhone 13']});
const page = await ctx.newPage();
page.on('pageerror', e => log('FEHLER', e.message));
log('== WebKit Teil 5: Spielende, zweites Spiel');
await go(page, '#games');
await page.locator('[data-game-key="world:food"]').filter({visible: true}).first().tap();
await page.waitForTimeout(1200);
log('Ergebnis', await weltSpielLoesen(page, log));
await page.waitForTimeout(1200);
await shot(page, 'w18-food-stempel');
await ganz(page, 'w19-food-stempel-ganz');
log('Ende-Text', (await page.locator('.world-game-room').innerText()).replace(/\n+/g, ' | ').slice(0, 600));
// zurück zum Spielplatz über Knopf
await page.getByRole('button', {name: 'Alle Spiele'}).first().tap();
await page.waitForTimeout(1500);
await hoverStand(page, 'nach Alle Spiele');
const f = page.locator('[data-game-key="world:food"]').filter({visible: true}).first();
log('food-Kachel nach Rückkehr: hover', await f.evaluate(e => e.matches(':hover')), 'bg', await f.evaluate(e => getComputedStyle(e).backgroundColor), 'focus', await f.evaluate(e => e === document.activeElement), 'outline', await f.evaluate(e => getComputedStyle(e).outline));
await shot(page, 'w20-spielplatz-nach-spiel');
// zweites Spiel: Bring's in die Reihenfolge (mit Vorschau)
const o = page.locator('[data-game-key="classic:order"]').filter({visible: true}).first();
await o.scrollIntoViewIfNeeded(); await o.tap(); await page.waitForTimeout(1500);
await shot(page, 'w21-reihenfolge-start');
log('Reihenfolge-DOM', await page.locator('.game-room').first().evaluate(e => [...e.querySelectorAll('button,[draggable],li')].slice(0, 30).map(b => `${b.tagName}.${b.className} "${b.innerText.trim().slice(0, 30).replace(/\n/g, ' ')}"`).join('\n')));
await browser.close();
