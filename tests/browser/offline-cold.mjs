// Offline-Kaltstart (aus dem alten portable-smoke-Block „offline“ übernommen):
// Lernwelt offline vorbereiten, Browser schließen, eigenen Server stoppen, dann einen kalten
// Browser offline starten und Foto, Energiemodell und Pass-Dialog prüfen. Danach in der
// zwischengespeicherten App gespeicherte Spielrunden und alte Antworten über den Pass-Import
// (früher nur im Lauf offline-resilience).
// Mit {full: true} laufen zusätzlich die Offline-Runden der Inhaltsbereiche.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {monitorBrowserErrors} from '../../scripts/browser-errors.mjs';
import {offlineAnimals} from './animal-learning.mjs';
import {offlineRetainedAnswerWording} from './retained-answer-wording.mjs';
import {offlineArticleAtlas} from './article-atlas.mjs';
import {offlineChallengeHints} from './challenge-hints.mjs';
import {offlineDiscoveryCentral} from './discovery-central.mjs';
import {offlineJourneys, prepareOfflineJourneys} from './journeys.mjs';
import {offlinePlayground, prepareOfflinePlayground} from './playground.mjs';
import {offlineResearch} from './research.mjs';
import {offlineSolar} from './solar-comparison.mjs';
import {ausprobierenAuf} from './karte-hilfen.mjs';
import {klickNachRuhe} from './harness.mjs';
import {learningTaskOfflineSemantics} from './learning-task-offline.mjs';
import {worldGameOfflineSemantics} from './world-game-offline-semantics.mjs';

