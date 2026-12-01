import {chromium} from 'playwright';
import {ganz, go, log} from './lib.mjs';
const browser = await chromium.launch();
for (const [w, h] of [[768, 1024], [1440, 900]]) {
  const ctx = await browser.newContext({viewport: {width: w, height: h}});
  const page = await ctx.newPage();
  for (const [hash, name] of [['', 'start'], ['#world', 'welten'], ['#games', 'spiele'], ['#journeys', 'reisen'], ...(w === 1440 ? [['#labs', 'labore']] : [])]) {
    await go(page, hash);
    await ganz(page, `d-${w}-${name}`);
    const r = await page.evaluate(() => { let max = 0, t = ''; for (const p of document.querySelectorAll('main p')) { const b = p.getBoundingClientRect(); if (!b.width) continue; const fs = parseFloat(getComputedStyle(p).fontSize); const cpl = b.width / (fs * 0.5); if (cpl > max && p.innerText.length > 120) { max = cpl; t = p.innerText.slice(0, 40); } } return {breite: document.documentElement.scrollWidth, cpl: Math.round(max), t}; });
    log(`${w} ${name}: Seite ${r.breite}px, längste Zeile ~${r.cpl} Zeichen ("${r.t}")`);
  }
  await ctx.close();
}
await browser.close();
