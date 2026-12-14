// Ladeweg der Fotos ohne die späte Liste aller Nachweise (`world-photos-*.json`), im CI-Satz (aus der Suite wissenskarte).
// Kacheln und Wissenskarte bringen ihre Fotodaten selbst mit (homePhoto, sonst world-photo-core.json; PR #148). Fällt die
// späte Liste aus oder kommt sie verfälscht, stehen Kachelfoto, Kartenfoto und Nachweiszeile trotzdem da, und keine Kachel
// enthält ein eigenes Bedienelement. Nur der Block „Bildnachweise auf dieser Seite“ und die Fotos der Naturorte im Wissensbuch
// brauchen die Liste noch: Sie zeigen dann nichts Ungeprüftes und bieten einen sicheren neuen Versuch, mit der Tastatur
// samt Fokus. Bis PR #148 standen diese Fälle nur in der Vollprüfung (Suite animals); eine Änderung am Ladeweg fiel erst
// dort auf (docs/fehler-nicht-wiederholen.md, „Text, Aufbau, Adresse, Ladeweg oder Auswahl geändert“). Die Prüfung aller Fotos und
// der gehaltene Ladeweg offline bleiben in der Vollprüfung (world-photos.mjs, offline-resilience.mjs).
// Erwartete Netzfehler gehören nur zu diesen Fällen: darum ohne ctx.monitor. Jeder Fall startet die App frisch, denn die
// geprüfte Liste bleibt nach dem ersten Laden im Speicher.
import assert from 'node:assert/strict';
import path from 'node:path';
import {fokusLage, ladeanfragen, tasteAuf} from './harness.mjs';
import {prepareAxe} from './axe-loader.mjs';
import {inspectCatalogPhoto} from './world-photos.mjs';
import photos from '../../app/world-photos.json' with {type: 'json'};
import catalog from '../../app/world-catalog.json' with {type: 'json'};

const LISTE = '**/world-photos-*.json';
const WARTEN = {timeout: 20000};
const WCAG = {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']}};

export async function fotoLadeweg(ctx) {
  await kachelnUndKarteOhneListe(ctx);
  for (const ausfall of ['verfaelscht', 'netz']) {
    await nachweiseOhneListe(ctx, ausfall);
    await naturortOhneListe(ctx, ausfall);
  }
  ctx.report.checks.push('Fotos ohne die späte Liste aller Nachweise (320 px): Kachel- und Kartenfoto mit Nachweiszeile ohne Anfrage, '
    + 'keine Kachel mit eigenem Bedienelement (Netzfehler); „Bildnachweise auf dieser Seite“ und der Naturort zeigen nichts Ungeprüftes '
    + '(Netzfehler und verfälschte Liste), axe ohne Befund, der neue Versuch mit Enter lädt einmal neu und lässt den Fokus im Block '
    + '(an der Liste, nach einem zweiten Fehler am neuen Knopf) bzw. am Foto');
}

// Frischer Kontext mit 320 px; der erste Abruf der Liste fällt aus (`ausfall`), jeder weitere geht durch, wenn `danach` stimmt.
async function mitAusfall(ctx, ausfall, fn, {danach = true} = {}) {
  const context = await ctx.browser.newContext({viewport: {width: 320, height: 900}, reducedMotion: 'reduce'});
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(WARTEN.timeout);
    const stand = {anfragen: 0};
    await page.route(LISTE, async route => {
      stand.anfragen++;
      if (stand.anfragen > 1 && danach) return route.continue();
      if (ausfall === 'netz') return route.abort('failed');
      return route.fulfill({contentType: 'application/json', body: '{"untrusted":true}'});
    });
    return await fn(page, stand);
  } finally {
    await context.close();
  }
}

const axeOhneBefund = async (page, bereich) => {
  await prepareAxe(page);
  assert.deepEqual(await page.evaluate(async ({bereich, wcag}) => (await window.axe.run(bereich, wcag)).violations.map(v => v.id), {bereich, wcag: WCAG}), [],
    'axe im Fehlerzustand: ' + bereich);
};

async function fokusWarten(page, selektor, fall) {
  await page.waitForFunction(s => document.activeElement?.matches(s), selektor, WARTEN)
    .catch(async () => assert.fail(`${fall}: nach dem neuen Versuch mit Enter liegt der Fokus nicht auf ${selektor}, sondern auf ${await fokusLage(page)}`));
}

