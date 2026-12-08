import assert from 'node:assert/strict';
import {createSave, SAVE_KEY} from '../../app/progress-storage.ts';
import {bereichOeffnen, klickNachBild, ladeanfragen, tasteAuf} from './harness.mjs';
await import('../../scripts/test-runtime.mjs');
const {worldGameBank} = await import('../../app/world-game-bank.ts');
const {CHALLENGE_BANK} = await import('../../app/knowledge-challenge.ts');
const {CLASSIC_QUESTIONS} = await import('../../app/classic-learning.ts');

// Nach einer Antwort rollt die Rückmeldung ins Bild (app/kern/spiel-fokus.ts, zurRueckmeldung; Spieltest Personen-Rätsel, Muss 1):
// Nach „Noch nicht ganz“ steht der Kasten ganz über der Leiste, und der Fokus springt nicht in den Kasten. Nach „Richtig!“
// steht der Kasten im Bild und „Nächste Aufgabe“ hat den Fokus. Ist der Kasten höher als der freie Platz (kleines Handy, große
// Schrift, lange Erklärung), steht sein Anfang oben und der Fokus liegt auf „Richtig!“ (code-pruefer, Soll 3).
// Der Test spielt in der ersten Aufgabe erst eine falsche, dann die richtige Antwort; welche richtig ist, liest er aus der
// gespeicherten Runde und den Fragebänken (so hängt nichts von der zufälligen Reihenfolge der Antworten ab).
// Vor jedem Klick rollt er nach oben, damit der Kasten erst einmal außer Sicht liegt.
const welt = id => (sitzungen) => {
  const s = sitzungen['world:' + id], q = worldGameBank(id).find(q => q.id === s?.items?.[s.index ?? 0]);
  return q && q.answers[q.correct];
};
const SPIELE = {
  personen: {key: 'world:people', kasten: '.world-game-room .lab-feedback', richtig: welt('people')},
  kreuz: {key: 'world:knowledge-challenge', kasten: '.knowledge-challenge .lab-feedback', richtig: sitzungen => {
    const s = sitzungen['world:knowledge-challenge']?.challenge, q = CHALLENGE_BANK.find(q => q.id === s?.ids?.[s.index]);
    return q && q.answers[q.correct];
  }},
  detektiv: {key: 'classic:detective', kasten: '.classic-learning .game-feedback', richtig: sitzungen => {
    const s = sitzungen.detective?.learningRound;
    return CLASSIC_QUESTIONS.find(q => q.id === s?.ids?.[s.index])?.correct;
  }},
  technik: {key: 'world:technology', kasten: '.world-game-room .lab-feedback', frage: '.world-game-room h2[tabindex="-1"]', richtig: welt('technology')},
};
// Für den hohen Kasten beginnt die Technik-Runde mit der längsten Erklärung (Kamera, 180 Zeichen). Seit den kurzen
// Auflösungen (25.11.2026) passt jeder Kasten auf ein 320 × 568 px großes Handy. Darum ist das Fenster hier nur 400 px hoch
// (wie ein kleines Handy quer oder mit eingeblendeter Tastatur), sonst prüfte der Fall „Kasten höher als der Platz“ nichts mehr.
const LANGE_RUNDE = {'world:technology': {items: ['invention-camera', 'invention-elevator', 'invention-battery', 'invention-airplane', 'invention-light']}};
const GERAETE = [
  {name: '360 px', viewport: {width: 360, height: 640}, hasTouch: true, spiele: ['personen', 'kreuz', 'detektiv']},
  // Am Rechner mit weichem Rollen (html { scroll-behavior: smooth }): Der Test wartet, bis das Rollen fertig ist.
  {name: '1280 px', viewport: {width: 1280, height: 600}, bewegung: 'no-preference', spiele: ['personen', 'kreuz', 'detektiv']},
  {name: '320 × 400 px, große Schrift', viewport: {width: 320, height: 400}, hasTouch: true, grosseSchrift: true, sitzungen: LANGE_RUNDE, spiele: ['technik'], hoch: true},
];

