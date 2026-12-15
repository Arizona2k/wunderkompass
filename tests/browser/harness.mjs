// Gemeinsame Bausteine für alle Browser-Suiten:
// Vorschau-Server starten, auf die fertige Seite warten, eine Seite in einem frischen Kontext öffnen.
//
// REGELN FÜR BROWSER-TESTS (an diesem einen Ort; CLAUDE.md, Fehlerliste und Anleitungen verweisen hierher, Werkzeug-PR D).
// Fast alle späten Funde der letzten Wochen waren Rennen im Test: Der Test fragte oder drückte, bevor die Seite fertig war.
// Die Sperrklinken in tests/browser-*.test.mjs halten die üblichen Abweichungen an; was sie nicht sehen, steht als Grenze dabei.
//  1. Testhilfen werden importiert, nie nachgebaut. Wer eine Hilfe korrigiert, sucht Kopien (tests/browser-warten.test.mjs zählt
//     eigenes Warten auf den Pass-Knopf je Datei; die Zahl darf nur sinken). Übernommene Abläufe Zeile für Zeile gegen das Vorbild
//     lesen: Ein `waitForFunction` auf `activeElement` ist ein Warte-Schritt.
//  2. Seitenwechsel: `reload`, `goto` und `close` warten von selbst, bis die Seite nichts mehr lädt (scripts/seitenwechsel.mjs;
//     Wartezeit im Log unter „Wartehilfe vor Seitenwechseln“). Danach `ready`; auf einer Spiel-Adresse wartet es, bis der Spielraum
//     steht und die Seite ruht. Wer mit Absicht während des Ladens klickt, nimmt `bedienbar`. Vor einem Wechsel innerhalb der App
//     (Klick auf einen Bereich, goBack, Hash-Wechsel) wartet der Test mit `ladeanfragen`. Nach `page.route` mit Warten nur bis
//     `domcontentloaded` navigieren, und den Schritt allein viermal gleichzeitig in WebKit und Firefox proben: Eine festgehaltene
//     Anfrage hält sonst `goto` auf (ein Rot rund 30 s nach Schrittbeginn ist eine Frist, kein `assert`).
//  3. Klicks: auf etwas, das nachgeladene Teile noch verschieben können (vor allem den Fuß), mit `klickNachRuhe`; auf Antworten und
//     Weiter-Knöpfe einer Spielrunde mit `klickNachBild` (die Seite rollt im nächsten Bild); auf einen Bereich der Leiste mit
//     `bereichOeffnen` (verlangt die neue Adresse); auf „Pass neu beginnen“ mit `passNeuBeginnen` (darüber laden Teile des Passes
//     nach), auf andere Ziele weiter unten im eben geöffneten Pass erst nach `passBereit`. tests/browser-tasten.test.mjs hält
//     direkte Klicks in den Fuß, in Spielrunden, auf die Leiste und auf „Pass neu beginnen“ an.
//     `tap()` und `click()` rollen ihr Ziel vorher ganz ins Bild, am Handy bis an die Leiste (scroll-padding). Wer prüft, was mit
//     der Lage vor dem Klick geschieht, tippt mit `page.touchscreen.tap(x, y)` oder `page.mouse.click(x, y)` auf den sichtbaren
//     Teil und prüft vorher mit `elementFromPoint`, dass der Punkt das Ziel trifft (`dazuPasstZurueck`, PR #160).
//  4. Tasten: eine Taste auf ein eben fokussiertes Ziel (`focus()`, dann Enter) mit `tasteAuf`; nach einer richtigen Antwort erst
//     `fokusNachAntwort`. Viele Wege der Seite setzen den Fokus erst im nächsten Bild. Neue Stellen mit `focus()` und gleich danach
//     `press(` hält tests/browser-tasten.test.mjs an.
//  5. Dialoge: Ob der Fokus zurückkommt, prüft `fokusZurueck`, nie sofort `document.activeElement` (Radix gibt ihn einen Takt
//     später zurück); Fokus im schließenden Dialog zählt wie kein Fokus. Wer danach rollt, misst oder weiter unten klickt, schließt
//     Hilfe, Pass oder „Für Eltern“ mit `dialogSchliessen` (Escape) und den Pass per Knopf mit `passSchliessen`: Diese Dialoge rollen
//     ihren Öffner beim Zurückgeben ins Bild.
//  6. Pass lesen: mit `passWarten` und dem erwarteten Stand, nie einmal lesen: Nach einer sichtbaren Änderung (neue Runde, neues
//     Spiel, Stufenwechsel) schreibt die Seite den Pass erst in einem Effekt nach dem Zeichnen (Anfangszustand beim Öffnen,
//     app/saved-games.tsx); nur der Setter von `useSavedGame` schreibt im selben Klick. Einmal lesen ist ein Rennen, das nur in
//     einer Engine rot wird. tests/browser-pass-lesen.test.mjs zählt eigene Lesestellen je Datei, ihre Zahl darf nur sinken.
//  7. Pass schreiben: bei laufender Seite nur mit `passUmschreiben` (tests/browser-pass-schreiben.test.mjs hält andere Stellen an);
//     vor einem zweiten Aufruf neu laden. Vor dem ersten Laden (`addInitScript`) braucht es die Hilfe nicht.
//  8. Messen: Jede Ansicht prüft vor dem Messen einen erwarteten Selektor. Wer die Startseite misst, setzt
//     `festeTagesentdeckung`. Überlauf am Text selbst messen (`ueberlauf` in tests/browser/umbruch.mjs), Text gegen Rahmen mit
//     `textAusserhalb` (tests/browser/text-geometry.mjs, senkrecht mindestens 1,3-mal die Schriftgröße; nie Abstand ins Layout
//     setzen, nur weil eine Messung ohne diese Rechnung anschlägt); ist eine Prüfung nur in einer Engine rot, erst nachmessen, ob
//     die anderen blind sind. Eine Suite „alle …“ zählt Seiten und Zustände in der App (Routen, Stufen, Reiter, Dialoge), nicht in
//     der Datenliste, schreibt Ungemessenes in ihren Kommentar und klappt nach jedem Zustandswechsel Aufklappbares wieder auf.
//  9. Meldungen: Eine Hilfe für eine seltene Lücke schreibt beim Fehlschlag den Zustand mit (Feld, Fokus, Überschrift,
//     nachgeladene Teile; Fehlerbild über `withPage`), erst beim Fehlschlag. Eine eigene Meldung nennt nur ihren Fall.
// 10. Nachstellen: `QA_FRAME_DELAY_MS=150 QA_TASTEN_PAUSE_MS=300` (Stresslauf in /pruefen), im Fuß Verschieben beim Drücken
//     erzwingen. Fokuswege der Seite mit Bild: `grep -rn -A3 requestAnimationFrame app | grep -E 'focus|restoreRouteView'`.
//     Ein Rennen, das nur beim Laden auftritt, bekommt einen Testschritt ohne Warten, einmal gegen einen Build mit dem Fehler
//     geprobt. Eine korrigierte Erwartung gleich einzeln laufen lassen. Ein Fund, der nur als Kommentar in einer Suite steht,
//     kommt in die Fehlerliste (docs/fehler-nicht-wiederholen.md).
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {browserErrorArrays} from '../../scripts/browser-errors.mjs';
import {beobachteAnfragen, warteAufRuhe} from '../../scripts/seitenwechsel.mjs';
export {RUHEZEIT} from '../../scripts/seitenwechsel.mjs';
import {BEREICHE} from '../../app/kern/bereiche.ts';
import {SAVE_KEY} from '../../app/progress-storage.ts';

