import assert from 'node:assert/strict';
import {CHALLENGE_BANK, EXPERTEN_HINWEIS, challengeQuestionForOrder, kreuzUndQuerRunde, stufeDerFrage} from '../../app/knowledge-challenge.ts';
import {CLASSIC_QUESTIONS, neueKlassikRunde} from '../../app/classic-learning.ts';
import {NACHLADEN_HOECHSTENS_MS} from '../../app/hash-route.ts';
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {STUFE_SCHLUESSEL} from '../../app/kern/stufe.ts';
import {worldGameBank} from '../../app/world-game-bank.ts';
import {bedienbar, bereich, fokusNachAntwort, fokusZurueck, inSucheTippen, klickNachBild, ladeanfragen, passSchliessen, passUmschreiben, tasteAuf} from './harness.mjs';

// Spielrunden wählen ihre Aufgaben mit dem gemeinsamen Helfer (Teil B, Aufgabe 7, app/kern/auswahl.ts):
// falsch und fällig zuerst, schon gesehene, nicht fällige zuletzt; „Neue Runde“ oben merkt sich die vorige Runde.
// Die Reihenfolge im Einzelnen prüfen die Unit-Tests (tests/auswahl.test.mjs, tests/challenge.test.mjs);
// hier geht es darum, dass die Seite den Pass wirklich übergibt und die vorige Runde im Pass landet.
// Kreuz und quer startet seit Teil B, Aufgabe 9 gleich mit der Stufe aus dem Pass (Entscheidungsliste Teil B, Punkt 8).
const SPIEL = 'world:knowledge-challenge';
const stufeVon = id => stufeDerFrage(CHALLENGE_BANK.find(q => q.id === id));
const pool = CHALLENGE_BANK.filter(q => stufeDerFrage(q) === 'profi' && !q.ruht);
const falsch = pool.at(-1), gesehen = pool.slice(0, 14);

// Eine neue Runde kommt erst in einem Effekt nach dem Zeichnen in den Pass (app/saved-games.tsx): „Aufgabe 1 von …“ steht
// schon, wenn dort noch die alte oder gar keine Runde liegt (WebKit in der Engine-Schnellprüfung, B1, 08.12.2026). Darum
// wartet der Test auf die neue Runde: so viele Aufgaben wie erwartet und andere als `alt`.
async function neueRunde(page, spiel, anzahl, alt = []) {
  try {
    const runde = await page.waitForFunction(({key, spiel, anzahl, alt}) => {
      const s = JSON.parse(localStorage.getItem(key)).progress.gameSessions[spiel];
      return s?.items?.length === anzahl && JSON.stringify(s.items) !== JSON.stringify(alt) ? s : null;
    }, {key: SAVE_KEY, spiel, anzahl, alt}, {timeout: 5000});
    return await runde.jsonValue();
  } catch (fehler) {
    const jetzt = await page.evaluate(({key, spiel}) => {
      const s = JSON.parse(localStorage.getItem(key)).progress.gameSessions[spiel];
      return s && {items: s.items, stufe: s.stufe, index: s.index, roundDone: s.roundDone};
    }, {key: SAVE_KEY, spiel}).catch(() => 'unbekannt (Seite weg)');
    throw new Error(`Im Pass kam keine neue Runde mit ${anzahl} Aufgaben für ${spiel} an, dort steht ${JSON.stringify(jetzt)}`, {cause: fehler});
  }
}

export async function spielAuswahl({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 390, height: 900}, hasTouch: true, reducedMotion: 'reduce'});
  const save = createSave();
  save.progress.favorites = ['topic:animal-koala'];
  save.progress.gameSessions = stufeImPass('profi');
  save.progress.review = {
    ['challenge:' + falsch.id]: {correct: false, seen: 1, due: '2026-01-01'},
    ...Object.fromEntries(gesehen.map(q => ['challenge:' + q.id, {correct: true, seen: 2, due: '2099-01-01'}])),
  };
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});
  const page = await context.newPage();
  monitor(page);
  const pass = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress, SAVE_KEY);
  const runde = async () => (await pass()).gameSessions[SPIEL]?.challenge;
  const zeile = page.locator('.knowledge-challenge .stufen-wahl');
  // Wartet, bis im Pass eine neue Runde der Stufe liegt, die nicht `alt` ist, und gibt ihre Fragen zurück.
  const neueKreuzRunde = async (stufe, alt = []) => {
    await page.waitForFunction(({key, spiel, stufe, alt}) => { const r = JSON.parse(localStorage.getItem(key)).progress.gameSessions[spiel]?.challenge; return r?.stufe === stufe && r.ids?.length === 6 && JSON.stringify(r.ids) !== JSON.stringify(alt); }, {key: SAVE_KEY, spiel: SPIEL, stufe, alt});
    await page.locator('.knowledge-challenge .quiz-answer').first().waitFor();
    return (await runde()).ids;
  };
  try {
    await page.goto(base);
    await ready(page);
    await ladeanfragen(page)();
    await bereich(page, 'games').click();
    await page.locator(`[data-game-key="${SPIEL}"]`).click();
    await zeile.locator('.stufen-zeile').filter({hasText: 'Stufe: Profi'}).waitFor();
    assert.equal(await page.locator('.challenge-levels').count(), 0, 'keine Auswahl Leicht/Mittel/Schwer mehr');

    const erste = await neueKreuzRunde('profi');
    assert.ok(erste.every(id => stufeVon(id) === 'profi'), 'die Runde spielt die Stufe aus dem Pass');
    assert.ok(erste.includes(falsch.id), 'die falsch beantwortete, fällige Frage ist in der Runde');
    assert.equal(erste.some(id => gesehen.some(q => q.id === id)), false, 'gesehene, nicht fällige Fragen kommen erst nach den ungesehenen');

    await page.locator('.world-game-room').getByRole('button', {name: 'Neue Runde', exact: true}).click();
    const zweite = await neueKreuzRunde('profi', erste);
    assert.deepEqual((await pass()).gameSessions[SPIEL].vorige, erste, '„Neue Runde“ merkt sich die vorige Runde im Pass');
    assert.equal(zweite.some(id => erste.includes(id)), false, 'die neue Runde wiederholt die vorige nicht');

    // Neuladen im offenen Spiel zeigt dasselbe Spiel, ohne „Fortsetzen“ (eigene Adresse, Spieltest Fleisch-Paket 2, W2).
    assert.equal(await page.evaluate(() => location.hash), '#games/world/knowledge-challenge');
    await page.reload();
    await ready(page);
    await page.locator('.knowledge-challenge .quiz-answer').first().waitFor();
    const nachher = await pass();
    assert.deepEqual(nachher.gameSessions[SPIEL].challenge.ids, zweite, 'Neuladen ändert die Runde nicht');
    assert.deepEqual(nachher.gameSessions[SPIEL].vorige, erste);
    assert.deepEqual(nachher.favorites, save.progress.favorites, 'der übrige Pass bleibt');

    // Ein Wechsel in der Runde startet gleich eine neue Runde der neuen Stufe und merkt die abgebrochene (Punkt 3).
    await zeile.getByRole('button', {name: 'Zu schwer? Zurück zu Entdecker', exact: true}).click();
    const entdecker = await neueKreuzRunde('entdecker', zweite);
    assert.ok(entdecker.every(id => stufeVon(id) === 'entdecker'));
    assert.deepEqual((await pass()).gameSessions[SPIEL].vorige, zweite, 'die abgebrochene Runde ist gemerkt');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('stufen-aendern')), true, 'der Fokus bleibt auf „Ändern“');

    // Experte: zuerst höchstens drei Experten-Fragen, dann Profi, mit ehrlichem Satz (Entscheidung C1 und Punkt 8).
    await zeile.getByRole('button', {name: 'Stufe ändern', exact: true}).tap();
    await zeile.getByRole('group', {name: 'Welche Stufe willst du spielen?', exact: true}).getByRole('button').filter({hasText: 'Experte'}).tap();
    const experte = await neueKreuzRunde('experte', entdecker);
    assert.equal(experte.filter(id => stufeVon(id) === 'experte').length, 3, 'drei Experten-Fragen');
    assert.ok(experte.filter(id => stufeVon(id) !== 'experte').every(id => stufeVon(id) === 'profi'), 'aufgefüllt mit Profi');
    await zeile.getByText(EXPERTEN_HINWEIS, {exact: true}).waitFor();

    // Stufe an anderer Stelle ändern (wie im Pass oder auf einer Karte): Die angefangene Runde läuft mit ihrer Stufe zu Ende.
    await passUmschreiben(page, (s, eintrag) => { Object.assign(s.progress.gameSessions, eintrag); }, stufeImPass('entdecker'));
    await page.reload();
    await ready(page);
    await zeile.getByText('Diese Runde spielst du noch als Experte. Ab der nächsten Runde spielst du Entdecker.', {exact: true}).waitFor();
    assert.deepEqual((await runde()).ids, experte, 'Neuladen behält die Runde und ihre Stufe');
    report.checks.push('Spielrunden-Auswahl: Kreuz und quer startet mit der Stufe aus dem Pass, liest Wiederholungen, „Neue Runde“ und Stufenwechsel merken die vorige Runde, Experte mit drei Experten-Fragen, Neuladen behält Runde und Stufe');
  } finally {
    await context.close();
  }
  await weltSpielRunden({browser, base, ready, monitor, report});
  await oeffnetObenTrotzWeiterKarte({browser, base, ready, monitor, report});
  await zurueckImSpiel({browser, base, ready, monitor, report});
  await wissenVertiefenNachLaden({browser, base, ready, monitor, report});
  await readyWartetAufSpielraum({browser, base, ready, monitor, report});
  await readyRuhigBeiSanftemRollen({browser, base, ready, monitor, report});
  await stufenwechselNachFertigerRunde({browser, base, ready, monitor, report});
  await passNeuBeiOffenemSpiel({browser, base, ready, monitor, report});
  for (const geraet of [{width: 390, height: 900, touch: true}, {width: 1280, height: 800, touch: false}]) await spielAusDialog({browser, base, ready, monitor, report}, geraet);
}

