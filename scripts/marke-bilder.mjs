#!/usr/bin/env node
// Bilder der Marke (Bauplan Hülle, Schritt 3a.1): Aus der Kompass-Rose in app/kern/kompass-rose.ts und den Farben im
// :root von app/kern/kern.css schreibt das Skript Tab-Symbol, App-Symbole und das Vorschaubild beim Teilen:
//   public/favicon.svg                    die Rose als SVG (tests/marke.test.mjs prüft, dass sie genau so aussieht)
//   public/learning-icon-192.png, -512.png  Rose auf durchsichtigem Grund (Manifest, „any“)
//   public/learning-icon-maskable-512.png Rose auf Petrol mit Schutzrand (Manifest, „maskable“: Android schneidet rund aus)
//   public/apple-touch-icon.png           180 px, Rose auf Petrol (iPhone und iPad legen sie auf den Startbildschirm)
//   public/og.png                         1200 × 630, Vorschaubild beim Teilen eines Links
// Gerendert wird mit dem Chromium von Playwright (kostenlos, schon da). Neu laufen lassen, wenn sich Rose, Kern-Farben
// oder Schriften ändern: `node scripts/marke-bilder.mjs`, dann die Bilder ansehen und mit committen.
// Die Schriften kommen als data:-Adressen in die Seite, weil setContent keine Dateien von der Platte laden darf.

import {readFileSync, writeFileSync} from 'node:fs';
import {roseSvg} from '../app/kern/kompass-rose.ts';

const wurzel = new URL('../', import.meta.url);
const datei = pfad => new URL(pfad, wurzel);

