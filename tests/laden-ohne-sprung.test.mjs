// Laden ohne Sprung (PR #148, docs/entwurf/2026-12-08-startseite-ruhig-laden.md): zwei schnelle Sperren für die Ursachen, die der
// Browser-Schritt `ladenOhneSprung` in tests/browser/kern-huelle.mjs nur auf wenigen Seiten und Breiten misst.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function dateien(ordner) {
  return fs.readdirSync(ordner, {withFileTypes: true}).flatMap(eintrag => {
    const voll = path.join(ordner, eintrag.name);
    if (eintrag.isDirectory()) return dateien(voll);
    return /\.(tsx|jsx)$/.test(eintrag.name) ? [voll] : [];
  });
}

test('Laden ohne Sprung: jedes Suspense hat einen Platzhalter, keins zeigt nichts', () => {
  const funde = [];
  for (const datei of [...dateien('app'), ...dateien('components')]) {
    const text = fs.readFileSync(datei, 'utf8');
    for (const treffer of text.matchAll(/<Suspense\b(?!\s+fallback=)|fallback=\{\s*(?:null|undefined|false)\s*\}/g)) {
      funde.push(`${datei}:${text.slice(0, treffer.index).split('\n').length}: ${treffer[0]}`);
    }
  }
  assert.deepEqual(funde, [], 'Ein nachgeladener Teil ohne Platzhalter lässt die Seite springen, sobald er kommt (Fuß der '
    + 'Startseite bis 2900 px). Teile der ersten Seite statisch einbinden, sonst einen Platzhalter mit fester Höhe geben.');
});

test('Laden ohne Sprung: der Fotoplatz in discovery.css folgt den sizes der Fotos', () => {
  const media = fs.readFileSync('app/world-media.tsx', 'utf8');
  const sizes = media.match(/p\.variants\?'([^']+)'/)?.[1];
  assert.ok(sizes, 'sizes der Fotos in app/world-media.tsx nicht gefunden');
  const ausSizes = Object.fromEntries(sizes.split(/,\s*/).map(teil => {
    const [, breite = 'sonst', wert] = teil.match(/^(?:\(max-width:(\d+)px\)\s*)?(.+)$/);
    return [breite, wert.trim()];
  }));
  const css = fs.readFileSync('app/discovery.css', 'utf8');
  const regel = /(?:@media\(max-width:(\d+)px\)\{)?\.discovery-daily \.world-photo img,\.discovery-hero-art>\.world-photo img\{--foto-platz:([^}]+)\}/g;
  const ausCss = Object.fromEntries([...css.matchAll(regel)].map(([, breite = 'sonst', wert]) => [breite, wert.trim()]));
  assert.deepEqual(ausCss, ausSizes, 'Der Platz vor dem Laden (--foto-platz, app/discovery.css, „Platz vor dem Laden“) muss genau den '
    + 'sizes in app/world-media.tsx folgen, sonst wächst das Foto nach dem Laden auf seine wahre Breite und der Fuß springt.');
});