// Welt-Spiel-Runden mit der gemeinsamen Stufe (Teil B, Aufgabe 8, Schritt 8.1; Entscheidungsliste Teil B, Punkt 3).
const WELT = 'world:habitats';
const stufeImPass = stufe => ({[STUFE_SCHLUESSEL]: {stufe, seit: '2026-11-24'}});
async function weltSpielRunden({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 390, height: 900}, hasTouch: true, reducedMotion: 'reduce'});
  const save = createSave();
  save.progress.gameSessions = stufeImPass('experte');
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});
  const page = await context.newPage();
  monitor(page);
  const sitzung = async () => (await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress, SAVE_KEY)).gameSessions[WELT];
  const brett = page.locator('.world-game-room .game-board');
  const zeile = brett.locator('.stufen-wahl');
  try {
    await page.goto(base);
    await ready(page);
    await ladeanfragen(page)();
    await bereich(page, 'games').click();
    await page.locator(`[data-game-key="${WELT}"]`).click();
    await brett.getByText('AUFGABE 1 VON 8', {exact: true}).waitFor();
    await zeile.getByText('Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.', {exact: true}).waitFor();
    // Das Spiel öffnet oben, nicht mitten in der Spieleliste (Spieltest Welt-Spiele, G).
    await page.waitForFunction(() => { const oben = document.querySelector('.world-game-room')?.getBoundingClientRect().top; return oben !== undefined && oben >= 0 && oben <= 40; });
    const profi = await neueRunde(page, WELT, 8);
    assert.equal(profi.stufe, 'profi', 'Experte spielt in den Welt-Spielen Profi');
    assert.equal(profi.items.length, 8);

    await zeile.getByRole('button', {name: 'Zu schwer? Zurück zu Entdecker', exact: true}).click();
    await brett.getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    const entdecker = await neueRunde(page, WELT, 5, profi.items);
    assert.equal(entdecker.stufe, 'entdecker', 'ein Wechsel in der Runde startet gleich eine neue Runde');
    assert.equal(entdecker.items.length, 5);
    assert.deepEqual(entdecker.vorige, profi.items, 'die abgebrochene Runde ist gemerkt');
    assert.equal(entdecker.items.some(id => profi.items.includes(id)), false, 'und kommt nicht gleich wieder');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('stufen-aendern')), true, 'der Fokus bleibt auf „Ändern“');
    assert.equal(await zeile.locator('.stufen-hinweis').count(), 0);

    // Stufe an anderer Stelle ändern (wie im Pass oder auf einer Karte): Die angefangene Runde läuft mit ihrer Stufe zu Ende.
    await passUmschreiben(page, (s, eintrag) => { Object.assign(s.progress.gameSessions, eintrag); }, stufeImPass('profi'));
    await page.reload();
    await ready(page);
    await brett.getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    await zeile.getByText('Diese Runde spielst du noch als Entdecker. Ab der nächsten Runde spielst du Profi.', {exact: true}).waitFor();
    assert.deepEqual((await sitzung()).items, entdecker.items, 'Neuladen behält die Runde');

    await page.locator('.world-game-room').getByRole('button', {name: 'Neue Runde', exact: true}).click();
    await brett.getByText('AUFGABE 1 VON 8', {exact: true}).waitFor();
    const neu = await neueRunde(page, WELT, 8, entdecker.items);
    assert.equal(neu.stufe, 'profi', '„Neue Runde“ nimmt die Stufe aus dem Pass, eine geschaffte Profi-Runde wird gemerkt und übersteht „Neue Runde“ und Stufenwechsel');
    assert.deepEqual(neu.vorige, entdecker.items);
    assert.equal(await zeile.locator('.stufen-hinweis').count(), 0);

    // Eine Profi-Runde ganz durchspielen: Die höchste geschaffte Stufe wird gemerkt (E13) und übersteht „Neue Runde“.
    const pool = worldGameBank('habitats');
    for (let i = 0; i < neu.items.length; i++) {
      const q = pool.find(q => q.id === neu.items[i]);
      await brett.getByText(`AUFGABE ${i + 1} VON 8`, {exact: true}).waitFor();
      assert.equal(await brett.locator('.quiz-answer').count(), 4, 'Profi zeigt vier Antworten');
      await klickNachBild(brett.locator('.quiz-answer').filter({has: page.getByText(q.answers[q.correct], {exact: true})}));
      // Die richtige Antwort wird gesperrt; der Fokus geht zum nächsten Schritt statt auf <body> (Design-Prüfung Welt-Spiele, Wichtig 2).
      const weiter = i === neu.items.length - 1 ? 'Spielstempel sammeln' : 'Nächste Aufgabe';
      await page.waitForFunction(text => document.activeElement?.textContent?.trim() === text, weiter);
      await klickNachBild(brett.getByRole('button', {name: weiter, exact: true}));
    }
    await brett.getByText('Alle 8 Aufgaben sind gelöst. Dein Spielstempel bleibt in deinem Entdeckerpass.', {exact: true}).waitFor();
    await page.waitForFunction(() => document.activeElement?.tagName === 'H2' && document.activeElement.textContent === 'Eine ganze Runde gelöst!');
    assert.equal(await zeile.getByRole('button', {name: 'Zu schwer? Zurück zu Entdecker', exact: true}).count(), 0, 'kein „Zu schwer?“ nach einer geschafften Runde (Design-Prüfung Welt-Spiele, Muss 1)');
    const heute = new Date().toISOString().slice(0, 10);
    assert.deepEqual((await sitzung()).geschafft, {profi: heute}, 'die geschaffte Stufe steht im Spielstand');
    // Nach der fertigen Runde startet ein Stufenwechsel eine neue Runde, statt die Endseite stehen zu lassen (Spieltest
    // Fleisch-Paket 2, W1). Experte spielt hier Profi: Die gespielte Stufe bleibt gleich, die Runde ist trotzdem neu.
    const fertig = (await sitzung()).items;
    await zeile.getByRole('button', {name: 'Stufe ändern', exact: true}).tap();
    await zeile.getByRole('group', {name: 'Welche Stufe willst du spielen?', exact: true}).getByRole('button').filter({hasText: 'Experte'}).tap();
    await brett.getByText('AUFGABE 1 VON 8', {exact: true}).waitFor();
    await zeile.getByText('Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.', {exact: true}).waitFor();
    const nachWechsel = await neueRunde(page, WELT, 8, fertig);
    assert.equal(nachWechsel.roundDone, false, 'nach dem Wechsel ist die Endseite weg');
    assert.deepEqual(nachWechsel.vorige, fertig, 'die fertige Runde ist gemerkt');
    assert.deepEqual(nachWechsel.geschafft, {profi: heute}, 'ein Wechsel nach der Runde behält die geschaffte Stufe');
    await page.locator('.world-game-room').getByRole('button', {name: 'Neue Runde', exact: true}).click();
    await brett.getByText('AUFGABE 1 VON 8', {exact: true}).waitFor();
    assert.deepEqual((await sitzung()).geschafft, {profi: heute}, '„Neue Runde“ behält sie');
    await zeile.getByRole('button', {name: 'Zu schwer? Zurück zu Entdecker', exact: true}).click();
    await brett.getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    assert.deepEqual((await sitzung()).geschafft, {profi: heute}, 'ein Stufenwechsel behält sie');
    report.checks.push('Welt-Spiel-Runden: öffnet oben, Experte spielt Profi (8 Aufgaben), Wechsel in der Runde startet eine neue Runde mit Fokus auf „Ändern“, Wechsel an anderer Stelle lässt die Runde zu Ende laufen, „Neue Runde“ nimmt die Stufe aus dem Pass, Fokus nach richtiger Antwort und am Ende, kein „Zu schwer?“ auf dem Abschlussbild, nach der fertigen Runde startet ein Stufenwechsel eine neue Runde (W1)');
  } finally {
    await context.close();
  }
}