export const PROJECT = fileURLToPath(new URL('../..', import.meta.url));

// Leerer Bericht für eine Suite. Ältere Abläufe schreiben in checks und views.
export function newReport() {
  return {checks: [], views: [], ...browserErrorArrays()};
}

// Die Bedingung von `ready`, je Bild in der Seite abgefragt (waitForFunction schickt sie als Text; darum nur Seitenglobale).
// Eigene Funktion, damit tests/browser-warten.test.mjs sie mit einer gemessenen Rollspur prüft, ohne Browser und ohne Zufall.
export function readyRuhig(marke) {
  if (!location.hash.startsWith('#games/')) return true;
  const steht = Array.from(document.querySelectorAll('.game-room')).some(raum => raum.getClientRects().length);
  const z = window.__wkReady;
  if (!steht || z?.marke !== marke || z.y !== scrollY) {
    window.__wkReady = {marke, y: steht ? scrollY : undefined, ruhig: 0};
    return false;
  }
  return ++z.ruhig >= 5;
}

// Die Seite ist bedienbar, sobald der Entdeckerpass-Knopf aktiv ist. Auf einer Spiel-Adresse (`#games/<familie>/<id>`, etwa nach
// dem Neuladen im Spiel) wartet sie dazu, bis der Spielraum steht und die Seite sechs Bilder hintereinander nicht mehr rollt: Das
// Spiel lädt nach, und beim Einhängen rollt der Spielraum seinen Titel ins Bild (app/game-shell.tsx). Bei 1440 px rutscht die
// Kopfleiste dabei um rund 100 px nach oben; ein Klick auf „Spielen“ in diesem Augenblick verpuffte still, und das Spiel blieb offen
// (später Fund in WebKit, PR #144, `habitat-answer-semantics`; geprobt in drei Engines). Sechs statt zwei Bilder: Firefox zeigt beim
// sanften Rollen (ohne `reduce`) oft zwei gleiche Bilder mitten im Rollen (Technik-Prüfung zum zweiten späten Fund, D1). Die Marke
// je Aufruf legt den Zähler neu an. Leitet die App eine ungültige Spiel-Adresse um, endet das Warten mit der neuen Adresse. Grenze:
// Eine gemerkte Rollstelle, die erst mit ihrem Knopf kommt (scheduleRouteRestoreNachLaden in app/hash-route.ts), kann noch später
// rollen (in der Probe mit sechs Bildern 9 von 9 gedeckt, sicher ist das nicht); solche Tests warten auf diesen Knopf.
// Wer mit Absicht klickt, während das Spiel noch nachlädt, wartet nur mit `bedienbar` (unten). Nur eine echte Zeitüberschreitung
// bekommt die eigene Meldung; ein anderer Fehler (Seite geschlossen, Lauf angehalten) kommt unverändert durch.
let readyMarke = 0;
export async function ready(page) {
  await bedienbar(page);
  await page.waitForFunction(readyRuhig, ++readyMarke, {timeout: 26000}).catch(fehler => {
    if (fehler?.name !== 'TimeoutError') throw fehler;
    throw new Error('ready: Auf der Spiel-Adresse steht nach 26 s kein ruhiger Spielraum.', {cause: fehler});
  });
}

// Nur der erste Teil von `ready`: Der Entdeckerpass-Knopf ist aktiv, ein Spiel der Adresse kann noch nachladen. Für Schritte, die
// genau dieses Rennen prüfen (`zurueckImSpiel` in tests/browser/spiel-auswahl.mjs, bei 390 px mit fester Leiste unten).
export async function bedienbar(page) {
  await page.locator('[aria-label="Entdeckerpass öffnen"]:not([disabled])').waitFor({timeout: 26000});
}

// Öffnet die Suche, tippt `text` und wartet, bis die Trefferliste zu dieser Eingabe gehört. Gibt den Dialog zurück.
// Zwei Wartepunkte (CI-Lauf 45344729398, WebKit, 24.11.2026):
// 1. Erst tippen, wenn die Kapiteltexte da sind. Sie kommen meist genau dann an, wenn das Suchfeld erscheint.
//    Fiel `fill` in diesen Moment, war das Feld danach leer (in der CI und 1-mal in rund 1000 Probeläufen;
//    warum genau, ist offen, siehe BACKLOG). Diesen Moment mit echtem Tippen prüft eigens
//    `tippenWaehrendKapiteltexteKommen` (portable-flows.mjs, CI-Satz, alle drei Browser).
// 2. Erst danach die Treffer lesen: Vorher stehen dort die Startideen (erste: lab:moon).
//    „Passende Entdeckungen“ erscheint nur über Treffern zu einer Eingabe.
// Während des Wartens auf die Treffer wird das Feld laufend gelesen: Geht die Eingabe verloren, kommt sofort eine klare
// Meldung mit dem, was im Feld und im Fenster steht. Vorher wartete die Hilfe dann 30 s auf die Treffer und meldete nur
// „Timeout“ (zweiter Fall in der CI: Lauf 46686613261, WebKit, PR #130, 01.12.2026; Ursache weiter offen, BACKLOG).
export async function inSucheTippen(page, text) {
  await page.getByRole('button', {name: 'Suchen', exact: true}).click();
  const dialog = page.getByRole('dialog');
  const input = dialog.locator('input');
  await input.waitFor();
  await dialog.getByText('Kapiteltexte werden noch ergänzt …', {exact: true}).waitFor({state: 'detached'});
  await input.fill(text);
  const treffer = dialog.getByText('Passende Entdeckungen', {exact: true});
  const ende = Date.now() + 30_000;
  while (!(await treffer.isVisible())) {
    const lage = await input.evaluate(feld => {
      const fenster = feld.closest('[role="dialog"]');
      return {
        feld: feld.value,
        fokus: document.activeElement === feld ? 'Suchfeld' : document.activeElement?.outerHTML.slice(0, 80) ?? null,
        ueberschrift: fenster?.querySelector('[cmdk-group-heading]')?.textContent ?? null,
        kapiteltexte: Boolean(fenster?.textContent.includes('Kapiteltexte')),
      };
    }, null, {timeout: 2000}).catch(fehler => ({feld: null, fehler: fehler.message.split('\n')[0]}));
    if (lage.feld !== text) throw new Error(`Suche: Eingabe ${JSON.stringify(text)} ist nicht im Suchfeld angekommen (Lage: ${JSON.stringify(lage)})`);
    if (Date.now() > ende) throw new Error(`Suche: Eingabe ${JSON.stringify(text)} steht im Feld, aber nach 30 s keine „Passende Entdeckungen“ (Lage: ${JSON.stringify(lage)})`);
    await page.waitForTimeout(50);
  }
  // Auch wenn die Treffer schon beim ersten Blick da sind, muss die Eingabe im Feld stehen (Schlussprüfung, K8).
  const feld = await input.inputValue();
  if (feld !== text) throw new Error(`Suche: Treffer sichtbar, aber im Suchfeld steht ${JSON.stringify(feld)} statt ${JSON.stringify(text)}`);
  return dialog;
}

