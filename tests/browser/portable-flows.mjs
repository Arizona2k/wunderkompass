import assert from 'node:assert/strict';
import {LAENDER} from '../../app/memory-pairs.ts';
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {bereichOeffnen, fokusLage, inSucheTippen, klickNachBild, ladeanfragen, passWarten, ready, tasteAuf} from './harness.mjs';
import {ausprobieren} from './karte-hilfen.mjs';

// Kinder tippen Buchstabe für Buchstabe. Beim ersten Öffnen der Suche kommen die Kapiteltexte oft genau dann an
// (Fund in CI-Lauf 45344729398, WebKit, 24.11.2026: danach war das Suchfeld leer). Dieser Test macht den Moment gezielt:
// Er hält die Kapiteltexte zurück und gibt sie 0 bis 150 ms nach dem ersten Tastendruck frei. Jede Verzögerung auf einer
// frischen Seite, denn danach hat die Suche die Kapiteltexte schon. Service Worker aus, damit `route` die Anfrage sicher sieht.
export async function tippenWaehrendKapiteltexteKommen(ctx, report) {
  const wort = 'Elefant';
  for (const verzoegerung of [0, 20, 50, 100, 150]) {
    const context = await ctx.browser.newContext({viewport: {width: 390, height: 844}, reducedMotion: 'reduce', serviceWorkers: 'block'});
    let freigeben = () => {}, zeitgeber;
    try {
      let anfragen = 0;
      const gehalten = new Promise(ok => { freigeben = ok; });
      await context.route('**/assets/journey-content-*.json', async route => { anfragen++; await gehalten; await route.continue(); });
      const page = await context.newPage();
      ctx.monitor(page);
      await page.goto(ctx.base);
      await ready(page);
      await page.getByRole('button', {name: 'Suchen', exact: true}).click();
      const dialog = page.getByRole('dialog'), input = dialog.locator('input'), laden = dialog.getByText('Kapiteltexte werden noch ergänzt …', {exact: true});
      await laden.waitFor();
      zeitgeber = setTimeout(freigeben, verzoegerung);
      await input.pressSequentially(wort, {delay: 30});
      await laden.waitFor({state: 'detached'});
      assert.equal(await input.inputValue(), wort, `Getipptes bleibt, wenn die Kapiteltexte ${verzoegerung} ms nach dem ersten Tastendruck freigegeben werden`);
      await dialog.getByText('Passende Entdeckungen', {exact: true}).waitFor();
      assert.equal(await dialog.getByRole('option').first().getAttribute('data-value'), 'topic:animal-african-savanna-elephant');
      assert.equal(anfragen, 1, 'die Suche lädt die Kapiteltexte genau einmal');
    } finally {
      clearTimeout(zeitgeber);
      freigeben();
      await context.close();
    }
  }
  report.checks.push('Search keeps real keystrokes while chapter texts arrive 0 to 150 ms after typing starts');
}

// Das Energiemodell liegt in „Ausprobieren“ der Karte „Sonnenstrom auch am Abend?“; das ist nach jedem
// Seitenwechsel (auch Vor/Zurück) wieder zu.
async function energieModell(page) {
  await page.locator('#world-topic-title[aria-label="Sonnenstrom auch am Abend?"]').waitFor();
  await ausprobieren(page);
  await page.locator('.model-energy').waitFor();
}

export async function searchAndHistory(page, report) {
  for (const [query, id] of [
    ['Elefant', 'topic:animal-african-savanna-elephant'],
    ['Elefamt', 'topic:animal-african-savanna-elephant'],
    ['Einstein', 'topic:person-albert_einstein'],
    ['Giraffe', 'topic:animal-giraffe'],
  ]) {
    const dialog = await inSucheTippen(page, query);
    const result = dialog.getByRole('option').first();
    assert.equal(await result.getAttribute('data-value'), id);
    await result.click();
    await page.locator('.world-mini-question').waitFor();
    assert.equal(new URL(page.url()).hash, '#world/topic/' + id.slice(6));
  }
  await page.getByRole('button', { name: 'Suchen', exact: true }).click();
  await page.getByRole('dialog').locator('input').fill('zzzzzz');
  await page.getByText('Dazu haben wir noch keinen passenden Treffer. Probiere ein kürzeres Wort.', { exact: true }).waitFor();
  assert.equal(await page.getByRole('option').count(), 0);
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await page.evaluate(() => { location.hash = 'world/topic/science-energy'; });
  await energieModell(page);
  await page.goBack();
  await page.waitForFunction(() => location.hash === '#world/topic/animal-giraffe');
  await page.locator('.world-mini-question').waitFor();
  await page.goForward();
  await energieModell(page);
  report.checks.push('Search, typo, empty results, Escape, hash links, Back/Forward');
  await geographyFacts(page, report);
}