// Ein Spiel öffnet oben, auch mit weichem Scrollen und wenn über den Spielen noch „Weiter entdecken“ für ein anderes Spiel
// steht (Design-Prüfung PR 2, Befund 1): Die Karte verschwindet, sobald ein Spiel offen ist, nicht erst nach dem Speichern.
// Sonst rückte alles um ihre Höhe nach oben, während die Seite noch zum Spiel rollte, und der Titel lag über dem Bildrand.
async function oeffnetObenTrotzWeiterKarte({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 390, height: 780}, reducedMotion: 'no-preference'});
  // Zuletzt eine Wissenskarte: Dann steht „Weiter entdecken“ über den Spielen. Nach einem Spiel steht sie dort nicht mehr,
  // weil der Spielplatz sein „Fortsetzen“ selbst zeigt (Spieltest Fleisch-Paket 2, F6).
  const save = createSave();
  save.progress.lastActivity = {type: 'topic', id: 'animal-koala'};
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});
  const page = await context.newPage();
  monitor(page);
  try {
    await page.goto(base);
    await ready(page);
    await ladeanfragen(page)();
    await bereich(page, 'games').click();
    await page.locator('.continue-card').waitFor();
    const kachel = page.locator('[data-game-key="classic:detective"]');
    await kachel.scrollIntoViewIfNeeded();
    await kachel.click();
    await page.locator('.game-room .classic-learning .stufen-wahl').waitFor();
    // Warten, bis die Seite fertig gerollt ist (zehn Bilder ohne Bewegung).
    await page.waitForFunction(() => new Promise(fertig => { let y = scrollY, ruhig = 0; const bild = () => { if (scrollY === y) { if (++ruhig >= 10) return fertig(true); } else { y = scrollY; ruhig = 0; } requestAnimationFrame(bild); }; requestAnimationFrame(bild); }));
    assert.equal(await page.locator('.continue-card').count(), 0, 'im offenen Spiel keine Karte „Weiter entdecken“');
    const oben = await page.evaluate(() => Math.round(document.querySelector('.game-room h1').getBoundingClientRect().top));
    assert.ok(oben >= 0 && oben <= 40, `der Spieltitel steht oben im Bild (${oben} px)`);
    // Schon das Öffnen legt eine Runde an, das Spiel ist damit die letzte Aktivität. Nach „Alle Spiele“ bietet es darum der
    // Spielplatz selbst an, und die Karte „Weiter entdecken“ kommt nicht zurück (F6; Code-Prüfung „Zurück im Spiel“, Klein).
    await page.locator('.game-room').getByRole('button', {name: 'Alle Spiele', exact: true}).click();
    await page.waitForFunction(() => location.hash === '#games');
    await kachel.waitFor();
    const letzte = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress.lastActivity, SAVE_KEY);
    assert.deepEqual([letzte?.type, letzte?.id], ['game', 'detective'], 'das geöffnete Spiel ist die letzte Aktivität');
    assert.equal(await page.locator('.continue-card').count(), 0, 'nach „Alle Spiele“ keine Karte „Weiter entdecken“ über dem Spielplatz');
    report.checks.push('Spiel öffnet oben auch mit weichem Scrollen und Karte „Weiter entdecken“ (zu einer Wissenskarte) darüber; die Karte ist im offenen Spiel weg und kommt nach „Alle Spiele“ nicht zurück, weil der Spielplatz das Spiel selbst anbietet');
  } finally {
    await context.close();
  }
}

