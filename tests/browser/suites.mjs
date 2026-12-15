// Alle Browser-Suiten an einer Stelle.
// set: 'smoke' läuft immer, 'ci' in jeder Prüfung (pnpm run test:browser), 'full' nur in der großen Prüfung.
// chromiumOnly: braucht Chromium-Funktionen (CDP, nativer Zoom). solo: läuft allein, nicht parallel.
import {smoke} from './smoke.mjs';
import {core} from './core.mjs';
import {offlineCold} from './offline-cold.mjs';
import {engineJourneys} from './engine-journeys.mjs';
import {freePort, withPage} from './harness.mjs';
import {retainedAnimalRounds} from './animal-game-saves.mjs';
import {animalFlow, animalNativeZoom} from './animal-learning.mjs';
import {backupFlow} from './backup.mjs';
import {challengeHints} from './challenge-hints.mjs';
import {spielAuswahl} from './spiel-auswahl.mjs';
import {spielFokus} from './spiel-fokus.mjs';
import {discoveryVisitCases, homepageOverview} from './discovery-central.mjs';
import {componentFlow, performanceFlow} from './foundation.mjs';
import {habitatAnswerSemantics} from './habitat-answer-semantics.mjs';
import {journeyTransferFlow} from './journey-transfer.mjs';
import {journeysFlow} from './journeys.mjs';
import {newsRemovalFlow} from './no-news.mjs';
import {offlineResilience} from './offline-resilience.mjs';
import {offlineRetention} from './offline-retention.mjs';
import {passDesign} from './pass-atlas.mjs';
import {peopleLegacyRound} from './people-learning.mjs';
import {playgroundFlow} from './playground.mjs';
import {memoryFastGeschafft, memoryRound, memorySieg, searchAndHistory, tippenWaehrendKapiteltexteKommen} from './portable-flows.mjs';
import {researchFlow} from './research.mjs';
import {researchTransferFlow} from './research-transfer.mjs';
import {retainedAnswerWordingFlow, alteAntwortNachUmformulierung} from './retained-answer-wording.mjs';
import {solarFlow} from './solar-comparison.mjs';
import {kernHuelle} from './kern-huelle.mjs';
import {globusBedienungFehlt} from './globus-bedienung.mjs';
import {wissenskarte} from './wissenskarte.mjs';
import {rueckwege} from './rueckwege.mjs';
import {reiseKapitel} from './reise-kapitel.mjs';
import {passSpielstaende, stufeImPass} from './pass-spielstaende.mjs';
import {kontrast} from './kontrast.mjs';
import {umbruch, umbruchKarten, umbruchReisen, umbruchSpiele} from './umbruch.mjs';

// Ältere Abläufe erwarten (browser, base, ready, monitor, report, shots).
const flow = fn => ({browser, base, ready, monitor, report, shots}) => fn(browser, base, ready, monitor, report, shots);
// Firefox und WebKit prüfen die Modelle in vier Breiten, Chromium in allen acht.
const ENGINE_WIDTHS = [320, 390, 768, 1440];