// Wartet vor einem Wechsel innerhalb der App (Klick auf einen Bereich, goBack, Wechsel der Ansicht), bis alle
// Ladeanfragen der Seite fertig sind (außer Seitenaufrufen): Bilder, Programmteile, Stile und Daten.
// Neuladen, goto und Schließen warten seit dem 24.11.2026 von selbst (scripts/seitenwechsel.mjs); dafür
// braucht es diese Hilfe nicht mehr. Aufruf: const anfragenFertig = ladeanfragen(page); … await anfragenFertig();
// oder gleich warten: await ladeanfragen(page)();
// Die Seite muss überwacht sein (ctx.monitor oder monitorBrowserErrors gleich nach newPage), sonst zählt sie erst ab hier.
export function ladeanfragen(page, {timeout} = {}) {
  beobachteAnfragen(page);
  return () => warteAufRuhe(page, {timeout});
}

// Feste „Entdeckung des Tages“ für Tests, die genau messen, was die Startseite lädt. Sie hängt vom Kalender ab
// (app/discovery-selection.ts), und an manchen Tagen braucht ihr Titel Zeichen aus latin-ext („Hōryū-ji“ am 08.12.2026,
// „Kīlauea“), dann lädt die Startseite eine vierte Schrift (Code-Prüfung 01.12.2026, B2). Gesetzt wird der Tageswert, den
// die App selbst speichert, auf eine Karte nur mit latin-Zeichen. Startmotiv und Pfad wählt die App zufällig, sie
// brauchen heute alle nur latin (92 Motive, 19 Pfade, geprüft am 01.12.2026).
export function festeTagesentdeckung(context, id = 'world:animal-african-savanna-elephant') {
  return context.addInitScript(id => {
    const d = new Date();
    const tag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    try { localStorage.setItem('wunderkompass-discovery-day', JSON.stringify({day: tag, id})); } catch {}
  }, id);
}

// Klickt erst, wenn die Seite fertig geladen hat. Für Ziele, die nachgeladene Teile darüber noch verschieben
// können, vor allem den Fuß der Startseite. Playwright prüft nur beim Drücken, was unter dem Zeiger liegt.
// Rutscht das Ziel bis zum Loslassen weg, trifft das Loslassen etwas anderes, der Klick verpufft, und
// Playwright meldet trotzdem Erfolg (CI-Lauf 45397127026, Firefox, 24.11.2026).
export async function klickNachRuhe(locator) {
  await ladeanfragen(locator.page())();
  await locator.click();
}

// Der Link eines der sechs Bereiche in der Leiste, id: 'explore'|'world'|'games'|'labs'|'journeys'|'book'. Zum Öffnen
// `bereichOeffnen` nehmen; den Locator selbst brauchen Prüfungen von Lage, Markierung und Fokus.
export function bereich(page, id) {
  const eintrag = BEREICHE.find(b => b.id === id);
  if (!eintrag) throw Error('Unbekannter Bereich: ' + id);
  return page.getByRole('navigation', {name: 'Bereiche', exact: true}).getByRole('link', {name: eintrag.wort, exact: true});
}