// Eigene Adresse fürs offene Spiel (Bauplan 2026-12-02, Teil 1; Spieltest Fleisch-Paket 2, W2): `#games/world/food`.
// Die Zurück-Geste im Spiel führt zum Spielplatz mit dem Fokus auf der Kachel, Vor öffnet das Spiel wieder, Neuladen zeigt
// dasselbe Spiel mit seinem Stand. „Alle Spiele“ und „Spielen“ in der Leiste gehen einen Schritt zurück, wenn das Spiel vom
// Spielplatz kam, sonst ersetzen sie die Adresse durch `#games`: So entsteht nie ein zusätzlicher Eintrag im Verlauf.
const ESSEN = 'world:food';
async function zurueckImSpiel({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 390, height: 900}, hasTouch: true, reducedMotion: 'reduce'});
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save: createSave()});
  const page = await context.newPage();
  monitor(page);
  const raum = page.locator('.world-game-room');
  const jederRaum = page.locator('.game-room');
  const kachel = page.locator(`[data-game-key="${ESSEN}"]`);
  const adresse = () => page.evaluate(() => location.hash);
  const verlauf = () => page.evaluate(() => history.length);
  const sitzung = async () => (await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress, SAVE_KEY)).gameSessions[ESSEN];
  const amSpielplatz = async nachricht => {
    await page.waitForFunction(() => location.hash === '#games');
    await kachel.waitFor();
    assert.equal(await jederRaum.count(), 0, nachricht + ': kein Spiel ist offen, auch keins aus einer anderen Gruppe');
    await fokusZurueck(kachel, nachricht + ': der Fokus steht auf der Kachel des Spiels');
  };
  try {
    await page.goto(base);
    await ready(page);
    await ladeanfragen(page)();
    await bereich(page, 'games').click();
    await kachel.waitFor();
    const start = await verlauf();
    await kachel.click();
    await raum.getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    assert.equal(await adresse(), '#games/world/food', 'das offene Spiel hat seine eigene Adresse');
    assert.equal(await verlauf(), start + 1, 'und einen eigenen Eintrag im Verlauf');

    // Eine Aufgabe lösen, damit es einen Stand gibt.
    const runde = (await neueRunde(page, ESSEN, 5)).items;
    const frage = worldGameBank('food').find(q => q.id === runde[0]);
    await klickNachBild(raum.locator('.quiz-answer').filter({has: page.getByText(frage.answers[frage.correct], {exact: true})}));
    await klickNachBild(raum.getByRole('button', {name: 'Nächste Aufgabe', exact: true}));
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    await page.waitForFunction(({key, spiel}) => JSON.parse(localStorage.getItem(key)).progress.gameSessions[spiel]?.index === 1, {key: SAVE_KEY, spiel: ESSEN});

    await page.reload();
    await ready(page);
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    assert.equal(await adresse(), '#games/world/food', 'Neuladen bleibt im Spiel');
    assert.deepEqual((await sitzung()).items, runde, 'mit derselben Runde');

    await ladeanfragen(page)();
    await page.goBack();
    await amSpielplatz('Zurück');
    await ladeanfragen(page)();
    await page.goForward();
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    assert.equal(await adresse(), '#games/world/food', 'Vor öffnet das Spiel wieder mit seinem Stand');

    // „Spielen“ gleich nach dem Neuladen, mit Absicht ohne Warten: Das Spiel lädt dann oft gerade fertig und startet aus seinem
    // Stand, während der Schritt zurück unterwegs ist. Früher blieb es so auf `#games` offen (Fund beim Bauen, Bauplan
    // 2026-12-02, Teil 1; Ursache: Reihenfolge der Effekte in earth-explorer.tsx). Darum `bedienbar` statt `ready`, das auf einer
    // Spiel-Adresse wartet, bis der Spielraum steht. Bei 390 px liegt die Leiste unten fest, der Klick verpufft nicht (Probe).
    await page.reload();
    await bedienbar(page);
    await bereich(page, 'games').click();
    await amSpielplatz('„Spielen“ in der Leiste gleich nach dem Neuladen');
    assert.equal(await verlauf(), start + 1, '„Spielen“ geht einen Schritt zurück, statt einen Eintrag anzulegen');

    await kachel.click();
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    await raum.getByRole('button', {name: 'Alle Spiele', exact: true}).click();
    await amSpielplatz('„Alle Spiele“');
    assert.equal(await verlauf(), start + 1, '„Alle Spiele“ geht einen Schritt zurück, statt einen Eintrag anzulegen');

    // Von außen (hier „Weiter entdecken“ auf der Startseite): „Alle Spiele“ ersetzt die Adresse, Zurück führt zur Startseite.
    await ladeanfragen(page)();
    await page.locator('.kern-marke').click();
    await page.locator('.continue-card').waitFor();
    await page.getByRole('button', {name: 'Fortsetzen', exact: true}).click();
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    assert.equal(await adresse(), '#games/world/food');
    const vonAussen = await verlauf();
    await raum.getByRole('button', {name: 'Alle Spiele', exact: true}).click();
    await amSpielplatz('„Alle Spiele“ nach einem Weg von außen');
    assert.equal(await verlauf(), vonAussen, 'die Adresse des Spiels wird ersetzt');
    await ladeanfragen(page)();
    await page.goBack();
    await page.waitForFunction(() => location.hash === '#home');

    // Unbekannte oder kaputte Spiel-Adressen werden durch `#games` ersetzt, das Quiz behält `#quiz`.
    for (const kaputt of ['#games/world/gibtsnicht', '#games/classic/quiz']) {
      await page.evaluate(ziel => history.replaceState(null, '', ziel), kaputt);
      await page.reload();
      await ready(page);
      await page.waitForFunction(() => location.hash === '#games');
      await kachel.waitFor();
      assert.equal(await raum.count(), 0, kaputt);
    }

    // Zwei Spielgruppen nacheinander (Code-Prüfung „Zurück im Spiel“, W1): Ein Welt-Spiel ist offen, man geht zu „Welten“ und
    // öffnet von dort ein Extra-Spiel (Adresse wie aus Suche oder „Dazu passt“). Das Welt-Spiel wird dabei zugemacht, ohne die
    // neue Adresse zu verlassen, und „Alle Spiele“ zeigt danach den Spielplatz ohne ein offenes Spiel darunter.
    const flaggen = page.locator('.game-room', {has: page.getByRole('heading', {name: 'Flaggen-Forscher', exact: true})});
    await kachel.click();
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    await ladeanfragen(page)();
    await bereich(page, 'world').click();
    await page.waitForFunction(() => location.hash.startsWith('#world'));
    await ladeanfragen(page)();
    await page.evaluate(() => { location.hash = '#games/extra/flags'; });
    await flaggen.waitFor();
    await page.evaluate(() => new Promise(fertig => requestAnimationFrame(() => requestAnimationFrame(fertig))));
    assert.equal(await adresse(), '#games/extra/flags', 'das Zumachen des Welt-Spiels verlässt die neue Adresse nicht');
    assert.equal(await raum.count(), 0, 'das Welt-Spiel ist zu');
    await flaggen.getByRole('button', {name: 'Alle Spiele', exact: true}).click();
    await page.waitForFunction(() => location.hash === '#games');
    await kachel.waitFor();
    assert.equal(await jederRaum.count(), 0, '„Alle Spiele“ nach zwei Spielgruppen: kein Spiel unter dem Spielplatz');
    // Zweimal zurück öffnet das Welt-Spiel wieder mit seinem Stand, ohne das Extra-Spiel.
    await ladeanfragen(page)();
    await page.goBack();
    await page.waitForFunction(() => location.hash.startsWith('#world'));
    await ladeanfragen(page)();
    await page.goBack();
    await raum.getByText('AUFGABE 2 VON 5', {exact: true}).waitFor();
    assert.equal(await adresse(), '#games/world/food');
    assert.equal(await flaggen.count(), 0, 'das Extra-Spiel ist nicht mehr offen');
    report.checks.push('Zurück im Spiel: eigene Adresse #games/world/food, Neuladen zeigt dasselbe Spiel mit Stand, Zurück führt zum Spielplatz mit Fokus auf der Kachel, Vor öffnet das Spiel wieder, „Spielen“ und „Alle Spiele“ ohne zusätzlichen Verlaufseintrag, von außen ersetzt, kaputte Adressen landen auf #games, nach zwei Spielgruppen bleibt kein Spiel unter dem Spielplatz offen');
  } finally {
    await context.close();
  }
}