export async function offlineCold(ctx, {full = false} = {}) {
  const {browserType, launchOptions, ready, report, shots, engine} = ctx;
  const server = await ctx.startPreview();
  const profile = path.join(shots, 'offline-profile');
  await fs.rm(profile, {recursive: true, force: true});
  const contextOptions = {...launchOptions, viewport: {width: 1280, height: 900}, reducedMotion: 'reduce'};
  const open = async context => {
    const page = context.pages()[0] ?? await context.newPage();
    monitorBrowserErrors(page, server.base, report, {engine});
    page.setDefaultTimeout(20000);
    return page;
  };

  let savedPlayground;
  try {
    let context = await browserType.launchPersistentContext(profile, contextOptions);
    try {
      const page = await open(context);
      await page.goto(server.base);
      await ready(page);
      if (full) {
        savedPlayground = await prepareOfflinePlayground(page);
        await prepareOfflineJourneys(page);
      }
      // Der Knopf steht im Fuß der Startseite. Gleich nach `ready` laden ihre unteren Teile oft noch nach und schieben den Fuß
      // nach unten; kam das zwischen Drücken und Loslassen, verpuffte der Klick, Playwright meldete Erfolg, und erst das Warten
      // unten lief nach 58,5 s ab (später Fund in Firefox, CI-Lauf 48050055674, PR #144; die Ursache ist gestützt, nicht bewiesen).
      await klickNachRuhe(page.getByRole('button', {name: 'Für offline vorbereiten', exact: true}));
      await page.getByText('Deine Lernwelt ist offline vorbereitet.', {exact: true}).waitFor({timeout: 58500}).catch(async error => {
        // Den Zustand erst beim Fehlschlag aufzeichnen. Dann trennt das nächste Rot einen verpufften Klick (Box unverändert, kein Worker)
        // von einem Fehler in `prepare()` (Box meldet „hat nicht geklappt“) und einem Hänger davor (Technik-Prüfung zum dritten späten Fund, V2).
        const zustand = await page.evaluate(async () => ({
          box: document.querySelector('.offline-learning')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 300) ?? 'keine Box',
          worker: await navigator.serviceWorker.getRegistration().then(anmeldung => anmeldung
            ? {aktiv: !!anmeldung.active, wartend: !!anmeldung.waiting, installiert: !!anmeldung.installing}
            : 'keine Anmeldung'),
          caches: await caches.keys(),
        })).catch(fehler => `nicht lesbar: ${fehler.message}`);
        throw new Error(`${error.message}\nZustand beim Fehlschlag: ${JSON.stringify(zustand)}`);
      });
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
      report.offlineCache = await page.evaluate(async () => {
        const result = [];
        for (const name of await caches.keys()) {
          const cache = await caches.open(name);
          result.push({name, assets: (await cache.keys()).length, complete: !!await cache.match('/__learning_offline_ready__')});
        }
        return result;
      });
      assert.ok(report.offlineCache.some(cache => cache.complete && cache.assets > 100));
      report.checks.push('Actual offline preparation completed');
    } finally {
      await context.close();
    }

    await server.stop();
    await assert.rejects(fetch(server.base, {signal: AbortSignal.timeout(2600)}));

    // Offline gilt schon, bevor der kalte Kontext seine erste Seite und seinen Worker startet.
    context = await browserType.launchPersistentContext(profile, {...contextOptions, offline: true});
    try {
      await context.setOffline(true);
      const page = await open(context);
      // Für das gewollte Neuladen in den Antwort-Prüfungen (offlineRetainedAnswerWording, learningTaskOfflineSemantics): ab hier alle Ladeanfragen kennen.
      await page.goto(server.base);
      await page.screenshot({path: path.join(shots, 'offline-start.png')});
      await ready(page);
      assert.equal(await page.evaluate(() => navigator.onLine), false, 'Cold context must report offline before any learning exercise');
      // Jede Startschrift einzeln laden, damit die Prüfung nicht davon abhängt, ob die Startseite gerade fett schreibt.
      const schriftenOffline = await page.evaluate(async () => {
        const ergebnis = {};
        for (const schrift of ['500 1em "WunderKompass Text"', '700 1em "WunderKompass Text"', '740 1em "Bricolage Grotesque Variable"']) {
          try {
            const faces = await document.fonts.load(schrift);
            ergebnis[schrift] = faces.length ? faces.map(face => face.status).join(',') : 'keine Schrift gefunden';
          } catch (error) {
            ergebnis[schrift] = `Fehler: ${error.message}`;
          }
        }
        return ergebnis;
      });
      for (const [schrift, status] of Object.entries(schriftenOffline)) {
        assert.equal(status, 'loaded', `Schrift ${schrift} kommt beim Offline-Kaltstart nicht aus dem Vorrat (${status})`);
      }
      report.checks.push('Schriften nach Offline-Kaltstart geladen: WunderKompass Text 500 und 700, Bricolage');

      await page.evaluate(() => { location.hash = 'world/topic/animal-whale-shark'; });
      const photo = page.locator('.world-photo img').first();
      await photo.waitFor();
      await photo.evaluate(async image => { await image.decode(); if (!image.naturalWidth) throw Error('Offline image missing'); });
      // „Ausprobieren“ lädt seinen Baustein erst beim Aufklappen nach; offline muss er aus dem Vorrat kommen.
      await page.evaluate(() => { location.hash = 'world/topic/animal-african-savanna-elephant'; });
      await ausprobierenAuf(page, 'animal-african-savanna-elephant');
      await page.locator('details.wissenskarte-ausprobieren .animal-measure').waitFor();
      await page.evaluate(() => { location.hash = 'world/topic/science-energy'; });
      await ausprobierenAuf(page, 'science-energy');
      await page.locator('.model-energy').waitFor();
      await page.getByRole('button', {name: 'Einen Zeitschritt testen', exact: true}).click();
      report.checks.push('Closed browser and cold offline restart with preview server stopped; unopened animal photo, „Ausprobieren“ on two cards and energy model work');
      // Alte und kaputte Antwortreihe im Pass, offline: lief bisher nur in der Vollprüfung (über offlineAnimals) und fiel dort spät auf
      // (Teil A, zweiter später Fund). Im CI-Satz läuft es so bei jedem PR, auch in Firefox und WebKit; die Vollprüfung behält ihre Stelle.
      if (!full) await offlineRetainedAnswerWording(page, report);

      if (full) {
        await offlineSolar(page, report);
        await offlineAnimals(page, report);
        await offlineArticleAtlas(page, report);
      }

      await page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}).click();
      await page.getByRole('button', {name: 'Pass sichern', exact: true}).click();
      await page.getByRole('heading', {name: 'Sichern & mitnehmen', exact: true}).waitFor();
      await page.getByRole('button', {name: 'Entdeckerpass schließen', exact: true}).click();
      report.checks.push('New pass shell and direct backup access work after actual cold offline restart');

      if (full) {
        await offlineChallengeHints(page, report);
        await offlineDiscoveryCentral(page, report);
        await offlineResearch(page, report);
        await offlineJourneys(page, report);
        await offlinePlayground(page, report, savedPlayground);
      }

      report.worldGameSemantics = await worldGameOfflineSemantics(page, {shots, kind: engine});
      report.learningTaskSemantics = await learningTaskOfflineSemantics(page, {shots, kind: engine});
      report.checks.push('Saved world-game rounds and old research/journey answers work in the cold cached app');

      // Eine Spiel-Adresse offline neu laden (Schlussprüfung „Zurück im Spiel“, Frage 2): Das Spiel bleibt offen, die Adresse auch.
      // Am Ende, damit kein späterer Schritt von einem offenen Spiel abhängt.
      await page.evaluate(() => { location.hash = 'games/world/food'; });
      await page.locator('.world-game-room h1').waitFor();
      await page.reload();
      await ready(page);
      await page.locator('.world-game-room h1').waitFor();
      assert.equal(await page.evaluate(() => location.hash), '#games/world/food', 'offline neu geladen bleibt die Spiel-Adresse');
      assert.equal(await page.locator('.world-game-room h1').textContent(), 'Wer frisst was?', 'offline neu geladen ist dasselbe Spiel offen');
      report.checks.push('Spiel-Adresse #games/world/food nach Offline-Kaltstart neu geladen: dasselbe Spiel ist offen');
    } finally {
      await context.close();
    }
  } finally {
    await server.stop();
  }
}
