import fs from 'node:fs';
export const BASE = 'http://127.0.0.1:4180/';
// Bilder und Protokoll: Ordner aus RUNDGANG_OUT, sonst .qa-output/rundgang/ (Port 4180: dort läuft der Build).
export const OUT = (process.env.RUNDGANG_OUT ?? '.qa-output/rundgang') + '/';
fs.mkdirSync(OUT, {recursive: true});
export const log = (...a) => { console.log(...a); fs.appendFileSync(OUT + 'log.txt', a.join(' ') + '\n'); };
export async function ready(page) {
  await page.locator('[aria-label="Entdeckerpass öffnen"]:not([disabled])').first().waitFor({timeout: 30000});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
}
export async function go(page, hash) { await page.goto(BASE + hash); await ready(page); }
export async function shot(page, name, full = false) {
  await page.waitForTimeout(300);
  await page.screenshot({path: OUT + name + '.png', fullPage: full, scale: 'css'});
  log('BILD', name, full ? '(ganze Seite)' : '');
}
// kleine Tippflächen und kleine Schrift im sichtbaren Bereich der ganzen Seite
export async function messen(page, label) {
  const r = await page.evaluate(() => {
    const vis = el => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !el.closest('[aria-hidden=true]'); };
    const klein = [];
    for (const el of document.querySelectorAll('a[href],button,summary,input,select,[role=button],[role=tab],[role=switch],label:has(input)')) {
      if (!vis(el)) continue;
      const b = el.getBoundingClientRect();
      if (b.width < 44 || b.height < 44) klein.push(`${el.tagName.toLowerCase()}.${(el.className?.baseVal ?? el.className ?? '').toString().split(' ')[0]} "${(el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 30).replace(/\n/g, ' ')}" ${Math.round(b.width)}x${Math.round(b.height)}`);
    }
    const schrift = new Map();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) {
      const t = n.textContent.trim(); if (t.length < 3) continue;
      const el = n.parentElement; if (!el || !vis(el)) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 15.5) { const k = `${el.tagName.toLowerCase()}.${(el.className?.baseVal ?? el.className ?? '').toString().split(' ')[0]} ${fs}px`; if (!schrift.has(k)) schrift.set(k, t.slice(0, 40)); }
    }
    return {klein: [...new Set(klein)], schrift: [...schrift.entries()].map(([k, v]) => `${k} "${v}"`), breite: document.documentElement.scrollWidth, vw: innerWidth};
  });
  log(`MESS ${label}: Seite ${r.breite}/${r.vw} px`);
  log('  Tippflächen <44:', r.klein.length, '\n   ', r.klein.slice(0, 40).join('\n    '));
  log('  Schrift <15.5px:', r.schrift.length, '\n   ', r.schrift.slice(0, 40).join('\n    '));
  return r;
}
// welche Elemente haben gerade :hover
export async function hoverStand(page, label) {
  const r = await page.evaluate(() => [...document.querySelectorAll(':hover')].filter(e => !['HTML', 'BODY'].includes(e.tagName)).map(e => `${e.tagName.toLowerCase()}.${(e.className?.baseVal ?? e.className ?? '').toString().split(' ').slice(0, 2).join('.')}`).slice(-4));
  const hh = await page.evaluate(() => matchMedia('(hover: hover)').matches);
  log(`HOVER ${label}: (hover:hover)=${hh}; :hover auf`, JSON.stringify(r));
  return r;
}
export async function durchscrollen(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(800);
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400);
}
export async function ganz(page, name) { await durchscrollen(page); await shot(page, name, true); }
