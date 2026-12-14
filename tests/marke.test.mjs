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

// Das Pixel oben links als #RRGGBB, bei durchsichtigem Grund „durchsichtig“ (Code-Prüfung 3a, K3). Das erste Pixel der ersten
// Zeile steht bei jedem PNG-Filter roh in den Daten: Links und oben gibt es nichts, wovon es abgeleitet wäre.
function pixelObenLinks(pfad) {
  const daten = readFileSync(new URL(`../${pfad}`, import.meta.url));
  const [tiefe, art] = [daten[24], daten[25]];
  assert.ok(tiefe === 8 && (art === 2 || art === 6), `${pfad}: erwartet 8 Bit RGB oder RGBA, nicht Tiefe ${tiefe}, Farbtyp ${art}`);
  const teile = [];
  for (let stelle = 8; stelle < daten.length;) {
    const laenge = daten.readUInt32BE(stelle);
    if (daten.subarray(stelle + 4, stelle + 8).toString('latin1') === 'IDAT') teile.push(daten.subarray(stelle + 8, stelle + 8 + laenge));
    stelle += 12 + laenge;
  }
  const [r, g, b, a = 255] = inflateSync(Buffer.concat(teile)).subarray(1, art === 6 ? 5 : 4);
  if (a === 0) return 'durchsichtig';
  assert.equal(a, 255, `${pfad}: Pixel oben links halb durchsichtig (${a})`);
  return '#' + [r, g, b].map(wert => wert.toString(16).padStart(2, '0')).join('').toUpperCase();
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

test('Symbole und Vorschaubild: Grund in der Kern-Farbe oder durchsichtig, wie das Skript sie malt', () => {
  // iOS füllt Durchsichtiges schwarz, Android schneidet das maskierbare Symbol rund: beide brauchen Petrol bis an den Rand.
  for (const [pfad, soll] of [
    ['public/learning-icon-192.png', 'durchsichtig'],
    ['public/learning-icon-512.png', 'durchsichtig'],
    ['public/learning-icon-maskable-512.png', farben.petrol.toUpperCase()],
    ['public/apple-touch-icon.png', farben.petrol.toUpperCase()],
    ['public/og.png', farben.grund.toUpperCase()],
  ]) assert.equal(pixelObenLinks(pfad), soll, `${pfad}: Grund oben links. ${NEU}`);
});