async function kachelnUndKarteOhneListe(ctx) {
  await mitAusfall(ctx, 'netz', async (page, stand) => {
    const anfragenFertig = ladeanfragen(page);
    await page.goto(new URL('#world/animals', ctx.base).href);
    await ctx.ready(page);
    await page.locator('.world-topic-tile').first().waitFor();
    const kacheln = await page.locator('.world-topic-tile').evaluateAll(tiles => tiles.map(t => ({
      id: t.dataset.routeFocus?.replace('world-topic-', ''),
      src: t.querySelector('.world-photo img')?.getAttribute('src') ?? null,
      wartet: !!t.querySelector('.world-photo [role=status]'),
      bedienelemente: t.querySelectorAll('button,a,[tabindex]').length,
    })));
    const mitFoto = kacheln.filter(k => catalog.find(t => t.id === k.id)?.image);
    assert.ok(mitFoto.length > 0, 'Tierkacheln mit Foto auf der ersten Seite');
    for (const k of mitFoto) {
      assert.equal(k.src, photos[catalog.find(t => t.id === k.id).image].src, k.id + ': Kachelfoto ohne die späte Liste');
      assert.equal(k.wartet, false, k.id + ': die Kachel wartet nie auf die späte Liste');
    }
    for (const k of kacheln) assert.equal(k.bedienelemente, 0, k.id + ': keine Kachel enthält ein eigenes Bedienelement');
    const kachel = page.locator('.world-topic-tile').filter({has: page.locator('.world-photo img[src]')}).first();
    const id = (await kachel.getAttribute('data-route-focus')).replace('world-topic-', '');
    const foto = photos[catalog.find(t => t.id === id).image];
    await kachel.scrollIntoViewIfNeeded();
    await kachel.locator('img').evaluate(bild => bild.decode());
    await kachel.screenshot({path: path.join(ctx.shots, 'foto-kachel-ohne-liste-320.png')});
    await anfragenFertig();
    await kachel.click();
    await page.locator('.wissenskarte').waitFor();
    const figur = page.locator('.wissenskarte .world-photo').first();
    await figur.locator('img[src]').waitFor();
    assert.equal(await figur.locator('img').getAttribute('src'), foto.src, id + ': Kartenfoto ohne die späte Liste');
    assert.ok((await figur.innerText()).includes(foto.author), id + ': Nachweiszeile ohne die späte Liste');
    assert.equal(await figur.getByRole('link', {name: foto.license, exact: true}).getAttribute('href'), foto.license_url);
    assert.equal(stand.anfragen, 0, 'Kacheln und Kartenfoto brauchen die späte Liste nicht');
    const block = page.locator('.wissenskarte details.bildnachweise');
    await block.locator('summary').click();
    const nochmal = block.getByRole('button', {name: 'Noch einmal versuchen', exact: true});
    await nochmal.waitFor();
    assert.equal(await block.locator('li').count(), 0, 'ohne geprüfte Liste kein Nachweis im Block');
    assert.equal(stand.anfragen, 1, 'erst der Block fragt nach der Liste');
    // Auch der zweite Versuch scheitert: Der Fokus kommt an den neuen Knopf. Die Marke trennt ihn vom alten, auf dem Enter fällt.
    await nochmal.evaluate(knopf => { knopf.dataset.alt = '1'; });
    await tasteAuf(nochmal);
    await fokusWarten(page, '.wissenskarte details.bildnachweise button:not([data-alt])', 'Bildnachweise (zweiter Fehler)');
    assert.equal(stand.anfragen, 2, 'zweiter Fehler: der neue Versuch fragt noch einmal');
  }, {danach: false});
}

async function nachweiseOhneListe(ctx, ausfall) {
  await mitAusfall(ctx, ausfall, async (page, stand) => {
    await page.goto(new URL('#world/topic/animal-whale-shark', ctx.base).href);
    await ctx.ready(page);
    await inspectCatalogPhoto(page, 'whale-shark');
    assert.equal(stand.anfragen, 0, 'Kartenfoto und Nachweiszeile brauchen die späte Liste nicht');
    const block = page.locator('.wissenskarte details.bildnachweise');
    await block.locator('summary').click();
    const nochmal = block.getByRole('button', {name: 'Noch einmal versuchen', exact: true});
    await nochmal.waitFor();
    assert.equal(await block.locator('li').count(), 0, `${ausfall}: nie Nachweise aus einer ungeprüften Liste`);
    await axeOhneBefund(page, '.wissenskarte');
    await tasteAuf(nochmal);
    await fokusWarten(page, '.wissenskarte details.bildnachweise ul', `Bildnachweise (${ausfall})`);
    assert.ok((await block.innerText()).includes(photos['whale-shark'].author), `${ausfall}: Nachweise nach dem neuen Versuch`);
    assert.equal(stand.anfragen, 2, `${ausfall}: der Fehler gibt die gemeinsame Anfrage für einen neuen Versuch frei`);
  });
}

async function naturortOhneListe(ctx, ausfall) {
  await mitAusfall(ctx, ausfall, async (page, stand) => {
    await page.goto(new URL('#book/nature/crater-lake', ctx.base).href);
    await ctx.ready(page);
    const nochmal = page.getByRole('button', {name: 'Bild erneut laden', exact: true});
    await nochmal.waitFor();
    assert.equal(await page.locator('.atlas-country.nature-target .world-photo img[src]').count(), 0, `${ausfall}: nie ein Bild aus einer ungeprüften Liste`);
    await axeOhneBefund(page, '.atlas-country.nature-target');
    await tasteAuf(nochmal);
    await fokusWarten(page, '.world-photo', `Naturort (${ausfall})`);
    await inspectCatalogPhoto(page, 'crater-lake');
    assert.equal(stand.anfragen, 2, `${ausfall}: der Fehler gibt die gemeinsame Anfrage für einen neuen Versuch frei`);
  });
}
