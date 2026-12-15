// Rückwege an die Lesestelle im CI-Satz (seit PR #160): Wer eine Karte oder eine weitere Ergebnisseite öffnet und mit „Zurück“
// oder dem Zurück-Knopf des Browsers zurückkommt, findet den gedrückten Knopf mit Fokus dort, wo er beim Tippen stand.
// Den gemeinsamen Rückweg (`restoreRouteView` in app/hash-route.ts) prüften bis PR #160 nur Voll-Suiten (journeys,
// engine-journeys, animals); zwei Änderungen daran fielen darum erst in der Vollprüfung auf (Bericht
// docs/entwurf/2026-12-15-spaeter-fund-rueckweg.md). Hier laufen dieselben Abläufe, nicht nachgebaut:
//  - `worldSelectionReturnPage`: Karte aus Seite 2 der Tierwelt, mittig und am unteren Rand, Rückweg auch nach Suche, Filter
//    und Neuladen; 320 px mit Touch und 1440 px mit Tastatur.
//  - `pendingPhotoBackFocusFlow`: Zurück nach einer Welt und nach „Nächste Seite“, während noch Bilder der App ausstehen; der
//    gedrückte Knopf behält Fokus und Lage (320 und 1440 px).
// Nicht hier: die übrigen Rückwege der Voll-Suiten (Kapitel und Labore, Reisen, Wissensbuch). Für sie bleibt die Vollprüfung
// vor dem Merge.
import {withPage} from './harness.mjs';
import {worldSelectionReturnPage} from './learning-navigation.mjs';
import {pendingPhotoBackFocusFlow} from './world-photos.mjs';

export async function rueckwege(ctx) {
  const {engine, shots} = ctx;
  await withPage(ctx, {width: 320, height: 950, touch: true}, page => worldSelectionReturnPage(page, ctx.base, {touch: true, shots, engine}));
  await withPage(ctx, {width: 1440, height: 900}, page => worldSelectionReturnPage(page, ctx.base, {touch: false, shots, engine}));
  await pendingPhotoBackFocusFlow(ctx.browser, ctx.base, ctx.ready, ctx.monitor, ctx.report, shots);
  ctx.report.checks.push('Rückweg aus der Tierwelt (Seite 2, mittig, am Rand, nach Suche, Filter und Neuladen) bei 320 px (Touch) '
    + 'und 1440 px (Tastatur): Karte mit Fokus an ihrer Lage beim Tippen');
}