export async function geographyFacts(page, report) {
  for (const [name, capital, note, language] of [
    ['Kanada', 'Ottawa', 'Land und Binnengewässer', null],
    ['Benin', 'Porto-Novo', 'Regierungssitz befindet sich in Cotonou', 'Französisch, Fon, Yoruba, Anii und weitere Sprachen'],
    ['Burundi', 'Gitega', 'Bujumbura bleibt ein wichtiges Wirtschaftszentrum', 'Rundi, Französisch, Englisch, Suaheli und weitere Sprachen'],
  ]) {
    await page.getByRole('button', {name:'Suchen', exact:true}).click();
    await page.getByRole('combobox', {name:'Suchen', exact:true}).fill(name);
    await page.getByRole('option').getByText(name, {exact:true}).click();
    await page.locator('.capital-line').getByText(capital, {exact:true}).waitFor();
    const details=page.locator('.place-portrait-wide .portrait-details');
    if (!await details.evaluate(e=>e.open)) await details.locator(':scope > summary').click();
    await details.locator('.geography-notes > p.small-note').first().filter({hasText:note}).waitFor();
    if (language) await details.getByText(language, {exact:true}).waitFor();
    if (name==='Kanada') {
      await details.getByText('Fläche · 2025', {exact:true}).waitFor();
      await details.getByText('Rund 9.984.670 km²', {exact:true}).waitFor();
    }
    await details.getByRole('link').first().waitFor();
    assert.ok(await details.getByRole('link').count()>0, name+' source remains visible');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2),false,name+' geography overflow');
  }
  for (const [name, meaning] of [
    ['Bujumbura', 'Wirtschaftszentrum'], ['Cotonou', 'Regierungssitz'],
    ['Gitega', 'politische Hauptstadt'], ['Porto-Novo', 'offizielle Hauptstadt'],
  ]) {
    await page.getByRole('button', {name:'Suchen', exact:true}).click();
    await page.getByRole('combobox', {name:'Suchen', exact:true}).fill(name);
    await page.getByRole('option').getByText(name, {exact:true}).click();
    await page.locator('.info-card').getByRole('heading', {name,exact:true}).waitFor();
    await page.locator('.info-card').getByText(meaning,{exact:false}).first().waitFor();
  }
  await page.getByRole('combobox',{name:'Was möchtest du sehen?',exact:true}).getByText('Städte & Hauptstädte',{exact:true}).waitFor();
  report.checks.push('Geography: sourced Canada land/freshwater area, Benin/Burundi capitals, four retained/new cities and readable language names');
}

// Länder-Memory mit fünf gefundenen Paaren, gespeichert vor dem ersten Laden. Offen ist das erste Paar (Karten 1 und 2,
// ganz oben): Ohne Rollen läge die Endkarte danach unter dem Feld. Mit dem letzten Paar unten lag sie in der Gegenprobe
// gegen den alten Stand schon im Bild, weil Playwright vor dem Tippen zur Karte rollt.
export function memoryFastGeschafft(context) {
  const pass = createSave();
  const laender = LAENDER.slice(0, 6);
  pass.progress.gameSessions.memory = {
    cards: laender.flatMap(({land, hauptstadt}, i) => [{id: 2 * i, pair: i, label: land, type: 'Land'}, {id: 2 * i + 1, pair: i, label: hauptstadt, type: 'Hauptstadt'}]),
    open: [],
    matched: [1, 2, 3, 4, 5],
  };
  return context.addInitScript(({key, save}) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
  }, {key: SAVE_KEY, save: pass});
}

