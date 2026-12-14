// Marke überall gleich (Bauplan Hülle, Schritt 3a.1): Tab-Symbol, App-Symbole und Vorschaubild kommen aus der Kompass-Rose
// in app/kern/kompass-rose.ts und den Kern-Farben (scripts/marke-bilder.mjs). Ändert jemand Rose oder Farben und vergisst
// das Skript, zeigt das Tab ein anderes Zeichen als der Kopf; ändert jemand ein Bild, passt das Manifest nicht mehr.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { inflateSync } from 'node:zlib';
import { roseSvg } from '../app/kern/kompass-rose.ts';
import { kernFarben, roseFarben } from '../scripts/marke-bilder.mjs';

const lesen = pfad => readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8');
const NEU = 'Neu erzeugen mit `node scripts/marke-bilder.mjs`.';

// Breite und Höhe aus dem Kopf (IHDR) einer PNG-Datei.
function pngMasse(pfad) {
  const daten = readFileSync(new URL(`../${pfad}`, import.meta.url));
  assert.equal(daten.subarray(1, 4).toString('latin1'), 'PNG', `${pfad} ist keine PNG-Datei`);
  assert.equal(daten.subarray(12, 16).toString('latin1'), 'IHDR', `${pfad}: Kopf fehlt`);
  return `${daten.readUInt32BE(16)}x${daten.readUInt32BE(20)}`;
}

// Alle Pixel eines PNG als #RRGGBB, durchsichtige als „durchsichtig“. Jede Zeile trägt einen der fünf Filter der
// PNG-Norm; ohne sie stünde nur das erste Pixel roh in den Daten (Code-Prüfung 3a, K3). Erst damit sieht der Test die
// Höhenlinien und den Text im Vorschaubild (Schlussprüfung zu PR #153, B4).
function pngPixel(pfad) {
  const daten = readFileSync(new URL(`../${pfad}`, import.meta.url));
  const [breite, hoehe, tiefe, art] = [daten.readUInt32BE(16), daten.readUInt32BE(20), daten[24], daten[25]];
  assert.ok(tiefe === 8 && (art === 2 || art === 6) && daten[28] === 0, `${pfad}: erwartet 8 Bit RGB oder RGBA ohne Zeilensprung, nicht Tiefe ${tiefe}, Farbtyp ${art}`);
  const teile = [];
  for (let stelle = 8; stelle < daten.length;) {
    const laenge = daten.readUInt32BE(stelle);
    if (daten.subarray(stelle + 4, stelle + 8).toString('latin1') === 'IDAT') teile.push(daten.subarray(stelle + 8, stelle + 8 + laenge));
    stelle += 12 + laenge;
  }
  const roh = inflateSync(Buffer.concat(teile)), schritt = art === 6 ? 4 : 3, zeile = breite * schritt, bild = Buffer.alloc(zeile * hoehe);
  for (let y = 0; y < hoehe; y++) {
    const filter = roh[y * (zeile + 1)];
    assert.ok(filter <= 4, `${pfad}: unbekannter Zeilenfilter ${filter}`);
    for (let x = 0; x < zeile; x++) {
      const links = x >= schritt ? bild[y * zeile + x - schritt] : 0, oben = y ? bild[(y - 1) * zeile + x] : 0;
      const obenLinks = x >= schritt && y ? bild[(y - 1) * zeile + x - schritt] : 0, p = links + oben - obenLinks;
      const [pl, po, pol] = [Math.abs(p - links), Math.abs(p - oben), Math.abs(p - obenLinks)];
      const paeth = pl <= po && pl <= pol ? links : po <= pol ? oben : obenLinks;
      bild[y * zeile + x] = (roh[y * (zeile + 1) + 1 + x] + [0, links, oben, (links + oben) >> 1, paeth][filter]) & 255;
    }
  }
  return Array.from({length: breite * hoehe}, (_, i) => {
    const [r, g, b, a = 255] = bild.subarray(i * schritt, i * schritt + schritt);
    if (a === 0) return 'durchsichtig';
    return '#' + [r, g, b].map(wert => wert.toString(16).padStart(2, '0')).join('').toUpperCase() + (a === 255 ? '' : `/${a}`);
  });
}

const farben = kernFarben();
const gleich = (a, b) => a.toUpperCase() === b.toUpperCase();

test('Das Tab-Symbol ist die Kompass-Rose des Kopfs in den Kern-Farben', () => {
  assert.equal(lesen('public/favicon.svg'), roseSvg(roseFarben(farben)), `public/favicon.svg weicht ab. ${NEU}`);
});