// Kern-Farben aus dem ersten :root-Block von kern.css (dort stehen sie einmal; „Größere Schrift“ ändert nur Größen).
export function kernFarben(css = readFileSync(datei('app/kern/kern.css'), 'utf8')) {
  const farben = {};
  for (const [, name, wert] of css.matchAll(/--kern-([a-z-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g)) {
    if (!(name in farben)) farben[name] = wert;
  }
  for (const name of ['grund', 'flaeche', 'text', 'text-leise', 'petrol', 'orange', 'linie']) {
    if (!farben[name]) throw new Error(`Kern-Farbe --kern-${name} fehlt in app/kern/kern.css`);
  }
  return farben;
}

export const roseFarben = farben => ({flaeche: farben.flaeche, tinte: farben.text, nadel: farben.orange});

// Höhenlinien wie in der Stilprobe C (docs/entwurf/2026-11-25-stilproben/bauen.mjs, hoehen()).
function hoehen(farbe, n = 9, seed = 1.3) {
  let pfade = '';
  for (let k = 1; k <= n; k++) {
    const r0 = k * 31;
    let d = '';
    for (let j = 0; j <= 64; j++) {
      const a = j / 64 * 2 * Math.PI;
      const r = r0 * (1 + 0.13 * Math.sin(3 * a + seed + k * 0.35) + 0.07 * Math.sin(5 * a + seed * 2 - k * 0.3) + 0.04 * Math.sin(7 * a + k));
      d += (j ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1);
    }
    pfade += `<path d="${d}Z"/>`;
  }
  return `<svg class="hoehen" viewBox="-300 -300 600 600"><g fill="none" stroke="${farbe}" stroke-width="1.4">${pfade}</g></svg>`;
}

const schrift = pfad => `data:font/woff2;base64,${readFileSync(datei(pfad)).toString('base64')}`;

function seite(inhalt, stil = '') {
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
@font-face{font-family:"WK Text";font-weight:500;src:url(${schrift('app/kern/schriften/wk-text-latin-500.woff2')}) format("woff2")}
@font-face{font-family:"WK Text";font-weight:700;src:url(${schrift('app/kern/schriften/wk-text-latin-700.woff2')}) format("woff2")}
@font-face{font-family:"WK Kopf";font-weight:200 800;src:url(${schrift('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2')}) format("woff2-variations")}
*{margin:0;padding:0;box-sizing:border-box}html,body{background:transparent;overflow:hidden}
svg{display:block}${stil}</style></head><body>${inhalt}</body></html>`;
}

// Ein quadratisches Symbol: Rose mit `anteil` des Durchmessers, mittig auf `grund` (oder durchsichtig).
function symbol(groesse, rose, {grund = 'transparent', anteil}) {
  const rand = groesse * (1 - anteil) / 2;
  return seite(`<div class="feld">${rose}</div>`,
    `.feld{width:${groesse}px;height:${groesse}px;background:${grund};padding:${rand}px}.feld svg{width:100%;height:100%}`);
}

function vorschau(farben, rose) {
  return seite(`<div class="bild">${hoehen(farben.linie)}<div class="rose">${rose}</div><div class="text">
<h1>WunderKompass</h1><p class="unter">Die große Abenteuer&shy;welt des Wissens</p>
<p class="themen">Tiere · Zeitreise · Große Köpfe<br>Erfindungen · Bauwerke · Wissenschaft &amp; Weltall</p></div></div>`, `
.bild{position:relative;width:1200px;height:630px;background:${farben.grund};display:flex;align-items:center;gap:60px;padding:0 80px 0 96px;overflow:hidden}
.hoehen{position:absolute;left:-75px;top:-235px;width:1100px;height:1100px}
.rose{position:relative;flex:0 0 330px;height:330px}.rose svg{width:100%;height:100%}
.text{position:relative;flex:1 1 auto;color:${farben.text};font-family:"WK Text";font-weight:700}
h1{font-family:"WK Kopf";font-weight:740;font-optical-sizing:auto;font-size:86px;line-height:1.05}
.unter{margin-top:18px;font-size:40px;line-height:1.25;max-width:560px}
.themen{margin-top:26px;font-weight:500;font-size:25px;line-height:1.4;color:${farben['text-leise']}}`);
}

async function bild(browser, html, {breite, hoehe, durchsichtig, ziel}) {
  const page = await browser.newPage({viewport: {width: breite, height: hoehe}, deviceScaleFactor: 1});
  await page.setContent(html, {waitUntil: 'load'});
  await page.evaluate(() => document.fonts.ready);
  const fehlend = await page.evaluate(() => [...document.fonts].filter(f => f.status !== 'loaded').map(f => `${f.family} ${f.weight}`));
  if (html.includes('class="text"') && fehlend.length) throw new Error(`Schriften nicht geladen: ${fehlend.join(', ')}`);
  await page.screenshot({path: new URL(ziel, wurzel).pathname, omitBackground: durchsichtig, clip: {x: 0, y: 0, width: breite, height: hoehe}});
  await page.close();
}

async function main() {
  const farben = kernFarben();
  const rose = roseSvg(roseFarben(farben));
  writeFileSync(datei('public/favicon.svg'), rose);

  // Playwright erst hier: tests/marke.test.mjs lädt nur die Farben und braucht keinen Browser.
  const {chromium} = await import('playwright');
  const browser = await chromium.launch();
  try {
    for (const groesse of [192, 512]) {
      await bild(browser, symbol(groesse, rose, {anteil: 0.9}), {breite: groesse, hoehe: groesse, durchsichtig: true, ziel: `public/learning-icon-${groesse}.png`});
    }
    // Maskierbar: Android zeigt sicher nur den Kreis mit 80 % Durchmesser; die Rose bleibt mit 60 % deutlich darin.
    await bild(browser, symbol(512, rose, {grund: farben.petrol, anteil: 0.6}), {breite: 512, hoehe: 512, ziel: 'public/learning-icon-maskable-512.png'});
    // iOS rundet die Ecken selbst ab und füllt Durchsichtiges schwarz: darum Petrol ganz bis an den Rand.
    await bild(browser, symbol(180, rose, {grund: farben.petrol, anteil: 0.64}), {breite: 180, hoehe: 180, ziel: 'public/apple-touch-icon.png'});
    await bild(browser, vorschau(farben, rose), {breite: 1200, hoehe: 630, ziel: 'public/og.png'});
  } finally {
    await browser.close();
  }
  console.log('Marke geschrieben: favicon.svg, learning-icon-192.png, learning-icon-512.png, learning-icon-maskable-512.png, apple-touch-icon.png, og.png');
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
