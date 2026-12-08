# Technik-Prüfung zum zweiten späten Fund in PR #144 (`ready` im Spiel)

Helfer: `technik-pruefer`, 08.12.2026. Geprüfte Stände: `1e100a8c` und `139a8b26` (der zweite kam während der Prüfung dazu). Auftrag: Ursache und Gegenmittel des zweiten späten Funds (Engine-Schnellprüfung WebKit auf `a74c82b6`, `habitat-answer-semantics`: Klick auf „Spielen“ verpuffte, während das nachgeladene Spiel die Kopfleiste wegrollte) prüfen, Verträglichkeit, Suiten vor dem Merge, Fehlerliste, Unterlagen, Ideen des `schluss-pruefer`.

**Ergebnis:** Die Ursache ist schlüssig belegt, und das Gegenmittel trifft den gemeldeten Fall. Ganz deckt es ihn nicht: Firefox rollt bei normaler Bewegung (ohne `reduce`) sanft und zeigt dabei oft zwei gleiche Bilder hintereinander, sodass `ready` zu früh fertig ist. Außerdem hat `learning-tasks.mjs` eine eigene Kopie des alten `ready` und klickt genau im Muster des Funds.

Die CI auf `1e100a8c` ist grün: Pflicht-Check, Firefox und WebKit. Für `139a8b26` liefen die Checks beim Ende der Prüfung noch. `139a8b26` behebt schon zwei Dinge, die sonst gemeldet worden wären: den absichtlichen Schritt „ohne Warten“ in `zurueckImSpiel` (jetzt `bedienbar`) und die Sätze in `CLAUDE.md` und der Fehlerliste.

## Befunde

### Dringend (vor dem Merge, beides klein)

**D1. Zwei Abfragen reichen in Firefox nicht.**
- Fundstelle: `tests/browser/harness.mjs`, `ready`, die Bedingung `vorher === scrollY`.
- Beleg aus Proben bei 1440 px, normale Bewegung (`html{scroll-behavior:smooth}`, `app/globals.css:17`):
  - Firefox: `ready` war 3 von 3 Mal zu früh fertig, bei y 283, 270 und 348 statt 109. Die Spur zeigt Doppelbilder mitten im Rollen, z. B. `[284,283,283,276,262,…]`.
  - Chromium zeigte einmal ebenfalls `[0,0,3,19,…]`.
  - Gemerkte Rollstelle (Zurück aus der Karte ins Spiel, dann Neuladen, 1280×600, `reduce`): In Firefox war `ready` 1 von 3 Mal bei y 109 fertig, danach rollte `scheduleRouteRestoreNachLaden` auf 533.
  - Mit „sechs ruhige Bilder hintereinander“ (`n >= 5`) waren alle 15 Läufe bei sanftem Rollen in drei Engines und alle 9 bei der gemerkten Stelle in Ordnung (kleine Stichprobe).
- Einordnung: In 10 von 10 Läufen je Engine kam „Spielen“ trotz des zu frühen `ready` an. Ein verpuffter Klick ist bei sanftem Rollen also nicht belegt. Falsch ist aber das Versprechen „rollt nicht mehr“ in `CLAUDE.md`, im Kommentar und im CHANGELOG („zwei Abfragen lang“).
- Vorschlag: In `ready` sechs ruhige Bilder verlangen; den Zähler je Aufruf neu anlegen (Marke als `arg`), weil `window.__wkReadyRollstelle` sonst über mehrere Aufrufe im selben Dokument stehen bleibt; dazu ein Schritt in `spiel-auswahl` (1440 px, `no-preference`): `scrollY` direkt nach `ready` gleich `scrollY` 1 s später, Gegenprobe mit zwei Abfragen rot. Kosten: unter `QA_FRAME_DELAY_MS=150` rund 0,9 s je `ready` auf einer Spiel-Adresse, sonst rund 0,1 s.

**D2. Eigene Kopien des alten `ready` übernehmen die Korrektur nicht.**
- Fundstelle: `tests/browser/learning-tasks.mjs:12` (`const ready=page=>…Entdeckerpass öffnen…waitFor()`), benutzt in Zeile 54 und 55: `reload(); ready(page); game(...)`. `game()` klickt sofort „Spielen“ in der Leiste.
- Läuft bei 320 und 1440 px, bei 1440 mit `reducedMotion:'no-preference'`: in `journeys` (Chromium, 28,8 min in der Vollprüfung, über `learning-corrections.mjs`) und in `engine-journeys` (Firefox 19,9 min, WebKit 15,3 min, über `journeySupportView`, `journeys.mjs:295`).
- Probe mit dem alten Warten, 1440 px, sanft: WebKit 1 von 12 verpufft (Adresse blieb `#games/world/habitats`), Chromium und Firefox 0 von 12.
- 19 Dateien haben eine eigene `ready`-Kopie, rund 30 Stellen warten direkt auf den Pass-Knopf. Für Spiele relevant ist nach der Suche nur `learning-tasks.mjs`.
- Vorschlag: `ready` dort aus `harness.mjs` importieren; Sperrklinke gegen Kopien (B1).