// Nach dem letzten Paar rollt die Endkarte ins Bild und ihre Überschrift bekommt den Fokus; beim Neuladen des gewonnenen
// Spiels nicht, dann öffnet der Spielraum oben (Memory-PR, 14.12.2026; Spieltest zu 3a, F9: am Handy lag „Abenteuer
// geschafft!“ unter dem Feld und hinter der unteren Leiste). Gedacht für 390 × 664 px mit `memoryFastGeschafft`.
export async function memorySieg(page, report) {
  await ladeanfragen(page)();
  await page.evaluate(() => { location.hash = 'games/classic/memory'; });
  await ready(page);
  const karten = page.locator('.memory-card');
  await karten.nth(11).waitFor();
  await klickNachBild(karten.nth(0), {tippen: true});
  await klickNachBild(karten.nth(1), {tippen: true});
  const titel = page.getByRole('heading', {name: 'Abenteuer geschafft!', exact: true});
  await titel.waitFor();
  // Fokus und Lage zusammen abwarten: Die Seite rollt im nächsten Bild. Sichtbar heißt über der unteren Leiste, die die
  // Seite als scroll-padding-bottom angibt (wie zurRueckmeldung in app/kern/spiel-fokus.ts).
  const lage = () => titel.evaluate(h => {
    const r = h.getBoundingClientRect(), grenze = innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0);
    return {fokus: document.activeElement === h, oben: Math.round(r.top), unten: Math.round(r.bottom), grenze: Math.round(grenze)};
  });
  await page.waitForFunction(() => {
    const h = [...document.querySelectorAll('.game-win h3')].find(e => e.textContent === 'Abenteuer geschafft!');
    if (!h || document.activeElement !== h) return false;
    const r = h.getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0);
  }, undefined, {timeout: 5000}).catch(async fehler => {
    throw new Error(`Memory-Sieg: Endkarte nach dem letzten Paar nicht im Bild oder ohne Fokus (${JSON.stringify(await lage())}, Fokus auf ${await fokusLage(page)})`, {cause: fehler});
  });
  await passWarten(page, save => save.progress.gameSessions.memory.matched.length === 6, undefined, {meldung: 'das sechste Paar'});
  await page.reload();
  await ready(page);
  await titel.waitFor();
  const nachLaden = await lage();
  assert.equal(nachLaden.fokus, false, `Memory-Sieg: Beim Neuladen ging der Fokus auf die Endkarte (${JSON.stringify(nachLaden)})`);
  const kopf = await page.locator('.game-room-header h1').evaluate(h => Math.round(h.getBoundingClientRect().top));
  assert.ok(kopf >= 0 && kopf < 200, `Memory-Sieg: Nach dem Neuladen steht der Spielname nicht oben (bei ${kopf} px)`);
  report.checks.push('Memory: Endkarte rollt nach dem letzten Paar ins Bild und bekommt den Fokus, beim Neuladen nicht');
}