// Läuft in der Seite vor ihren eigenen Skripten: Jedes Bild (requestAnimationFrame) wartet, bis der Spielraum steht, höchstens
// 3 s. So kommt alles, was die Seite nach dem Laden für das nächste Bild anmeldet, sicher erst nach dem Rollen des Spielraums
// (useLayoutEffect in app/game-shell.tsx), wie auf einem langsamen Gerät. Ungebremst kam die Wiederherstellung der alten
// Rollstelle meist vorher, und der Fehler zeigte sich nur im Stresslauf (Verlauf der Ideen-Sammlung, „Spieltitel nach dem Neuladen“, 08.12.2026).
// Eigene Nummern sind negativ, damit Abbrechen sie nicht mit denen des Browsers verwechselt.
function bilderBisZumSpielraum() {
  const raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window);
  const wartend = new Map(), unterwegs = new Map();
  let naechste = 0, frei = false;
  window.requestAnimationFrame = rueckruf => {
    if (frei) return raf(rueckruf);
    wartend.set(--naechste, rueckruf);
    return naechste;
  };
  window.cancelAnimationFrame = id => {
    if (id >= 0) return caf(id);
    wartend.delete(id);
    if (unterwegs.has(id)) caf(unterwegs.get(id));
    unterwegs.delete(id);
  };
  const freigeben = grund => {
    if (frei) return;
    frei = true;
    window.__spielraumFreigabe = grund;
    beobachter.disconnect();
    clearTimeout(notfall);
    for (const [id, rueckruf] of wartend) unterwegs.set(id, raf(zeit => { unterwegs.delete(id); rueckruf(zeit); }));
    wartend.clear();
  };
  const beobachter = new MutationObserver(() => { if (document.querySelector('.game-room')) freigeben('Spielraum'); });
  beobachter.observe(document, {childList: true, subtree: true});
  const notfall = setTimeout(() => freigeben('Frist'), 3000);
}

// `ready` wartet auf einer Spiel-Adresse, bis der Spielraum steht (tests/browser/harness.mjs). Später Fund in PR #144: Bei 1440 px
// rollt die Kopfleiste weg, wenn das Spiel nach dem Neuladen einhängt; ein Klick auf „Spielen“ in diesem Augenblick verpuffte, und
// das Spiel blieb offen (`habitat-answer-semantics`, WebKit). Hier hält der Test die Datei des Weltspiels fest: Solange darf `ready`
// nicht fertig sein, danach kommt „Spielen“ an. Der Test öffnet die Spiel-Adresse direkt in einem frischen Kontext, nicht per
// Neuladen: WebKit holt die Datei beim Neuladen aus seinem Speicher, und page.route sieht sie dort nicht (Probe, 08.12.2026). Ohne
// Service Worker aus demselben Grund. Den Weg über das Neuladen decken `habitat-answer-semantics` und `animal-game-saves`.
async function readyWartetAufSpielraum({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 1440, height: 950}, reducedMotion: 'reduce', serviceWorkers: 'block'});
  const page = await context.newPage();
  monitor(page);
  let freigeben = () => {};
  try {
    let festgehalten = 0;
    let meldeAnfrage = () => {};
    const frei = new Promise(weiter => { freigeben = weiter; });
    const angefragt = new Promise(weiter => { meldeAnfrage = weiter; });
    await page.route(/\/world-games-[^/]*\.js$/, async route => { festgehalten++; meldeAnfrage(); await frei; await route.continue(); });
    // Nur bis `domcontentloaded`: Fragt WebKit die festgehaltene Datei vor `load` an, kommt `load` erst nach der Freigabe, und
    // `goto` hinge 30 s (Schluss-Nachprüfung 2 zu PR #144, V1: 5 von 48 Läufen rot unter Last, mit `domcontentloaded` 48 von 48 grün).
    await page.goto(base + '#games/world/habitats', {waitUntil: 'domcontentloaded'});
    let fertig = false;
    const bereit = ready(page).then(() => { fertig = true; });
    bereit.catch(() => {}); // Scheitert der Test vorher, endet `ready` mit dem Kontext; den Fehler meldet dann die Prüfung oben.
    await bedienbar(page);
    // Die Seite fragt die Datei erst an, wenn sie das Spiel einhängt; das kann bis zu 0,7 s vor und unter Last auch nach `bedienbar`
    // kommen (Probe in WebKit, 08.12.2026: −730 bis +96 ms). Darum auf die Anfrage warten, dann `ready` noch 500 ms Zeit lassen,
    // fälschlich fertig zu werden.
    await Promise.race([angefragt, page.waitForTimeout(26000).then(() => { throw new Error('Die Seite fragt die Datei des Weltspiels nach 26 s nicht an.'); })]);
    await page.waitForTimeout(500);
    assert.equal(festgehalten, 1, 'der Test hält die Datei des Weltspiels fest');
    assert.equal(fertig, false, 'ready wartet, solange das Spiel nachlädt');
    freigeben();
    await bereit;
    assert.ok(await page.locator('.world-game-room').isVisible(), 'nach ready steht der Spielraum');
    await bereich(page, 'games').click();
    await page.locator('[data-game-key="' + WELT + '"]').waitFor();
    assert.equal(await page.evaluate(() => location.hash), '#games');
    report.checks.push('ready auf einer Spiel-Adresse (1440 px): wartet, bis das nachgeladene Spiel steht; danach kommt „Spielen“ in der Kopfleiste an');
  } finally {
    freigeben();
    await context.close();
  }
}

// Nach `ready` rollt die Seite auf einer Spiel-Adresse nicht mehr, auch bei sanftem Rollen (ohne `reduce`, `scroll-behavior: smooth`
// in app/globals.css). Mit nur zwei ruhigen Bildern war `ready` in Firefox zu früh fertig: Firefox zeigt mitten im Rollen oft zwei
// gleiche Bilder (Technik-Prüfung zum zweiten späten Fund in PR #144, D1). Der Weg ist ein Direktlink in einem frischen Kontext: Die
// Seite steht oben, und der Spielraum rollt seinen Titel ins Bild. Mit der alten Fassung war `ready` so 5 von 5 Mal zu früh fertig
// (Probe Firefox, 08.12.2026). Neuladen nach dem Öffnen über die Kachel taugt hier nicht: Der Runner wartet vor dem Neuladen, bis
// die Seite ruht (scripts/seitenwechsel.mjs), danach steht das Spiel schon an seiner Stelle und nichts rollt mehr (Gegenprobe:
// 3 von 3 Läufen grün trotz alter Fassung). Die Bedingung selbst prüft tests/browser-warten.test.mjs mit einer gemessenen Rollspur.
async function readyRuhigBeiSanftemRollen({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 1440, height: 950}, reducedMotion: 'no-preference'});
  const page = await context.newPage();
  monitor(page);
  try {
    await page.goto(base + '#games/world/habitats');
    await ready(page);
    const gleich = await page.evaluate(() => scrollY);
    // Erst belegen, dass gerollt wurde: Rollt der Spielraum seinen Titel einmal nicht mehr ins Bild (BACKLOG „Rollwege im Spiel
    // aufräumen“, Punkt 4), prüfte der Schritt sonst still nichts mehr (Code-Prüfung der Korrekturen, PR #144, K1). Dann einen Weg wählen,
    // auf dem die Seite noch rollt.
    assert.ok(gleich > 0, `der Spielraum hat seinen Titel ins Bild gerollt (scrollY ${gleich}); sonst prüft der Schritt nichts`);
    await page.waitForTimeout(1000);
    assert.equal(await page.evaluate(() => scrollY), gleich, 'nach ready rollt die Seite nicht mehr');
    report.checks.push('ready mit Direktlink auf ein Spiel bei sanftem Rollen (1440 px): danach rollt die Seite nicht mehr');
  } finally {
    await context.close();
  }
}