// Öffnet einen Bereich über die Leiste und verlangt innerhalb von 2 s seine Adresse (`#` und `ziel` aus app/kern/bereiche.ts).
// Rutscht der Link zwischen Drücken und Loslassen weg, verpufft der Klick still, und Playwright meldet trotzdem Erfolg (Regel 3);
// dann hält die Hilfe mit der Lage des Links vor und nach dem Klick an, statt dass die nächste Zeile stumm in eine Zeitgrenze
// läuft. Kein Wiederholen. Steht die Seite schon auf der Adresse (auch „Start“ auf der leeren Adresse; dort ändert der Klick sie
// nicht, app/hash-route.ts), sagt `danach`, woran man sieht, dass der Klick ankam: ein Locator, der erst nach dem Klick
// erscheint (schon vorher sichtbar beweist er nichts, die Hilfe hält dann an), oder eine Funktion, die höchstens 2 s wartet.
// Ohne `danach` hält die Hilfe dort gleich mit klarer Meldung an. Mit `wennNoetig` klickt sie dort gar nicht und kehrt zurück:
// für Schleifen und eigene Hilfen wie `open`, deren Weg davor mal auf der Adresse endet und mal nicht (nach „Alle Spiele“ oder
// einem Pass-Import im offenen Spiel steht die Seite schon auf #games); der nächste Schritt muss dann selbst warten, etwa der
// Klick auf eine Kachel. Gewartet wird im Takt von 50 ms, nicht Bild für Bild: Manche Suiten halten die Bilder der Seite
// absichtlich an (route-focus).
export async function bereichOeffnen(page, id, {tippen = false, danach, wennNoetig = false} = {}) {
  const link = bereich(page, id);
  const {ziel: name, wort} = BEREICHE.find(b => b.id === id);
  const ziel = '#' + name;
  const lage = () => link.evaluate(el => { const r = el.getBoundingClientRect(); return {oben: Math.round(r.top), links: Math.round(r.left), scrollY: Math.round(scrollY)}; }, undefined, {timeout: 1000})
    .then(JSON.stringify, () => 'unbekannt');
  const jetzt = await page.evaluate(() => location.hash);
  const schonDa = jetzt === ziel || (ziel === '#home' && !jetzt);
  if (schonDa && wennNoetig) return;
  if (schonDa && !danach) throw new Error(`bereichOeffnen: Die Seite steht schon auf ${jetzt || 'der leeren Adresse (gilt als #home)'}; mit {danach} sagen, woran man sieht, dass der Klick auf „${wort}“ ankam`);
  if (schonDa && typeof danach !== 'function' && await danach.isVisible()) throw new Error(`bereichOeffnen: {danach} ist schon vor dem Klick auf „${wort}“ sichtbar und beweist darum nichts`);
  await link.waitFor();
  const vorher = await lage();
  if (tippen) await link.tap(); else await link.click();
  try {
    if (!schonDa) await page.waitForFunction(ziel => location.hash === ziel, ziel, {timeout: 2000, polling: 50});
    else if (typeof danach === 'function') await danach();
    else await danach.waitFor({timeout: 2000});
  } catch (fehler) {
    const adresse = await page.evaluate(() => location.hash).catch(() => 'unbekannt');
    const fehlt = schonDa ? 'nicht eingetreten, was {danach} verlangt' : `die Adresse ${adresse || '(leer)'} statt ${ziel}`;
    throw new Error(`bereichOeffnen: Klick auf „${wort}“ verpufft? Nach 2 s ist ${fehlt}; Link vorher ${vorher}, nachher ${await lage()}`, {cause: fehler});
  }
}

// Öffnet die Hilfe so, wie ein Kind sie findet: „So geht’s“ auf der Startseite, in jeder Breite (kern.css). Gibt den Knopf
// zurück, der nach dem Schließen den Fokus bekommt. Der Test wartet auf den Knopf, statt im Augenblick zu fragen, ob er schon
// da ist; der frühere Umweg über den Fuß war seit dem neuen Kopf toter Code ([Zeitfehler](../../docs/entwurf/2026-11-25-zeitfehler-browsertests.md), Soll 1).
// Allgemein gilt: Schließt ein Klick auf einen Bereich ein offenes Spiel, Labor oder eine Reise (useZurUebersicht, per Effekt),
// ist das alte Bild noch kurz da. Ein Test wartet dann auf etwas, das nur die Übersicht hat, und zählt nicht das alte Bild.
export async function hilfeOeffnen(page) {
  const kurz = page.getByRole('button', {name: 'So geht’s', exact: true});
  await kurz.waitFor();
  await tasteAuf(kurz);
  return kurz;
}

// Startet `vite preview` für einen gebauten Stand auf einem freien Port.
// Fertig ist der Server erst, wenn er sein eigenes Startsignal schreibt UND /world.json liefert.
// So kann ein alter Server auf demselben Port die Bereitschaft nicht vortäuschen.
export async function startPreview({dist = process.env.QA_DIST ?? 'dist', port} = {}) {
  port ??= await freePort();
  const child = spawn(process.execPath, ['tests/browser/preview-server.mjs'], {
    cwd: PROJECT,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {...process.env, QA_PORT: String(port), QA_DIST: path.resolve(PROJECT, dist)},
  });
  running.add(child);
  child.once('exit', () => running.delete(child));
  let log = '';
  child.stdout.on('data', chunk => { log += chunk; });
  child.stderr.on('data', chunk => { log += chunk; });

  const base = 'http://127.0.0.1:' + port;
  const stop = () => new Promise(resolve => {
    if (child.exitCode !== null || child.signalCode !== null) return resolve();
    child.once('exit', () => resolve());
    child.kill('SIGTERM');
  });

  for (let attempt = 0; attempt < 46; attempt++) {
    if (child.exitCode !== null) throw Error('Vorschau-Server hat sich beendet:\n' + log);
    if (log.includes('WK_PREVIEW_READY ' + port) && await answers(base + '/world.json')) return {base, port, stop};
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  await stop();
  throw Error('Vorschau-Server antwortet nicht:\n' + log);
}

// Init-Skript für einen Kontext: hält am Ende jedes Klicks fest, wo der Fokus liegt (`window.__fokusNachKlick`).
// Der Lauscher auf window läuft nach Reacts Lauscher an der Wurzel und, bei echten Eingaben, nach dessen Microtasks.
// So prüft ein Test „Fokus noch im Klick“, egal wie schnell der Rechner das nächste Bild zeichnet (Code-Prüfung flushSync, Befund 1).
// Zu Beginn jedes Klicks (Capture-Phase auf window, läuft zuerst) wird der Wert geleert: Hält ein Handler das Ereignis
// unterwegs an, bleibt kein alter Wert vom vorigen Klick stehen, und der Test wird rot statt still grün (Code-Nachprüfung Fokus-Tests, Befund 1).
export const FOKUS_NACH_KLICK = () => {
  window.addEventListener('click', () => { window.__fokusNachKlick = null; }, true);
  window.addEventListener('click', () => { window.__fokusNachKlick = document.activeElement; });
};

// Prüft, dass der Fokus nach dem Schließen eines Dialogs auf `ziel` liegt (z. B. dem Knopf, der ihn geöffnet hat).
// Radix-Dialoge geben den Fokus erst einen Takt nach dem Entfernen zurück (`setTimeout(…, 0)` in FocusScope).
// Eine Prüfung gleich nach dem Verschwinden kann darum vor diesem Takt kommen, unter Last vor allem in WebKit
// (Engine-Schnellprüfung PR #119). Deshalb kurz warten; kommt der Fokus nicht an, bleibt der Test rot.
// Gefragt wird jedes Mal über den Locator, nicht über einen festgehaltenen Knoten: Zeichnet React den Knopf neu,
// zählt der neue (Technik-Prüfung zum Fund, Befund 1).
export async function fokusZurueck(ziel, nachricht, timeout = 5000) {
  const hatFokus = () => ziel.evaluate(el => el === document.activeElement);
  const ende = Date.now() + timeout;
  while (!(await hatFokus()) && Date.now() < ende) await new Promise(fertig => setTimeout(fertig, 50));
  assert.equal(await hatFokus(), true, nachricht);
}

// Schließt einen Begleiter-Dialog (Hilfe, Pass, Für Eltern) mit Escape und wartet, bis der Fokus wieder auf
// `oeffner` liegt. Diese Dialoge rollen ihren Öffner dabei in die Mitte, wenn er nicht im Bild ist
// (`returnGuideFocus` in `app/earth-explorer.tsx`). Wer gleich nach dem Verschwinden rollt, Lagen misst oder klickt,
// trifft eine Seite, die einen Takt später springt (Engine-Schnellprüfung WebKit, PR #131: nach dem Rollen ans
// Seitenende holte die Hilfe „So geht’s“ zurück ins Bild). Die Suche gibt den Fokus ohne Rollen zurück
// und merkt sich nur das aktive Element (in WebKit nach einem Klick keins), dort gilt das nicht.
export async function dialogSchliessen(page, dialog, oeffner, nachricht) {
  await page.keyboard.press('Escape');
  await dialog.waitFor({state: 'hidden'});
  await fokusZurueck(oeffner, nachricht);
}

// Wie `dialogSchliessen`, nur für den Entdeckerpass und mit seinem Knopf „Entdeckerpass schließen“ statt Escape: `art` ist
// 'klick', 'tippen' oder 'taste' (Eingabetaste über `tasteAuf`). Wartet, bis der Pass weg ist und der Fokus wieder auf `oeffner`
// liegt (sonst „Entdeckerpass öffnen“). Ein Klick, der verpufft, hält so gleich an, statt dass die nächsten Schritte hinter dem
// offenen Pass ins Leere laufen. Nach „Pass neu beginnen“ springt die Seite hinter dem Pass 5 bis 14 ms nach dem Verschwinden an
// den Anfang, wenn der Fokus auf „Entdeckerpass öffnen“ zurückkommt (Nachprüfung 2 „Zurück im Spiel“, T1, gemessen in drei
// Engines). tests/browser-tasten.test.mjs hält Klick, Tippen und `activate(` auf den Knopf außerhalb dieser Datei an.
export async function passSchliessen(page, optionen = {}) {
  if (typeof optionen !== 'object') throw new Error('passSchliessen: Optionen als {art, oeffner, nachricht} angeben, nicht als ' + typeof optionen);
  const {art = 'klick', oeffner = page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}),
    nachricht = 'nach dem Schließen liegt der Fokus wieder auf „Entdeckerpass öffnen“'} = optionen;
  const knopf = page.getByRole('button', {name: 'Entdeckerpass schließen', exact: true});
  if (art === 'klick') await knopf.click();
  else if (art === 'tippen') await knopf.tap();
  else if (art === 'taste') await tasteAuf(knopf);
  else throw new Error(`passSchliessen: unbekannte art „${art}“, erlaubt sind klick, tippen und taste`);
  await page.locator('.passport-dialog').waitFor({state: 'hidden'});
  await fokusZurueck(oeffner, nachricht);
}