// Lage des Kastens im freien Teil des Fensters (ohne feste Leisten oben und unten); im Browser ausgewertet. Der Rand des
// Kastens (scroll-margin) zählt beim Platz mit, wie in der App.
function lageImBrowser(sel) {
  const k = document.querySelector(sel);
  if (!k) return null;
  let oben = 0;
  for (const el of document.querySelectorAll('.kern-kopf, .kern-leiste')) {
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if ((s.position === 'fixed' || s.position === 'sticky') && r.top <= 1 && r.bottom < innerHeight / 2) oben = Math.max(oben, r.bottom);
  }
  const unten = innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0);
  const rand = getComputedStyle(k), luft = (parseFloat(rand.scrollMarginTop) || 0) + (parseFloat(rand.scrollMarginBottom) || 0);
  const r = k.getBoundingClientRect(), f = document.activeElement;
  const passt = r.height + luft <= unten - oben;
  const imBild = passt ? r.top >= oben - 1 && r.bottom <= unten + 1 : r.top >= oben - 1 && r.top <= oben + 40;
  return {
    titel: k.querySelector('strong')?.textContent ?? '', imBild, passt,
    kasten: [Math.round(r.top), Math.round(r.bottom)], frei: [Math.round(oben), Math.round(unten)],
    weiterHatFokus: k.contains(f) && f.classList.contains('primary-button'),
    titelHatFokus: f === k.querySelector('strong'), fokusImKasten: k.contains(f),
  };
}

async function antworte(page, antworten, text, wo) {
  const i = await antworten.evaluateAll((knoepfe, text) => knoepfe.findIndex(b => b.querySelector('span:not([class])')?.textContent === text), text);
  assert.ok(i >= 0, `${wo}: Antwort „${text}“ steht nicht unter den Knöpfen`);
  await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
  await klickNachBild(antworten.nth(i));
}