test('Manifest: Farben aus dem Kern, Größen wie die Bilder, ein eigenes maskierbares Symbol', () => {
  const manifest = JSON.parse(lesen('public/learning.webmanifest'));
  assert.ok(gleich(manifest.background_color, farben.grund), `background_color ist nicht --kern-grund (${farben.grund})`);
  assert.ok(gleich(manifest.theme_color, farben.flaeche), `theme_color ist nicht --kern-flaeche (${farben.flaeche}), die Farbe des Kopfs`);
  for (const symbol of manifest.icons) {
    const pfad = `public${symbol.src}`;
    assert.ok(existsSync(new URL(`../${pfad}`, import.meta.url)), `${symbol.src} fehlt. ${NEU}`);
    assert.equal(symbol.type, 'image/png', symbol.src);
    assert.equal(pngMasse(pfad), symbol.sizes, `${symbol.src}: Größe im Manifest passt nicht zum Bild`);
    // Eine Datei kann nicht beides gut: „any“ braucht wenig Rand, „maskable“ einen Schutzrand (Technik-Prüfung S4).
    assert.ok(['any', 'maskable'].includes(symbol.purpose), `${symbol.src}: purpose „${symbol.purpose}“, erwartet genau „any“ oder „maskable“`);
  }
  const groessen = zweck => manifest.icons.filter(s => s.purpose === zweck).map(s => s.sizes);
  assert.deepEqual(groessen('any').sort(), ['192x192', '512x512'], 'Zum Installieren braucht Chrome „any“ in 192 und 512 px');
  assert.deepEqual(groessen('maskable'), ['512x512']);
});

test('index.html: Kopffarbe wie im Manifest, Symbol für iPhone und iPad, Vorschaubild in der richtigen Größe', () => {
  const html = lesen('index.html');
  const manifest = JSON.parse(lesen('public/learning.webmanifest'));
  const meta = html.match(/<meta name="theme-color" content="([^"]+)"\/>/);
  assert.ok(meta, 'theme-color fehlt in index.html');
  assert.ok(gleich(meta[1], manifest.theme_color), 'theme-color in index.html und im Manifest verschieden');
  assert.match(html, /<link rel="icon" href="\/favicon\.svg"\/>/);
  const apple = html.match(/<link rel="apple-touch-icon" href="\/([^"]+)"\/>/);
  assert.ok(apple, 'apple-touch-icon fehlt in index.html');
  assert.equal(pngMasse(`public/${apple[1]}`), '180x180');
  const vorschau = html.match(/<meta property="og:image" content="\/([^"]+)"\/>/);
  assert.ok(vorschau, 'og:image fehlt in index.html');
  assert.equal(pngMasse(`public/${vorschau[1]}`), '1200x630');
});

test('index.html: Seite bis an alle Ränder, damit die Schutzränder wirken (Leiste frei vom Home-Balken)', () => {
  // Ohne `viewport-fit=cover` meldet Safari `env(safe-area-inset-*)` als 0: Die Wörter der Leiste lagen am iPhone unter dem
  // Home-Balken (Bild des Nutzers, 14.12.2026). Chromium setzt nachgestellte Ränder auch ohne das Meta; darum prüft es dieser
  // Test, die Abstände prüft `schutzraender` in tests/browser/kern-huelle.mjs.
  const viewport = lesen('index.html').match(/<meta name="viewport" content="([^"]+)"\/>/);
  assert.ok(viewport, 'viewport fehlt in index.html');
  const teile = viewport[1].split(',').map(teil => teil.trim().replace(/\s*=\s*/, '='));
  assert.ok(teile.includes('viewport-fit=cover'), `viewport ohne viewport-fit=cover: ${viewport[1]}`);
  assert.ok(teile.includes('width=device-width'), `viewport ohne width=device-width: ${viewport[1]}`);
});

test('Symbole und Vorschaubild: Grund in der Kern-Farbe oder durchsichtig, wie das Skript sie malt', () => {
  // iOS füllt Durchsichtiges schwarz, Android schneidet das maskierbare Symbol rund: beide brauchen Petrol bis an den Rand.
  for (const [pfad, soll] of [
    ['public/learning-icon-192.png', 'durchsichtig'],
    ['public/learning-icon-512.png', 'durchsichtig'],
    ['public/learning-icon-maskable-512.png', farben.petrol.toUpperCase()],
    ['public/apple-touch-icon.png', farben.petrol.toUpperCase()],
    ['public/og.png', farben.grund.toUpperCase()],
  ]) assert.equal(pngPixel(pfad)[0], soll, `${pfad}: Grund oben links. ${NEU}`);
});

test('Vorschaubild: Höhenlinien, Schrift und Nadel in den Kern-Farben', () => {
  // Gemessen 14.12.2026: Linie 14 167, Text 43 155, leiser Text 3 187, Nadel 2 127 Pixel genau in ihrer Farbe. Ändert jemand
  // eine dieser Farben und vergisst das Skript, fehlt die neue Farbe im Bild.
  const anzahl = new Map();
  for (const farbe of pngPixel('public/og.png')) anzahl.set(farbe, (anzahl.get(farbe) ?? 0) + 1);
  for (const name of ['grund', 'linie', 'text', 'text-leise', 'orange']) {
    assert.ok((anzahl.get(farben[name].toUpperCase()) ?? 0) >= 1000, `public/og.png: kaum Pixel in --kern-${name} (${farben[name]}). ${NEU}`);
  }
});