// Klickt im offenen Pass auf „Pass neu beginnen“ und gibt die Bestätigung zurück (alertdialog), sobald sie da ist. Über dem Knopf
// stehen nachgeladene Teile („Deine Lernwege“ und „Deine Sicherung“, über Suspense): In Firefox rutscht er nach dem Öffnen binnen 0,4 s
// um rund 1700 px nach unten (gemessen am 15.12.2026). Ein Klick in dieser Zeit verpufft, und „Pass zurücksetzen“ kommt nie
// (später Fund PR #160, Engine-Schnellprüfung Firefox, Lauf 49617591425, Suite `spiel-auswahl`). Darum erst nach Ruhe klicken
// (Regel 3), und vorher mit `passBereit` warten, bis kein Teil des Passes mehr lädt: Ob Playwright Anfragen sieht, die der Worker
// der Seite bedient (`clients.claim` in build/learning-worker.js), ist nicht belegt; dann deckte nur die Ruhezeit das Rutschen
// (Technik-Prüfung zum späten Fund, D1). Kommt die Bestätigung trotzdem nicht, sagt die Meldung das gleich, mit Lage des Knopfs,
// übrigen Platzhaltern und Fokus (Regel 9), statt dass der nächste Knopf 30 s sucht. Nur eine echte Zeitüberschreitung bekommt
// diese Meldung, ein anderer Fehler kommt unverändert durch (wie bei `ready`). Die Seitenfunktion bekommt die Auswahl der
// Platzhalter als Argument: Eine Konstante dieser Datei gibt es in der Seite nicht, und die Meldung sagte nur „nicht lesbar“
// (Schluss-Nachprüfung PR #160, N1); tests/browser-warten.test.mjs löst den Fall ohne Browser aus.
// tests/browser-tasten.test.mjs hält Klick, Tippen und `activate(` auf den Knopf außerhalb dieser Datei an.
export async function passNeuBeginnen(page) {
  const knopf = page.getByRole('button', {name: 'Pass neu beginnen', exact: true});
  await passBereit(page);
  await klickNachRuhe(knopf);
  const bestaetigung = page.getByRole('alertdialog');
  await bestaetigung.waitFor({timeout: 10000}).catch(async fehler => {
    if (fehler?.name !== 'TimeoutError') throw fehler;
    const lage = await page.evaluate(auswahl => {
      const ziel = [...document.querySelectorAll('.passport-dialog button')].find(b => b.textContent.trim() === 'Pass neu beginnen');
      const rahmen = ziel?.getBoundingClientRect();
      const fokus = document.activeElement;
      return {
        knopf: rahmen ? {oben: Math.round(rahmen.top), links: Math.round(rahmen.left)} : 'nicht da',
        platzhalter: document.querySelectorAll(auswahl).length,
        fokus: fokus === document.body ? 'BODY' : fokus?.outerHTML.slice(0, 90),
      };
    }, PASS_PLATZHALTER).catch(() => 'nicht lesbar');
    throw new Error(`„Pass neu beginnen“ geklickt, aber die Bestätigung kam nicht (Klick verpufft?): ${JSON.stringify(lage)}`, {cause: fehler});
  });
  return bestaetigung;
}