// „Wissen vertiefen“ und Neuladen in allen drei Engines (vorher nur in playground, Satz full, nur Chromium).
// Ziel vorhanden (Code-Prüfung „Zurück im Spiel“, W2): Karte → Neuladen → Zurück bringt den Fokus auf den Knopf im Spiel,
// auch wenn das Spiel erst nachlädt. Ziel fehlt (Schlussprüfung „Zurück im Spiel“, B1): Nach „Nächste Aufgabe“ gibt es den Knopf
// nicht mehr, der Eintrag merkt ihn aber noch. Nach dem Neuladen rollte die Seite rund 2 s später auf die alte Rollstelle, der
// Spieltitel lag über dem Bildrand. Gewartet wird darum mit Absicht länger als die Grenze der Warte-Hilfe (app/hash-route.ts).
// Beim letzten Neuladen hält `bilderBisZumSpielraum` die Bilder an, bis der Spielraum steht (unten).
// 1280 × 600, weil der Sprung dort in allen drei Engines zu sehen war.
async function wissenVertiefenNachLaden({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 1280, height: 600}, reducedMotion: 'reduce'});
  const save = createSave();
  save.progress.gameSessions = stufeImPass('entdecker');
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});
  const page = await context.newPage();
  monitor(page);
  const raum = page.locator('.game-room .classic-learning');
  const runde = async () => (await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress, SAVE_KEY)).gameSessions.habitats?.learningRound;
  const stillstand = () => page.evaluate(() => new Promise(fertig => { let y = scrollY, ruhig = 0; const bild = () => { if (scrollY === y) { if (++ruhig >= 10) return fertig(true); } else { y = scrollY; ruhig = 0; } requestAnimationFrame(bild); }; requestAnimationFrame(bild); }));
  try {
    await page.goto(base);
    await ready(page);
    await ladeanfragen(page)();
    await bereich(page, 'games').click();
    await page.locator('[data-game-key="classic:habitats"]').click();
    await page.waitForFunction(key => JSON.parse(localStorage.getItem(key)).progress.gameSessions.habitats?.learningRound?.ids?.length, SAVE_KEY);
    const r = await runde(), anzahl = r.ids.length;
    const erste = CLASSIC_QUESTIONS.find(q => q.id === r.ids[0]);
    await raum.getByText(`AUFGABE 1 VON ${anzahl}`, {exact: true}).waitFor();
    await klickNachBild(raum.locator('.quiz-answer').filter({has: page.getByText(erste.correct, {exact: true})}));
    await fokusNachAntwort(page, raum);
    await tasteAuf(raum.getByRole('button', {name: /Wissen vertiefen:/}));
    await page.locator('.wissenskarte').waitFor();
    await page.reload();
    await ready(page);
    await page.locator('.wissenskarte').waitFor();
    await ladeanfragen(page)();
    await page.goBack();
    await raum.getByRole('heading', {name: erste.prompt, exact: true}).waitFor();
    await page.waitForFunction(id => document.activeElement?.dataset.routeFocus === 'game-knowledge-' + id, erste.id, {timeout: 5000});
    // Neuladen noch vor „Nächste Aufgabe“: Nach dem Laden in ein Spiel stellt nur noch scheduleRouteRestoreNachLaden die gemerkte Stelle her (Code-Prüfung V1).
    await page.reload();
    await ready(page);
    await raum.getByRole('heading', {name: erste.prompt, exact: true}).waitFor();
    await page.waitForFunction(id => document.activeElement?.dataset.routeFocus === 'game-knowledge-' + id, erste.id, {timeout: 5000});
    const knopf = await raum.getByRole('button', {name: /Wissen vertiefen:/}).boundingBox();
    assert.ok(knopf && knopf.y >= 0 && knopf.y + knopf.height <= 600, `nach dem Neuladen steht „Wissen vertiefen“ im Bild (${JSON.stringify(knopf)})`);

    await klickNachBild(raum.getByRole('button', {name: 'Nächste Aufgabe', exact: true}));
    await raum.getByText(`AUFGABE 2 VON ${anzahl}`, {exact: true}).waitFor();
    await page.waitForFunction(key => JSON.parse(localStorage.getItem(key)).progress.gameSessions.habitats?.learningRound?.index === 1, SAVE_KEY);
    assert.equal(await page.evaluate(() => history.state?.wunderFocus), 'game-knowledge-' + erste.id, 'der Eintrag merkt noch den Knopf der ersten Aufgabe');
    await context.addInitScript(bilderBisZumSpielraum);
    await page.reload();
    await ready(page);
    await raum.getByText(`AUFGABE 2 VON ${anzahl}`, {exact: true}).waitFor();
    await stillstand();
    const vorher = await page.evaluate(() => scrollY);
    await page.waitForTimeout(NACHLADEN_HOECHSTENS_MS + 700);
    const nachher = await page.evaluate(() => ({y: scrollY, titel: document.querySelector('.game-room h1').getBoundingClientRect().top, hoehe: innerHeight, freigabe: window.__spielraumFreigabe}));
    // Gab die Halte-Hilfe erst nach ihrer Frist frei, lief der Schritt wie ungebremst: grün, aber ohne Aussage (Schlussprüfung S1).
    // Der Hinweis steht darum auch im Prüfbericht, nicht nur in der Konsole (Code-Prüfung der Korrekturen, PR #144, K4).
    const ungebremst = nachher.freigabe === 'Spielraum' ? '' : ` (Halte-Hilfe frei durch ${nachher.freigabe}, der letzte Schritt lief wie ungebremst)`;
    if (ungebremst) console.log(`Hinweis spiel-auswahl:${ungebremst}`);
    assert.equal(nachher.y, vorher, 'nach dem Neuladen rollt die Seite nicht mehr von selbst, wenn der gemerkte Knopf fehlt');
    assert.ok(nachher.titel >= 0 && nachher.titel < nachher.hoehe, `der Spieltitel bleibt im Bild (${Math.round(nachher.titel)} px)`);
    report.checks.push(`„Wissen vertiefen“ und Neuladen: Karte → Neuladen → Zurück bringt den Fokus auf den Knopf im Spiel (W2); fehlt der Knopf nach „Nächste Aufgabe“ und Neuladen, rollt die Seite nicht mehr von selbst (B1${ungebremst}); Neuladen vor „Nächste Aufgabe“ bringt den Fokus auf den Knopf (Code-Prüfung V1)`);
  } finally {
    await context.close();
  }
}