export async function memoryRound(page, ready, report) {
  await bereichOeffnen(page,'games');
  await page.locator('.game-tile').filter({
    has: page.getByRole('heading', { name: 'Länder-Memory', exact: true }),
  }).click();
  const cards = page.locator('.memory-card');
  await page.getByRole('button', { name: 'Karte 1 aufdecken', exact: true }).click();
  const first = await cards.nth(0).getAttribute('aria-label');
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('erde-entdecken:save:v3'))?.progress.gameSessions?.memory?.open?.length === 1);
  // Neuladen im offenen Spiel zeigt dasselbe Spiel, ohne „Fortsetzen“ (eigene Adresse fürs Spiel, Spieltest Fleisch-Paket 2, W2).
  assert.equal(await page.evaluate(() => location.hash), '#games/classic/memory');
  await page.reload();
  await ready(page);
  await cards.first().waitFor();
  assert.equal(await cards.nth(0).getAttribute('aria-label'), first);
  // Learn the shuffled board through actual clicks, retaining only observed labels.
  const observed = new Map([[0, first.replace(/, Paar gefunden$/, '')]]);
  // Nach dem ersten Fehlpaar geht es einmal ohne den Knopf weiter: Das Tippen auf die nächste verdeckte Karte deckt
  // die zwei zu und die neue auf (Memory-PR, 14.12.2026). Beim nächsten Fehlpaar deckt die Tastatur zu: Der Fokus bleibt
  // auf der zuletzt aufgedeckten Karte, statt auf die Seite zu fallen (Code-Prüfung K2,
  // docs/entwurf/2026-12-14-memory-code-pruefung.md).
  let weiterGetippt = null, tastaturGeprueft = false;
  for (let i = 1; i < 12; i++) {
    if (await cards.nth(i).isDisabled()) continue;
    await cards.nth(i).click();
    observed.set(i, (await cards.nth(i).getAttribute('aria-label')).replace(/, Paar gefunden$/, ''));
    if (weiterGetippt === i) {
      const offen = await page.locator('.memory-card.flipped:not(.matched)').evaluateAll(karten =>
        karten.map(karte => [...karte.parentElement.children].indexOf(karte)));
      assert.deepEqual(offen, [i], 'Nach einem Fehlpaar deckt das Tippen auf eine neue Karte die zwei zu und nur sie auf');
      report.checks.push('Memory: tapping a new card after a wrong pair covers the pair');
    }
    const cover = page.getByRole('button', { name: 'Karten wieder zudecken', exact: true });
    if (await cover.count()) {
      if (weiterGetippt === null && i < 11 && !(await cards.nth(i + 1).isDisabled())) {
        weiterGetippt = i + 1;
        continue;
      }
      if (tastaturGeprueft) await cover.click();
      else {
        await tasteAuf(cover);
        await page.waitForFunction(index => {
          const aktiv = document.activeElement;
          return aktiv?.classList.contains('memory-card') && [...aktiv.parentElement.children].indexOf(aktiv) === index;
        }, i, {timeout: 5000}).catch(async fehler => {
          throw new Error(`Memory: Nach „Karten wieder zudecken“ per Taste liegt der Fokus nicht auf Karte ${i + 1}, sondern auf ${await fokusLage(page)}`, {cause: fehler});
        });
        tastaturGeprueft = true;
        report.checks.push('Memory: covering by keyboard keeps the focus on the last opened card');
      }
      report.checks.push('Memory wrong pair rejected');
    }
  }
  assert.ok(weiterGetippt, 'Die Runde hatte ein Fehlpaar, nach dem eine neue Karte angetippt wurde');
  assert.ok(tastaturGeprueft, 'Die Runde hatte ein zweites Fehlpaar, das per Taste zugedeckt wurde');
  const capitals = new Map([
    ['Deutschland', 'Berlin'], ['Frankreich', 'Paris'], ['Italien', 'Rom'],
    ['Spanien', 'Madrid'], ['Japan', 'Tokio'], ['Australien', 'Canberra'],
    ['Ägypten', 'Kairo'], ['Brasilien', 'Brasília'], ['Kanada', 'Ottawa'],
    ['Iran', 'Teheran'], ['Indien', 'Neu-Delhi'], ['Kenia', 'Nairobi'],
  ]);
  for (const [index, label] of observed) {
    if (!label.startsWith('Land: ') || await cards.nth(index).isDisabled()) continue;
    const target = 'Hauptstadt: ' + capitals.get(label.slice(6));
    const pair = [...observed].find(([, value]) => value === target);
    assert.ok(pair, 'Observed matching capital for ' + label);
    // One final card may still be open after exploring the board.
    const open = page.locator('.memory-card.flipped:not(.matched)');
    if (await open.count()) {
      const openLabel = await open.first().getAttribute('aria-label');
      const toClick = openLabel === label ? pair[0] : index;
      await cards.nth(toClick).click();
      const cover = page.getByRole('button', { name: 'Karten wieder zudecken', exact: true });
      if (await cover.count()) await cover.click();
      if (await cards.nth(index).isDisabled()) continue;
    }
    await cards.nth(index).click();
    await cards.nth(pair[0]).click();
  }
  await page.getByText(/Alle sechs Paare gefunden/).waitFor();
  assert.equal(await page.locator('.memory-card.matched').count(), 12);
  report.checks.push('Memory shuffled round survives reload and completes through UI');
}