// Wartet, bis im offenen Entdeckerpass kein nachgeladener Teil mehr seinen Platzhalter zeigt (`LearningStatus` mit
// `data-tone="loading"` aus app/learning-components.tsx, Suspense für „Deine Lernwege“ und „Deine Sicherung“ in
// app/earth-explorer.tsx). Erst dann stehen die Knöpfe darunter fest; vorher rutschen sie beim ersten Öffnen um rund 1700 px
// (Firefox, 15.12.2026). Für Klicks und Tippen auf Ziele unter diesen Teilen (`passNeuBeginnen`, `passAuf` in
// tests/browser/spiel-auswahl.mjs).
const PASS_PLATZHALTER = '.passport-dialog [data-learning-component="status"][data-tone="loading"]';
export async function passBereit(page) {
  await page.locator('.passport-dialog').waitFor();
  await page.waitForFunction(auswahl => !document.querySelector(auswahl), PASS_PLATZHALTER, {timeout: 15000}).catch(fehler => {
    if (fehler?.name !== 'TimeoutError') throw fehler;
    throw new Error('passBereit: Im Entdeckerpass lädt nach 15 s noch ein Teil (Platzhalter wie „Deine Lernwege kommen gleich …“ steht noch da).', {cause: fehler});
  });
}

// Nach einer richtigen Antwort setzt die Seite den Fokus erst im nächsten Bild in den Rückmeldekasten (`zurRueckmeldung` in
// `app/kern/spiel-fokus.ts`). Wer danach mit der Tastatur weitermacht (`focus()` auf einen anderen Knopf, dann Enter), wartet
// erst darauf. Kommt das Bild zwischen `focus()` und Enter, springt der Fokus auf „Nächste Aufgabe“, und Enter trifft diesen Knopf
// (später Fund PR #135, Engine-Schnellprüfung WebKit). Der Stresslauf allein findet das nicht, er schiebt das Bild hinter den
// Tastendruck. Nachstellen lässt es sich mit `QA_FRAME_DELAY_MS=150` und einer Pause zwischen `focus()` und Enter.
// Nach einer falschen Antwort bleibt der Fokus auf der gewählten Antwort, dort gilt das nicht.
// Schlägt das Warten fehl oder ist der Raum nicht genau einmal da, nennt die Meldung, wo der Fokus liegt (Fehlerliste: „Hilfe verspricht
// eine klare Meldung“; Code-Prüfung B1, S5).
// `raum` (ein Locator, z. B. der Spielraum) grenzt die Suche ein: `.lab-feedback` gibt es auch in Laboren, ein Rückmeldekasten
// außerhalb des Raums zählt dann nicht (Nachprüfung 4 „Zurück im Spiel“, S1).
export async function fokusNachAntwort(page, raum) {
  let knoten = null;
  try {
    if (raum) knoten = await raum.elementHandle();
    await page.waitForFunction(raum => {
      const aktiv = document.activeElement;
      return !!aktiv?.closest('.lab-feedback, .game-feedback') && (!raum || raum.contains(aktiv));
    }, knoten, {timeout: 5000});
  } catch (fehler) {
    const fokus = await fokusLage(page);
    const grund = raum && !knoten ? 'Der Raum war nicht genau einmal zu finden' : `Der Fokus kam nach 5 s nicht in den Rückmeldekasten${raum ? ' im Raum' : ''}`;
    throw new Error(`fokusNachAntwort: ${grund}, der Fokus liegt auf ${fokus}`, {cause: fehler});
  } finally {
    await knoten?.dispose().catch(() => {});
  }
}

// Wo der Fokus gerade liegt, kurz für Fehlermeldungen; ist die Seite weg, sagt die Antwort das.
export function fokusLage(page) {
  return page.evaluate(() => !document.activeElement || document.activeElement === document.body ? 'BODY' : document.activeElement.outerHTML.slice(0, 90)).catch(() => 'unbekannt (Seite weg)');
}

// Wartet das nächste Bild der Seite ab und danach einen Takt (plus `pause` Millisekunden). Was die Seite vorher für das nächste
// Bild angemeldet hat, läuft dabei zuerst, auch im Stresslauf (die Bremse in `stresslauf.mjs` hält die Reihenfolge).
export function bildAbwarten(page, pause = 0) {
  return page.evaluate(pause => new Promise(fertig => requestAnimationFrame(() => setTimeout(fertig, pause))), pause);
}

// Schreibt den Pass um, während die Seite läuft. Kurz nach jedem Laden und nach jeder Änderung speichert die Seite selbst
// (`flush` in app/local-progress-store.ts): erst ins Journal (localStorage), dann in die Datenbank, dann wieder ins Journal, und
// dabei zählt sie die Fassung (`revision`) hoch. Eine Änderung des Tests mit alter Fassung hält sie für veraltet und schreibt ihren
// Stand darüber (später Fund in WebKit, PR #144: `offline-cold` sah nach dem Neuladen die alte Reihe). Darum wartet die Hilfe,
// bis die Seite ruht: zweimal hintereinander nach einem Bild und einem Takt dasselbe Journal, und Journal und Datenbank tragen
// dieselbe Fassung. So laufen auch Effekte vorher, die nach dem Laden ihren Stand schreiben (`useSavedGame`). Dann ändert sie in
// einem Schritt und schreibt mit der nächsten Fassung und einer neueren Zeit (`updatedAt`). `aendern(save, arg)` läuft in der
// Seite; es darf nur `save` und `arg` benutzen, sein Rückgabewert kommt zurück. Ruht der Pass nach 10 s nicht, hält die Hilfe
// mit beiden Fassungen an. Vor dem ersten Laden (`addInitScript`) braucht es die Hilfe nicht. Grenzen (Nachprüfung PR #144):
// - Danach neu laden: Die Seite erfährt vom Schreiben im selben Tab nichts, die Datenbank bleibt eine Fassung zurück. Ein zweiter
//   Aufruf ohne Neuladen dazwischen hält darum nach 10 s an.
// - Ein Effekt, der erst zwei Bilder später schreibt, kann noch darüberschreiben. Gleich nach einem Wechsel auf eine nachgeladene
//   Ansicht wäre die Hilfe fertig, bevor die Ansicht ihren Stand schreibt: erst auf die Ansicht warten.
// - Ohne beschreibbare Datenbank (wie in tests/browser/storage-feedback.mjs) hält sie nach 10 s an.
// Den Ablauf prüft tests/pass-umschreiben.test.mjs gegen den echten Speicher.
export function passUmschreiben(page, aendern, arg) {
  const schluessel = JSON.stringify(SAVE_KEY);
  const schritt = new Function('arg', `return (async () => {
const bild = () => new Promise(weiter => requestAnimationFrame(() => setTimeout(weiter, 0)));
// Liest nur die Fassung in der Datenbank, ohne eine leere anzulegen. Eine lesende Transaktion wartet, bis eine schreibende
// der Seite fertig ist (geprobt in Chromium, Firefox und WebKit, 08.12.2026). undefined: Der Browser hat keine Datenbank;
// null: noch kein Pass darin.
const dbFassung = () => typeof indexedDB === 'undefined' ? Promise.resolve(undefined) : new Promise((fertig, fehler) => {
  const anfrage = indexedDB.open('earth-explorer');
  anfrage.onupgradeneeded = () => anfrage.transaction.abort();
  anfrage.onerror = () => fertig(null);
  anfrage.onsuccess = () => {
    const db = anfrage.result;
    if (!db.objectStoreNames.contains('saves')) { db.close(); fertig(null); return; }
    const lesen = db.transaction('saves', 'readonly').objectStore('saves').get('main');
    lesen.onsuccess = () => { db.close(); fertig(lesen.result ? (lesen.result.revision ?? 0) : null); };
    lesen.onerror = () => { db.close(); fehler(lesen.error); };
  };
});
const ende = Date.now() + 10000;
let ruhig = 0, letzte = null, journal = null, db = null;
while (ruhig < 2) {
  if (Date.now() > ende) throw new Error('passUmschreiben: Der Pass ruht nach 10 s nicht (Journal: Fassung ' + (journal ? journal.revision ?? 0 : 'fehlt') + ', Datenbank: Fassung ' + (db ?? 'fehlt') + '). Schon einmal umgeschrieben? Danach erst neu laden.');
  await bild();
  db = await dbFassung();
  const roh = localStorage.getItem(${schluessel});
  journal = roh ? JSON.parse(roh) : null;
  const gleich = roh !== null && (db === undefined || db === (journal.revision ?? 0));
  ruhig = !gleich ? 0 : roh === letzte ? ruhig + 1 : 1;
  letzte = roh;
}
const save = JSON.parse(localStorage.getItem(${schluessel}));
const ergebnis = (${aendern.toString()})(save, arg);
save.revision = (save.revision ?? 0) + 1; // Journal und Datenbank tragen hier dieselbe Fassung.
save.updatedAt = new Date(Math.max(Date.now(), (Date.parse(save.updatedAt) || 0) + 1)).toISOString();
localStorage.setItem(${schluessel}, JSON.stringify(save));
return ergebnis;
})();`);
  return page.evaluate(schritt, arg);
}