// Stufenwechsel nach fertiger Runde in „Wer lebt wo?“ (classic-reason-game.tsx) und „Kreuz und quer“ (knowledge-challenge-game.tsx);
// die Welt-Spiele prüft weltSpielRunden (Spieltest Fleisch-Paket 2, W1; Schlussprüfung „Zurück im Spiel“, B2: dieselbe Bedingung
// in drei Dateien, geprüft war nur eine). Die Runde ist als Profi fertig, im Pass steht inzwischen Entdecker. Wählt das Kind im
// Spiel wieder Profi, bleibt die gespielte Stufe gleich; trotzdem kommt eine neue Runde statt der Endseite.
// Eine fertige Runde braucht eine gültige letzte Antwort, sonst verwerfen die Lade-Funktionen sie.
async function stufenwechselNachFertigerRunde({browser, base, ready, monitor, report}) {
  const klassik = neueKlassikRunde('habitats', 'profi');
  Object.assign(klassik, {index: klassik.ids.length - 1, answer: CLASSIC_QUESTIONS.find(q => q.id === klassik.ids.at(-1)).correct, done: true});
  const kreuz = kreuzUndQuerRunde('profi');
  const letzte = challengeQuestionForOrder(kreuz.ids.at(-1), kreuz.orders[kreuz.ids.at(-1)]);
  Object.assign(kreuz, {index: kreuz.ids.length - 1, answer: letzte.answers[letzte.correct], done: true});
  const save = createSave();
  save.progress.gameSessions = {...stufeImPass('entdecker'), habitats: {learningRound: klassik}, [SPIEL]: {challenge: kreuz}};
  const faelle = [
    {name: 'Wer lebt wo?', kachel: 'classic:habitats', brett: '.game-room .classic-learning', ende: 'Zusammenhänge entdeckt!', alt: klassik.ids, neu: s => s.habitats.learningRound, vorige: s => s.habitats.vorige},
    {name: 'Kreuz und quer', kachel: SPIEL, brett: '.game-room .knowledge-challenge', ende: 'Sechs Aufgaben gelöst!', alt: kreuz.ids, neu: s => s[SPIEL].challenge, vorige: s => s[SPIEL].vorige},
  ];
  // Je Fall ein eigener Pass: Der Wechsel im ersten Spiel stellt die Stufe im Pass auf Profi, dann wäre im zweiten nichts mehr zu wechseln.
  for (const fall of faelle) {
    const context = await browser.newContext({viewport: {width: 390, height: 900}, reducedMotion: 'reduce'});
    await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});
    const page = await context.newPage();
    monitor(page);
    try {
      const brett = page.locator(fall.brett), zeile = brett.locator('.stufen-wahl');
      await page.goto(base);
      await ready(page);
      await ladeanfragen(page)();
      await bereich(page, 'games').click();
      await page.locator(`[data-game-key="${fall.kachel}"]`).click();
      await brett.getByRole('heading', {name: fall.ende, exact: true}).waitFor();
      await zeile.getByRole('button', {name: 'Stufe ändern', exact: true}).click();
      await zeile.getByRole('group', {name: 'Welche Stufe willst du spielen?', exact: true}).getByRole('button').filter({hasText: 'Profi'}).click();
      await brett.getByText(`AUFGABE 1 VON ${fall.alt.length}`, {exact: true}).waitFor();
      const s = (await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress, SAVE_KEY)).gameSessions;
      assert.equal(fall.neu(s).done, false, fall.name + ': nach dem Wechsel ist die Endseite weg');
      assert.equal(fall.neu(s).stufe, 'profi', fall.name + ': die neue Runde spielt Profi');
      assert.notDeepEqual(fall.neu(s).ids, fall.alt, fall.name + ': die Runde ist neu');
      assert.deepEqual(fall.vorige(s), fall.alt, fall.name + ': die fertige Runde ist gemerkt');
    } finally {
      await context.close();
    }
  }
  report.checks.push('Stufenwechsel nach fertiger Runde in „Wer lebt wo?“ und „Kreuz und quer“: Profi-Runde fertig, Pass auf Entdecker, wieder Profi gewählt → neue Runde statt Endseite, die fertige Runde ist gemerkt (B2)');
}

// „Pass neu beginnen“ bei offenem Spiel (Schlussprüfung „Zurück im Spiel“, BACKLOG-Fund): Das Spiel geht zu, die Adresse zeigt den
// Spielplatz, auf demselben Weg wie „Alle Spiele“. Kam das Spiel vom Spielplatz, führt Zurück danach dorthin, wo man vor dem
// Spielplatz war. Früher ersetzte der Pass nur die Adresse, dann lag `#games` zweimal im Verlauf, und Zurück änderte nichts.
// Ein geladener Pass nimmt denselben Zweig (hydratedRevision in earth-explorer.tsx).
async function passNeuBeiOffenemSpiel({browser, base, ready, monitor, report}) {
  const context = await browser.newContext({viewport: {width: 390, height: 900}, hasTouch: true, reducedMotion: 'reduce'});
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save: createSave()});
  const page = await context.newPage();
  monitor(page);
  const adresse = () => page.evaluate(() => location.hash);
  const kachel = page.locator(`[data-game-key="${ESSEN}"]`);
  const passNeu = async () => {
    await page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}).click();
    await page.getByRole('button', {name: 'Pass neu beginnen', exact: true}).click();
    await page.getByRole('button', {name: 'Pass zurücksetzen', exact: true}).click();
    await page.getByRole('alertdialog').waitFor({state: 'hidden'});
    await page.waitForFunction(() => location.hash === '#games');
    // Danach wird die Kachel geklickt: erst warten, bis der Pass seinen Knopf zurück ins Bild gerollt hat (Nachprüfung 2, T1).
    await passSchliessen(page);
    await kachel.waitFor();
    assert.equal(await page.locator('.game-room').count(), 0, 'nach dem neuen Pass ist kein Spiel mehr offen');
  };
  try {
    await page.goto(base);
    await ready(page);
    const startseite = await adresse();
    await ladeanfragen(page)();
    await bereich(page, 'games').click();
    await kachel.click();
    await page.locator('.world-game-room').getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    await passNeu();
    await ladeanfragen(page)();
    await page.goBack();
    // Kurz warten, dann vergleichen: So nennt ein Fehler die Adresse, auf der Zurück stehen blieb.
    await page.waitForFunction(ziel => location.hash === ziel, startseite, {timeout: 5000}).catch(() => {});
    assert.equal(await adresse(), startseite, 'Spiel vom Spielplatz: Zurück nach dem neuen Pass führt vor den Spielplatz, kein zweites #games');

    // Spiel über die Adresse geöffnet (wie über die Suche oder eine Karte): Die Adresse wird ersetzt.
    await page.evaluate(() => { location.hash = 'games/world/food'; });
    await page.locator('.world-game-room').getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    await passNeu();

    // Eine Pass-Datei laden nimmt denselben Weg (`hydratedRevision` in earth-explorer.tsx); bisher nur von Hand gemessen
    // (Nachprüfung „Zurück im Spiel“). Das Spiel kommt vom Spielplatz, Zurück führt danach vor den Spielplatz.
    await ladeanfragen(page)();
    await kachel.click();
    await page.locator('.world-game-room').getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    await page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}).click();
    await page.locator('input[type=file]').setInputFiles({name: 'ausgedachter-pass.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(createSave()))});
    await page.getByRole('alertdialog').waitFor();
    await page.getByRole('button', {name: 'Pass wiederherstellen', exact: true}).click();
    await page.locator('.passport-dialog').waitFor({state: 'hidden'});
    await page.waitForFunction(() => location.hash === '#games');
    await kachel.waitFor();
    assert.equal(await page.locator('.game-room').count(), 0, 'nach dem geladenen Pass ist kein Spiel mehr offen');
    await ladeanfragen(page)();
    await page.goBack();
    await page.waitForFunction(ziel => location.hash === ziel, startseite, {timeout: 5000}).catch(() => {});
    assert.equal(await adresse(), startseite, 'Pass geladen: Zurück führt vor den Spielplatz, kein zweites #games');

    // Zwei Tabs: Im zweiten ist ein Spiel offen, im ersten beginnt man einen neuen Pass. Der zweite Tab erfährt es über den
    // gemeinsamen Speicher und schließt das Spiel wie „Alle Spiele“ (Nachprüfung „Zurück im Spiel“, Frage).
    const zweiter = await context.newPage();
    monitor(zweiter);
    await zweiter.goto(base);
    await ready(zweiter);
    await ladeanfragen(zweiter)();
    await bereich(zweiter, 'games').click();
    await zweiter.locator(`[data-game-key="${ESSEN}"]`).click();
    await zweiter.locator('.world-game-room').getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    await page.bringToFront();
    await bereich(page, 'games').click();
    await passNeu();
    await zweiter.waitForFunction(() => location.hash === '#games');
    await zweiter.locator(`[data-game-key="${ESSEN}"]`).waitFor();
    assert.equal(await zweiter.locator('.game-room').count(), 0, 'zweiter Tab: nach dem neuen Pass ist das Spiel zu');
    // Auch dort ist das ein Schritt zurück, kein zweites `#games` (mit dem alten replaceHash bliebe Zurück auf `#games` stehen;
    // ohne diesen Schritt war der Fall auch auf altem Code grün, Nachprüfung 2).
    await zweiter.bringToFront();
    await ladeanfragen(zweiter)();
    await zweiter.goBack();
    await zweiter.waitForFunction(ziel => location.hash === ziel, startseite, {timeout: 5000}).catch(() => {});
    assert.equal(await zweiter.evaluate(() => location.hash), startseite, 'zweiter Tab: Zurück führt vor den Spielplatz, kein zweites #games');
    report.checks.push('„Pass neu beginnen“ und Pass-Datei laden bei offenem Spiel: Spiel zu, Adresse #games; kam das Spiel vom Spielplatz, führt Zurück vor den Spielplatz statt auf ein zweites #games; über die Adresse geöffnet wird #games ersetzt; ein zweiter Tab schließt sein Spiel ebenso, und Zurück führt dort vor den Spielplatz');
  } finally {
    await context.close();
  }
}

