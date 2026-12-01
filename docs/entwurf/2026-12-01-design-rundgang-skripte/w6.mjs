import {webkit, devices} from 'playwright';
import {ganz, go, shot, messen, log} from './lib.mjs';
const browser = await webkit.launch();
const ctx = await browser.newContext({...devices['iPhone 13']});
const page = await ctx.newPage();
page.on('pageerror', e => log('FEHLER', e.message));
log('== WebKit Teil 6: Reihenfolge bis zum Ende');
await go(page, '#games');
await page.locator('[data-game-key="classic:order"]').filter({visible: true}).first().tap();
await page.waitForTimeout(1500);
await ganz(page, 'w22-reihenfolge-ganz');
await messen(page, 'Reihenfolge');
// erst falsch: Erdmantel zuerst
const room = page.locator('.game-room').first();
for (const w of ['Erdmantel', 'Erdkruste', 'Äußerer Erdkern', 'Innerer Erdkern']) {
  const b = room.getByRole('button', {name: w, exact: true});
  await b.scrollIntoViewIfNeeded(); await b.tap(); await page.waitForTimeout(300);
}
const pruef = room.getByRole('button', {name: 'Reihenfolge prüfen'});
await pruef.scrollIntoViewIfNeeded(); await pruef.tap(); await page.waitForTimeout(700);
await shot(page, 'w23-reihenfolge-falsch');
log('nach falsch:', (await room.innerText()).replace(/\n+/g, ' | ').slice(0, 700));
log('Knöpfe:', await room.evaluate(e => [...e.querySelectorAll('button')].map(b => `"${b.innerText.trim() || b.getAttribute('aria-label')}"${b.disabled ? '(aus)' : ''}`).join(', ')));
await browser.close();