export const SUITES = [
  {name: 'smoke', set: 'smoke', run: smoke},

  // CI: Pass, gespeicherte Antworten, Offline und alte Links. Laufen in jeder Engine: bei jedem PR in Chromium,
  // offline-cold und backup zusätzlich in WebKit (test:browser:webkit), alle drei Engines in der Vollprüfung.
  {name: 'offline-cold', set: 'ci', solo: true, run: ctx => offlineCold(ctx)},
  {name: 'no-news', set: 'ci', run: flow(newsRemovalFlow)},
  // backup prüft darin auch storage-feedback, book-notes und model-import-integrity.
  {name: 'backup', set: 'ci', run: flow(backupFlow)},
  // Ein voller Pass mit über 256 Spielständen verliert beim Import, Neuladen und Sichern nichts (BACKLOG 18).
  {name: 'pass-spielstaende', set: 'ci', run: async ctx => { await passSpielstaende(ctx); await stufeImPass(ctx); }},
  {name: 'animal-game-saves', set: 'ci', run: flow(retainedAnimalRounds)},
  {name: 'spiel-auswahl', set: 'ci', run: spielAuswahl},
  {name: 'spiel-fokus', set: 'ci', run: spielFokus},
  {name: 'habitat-answer-semantics', set: 'ci', run: flow(habitatAnswerSemantics)},
  // Dazu: alte richtige Antwort nach umformulierter Rate-mal-Frage (Aufgabe 10).
  {name: 'retained-answer-wording', set: 'ci', run: async ctx => {
    await flow(retainedAnswerWordingFlow)(ctx);
    await flow(alteAntwortNachUmformulierung)(ctx);
  }},
  {name: 'journey-transfer', set: 'ci', run: flow(journeyTransferFlow)},
  {name: 'research-transfer', set: 'ci', run: flow(researchTransferFlow)},
  {name: 'offline-retention', set: 'ci', run: ({browser, shots, engine}) => offlineRetention(browser, {shots, kind: engine})},
  {name: 'pass-atlas', set: 'ci', run: async ctx => {
    await withPage(ctx, {width: 320, height: 568, touch: true}, page => passDesign(page, ctx.report, 320, ctx.shots));
    await withPage(ctx, {width: 1440, height: 900}, page => passDesign(page, ctx.report, 1440, ctx.shots));
  }},
  {name: 'portable-flows', set: 'ci', run: async ctx => {
    await withPage(ctx, {width: 390, height: 844, touch: true}, page => searchAndHistory(page, ctx.report));
    await withPage(ctx, {width: 1440, height: 900}, async page => {
      await searchAndHistory(page, ctx.report);
      await memoryRound(page, ctx.ready, ctx.report);
    });
    await withPage(ctx, {width: 390, height: 664, touch: true, vorbereiten: memoryFastGeschafft}, page => memorySieg(page, ctx.report));
    await tippenWaehrendKapiteltexteKommen(ctx, ctx.report);
  }},
  {name: 'kern-huelle', set: 'ci', run: kernHuelle},
  {name: 'globus-bedienung', set: 'ci', run: globusBedienungFehlt},
  {name: 'wissenskarte', set: 'ci', run: wissenskarte},
  // Rückwege an die Lesestelle (Karte aus der Tierwelt, „Nächste Seite“), in allen Engines (seit PR #160; vorher nur in
  // Voll-Suiten, zwei späte Funde der Vollprüfung).
  {name: 'rueckwege', set: 'ci', run: rueckwege},
  // Lernreisen: einfach zuerst (starter, fact, observe offen; langer Text unter „Für Große“).
  {name: 'reise-kapitel', set: 'ci', run: reiseKapitel},
  {name: 'people-learning', set: 'ci', run: ({browser, base, ready, report, shots}) => peopleLegacyRound(browser, base, ready, report, shots)},
  // Tempo (Ladegröße je Bereich, Layout-Rutschen): schon im PR, damit zu große Seiten früh auffallen. Misst nur Chromium.
  {name: 'performance', set: 'ci', solo: true, chromiumOnly: true, run: ({browser, base, ready, monitor, report}) => performanceFlow(browser, base, ready, monitor, report)},
  // Schriftkontrast auf ganzen Seiten in den Hauptansichten, damit eine Farbänderung schon im PR auffällt (seit 25.11.2026).
  {name: 'kontrast', set: 'ci', chromiumOnly: true, run: kontrast},
  // Wortbrüche und Überlauf bei 320 px mit großer Schrift, in allen Engines, weil jede Schrift anders misst (seit 01.12.2026).
  {name: 'umbruch', set: 'ci', run: umbruch},
  // Wortbrüche und Überlauf auf allen Karten und allen Reiseseiten (Kapitel mit drei Stufen, Abschlussseiten), in allen Engines (seit 01.12.2026; umbruch sieht nur
  // den Rundgang). Im CI-Satz, weil die Vollprüfung diese Klasse auf dem Schriften-Branch dreimal spät fand (B1, B2).
  {name: 'umbruch-karten', set: 'ci', run: umbruchKarten},
  {name: 'umbruch-reisen', set: 'ci', run: umbruchReisen},
  // Alle Spielräume und beide Memorys mit allen zwölf Namen (seit 14.12.2026; vorher öffnete keine Suite ein Spiel außer world:people).
  {name: 'umbruch-spiele', set: 'ci', run: umbruchSpiele},

  // FULL: alles, was die alten Läufe portable-smoke und journey-engines erreichten.
  {name: 'components', set: 'full', chromiumOnly: true, run: flow(componentFlow)},
  {name: 'offline-resilience', set: 'full', solo: true, run: async ({browser, shots, engine, report}) => {
    report.offlineResilience = await offlineResilience(browser, {port: await freePort(), shots, kind: engine});
  }},
  {name: 'research', set: 'full', chromiumOnly: true, run: flow(researchFlow)},
  {name: 'journeys', set: 'full', chromiumOnly: true, run: ({browser, base, ready, monitor, report, shots, browserType, launchOptions}) =>
    journeysFlow(browser, base, ready, monitor, report, shots, {chromium: browserType, options: launchOptions})},
  {name: 'home', set: 'full', chromiumOnly: true, run: flow(homepageOverview)},
  {name: 'home-visits', set: 'full', chromiumOnly: true, run: flow(discoveryVisitCases)},
  {name: 'core', set: 'full', chromiumOnly: true, run: core},
  // Das Modell lädt erst mit „Ausprobieren“ (exerciseSolar öffnet es). Vorher darauf zu warten, lief in Firefox
  // und WebKit in die Zeitgrenze (CI-Lauf 249); darum gilt in jeder Engine dasselbe ready.
  // Seit 23.11.2026 im CI-Satz (rund 50 s in Chromium): Ein Fehler in Firefox und WebKit fiel sonst erst in der
  // Vollprüfung auf (CI-Lauf 249). Die Engine-Schnellprüfung in quality.yml prüft den CI-Satz in beiden.
  {name: 'solar-labels', set: 'ci', run: ({browser, base, ready, monitor, report, shots, engine}) => engine === 'chromium'
    ? solarFlow(browser, base, ready, monitor, report, shots)
    : solarFlow(browser, base, ready, monitor, report, shots, {widths: ENGINE_WIDTHS})},
  {name: 'animals', set: 'full', run: ({browser, base, ready, monitor, report, shots, engine}) => engine === 'chromium'
    ? animalFlow(browser, base, ready, monitor, report, shots)
    : animalFlow(browser, base, ready, monitor, report, shots, {matrix: ENGINE_WIDTHS})},
  {name: 'animal-native-zoom', set: 'full', chromiumOnly: true, run: ({browserType, launchOptions, base, report, shots}) => animalNativeZoom(browserType, launchOptions, base, report, shots)},
  {name: 'playground', set: 'full', chromiumOnly: true, run: flow(playgroundFlow)},
  {name: 'challenge', set: 'full', chromiumOnly: true, run: flow(challengeHints)},
  {name: 'offline-cold-full', set: 'full', solo: true, chromiumOnly: true, run: ctx => offlineCold(ctx, {full: true})},
  {name: 'engine-journeys', set: 'full', run: engineJourneys},
];