// Ein Spiel aus einem Dialog öffnen (Suche, Pass „Mission beginnen“, Pass „Fortsetzen“): Der Dialog geht zu, das Spiel auf, und
// der Fokus steht im Lernbereich, nicht auf <body>. Einen Takt nach dem Wechsel liegt der Fokus noch im schließenden Dialog,
// danach fällt er ins Leere (Nachprüfung „Zurück im Spiel“, F1). Bis dahin sah das nur `journeys` (Satz `full`, nur Chromium).
// Am Handy wird getippt, am Rechner mit der Tastatur gewählt.
async function spielAusDialog({browser, base, ready, monitor, report}, {width, height, touch}) {
  const context = await browser.newContext({viewport: {width, height}, hasTouch: touch, reducedMotion: 'reduce'});
  await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save: createSave()});
  const page = await context.newPage();
  monitor(page);
  const waehle = async knopf => { if (touch) await knopf.tap(); else await tasteAuf(knopf); };
  const pass = page.locator('.passport-dialog');
  const passAuf = async () => {
    await waehle(page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}));
    await pass.waitFor();
    await pass.evaluate(e => Promise.all(e.getAnimations().map(a => a.finished.catch(() => {}))));
  };
  const nachStart = async () => {
    await waehle(page.getByRole('link', {name: 'WunderKompass – Startseite', exact: true}));
    await page.locator('.discovery-hero').waitFor();
    await ladeanfragen(page)();
  };
  const fokusImLernbereich = async (weg, adresse) => {
    await page.locator('[role="dialog"]').waitFor({state: 'detached'});
    await page.waitForFunction(ziel => location.hash === ziel, adresse);
    // Erst nach einer Weile messen: Der Fokus fiel nicht sofort, sondern erst, als der Dialog fertig zu war.
    await page.waitForTimeout(400);
    const lage = await page.evaluate(() => ({
      imLernbereich: !!document.getElementById('learning-main')?.contains(document.activeElement),
      fokus: document.activeElement === document.body ? 'BODY' : document.activeElement?.outerHTML.slice(0, 90),
    }));
    assert.ok(lage.imLernbereich, `${weg} (${width} px): der Fokus steht im Lernbereich, nicht auf ${lage.fokus}`);
  };
  try {
    await page.goto(base);
    await ready(page);
    await ladeanfragen(page)();

    const suche = await inSucheTippen(page, 'Kreuz und quer');
    const treffer = suche.getByRole('option').filter({has: page.getByText('Kreuz und quer', {exact: true})}).first();
    if (touch) await treffer.tap();
    else {
      // In der Suche bleibt der Fokus im Eingabefeld: Die Pfeiltasten wählen den Treffer, Enter öffnet ihn. `focus()` auf einem
      // Treffer täte nichts, Enter öffnete dann den ersten (Nachprüfung 2, Frage).
      const lage = await treffer.evaluate(el => {
        const alle = [...el.closest('[cmdk-list]').querySelectorAll('[cmdk-item]')];
        return {ziel: alle.indexOf(el), gewaehlt: alle.findIndex(o => o.getAttribute('aria-selected') === 'true')};
      });
      for (let i = lage.gewaehlt; i < lage.ziel; i++) await page.keyboard.press('ArrowDown');
      await page.waitForFunction(el => el.getAttribute('aria-selected') === 'true', await treffer.elementHandle(), {timeout: 5000});
      await page.keyboard.press('Enter');
    }
    await page.locator('.knowledge-challenge').waitFor();
    await fokusImLernbereich('Suche → „Kreuz und quer“', '#games/world/knowledge-challenge');

    await nachStart();
    await passAuf();
    const missionen = pass.locator('.world-progress>details').first();
    if (!await missionen.evaluate(e => e.open)) await waehle(missionen.locator(':scope>summary'));
    await waehle(pass.locator('.world-missions article').nth(1).getByRole('button', {name: 'Mission beginnen', exact: true}));
    await page.getByRole('heading', {name: 'Sortiere die Zeit', exact: true}).waitFor();
    await fokusImLernbereich('Pass → „Mission beginnen“', '#games/world/chronology');

    // „Fortsetzen“ im Pass: Eine Antwort in „Wer frisst was?“ macht das Spiel zur letzten Aktivität.
    await nachStart();
    await bereich(page, 'games').click();
    await page.locator(`[data-game-key="${ESSEN}"]`).click();
    const raum = page.locator('.world-game-room');
    await raum.getByText('AUFGABE 1 VON 5', {exact: true}).waitFor();
    const runde = (await neueRunde(page, ESSEN, 5)).items;
    const frage = worldGameBank('food').find(q => q.id === runde[0]);
    await klickNachBild(raum.locator('.quiz-answer').filter({has: page.getByText(frage.answers[frage.correct], {exact: true})}));
    await page.waitForFunction(key => JSON.parse(localStorage.getItem(key)).progress.lastActivity?.type === 'game', SAVE_KEY);
    await fokusNachAntwort(page, raum);
    await nachStart();
    await passAuf();
    await waehle(pass.locator('.pass-resume').getByRole('button', {name: 'Fortsetzen', exact: true}));
    await raum.waitFor();
    await fokusImLernbereich('Pass → „Fortsetzen“', '#games/world/food');
    report.checks.push(`Spiel aus einem Dialog geöffnet (${width} px, ${touch ? 'Tippen' : 'Tastatur'}): Suche, Pass „Mission beginnen“ und Pass „Fortsetzen“ führen auf die Spiel-Adresse, der Fokus steht im Lernbereich`);
  } finally {
    await context.close();
  }
}