// Wartet, bis der Pass in der Seite den erwarteten Stand hat, und gibt zurück, was `pruefung` dann liefert (Regel 6).
// `pruefung(save, arg)` läuft in der Seite, bekommt den Pass als Objekt und darf nur `save` und `arg` benutzen; solange es noch
// keinen Pass gibt, wird sie nicht gefragt. Sie nennt den erwarteten Stand (die neue Runde, die zweite Antwort), nicht nur „da“:
// Der alte Stand ist oft schon da. Wirft sie (der Spielstand fehlt noch), wartet die Hilfe weiter. Liefert sie nach `timeout` ms
// nichts Wahres, hält die Hilfe mit `meldung` an und schreibt den Pass-Stand dazu: Fassung und Zeit des Journals, die Spielstände
// in `gameSessions`, den letzten Fehler der Prüfung und, mit `zeige(save, arg)`, einen eigenen Ausschnitt (Muster `neueRunde` in
// tests/browser/spiel-auswahl.mjs). Bricht das Warten aus einem anderen Grund ab (etwa Seite geschlossen), sagt die Meldung
// das; nach einem Neuladen fragt Playwright im neuen Dokument weiter.
export async function passWarten(page, pruefung, arg, {meldung = 'der erwartete Stand', timeout = 5000, zeige} = {}) {
  const lesen = `const roh = localStorage.getItem(${JSON.stringify(SAVE_KEY)}); const save = roh ? JSON.parse(roh) : null;`;
  const warten = new Function('arg', `${lesen} if (!save) return false;
try { const wert = (${pruefung.toString()})(save, arg); delete globalThis.__passWartenFehler; return wert; } catch (fehler) { globalThis.__passWartenFehler = String(fehler); return false; }`);
  try {
    await page.evaluate(() => { delete globalThis.__passWartenFehler; });
    const handle = await page.waitForFunction(warten, arg, {timeout});
    const wert = await handle.jsonValue();
    await handle.dispose();
    return wert;
  } catch (fehler) {
    const ausschnitt = zeige ? `try { stand.ausschnitt = (${zeige.toString()})(save, arg); } catch (f) { stand.ausschnitt = 'zeige warf: ' + f; }` : '';
    const stand = await page.evaluate(new Function('arg', `${lesen} if (!save) return null;
const stand = {revision: save.revision ?? 0, updatedAt: save.updatedAt, spiele: Object.keys(save.progress?.gameSessions ?? {})};
if (globalThis.__passWartenFehler) stand.fehlerDerPruefung = globalThis.__passWartenFehler;
${ausschnitt} return stand;`), arg)
      .then(wert => wert === null ? 'noch kein Pass' : JSON.stringify(wert), grund => `unbekannt (${String(grund?.message ?? grund).split('\n')[0]})`);
    const was = fehler?.name === 'TimeoutError' ? `${meldung} kam nach ${timeout} ms nicht im Pass an` : `Warten brach ab (${String(fehler?.message ?? fehler).split('\n')[0]}), erwartet war: ${meldung}`;
    throw new Error(`passWarten: ${was}; dort steht ${stand}`, {cause: fehler});
  }
}

// Klickt (oder tippt, `{tippen: true}`) in einer Spielrunde erst nach dem nächsten Bild. Nach einer Antwort rollt die Seite im
// nächsten Bild den Rückmeldekasten ins Bild (`zurRueckmeldung`), nach „Nächste Aufgabe“ und „Noch eine Runde“ zum Spielbrett
// (`zurFrage`, beide in app/kern/spiel-fokus.ts). Rollt sie zwischen Drücken und Loslassen, trifft das Loslassen ein anderes
// Ziel: Der Klick verpufft still, und Playwright meldet trotzdem Erfolg (Firefox mit `QA_FRAME_DELAY_MS=150` und zwei Suiten
// gleichzeitig: spiel-auswahl in 3 von 8 Läufen, animal-game-saves in 2 von 8, 08.12.2026). Darum nehmen Klicks auf Antworten
// und auf die Weiter-Knöpfe einer Spielrunde diese Hilfe (`tests/browser-tasten.test.mjs` hält neue Stellen an).
// Grenze: Sie wartet genau ein Bild. Ketten aus mehreren Bildern (`zurSpielkarte`) fängt sie nicht.
export async function klickNachBild(ziel, {tippen = false} = {}) {
  await bildAbwarten(ziel.page());
  await (tippen ? ziel.tap() : ziel.click());
}

