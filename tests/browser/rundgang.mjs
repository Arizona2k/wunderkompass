// Rundgang durch die Hauptansichten: gemeinsam für kontrast (Schriftkontrast) und umbruch (Wortbrüche und Überlauf),
// damit beide dieselben Ansichten sehen und eine neue Ansicht in beiden landet.
import assert from 'node:assert/strict';
import {klickNachBild, ladeanfragen, ready} from './harness.mjs';

// klick: erst die Übersicht öffnen, dann das erste Element dieser Art antippen. schritte: weitere Bedienung danach.
// erwartet: Baustein, den es nur in dieser Ansicht gibt; ohne ihn misst die Suite womöglich eine andere Ansicht (vorher führte
// „Spiel“ zum Globus; Schlussprüfung PR #120, B2). Nachgemessen, dass keiner auch in einer Nachbaransicht sichtbar ist
// (Nachprüfung PR #120, N1): .world-view gibt es in jeder Welt, .reader-toolbar auch in Spiel, Labor und Reise.
// Beide Quiz-Ansichten teilen je Breite einen Pass, das Quiz kann also schon beantwortet sein: Die Schritte gehen von
// jedem Zustand aus und warten nach „Weiter“, bis der alte Kasten weg ist.
const quizAntwort = async page => {
  const kasten = page.locator('#quiz-feedback');
  if (!(await kasten.isVisible())) await klickNachBild(page.locator('.quiz-answer:not([disabled])').first());
  await kasten.waitFor();
};
const quizBisZumErgebnis = async page => {
  for (let frage = 0; frage < 20 && !(await page.locator('.quiz-result').isVisible()); frage++) {
    await quizAntwort(page);
    await page.locator('#quiz-feedback .primary-button').click();
    await page.locator('#quiz-feedback').waitFor({state: 'detached'});
  }
};
export const ANSICHTEN = [
  {name: 'Start', hash: '', erwartet: '.discovery-hero'},
  {name: 'Welten', hash: '#world', erwartet: '.world-trip-grid'},
  {name: 'Weltreise', hash: '#world', klick: '.world-trip', erwartet: '.world-route-heading'},
  {name: 'Karte mit Foto', hash: '#world/topic/animal-whale-shark', erwartet: 'article.wissenskarte-welt-animals:not(.wissenskarte-eingebettet)'},
  {name: 'Karte Geschichte', hash: '#world/topic/history-pyramids', erwartet: 'article.wissenskarte-welt-history:not(.wissenskarte-eingebettet)'},
  {name: 'Spiele', hash: '#games', erwartet: '.games-grid'},
  {name: 'Spiel', hash: '#games', klick: '[data-game-key="world:people"]', erwartet: '.world-game-room'},
  {name: 'Quiz nach Antwort', hash: '#quiz', schritte: quizAntwort, erwartet: '#quiz-feedback'},
  {name: 'Quiz-Ergebnis', hash: '#quiz', schritte: quizBisZumErgebnis, erwartet: '.quiz-result'},
  {name: 'Labore', hash: '#labs', erwartet: '.research-grid'},
  {name: 'Labor', hash: '#labs/quake', erwartet: '.quake-model'},
  {name: 'Reisen', hash: '#journeys', erwartet: '.journey-grid'},
  {name: 'Reise', hash: '#journeys/water', erwartet: '.journey-reader'},
  {name: 'Wissensbuch', hash: '#book', erwartet: '.book-tabs'},
  {name: 'Wort im Buch', hash: '#book/words/Meter', erwartet: '[data-route-focus="book-word-target-Meter"]'},
  {name: 'Globus', hash: '#globe', erwartet: '.map-kind-tabs'},
  // Erdinneres und Tag und Nacht fehlten hier, bis der Test „Rundgang: jede Hauptansicht der App steht in ANSICHTEN“
  // (tests/browser-suites.test.mjs) sie fand (Abbau der Fehlerliste, 15.12.2026, D6).
  {name: 'Erdinneres', hash: '#layers', erwartet: '.layers-list'},
  {name: 'Tag und Nacht', hash: '#day', erwartet: '.day-state'},
  // Der Pass liegt als Dialog über der Startseite; seine Leiste brach mit der Textschrift bei großer Schrift aus den
  // Knöpfen (01.12.2026), und keine Ansicht hier zeigte ihn. Den Knopf im Kopf über seinen Namen finden, nicht über die
  // Klasse: Der Stilvergleich fährt mit diesen Ansichten auch den alten Stand, und der Umbau der Hülle benennt Klassen
  // im Kopf um (Code-Prüfung W, S1).
  {name: 'Pass', hash: '', klick: '[aria-label="Entdeckerpass öffnen"]', erwartet: '.passport-atlas[role=dialog]'},
];

// Öffnet eine Ansicht, prüft, dass es wirklich diese ist, und klappt alle Aufklapper auf.
export async function oeffneAnsicht(page, base, view, width) {
  await page.goto(base + view.hash);
  await ready(page);
  await ladeanfragen(page)();
  if (view.klick) {
    const ziel = page.locator(view.klick).first();
    await ziel.waitFor();
    const fertig = ladeanfragen(page);
    await ziel.click();
    await fertig();
  }
  if (view.schritte) {
    await view.schritte(page);
    await ladeanfragen(page)();
  }
  await page.locator(view.erwartet).first().waitFor({timeout: 15000})
    .catch(() => assert.fail(`${view.name} ${width} px: erwartete Ansicht fehlt (${view.erwartet}), gemessen würde etwas anderes`));
  await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  await ladeanfragen(page)();
}