### Bald

**B1. Fehlerliste: Platz für eine Zeile mit echtem Gegenmittel.** Stand 39 992 Bytes; Zeile 60 deckt den Fund schon ab. Es fehlt die Lehre aus D2: Eine kopierte Testhilfe bekommt Verbesserungen der Hilfe nicht mit. Platz: die Zeilen 36 bis 38 (Silbentrennung zu breit, `overflow-wrap: anywhere` in Knöpfen, feste 95-px-Spalte; alle vom 01.12., alle mit Gegenmittel in `umbruch-karten`) zu einer Zeile zusammenlegen (etwa 450 Bytes), den gestrichenen Verlauf vorher ins Archiv. Neue Zeile „Eigene Kopie einer Testhilfe“ mit einer Sperrklinke nach dem Vorbild `tests/browser-tasten.test.mjs`: zählt je Datei die Kopien und das direkte Warten auf den Pass-Knopf; die Zahl darf nur sinken; Gegenproben „neue Kopie“ und „Kopie entfernt“.

**B2. Suiten außerhalb des CI-Satzes vor dem Merge:**

| Suite | Dauer | Warum |
|---|---|---|
| `playground` | 2,1 min | lädt in einem klassischen Spiel neu (`playground.mjs:116`, `:123`) und nimmt `ready` aus dem Runner |
| `challenge` | 2,6 min | lädt in „Kreuz und quer“ neu (`challenge-hints.mjs:135`, `:148`) |
| `offline-cold-full` | 2,6 min | Offline-Neuladen auf `#games/world/food`; der Schritt läuft auch im CI-Satz und war auf `1e100a8c` in drei Engines grün |
| `engine-journeys` in Firefox | etwa 20 min | nur wenn D2 umgesetzt ist; Ersatz ist ein Handstart der Vollprüfung auf GitHub (alle Engines, parallel) |

Dauern aus der Vollprüfung, Lauf 47969746470, Chromium. Nicht nötig: `core` und `article-atlas` (Neuladen nur auf einer Karte, `core.mjs:62`).

**B3. BACKLOG „Spielen gleich nach dem Neuladen“ ist als erledigt markiert; die Erklärung ist plausibel, aber nicht sicher.** Dafür sprechen das Bild des Firefox-Laufs bei 1440 px und 24 Proben in WebKit. Offen bleibt das Fenster zwischen zwei React-Durchgängen (`MessageChannel`), das erst der BACKLOG-Punkt „Stresslauf auch für React-Durchgänge“ bremsen kann. Vorschlag: ein Merkmal festhalten, das beide Ursachen trennt: Steht beim Fehlschlag noch `#games/<familie>/<id>`, ist der Klick verpufft; steht `#games` mit offenem Spiel da, ist es das App-Rennen (die Meldung von `open` in `animal-game-saves` nennt die Adresse schon).

### Klein

- **K1:** Der Satz in `CLAUDE.md` („Seitenwechsel im Test“) nennt `bedienbar` nicht. Halbsatz: „Wer mit Absicht während des Ladens klickt, nimmt `bedienbar`.“
- **K2:** Bei Annahme von D1 im CHANGELOG „zwei Abfragen lang“ in „mehrere ruhige Bilder lang“ ändern, ebenso den Kommentar in `harness.mjs`.

## Antworten auf die Fragen (gekürzt)

1. **Ursache und Abdeckung:** Die Ursache passt zum Log (`tests/browser/habitat-answer-semantics.mjs:15:111` bzw. `:44:36`, Kachel „element is not visible“, FAIL nach 35,8 s; passt zeitlich zur Breite 1440 px). Die Probe `.qa-output/probe-klick-verpufft.mjs` stellt den Ablauf in drei Engines nach. Andere Wege ohne `ready` vor einem Klick in der Leiste: keine außer D2. `scheduleRouteRestoreNachLaden` rollt in Firefox manchmal erst nach dem heutigen `ready` (D1).
2. **Verträglichkeit:** `bilderBisZumSpielraum` verträglich (Playwright fragt über das gebremste `requestAnimationFrame` der Seite ab); `QA_FRAME_DELAY_MS` nur langsamer; Offline-Kaltstart grün im CI-Satz auf `1e100a8c`; Hintergrund-Tab in 0,5 bis 0,7 s fertig. 26 s hängen kann `ready` nur, wenn das Spiel nie einhängt; dann ist der Fehlschlag richtig.
3. **Suiten vor dem Merge:** B2.
4. **Fehlerliste:** B1.
5. **Unterlagen:** K1, K2. Ein Satz zu kopierten Testhilfen in den Anleitungen von `code-pruefer` und `schluss-pruefer` wird mit der Sperrklinke überflüssig.
6. **Ideen des `schluss-pruefer`:** (a) Rote Läufe je Commit lohnen sich als Einzeiler (Schleife über `git rev-list origin/test-live..HEAD` mit `…/commits/<sha>/check-runs`, rund 10 s für 10 Commits; fand beide späten Funde; `cancelled` herausfiltern), als Schritt in `/pruefen` und `/nach-merge`, ohne den Merge zu sperren. (b) Unit-Tests mit Takten 30-mal unter Last: ein Satz mit Befehl in `/pruefen` reicht (`seq 30 | xargs -P4 -I{} sh -c 'node --import ./scripts/test-runtime.mjs --test tests/<datei>.test.mjs >/dev/null 2>&1 || echo rot'`); ein Skript erst beim zweiten wackelnden Unit-Test.