// Pause in Millisekunden, die `tasteAuf` nach dem Bild zusätzlich wartet: `QA_TASTEN_PAUSE_MS`, sonst 0.
// Der Stresslauf in /pruefen setzt sie neben `QA_FRAME_DELAY_MS`: So kommen auch Ketten aus mehreren Bildern
// und kurze Takte vor dem Tastendruck an (Nachprüfung 4 „Zurück im Spiel“, Idee 1). `run.mjs` prüft den Wert beim Start.
export function tastenPauseMs(wert = process.env.QA_TASTEN_PAUSE_MS) {
  if (wert === undefined) return 0;
  if (!/^\d+$/.test(wert)) throw new Error('QA_TASTEN_PAUSE_MS muss eine ganze Zahl ab 0 sein (Millisekunden, ohne Einheit), nicht ' + JSON.stringify(wert));
  return Number(wert);
}

// Drückt eine Taste (meist Enter) auf `ziel`, aber erst, wenn der Fokus dort ruhig liegt. Viele Wege der Seite setzen den
// Fokus erst im nächsten Bild (requestAnimationFrame). Kommt dieses Bild zwischen `focus()` und dem Tastendruck, trifft die
// Taste ein anderes Ziel (später Fund PR #135: Enter traf „Nächste Aufgabe“; Fehlerliste „Eingabe, während die Seite noch rollt
// oder den Fokus setzt“). Fokuswege mit Bild, Stand 07.12.2026
// (finden mit `grep -rn -A3 requestAnimationFrame app | grep -E 'focus|restoreRouteView'`):
//   - nach einer Antwort `zurRueckmeldung` und `zurFrage` (app/kern/spiel-fokus.ts), „Noch einmal raten“ (app/kern/karte/rate-mal.tsx)
//   - am Spielende „Spielstempel sammeln“ (world-games.tsx, knowledge-challenge-game.tsx, classic-reason-game.tsx),
//     am Reiseende „Reisestempel sammeln“ (learning-journeys.tsx), „Zur nächsten Station“ (world-reader.tsx)
//   - Ordnen (app/kern/karte/ordne-richtig.tsx, learning-games.tsx), nächste Quizfrage am Globus (earth-explorer.tsx)
//   - zurück zur Spielkarte (`zurSpielkarte`, earth-explorer.tsx, bis zu 20 Bilder) und Rücksprung nach dem Laden
//     (`scheduleRouteRestoreNachLaden`, app/hash-route.ts), Neuigkeiten (app/kern/neuigkeiten-ansicht.tsx)
// Ablauf: `focus()`, ein Bild und danach einen Takt abwarten (plus `QA_TASTEN_PAUSE_MS`), prüfen, dass der Fokus noch auf
// `ziel` liegt, erst dann drücken; sonst hält die Hilfe mit Meldung an. Der Rückruf der Seite wurde vor dem eigenen angemeldet
// und läuft darum zuerst, auch im Stresslauf (`QA_FRAME_DELAY_MS`, die Bremse hält die Reihenfolge).
// Grenze: Ketten aus mehreren Bildern (`zurSpielkarte`) und spätere Takte fängt sie nur, wenn sie vor dem Ende der Pause fertig
// sind; darum setzt der Stresslauf eine Pause. Mausklicks und Tippen hängen nicht am Fokus, wohl aber am Rollen: `klickNachBild`.
// Neue Stellen mit `focus()` und gleich danach `press(` hält `tests/browser-tasten.test.mjs` an.
export async function tasteAuf(ziel, taste = 'Enter') {
  const page = ziel.page();
  await ziel.focus();
  await bildAbwarten(page, tastenPauseMs());
  // Ist das Ziel nach dem Bild weg (neu gezeichnet, Seite gewechselt), meldet die Hilfe nach 5 s, wo der Fokus liegt (Code-Prüfung B1, S5).
  const lage = await ziel.evaluate(el => {
    const aktiv = document.activeElement;
    const kurz = knoten => !knoten || knoten === document.body ? 'BODY' : knoten.outerHTML.slice(0, 90);
    return {ruhig: el === aktiv, ziel: kurz(el), fokus: kurz(aktiv)};
  }, undefined, {timeout: 5000}).catch(async fehler => {
    throw new Error(`tasteAuf: Vor ${taste} war das Ziel nicht mehr genau einmal da, der Fokus liegt auf ${await fokusLage(page)}`, {cause: fehler});
  });
  if (!lage.ruhig) throw new Error(`tasteAuf: Vor ${taste} sprang der Fokus von ${lage.ziel} auf ${lage.fokus}`);
  await page.keyboard.press(taste);
}

// Öffnet die Startseite in einem frischen Kontext, wartet auf Bereitschaft und ruft `fn(page)` auf.
// `isMobile` kennt nur Chromium; andere Engines bekommen bei Touch nur `hasTouch`.
// Scheitert `fn`, liegt ein Bild der Seite als `fehler-<breite>.png` bei den Bildern der Suite; die CI lädt es mit hoch.
// Ohne Bild ließ sich der Suchfehler vom 01.12.2026 (PR #130) nicht mehr nachvollziehen.
// `vorbereiten(context)` läuft vor dem ersten Laden, z. B. `context => festeTagesentdeckung(context, id)`.
export async function withPage(ctx, {width, height, touch = false, vorbereiten}, fn) {
  const context = await ctx.browser.newContext({
    viewport: {width, height},
    reducedMotion: 'reduce',
    ...(touch ? {hasTouch: true} : {}),
    ...(touch && ctx.engine === 'chromium' ? {isMobile: true} : {}),
  });
  let page;
  try {
    if (vorbereiten) await vorbereiten(context);
    page = await context.newPage();
    ctx.monitor(page);
    await page.goto(ctx.base);
    await ready(page);
    await fn(page);
  } catch (fehler) {
    if (page && ctx.shots) await page.screenshot({path: path.join(ctx.shots, `fehler-${width}.png`), timeout: 5000}).catch(() => {});
    throw fehler;
  } finally {
    await context.close();
  }
}

const running = new Set();
process.once('exit', () => { for (const child of running) child.kill('SIGTERM'); });

// Ein freier Port für Suiten, die einen eigenen Testserver starten.
export function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const {port} = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

async function answers(url) {
  try {
    return (await fetch(url, {signal: AbortSignal.timeout(1300)})).ok;
  } catch {
    return false;
  }
}