async function spiele(page, spiel, geraet) {
  await ladeanfragen(page)();
  await bereichOeffnen(page, 'games');
  await page.locator(`[data-game-key="${spiel.key}"]`).click();
  const antworten = page.locator('.quiz-answers .quiz-answer');
  await antworten.first().waitFor();
  const sitzungen = () => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.progress.gameSessions ?? {}, SAVE_KEY);
  // Die Runde landet gleich nach dem Öffnen im Pass; der Test fragt bis zu 5 s lang nach.
  let richtig;
  for (let i = 0; i < 50 && !richtig; i++) {
    richtig = spiel.richtig(await sitzungen());
    if (!richtig) await page.waitForTimeout(100);
  }
  assert.ok(richtig, `${spiel.key}, ${geraet.name}: gespeicherte Runde nicht gefunden`);
  const texte = await antworten.evaluateAll(knoepfe => knoepfe.map(b => b.querySelector('span:not([class])')?.textContent));
  const falsch = texte.find(t => t && t !== richtig);
  let lage;
  for (const [text, istRichtig] of [[falsch, false], [richtig, true]]) {
    const wo = `${spiel.key}, ${geraet.name}, ${istRichtig ? 'richtige' : 'falsche'} Antwort`;
    await antworte(page, antworten, text, wo);
    const erwartet = !istRichtig ? 'falsch' : geraet.hoch ? 'hoch' : 'richtig';
    const fertig = await page.waitForFunction(({sel, erwartet}) => {
      const l = window.__lage(sel);
      if (!l || !l.imBild) return false;
      const fokus = erwartet === 'falsch' ? !l.fokusImKasten : erwartet === 'hoch' ? !l.passt && l.titelHatFokus : l.passt && l.weiterHatFokus;
      return fokus && l;
    }, {sel: spiel.kasten, erwartet}, {timeout: 4000}).then(h => h.jsonValue(), () => null);
    if (!fertig) assert.fail(`${wo}: Rückmeldung nicht im Bild oder Fokus falsch: ${JSON.stringify(await page.evaluate(sel => window.__lage(sel), spiel.kasten))}`);
    assert.equal(fertig.titel, istRichtig ? 'Richtig!' : 'Noch nicht ganz. Versuch es noch einmal!', wo);
    lage = fertig;
  }
  if (geraet.hoch) {
    // Mit Tab geht es von „Richtig!“ weiter zu „Erklärung vorlesen“ und dann zu „Nächste Aufgabe“. Jeder Knopf steht danach
    // samt Fokusrahmen über der unteren Leiste (imKastenSichtbar; Spieltest-Nachprüfung, Muss 1). Liegt ein Knopf weit unter
    // dem Fensterrand, holt ihn der Browser selbst ins Bild. Kaputt war der Fall dazwischen: Knopf im Fenster, aber hinter der
    // Leiste oder so knapp darüber, dass sein Rahmen dahinter liegt (Firefox, PR #118). Darum rollt der Test die Seite vor jedem
    // Tab genau so, dass der Knopf `abstand` px über der Leiste endet: an der Grenze des scroll-margin (13 und 12 px), knapp
    // darüber (6 und 0 px) und halb dahinter (−30 px). So trifft er die Grenzfälle in jedem Browser und bei jeder Schrift
    // (technik-pruefer, M1). Gegenprobe ohne den scroll-margin in imKastenSichtbar: Firefox ist beim Fall 0 px rot, Chromium
    // und WebKit rollen dort selbst (25.11.2026).
    for (const [nr, name] of [[1, /Erklärung vorlesen/u], [2, /Nächste Aufgabe/u]]) {
      for (const abstand of [13, 12, 6, 0, -30]) {
        const wo = `${spiel.key}, ${geraet.name}: Tab zu ${name.source}, ${abstand} px über der Leiste`;
        // Fokus auf den Vorgänger im Kasten (Überschrift oder Vorlesen-Knopf), dann rollen; beides ohne weiches Rollen.
        const aufbau = await page.evaluate(({sel, nr, abstand}) => {
          const k = document.querySelector(sel), reihe = [k.querySelector('strong'), ...k.querySelectorAll(':scope > button')];
          reihe[nr - 1].focus({preventScroll: true});
          const unten = innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0);
          scrollTo({top: scrollY + reihe[nr].getBoundingClientRect().bottom - (unten - abstand), behavior: 'instant'});
          return {fehler: Math.round(reihe[nr].getBoundingClientRect().bottom - (unten - abstand)), vorgaenger: document.activeElement === reihe[nr - 1], ziel: reihe[nr].textContent};
        }, {sel: spiel.kasten, nr, abstand});
        assert.ok(aufbau.vorgaenger && Math.abs(aufbau.fehler) <= 1 && name.test(aufbau.ziel), `${wo}: Testaufbau stimmt nicht (${JSON.stringify(aufbau)})`);
        await page.keyboard.press('Tab');
        assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ''), name, wo);
        // Der Rahmen reicht so weit über den Knopf hinaus, wie outline und outline-offset zusammen breit sind (kern.css).
        const sichtbar = await page.waitForFunction(() => {
          const unten = innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0);
          const f = document.activeElement, s = getComputedStyle(f), r = f.getBoundingClientRect();
          const rahmen = (parseFloat(s.outlineWidth) || 0) + (parseFloat(s.outlineOffset) || 0);
          return rahmen > 0 && r.top - rahmen >= 0 && r.bottom + rahmen <= unten;
        }, null, {timeout: 2000}).then(() => true, () => false);
        if (!sichtbar) assert.fail(`${wo}: Fokusrahmen liegt hinter der unteren Leiste (${JSON.stringify(await page.evaluate(() => {
          const s = getComputedStyle(document.activeElement), r = document.activeElement.getBoundingClientRect();
          return {oben: r.top, unten: r.bottom, fenster: innerHeight, leiste: getComputedStyle(document.documentElement).scrollPaddingBottom, rahmen: [s.outlineWidth, s.outlineOffset]};
        }))})`);
      }
    }
    // Nach „Nächste Aufgabe“ steht die neue Frage ganz über der Leiste (zurFrage; technik-pruefer, S2). Kaputt war der Fall,
    // dass sie im Fenster endet, aber hinter der Leiste. Wie lang die neue Frage ist, weiß der Test vorher nicht. Darum rollt
    // er die Seite in dem Bild, in dem sie erscheint, und noch vor zurFrage so, dass sie `abstand` px über dem Fensterrand
    // endet, also hinter der 64 px hohen Leiste (beides mit requestAnimationFrame; der Klick-Lauscher am Fenster kommt vor
    // dem der App). Der Anfang des Spielbretts bleibt dabei im Bild, sonst rollte zurFrage schon deshalb. Gegenprobe ohne
    // die Leiste in zurFrage: rot (25.11.2026).
    for (const [n, abstand] of [[1, 62], [2, 32], [3, 2]]) {
      const wo = `${spiel.key}, ${geraet.name}: neue Frage endet ${abstand} px über dem Fensterrand`;
      if (n > 1) {
        // Die vorige Runde hat weitergeschaltet; erst wenn der Pass die neue Aufgabe kennt, steht dort die richtige Antwort.
        let stand;
        for (let i = 0; i < 50 && stand?.index !== n - 1; i++) {
          stand = (await sitzungen())[spiel.key];
          if (stand?.index !== n - 1) await page.waitForTimeout(100);
        }
        assert.equal(stand?.index, n - 1, `${wo}: neue Aufgabe nicht im Pass`);
        await antworte(page, antworten, spiel.richtig(await sitzungen()), wo);
        // Warten, bis zurRueckmeldung fertig ist (ein Bild nach React): Sonst setzt es den Fokus erst nach dem Test auf
        // „Richtig!“, und das Enter unten trifft die Überschrift statt „Nächste Aufgabe“ (code-pruefer, Muss 1: 2 von 5 rot).
        const ruhig = await page.waitForFunction(sel => {
          const l = window.__lage(sel);
          return l?.imBild && (l.passt ? l.weiterHatFokus : l.titelHatFokus);
        }, spiel.kasten, {timeout: 4000}).then(() => true, () => false);
        if (!ruhig) assert.fail(`${wo}: Rückmeldung nicht im Bild oder Fokus falsch: ${JSON.stringify(await page.evaluate(sel => window.__lage(sel), spiel.kasten))}`);
      }
      await page.locator(`${spiel.kasten} > .primary-button`).waitFor();
      const aufbau = await page.evaluate(({kasten, frage, abstand}) => {
        const knopf = document.querySelector(`${kasten} > .primary-button`), alt = document.querySelector(frage).textContent;
        knopf.focus({preventScroll: true});
        window.__neueFrage = null;
        addEventListener('click', () => requestAnimationFrame(() => {
          const h = document.querySelector(frage), brett = h.closest('.game-board') ?? h;
          scrollTo({top: scrollY + h.getBoundingClientRect().bottom - (innerHeight - abstand), behavior: 'instant'});
          window.__neueFrage = {neu: h.textContent !== alt, fehler: Math.round(h.getBoundingClientRect().bottom - (innerHeight - abstand)), brett: Math.round(brett.getBoundingClientRect().top)};
        }), {capture: true, once: true});
        return {fokus: document.activeElement === knopf, knopf: knopf.textContent};
      }, {kasten: spiel.kasten, frage: spiel.frage, abstand});
      assert.ok(aufbau.fokus && /Nächste Aufgabe/u.test(aufbau.knopf), `${wo}: Testaufbau stimmt nicht (${JSON.stringify(aufbau)})`);
      await page.keyboard.press('Enter');
      const gerollt = await page.waitForFunction(() => window.__neueFrage, null, {timeout: 2000}).then(h => h.jsonValue(), () => null);
      assert.ok(gerollt?.neu && Math.abs(gerollt.fehler) <= 1 && gerollt.brett >= 0, `${wo}: Testaufbau stimmt nicht (${JSON.stringify(gerollt)})`);
      const sichtbar = await page.waitForFunction(frage => {
        const unten = innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0);
        const h = document.querySelector(frage), r = h.getBoundingClientRect();
        return document.activeElement === h && r.top >= 0 && r.bottom <= unten;
      }, spiel.frage, {timeout: 2000}).then(() => true, () => false);
      if (!sichtbar) assert.fail(`${wo}: neue Frage nicht ganz über der Leiste oder ohne Fokus (${JSON.stringify(await page.evaluate(frage => {
        const h = document.querySelector(frage), r = h.getBoundingClientRect();
        return {oben: r.top, unten: r.bottom, fenster: innerHeight, fokus: document.activeElement === h};
      }, spiel.frage))})`);
    }
  }
  return lage;
}