## Geprüft und in Ordnung

Diffs von `1e100a8c` und `139a8b26`; Logs der Jobs 147321391020 und 147043081513; `app/game-shell.tsx:11`, der Effekt „Adresse → Spiel“ in `app/earth-explorer.tsx`, `scheduleRouteRestoreNachLaden` in `app/hash-route.ts`, `app/zur-uebersicht.ts`; Playwright 1.65.1 `waitForFunction` (fragt je Bild ab); Zugehörigkeit der Suiten in `suites.mjs`; CI des Kopfs `1e100a8c` grün. Proben nur im Scratchpad, gegen `dist/` von 08:36 UTC.

## Nicht geprüft

CI auf `139a8b26`; die Gegenprobe des Hauptagenten; das Fenster zwischen React-Durchgängen (B3); Stichproben klein (3 bis 12 Läufe je Fall); Zeitgrenzen in `quality.yml`.

## Ideen

1. **`bereichOeffnen(page, id)` in `harness.mjs`:** klickt auf den Bereich und verlangt innerhalb von 2 s die neue Adresse; sonst Fehlschlag mit Lage des Ziels vor und nach dem Klick und `scrollY` („Klick verpufft“) statt eines stummen Timeouts an der nächsten Zeile. Kein Wiederholen. Etwa 15 Zeilen; nach und nach gegen `bereich(…).click()` tauschen.
2. **Ruhe-Warten auch für andere nachgeladene Ansichten** (Karte, Labore, Reisen): vorher messen, was sechs ruhige Bilder bei rund 200 Aufrufen kosten, dann entscheiden. Kein Signal in der App nur für Tests.

## Für meine Anleitung

1. **Punkt 8 (späte Funde):** Wird eine Testhilfe in `harness.mjs` korrigiert, Kopien der Hilfe suchen (`grep -rn "const <name>=" tests/browser`) und Stellen, die ihren Inhalt nachbauen. Proben mit Bewegung immer auch mit `reducedMotion: 'no-preference'` fahren: Sanftes Rollen in Firefox liefert Doppelbilder.
2. **Rezept für Proben im Scratchpad:** Playwright über `/home/user/wunderkompass/node_modules/playwright/index.js` importieren; Proben, die App-Module (`.ts`) laden, mit `node --import ./scripts/test-runtime.mjs <probe>` aus dem Hauptordner starten.

## Was daraus wurde

- D1: übernommen in `tests/browser/harness.mjs`: „sechs Bilder hintereinander“, „readyRuhig“; Schritt in `tests/browser/spiel-auswahl.mjs`: „readyRuhigBeiSanftemRollen“ (Direktlink in einem frischen Kontext, weil der Runner vor dem Neuladen wartet und der vorgeschlagene Weg über Kachel und Neuladen gegen das alte `ready` 3 von 3 grün blieb); Unit-Test mit gemessener Rollspur in `tests/browser-warten.test.mjs`: „FIREFOX_SPUR“. Gegen die alte Hilfe in Firefox rot, mit der neuen in Chromium, Firefox, WebKit und gebremst in WebKit grün.
- D2: übernommen in `tests/browser/learning-tasks.mjs`: „ready aus harness.mjs“.
- B1: übernommen in `tests/browser-warten.test.mjs`: „WARTEN_AUF_PASS_KNOPF“, Liste `tests/fixtures/warten-auf-pass-knopf.json`, und in `docs/fehler-nicht-wiederholen.md`: „Eigene Kopie einer Testhilfe“ (die drei Umbruch-Zeilen zusammengelegt, alte Fassung im Archiv).
- B2: erledigt: `playground`, `challenge` und `offline-cold-full` lokal in Chromium grün (Build von `fbfec14a`); Vollprüfung von Hand auf `fbfec14a` (Lauf 48041975046, mit `engine-journeys`) in allen zehn Gruppen grün, in Chromium, Firefox und WebKit.
- B3: übernommen in `BACKLOG.md`: „plausibel, aber nicht sicher“.
- K1 und K2: übernommen in `CLAUDE.md`: „Wer mit Absicht während des Ladens klickt“, und in `CHANGELOG.md`: „sechs Bilder hintereinander nicht mehr rollt“.
- Idee 1 und 2: BACKLOG, Ideen-Sammlung (erste Gruppe, 08.12.2026).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/technik-pruefer.md`: „Kopien und Nachbauten“, „Sanftes Rollen liefert in Firefox doppelte Bilder“, „/home/user/wunderkompass/node_modules/playwright/index.js“, „installiereSeitenwechsel(browser)“.