export async function spielFokus({browser, base, ready, monitor}) {
  for (const geraet of GERAETE) {
    const save = createSave();
    if (geraet.grosseSchrift) save.progress.settings.largeText = true;
    Object.assign(save.progress.gameSessions, geraet.sitzungen ?? {});
    const context = await browser.newContext({viewport: geraet.viewport, hasTouch: geraet.hasTouch ?? false, reducedMotion: geraet.bewegung ?? 'reduce'});
    await context.addInitScript({content: `window.__lage = ${lageImBrowser.toString()};`});
    await context.addInitScript(({key, save}) => { if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); }, {key: SAVE_KEY, save});
    const page = await context.newPage();
    monitor(page);
    try {
      for (const name of geraet.spiele) {
        const spiel = SPIELE[name];
        await page.goto(base);
        await ready(page);
        const lage = await spiele(page, spiel, geraet);
        // Gemessene Lage ins Log, damit auch ein grüner Lauf zeigt, wie viel Abstand bleibt (code-pruefer, Kann 1).
        const mass = `Kasten ${lage.kasten[1] - lage.kasten[0]} px, frei ${lage.frei[1] - lage.frei[0]} px`;
        console.log(geraet.hoch
          ? `${spiel.key} (${geraet.name}): hoher Kasten beginnt oben, Fokus auf „Richtig!“, mit Tab zu „Nächste Aufgabe“, Rahmen an jeder Grenze über der Leiste, neue Frage über der Leiste (${mass})`
          : `${spiel.key} (${geraet.name}): Rückmeldung nach falscher und richtiger Antwort im Bild, „Nächste Aufgabe“ mit Fokus (${mass})`);
      }
    } finally {
      await context.close();
    }
  }
  await tasteAufSelbst(browser);
}

// Die Hilfe `tasteAuf` selbst (tests/browser/harness.mjs; Code-Prüfung B1, Idee 1), in jeder Engine und im Stresslauf:
// Ein ruhiges Ziel bekommt Enter. Schiebt die Seite den Fokus im nächsten Bild weiter, hält die Hilfe an und nennt beide
// Ziele, statt Enter auf das falsche zu drücken. Verschwindet das Ziel im nächsten Bild, nennt sie nach 5 s die Fokuslage (S5).
async function tasteAufSelbst(browser) {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.setContent(`<button id="ruhig">Ruhig</button><button id="wandert">Wandert</button><button id="weiter">Weiter</button>
      <button id="weg">Weg</button><output></output>
      <script>
        for (const knopf of document.querySelectorAll('button')) knopf.addEventListener('click', () => { document.querySelector('output').textContent += knopf.id + ' '; });
        document.getElementById('wandert').addEventListener('focus', () => requestAnimationFrame(() => document.getElementById('weiter').focus()));
        document.getElementById('weg').addEventListener('focus', () => requestAnimationFrame(() => document.getElementById('weg').remove()));
      </script>`);
    const gedrueckt = () => page.locator('output').textContent();
    await tasteAuf(page.locator('#ruhig'));
    assert.equal(await gedrueckt(), 'ruhig ', 'ein ruhiges Ziel bekommt Enter');
    await assert.rejects(tasteAuf(page.locator('#wandert')), /^Error: tasteAuf: Vor Enter sprang der Fokus von <button id="wandert">Wandert<\/button> auf <button id="weiter">Weiter<\/button>$/);
    await assert.rejects(tasteAuf(page.locator('#weg')), /^Error: tasteAuf: Vor Enter war das Ziel nicht mehr genau einmal da, der Fokus liegt auf BODY$/);
    assert.equal(await gedrueckt(), 'ruhig ', 'nach einem Halt drückt die Hilfe kein Enter');
    console.log('tasteAuf: ruhiges Ziel bekommt Enter; Halt, wenn der Fokus im nächsten Bild wandert oder das Ziel verschwindet');
  } finally {
    await context.close();
  }
}
