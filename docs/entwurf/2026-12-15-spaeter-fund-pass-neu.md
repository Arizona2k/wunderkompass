# Später Fund PR #160: „Pass neu beginnen“ verpuffte in Firefox (15.12.2026)

Helfer: `technik-pruefer` (opus, high), nur gelesen, während die Suiten `spiel-auswahl`, `backup`, `pass-atlas` und `kern-huelle` mit der ersten Korrektur liefen. Bericht wörtlich übernommen, nur die Form der Überschriften angeglichen. Am Ende steht „Was daraus wurde“.

Anlass: In der Vollprüfung von Hand (Lauf 49617591425) auf 3bb02b5e war die Engine-Schnellprüfung in Firefox rot (Job 152803734588, Suite `spiel-auswahl`, Schritt `passNeu`): Nach dem Klick auf „Pass neu beginnen“ kam die Bestätigung nie. Eigene Proben vorher: Der Knopf rutscht nach dem ersten Öffnen des Passes binnen rund 0,44 s von 2256 auf 3922 px; in einer Abtastung von 25 Klickzeitpunkten (0 bis 480 ms) verpuffte einer (240 ms). Erste Korrektur: Hilfe `passNeuBeginnen` in `tests/browser/harness.mjs` (Klick nach Ruhe) für alle sieben Stellen, Sperrklinke in `tests/browser-tasten.test.mjs`.

## Ergebnis

Das Gegenmittel trifft den Fund und ist für „Pass neu beginnen“ vollständig. Ich empfehle drei kleine Nachbesserungen in PR #160: eine deterministische Wartebedingung, die Fehlermeldung nach Regel 9 und eine weitere gefährdete Stelle in `spiel-auswahl`. Die eigentliche Ursache steckt in der App, nämlich „Teil ohne Platz“ im Pass; die gehört ins BACKLOG. Die Fehlerliste braucht die archivierte Zeile „Eingabe, während …“ zurück, es ist das siebte Mal.

## Befunde

### Dringend (vor dem Merge)

**D1: Die Wartebedingung hängt davon ab, ob Playwright die Anfragen sieht.**
- Fundstelle: `tests/browser/harness.mjs:328-335`.
- Wie es heute wartet: `passNeuBeginnen` wartet über `klickNachRuhe`, also auf Netzruhe von mindestens 500 ms plus zwei Bilder.
- Warum das wackelt: Der Worker übernimmt die Seite (`build/learning-worker.js:101`, `clients.claim`). Ob Playwright in Firefox Anfragen sieht, die der Worker bedient, ist **ungeprobt (Annahme)**. Sieht es sie nicht, deckt allein die Mindestruhe von 500 ms das Fenster von 0,44 s, und auf einem langsamen Runner reicht das knapp nicht.
- Vorschlag: Eine deterministische Bedingung davorsetzen. Die Hilfe wartet, bis im Pass kein Platzhalter mehr lädt: `page.waitForFunction(() => !document.querySelector('.passport-dialog [data-learning-component="status"][data-tone="loading"]'))`. Das ist der `LearningStatus` aus `app/learning-components.tsx:29`; beide Suspense-Platzhalter im Pass sind solche. Am besten als eigene Hilfe `passBereit(page)`, die auch D3 nutzt.

**D2: Der Beleg mit „600 ms verzögertem JS“ (probe4) ist nicht sicher.**
- Fundstelle: `probe4.mjs` im Arbeitsordner der Sitzung (Scratchpad).
- Laut Playwright-Doku fängt `page.route` keine Anfragen ab, die ein Service Worker bedient. Die Probe zählt nicht, ob die Route griff. Sie lief außerdem ohne `installiereSeitenwechsel` und nur in Firefox bei 390 px.
- Damit ist der Teil „auch mit 600 ms verzögertem JS“ womöglich ohne Verzögerung gelaufen (Fehlerliste „Test bleibt grün, ohne seinen Fall zu erreichen“).
- Vorschlag: Die Probe mit `serviceWorkers: 'block'` oder einem Zähler wiederholen, so wie `pass-atlas.mjs:76` es mit `heldBackup` macht. Sonst den Satz im PR-Text und im Bericht auf „ohne Verzögerung, 6 Läufe“ kürzen.

### Bald

**B1: Die neue Meldung verschluckt andere Fehler und schreibt keinen Zustand mit.**
- Fundstelle: `tests/browser/harness.mjs:331-333`.
- Jeder Fehler wird zu „Klick verpufft?“, auch „Seite geschlossen“. `ready` macht es richtig: Nur ein `TimeoutError` bekommt dort die eigene Meldung.
- Regel 9 verlangt außerdem den Zustand beim Fehlschlag.
- Vorschlag: Nur bei `TimeoutError` umformulieren und dann die Lage des Knopfs, noch vorhandene Platzhalter und `activeElement` mitgeben.

**B2 (Antwort auf Frage 1): Ziele unter `LearningProgress` beim ersten Öffnen des Passes.**
- Erwartete Reihenfolge des Nachladens:
  - `learning-overview` ist schon im Startpaket (Modulepreload in `dist/index.html`). `LearningProgress` braucht darum nur einen Chunk von 2,1 KB.
  - `ProgressPanel` braucht 7,4 KB plus `slider` mit 11,4 KB.
  - Üblich ist also: zuerst `LearningProgress` (vermutlich die +90 px), dann `ProgressPanel` (+1666 px).
  - Das ist **Annahme**. Euer probe.mjs unterscheidet es nicht, weil `/kommt gleich/` „Deine Lernwege **kommen** gleich …“ nicht trifft.
- Gefährdet (Ziel steht schon da und liegt unter `LearningProgress`):
  - `tests/browser/spiel-auswahl.mjs:748-750` (`spielAusDialog`, Variante mit Tippen). Das ist das erste Öffnen des Passes auf dieser Seite. Gleich danach wird der Aufklapper „Fünf Missionen“ in `WorldProgress` getippt, und der liegt direkt unter `LearningProgress`. Verpufft das Tippen, wartet „Mission beginnen“ 30 s auf einen zugeklappten Knopf. Gleicher Mechanismus, gleiche Suite.
  - Vorschlag: `passAuf` (Z. 703-707) wartet zusätzlich mit `passBereit` aus D1. Das ist eine Zeile.
  - Mit der Tastatur (`tasteAuf`) ist das immun.
- Sicher:
  - `audit-ui.mjs:99-108`: Beim ersten Öffnen wird nur „Fortsetzen“ angeklickt, und das steht oben im Überblick, also über allem, was nachlädt. Weitere Öffnungen gehen über `home()` ohne Neuladen, die Teile sind dann schon da und es gibt kein Suspense mehr.
  - Alle anderen „Fortsetzen“-Stellen (`spiel-auswahl:327`, `challenge-hints:91`, `connected-discoveries:23`, `discovery-central:195`) zielen auf die Karte „Weiter entdecken“ der Startseite, nicht auf den Pass.
  - Abzeichen (`pass-atlas.mjs:93-94`) werden erst lange nach dem Öffnen geklickt.
  - `oeffneAnsicht` in `rundgang.mjs:60-62` wartet nach dem Klick mit `ladeanfragen`.
  - `scripts/rundgang/` und `scripts/stilvergleich.mjs` klicken im Pass nichts an.
- Gering gefährdet (rutschen nur, wenn `LearningProgress` nach `ProgressPanel` kommt):
  - „Entdeckerpass sichern“ an neun Stellen, Muster `click()` und dann `waitForEvent('download')`: `people-learning:103`, `habitat-answer-semantics:36`, `research-transfer:25`, `model-import-integrity:36`, `animal-game-saves:53`, `pass-spielstaende:74/170`, `wissenskarte:1121`, `storage-feedback:14`. Ein verpuffter Klick gäbe 30 s Wartezeit und eine unklare Meldung.
  - Bei `backup:54` war der Pass auf dieser Seite schon einmal offen, die Stelle ist darum sicher.
  - Schalter mit `check()`, `setChecked()` oder `uncheck()` prüfen sich selbst; Playwright wirft „did not change its state“. Bei `foundation.mjs:85/90` (`click`) würde das folgende `waitForFunction` rot.
  - Stufenwahl im Pass: `pass-spielstaende:98/187`.
  - Verpuffen wäre dort nie still grün, nur ein seltenes Rot. Kein Umbau in diesem PR.
- In der Nähe gesehen: `backupVisible` in `pass-atlas.mjs:64` prüft bei anderen Breiten als 360 px über `.all()` notfalls null Knöpfe, ist also leer grün, falls `ProgressPanel` noch fehlt. Das ist klein und gehört ins BACKLOG.

### Klein

**K1:** Die Sperrklinke (`tests/browser-tasten.test.mjs:320`) übersieht Namen als RegExp (`name:/Pass neu beginnen/`). Das ist dieselbe Grenze wie bei `PASS_ZU` und als solche benannt. In Ordnung.

## Antworten auf die Fragen 2 bis 4

**2. Allgemeine Hilfe „Pass öffnen“ mit Sperrklinke?**
- Es gibt 99 Stellen mit „Entdeckerpass öffnen“ in rund 60 Dateien, viele davon nur in Voll-Suiten.
- Laufzeit: Die Wartezeit je Öffnen ist fast null, wenn die Teile schon geladen sind, und beim ersten Öffnen höchstens etwa 0,5 s. Insgesamt sind das weniger als 30 s je Vollprüfung.
- Der eigentliche Aufwand ist der Umbau: ein Diff über 60 Dateien plus eine ganze Vollprüfung. Dazu kommen Ausnahmen für Schritte, die den Ladezustand absichtlich prüfen (`pass-atlas` bei 360 px hält `progress-panel` an).
- Nutzen: In meiner Liste ist nur eine weitere echt gefährdete Stelle (B2).
- **Empfehlung:**
  - Jetzt in PR #160: nur `passBereit` als kleine Hilfe, genutzt von `passNeuBeginnen` und `spielAusDialog`.
  - Ins BACKLOG: „Pass ohne Sprung“ in der App (siehe Ideen), mit einem Fall in `ladenOhneSprung`. Das beseitigt die Ursache für alle Ziele, auch für Kinder, die gleich nach dem Öffnen rollen. Eine Hilfe je Öffnen braucht es dann nicht.

**3. Fehlerliste:**
- Das ist ein Rückfall von „Eingabe, während die Seite noch rollt oder den Fokus setzt“ (Archiv Z. 47, „sechsmal“). Regel 3 stand schon da („auf etwas, das nachgeladene Teile noch verschieben können … mit `klickNachRuhe`“), nur die Sperrklinke deckte den Pass nicht ab.
- Nach den Regeln der Liste kehrt die Zeile mit stärkerem Gegenmittel zurück. Den Titel nicht ändern: `tests/browser-tasten.test.mjs:83/141` und `harness.mjs:484` verweisen auf ihn.
- Den Titel in der Zeile „Geschützt“ (Z. 36) streichen.
- Vorschlag für eine Zeile unter „Browser-Tests“ (907 Bytes, gemessen mit `wc -c`; die Datei bleibt bei rund 17,3 KB):

> - **Eingabe, während die Seite noch rollt oder den Fokus setzt** (PR #135, B1, #144; PR #160, 15.12.2026; siebenmal, zurück aus dem Archiv): Ein Klick verpuffte zwischen Drücken und Loslassen; zuletzt rutschte „Pass neu beginnen“ beim ersten Öffnen des Passes um rund 1700 px, weil `LearningProgress` und `ProgressPanel` darüber ohne festen Platz nachladen (Firefox, 1 von 165 Läufen der Engine-Schnellprüfung seit 08.12.). Gegenmittel: Regeln 1, 3, 4 und 10 im Kopf von `tests/browser/harness.mjs` (`klickNachRuhe`, `klickNachBild`, `bereichOeffnen`, `passNeuBeginnen`, `tasteAuf`, `fokusNachAntwort`); `tests/browser-tasten.test.mjs` hält direkte Klicks in Fuß, Spielrunden, Leiste und auf „Pass neu beginnen“ an. Nicht abgedeckt: andere Ziele unter nachgeladenen Teilen (im Pass „Mission beginnen“, Abzeichen, Schalter bei umgekehrter Ladefolge); geplant: Pass ohne Sprung (BACKLOG).

- Wenn `passBereit` dazukommt, in die Liste der Hilfen in Klammern aufnehmen.
- Auch „Teil oder Foto ohne Platz“ (Archiv Z. 66) trifft dieselbe Ursache in der App. Sein Gegenmittel (`ladenOhneSprung`, Unit-Test „kein `fallback={null}`“) prüft nur, ob es einen Platzhalter gibt, nicht wie hoch er ist. Das kommt in den BACKLOG-Eintrag, nicht als zweite Zeile.

**4. Warum fand es kein früherer Lauf, und hilft ein Schalter im Stresslauf?**
- Häufigkeit, über alle Seiten gezählt (200 Läufe vom 08.12. bis 15.12.):
  - Firefox-Jobs der Engine-Schnellprüfung: 159 grün, 6 rot, 5 abgebrochen.
  - Unter allen roten Jobs dieser 200 Läufe nennt nur Job 152803734588 „Pass zurücksetzen“.
  - Also 1 von 165. Den Schritt `passNeu` gibt es seit 5a93f943 vom 02.12.
- Das Fenster ist ein einzelnes Bild: Die Lage ändert sich zwischen der Treffer-Prüfung von Playwright und dem Loslassen. In eurer Abtastung traf das 1 von 25 Zeitpunkten (240 ms).
- Lokal kommen die Chunks von localhost so schnell, dass das Fenster vor dem Klick liegt.
- Der Stresslauf bremst nur Bilder und Tasten (`tests/browser/stresslauf.mjs`), nicht das Nachladen.
- Eine feste Ladebremse allein hilft nicht. Der Klick träfe dann den Knopf noch an der alten Stelle und gelänge, erst danach rutscht es.
- Was hilft, ist ein Melder statt Glück (siehe Ideen, Nr. 2).

## Geprüft und in Ordnung

- Diff von `harness.mjs`, `browser-tasten.test.mjs` und der 7 umgestellten Stellen (`backup` dreimal, `kern-huelle`, `pass-atlas`, `spiel-auswahl`, `storage-feedback`). Die Bestätigung wird jeweils richtig weiterverwendet.
- `browserDateien` schließt `scripts/stilvergleich.mjs`, `scripts/rundgang/` und `scripts/marke-bilder.mjs` ein.
- Aufbau des Pass-Dialogs: `app/earth-explorer.tsx:401`, `pass-shell.tsx`, `progress-panel.tsx`, `learning-progress.tsx`, `voice-picker.tsx`.
- Chunk-Größen und Preload in `dist/`.
- Job-Log 152803734588: Rot ist `spiel-auswahl.mjs:617:78` in `passNeu`, gerufen aus Z. 633.
- Häufigkeit über die Job-Listen von 200 Läufen.
- Archiv-Zeilen 47 und 66.
- Neuer Nachtrag in meiner Anleitung auf der Platte gelesen (Proben „wie der Runner“, daraus D2).

## Nicht geprüft

- Ob Playwright in Firefox Anfragen meldet, die der Worker bedient (D1), und in welcher Reihenfolge die beiden Chunks kommen (B2). Beides wäre eine Browser-Probe, die ich nicht starte.
- Ob `spiel-auswahl` auch in einer Gruppe der Vollprüfung läuft (`shards.mjs` nennt es nicht); der Nenner ist darum „mindestens“.
- Größenbudget für eine statische Einbindung (`scripts/performance-budget.mjs`, `entryJsGzipBytes`).

## Ideen

1. **Pass ohne Sprung (App, BACKLOG):**
   - `LearningProgress` statisch einbinden. Das sind 2,1 KB, die Abhängigkeiten liegen schon im Startpaket.
   - `ProgressPanel` vorladen, sobald die Seite ruht oder wenn Zeiger bzw. Fokus auf den Pass-Knopf geht.
   - Dazu ein Fall „Pass“ in `ladenOhneSprung`: `[data-pass-section=badges]` darf sich nach dem Öffnen nicht verschieben. Gegen den heutigen Stand rot belegen.
   - Nutzen: Kinder, die gleich nach dem Öffnen rollen oder einen Screenreader nutzen, sehen keinen Sprung um 1700 px mehr. Die ganze Klasse von Test-Rennen im Pass fällt weg.
2. **Stresslauf-Melder „Klick unter Platzhalter“:**
   - Mit z. B. `QA_LADE_BREMSE_MS=300` hält der Runner nachgeladene Chunks an, mit `serviceWorkers: 'block'` oder einem Zähler, dass die Route greift.
   - Die Hilfe für Klicks meldet jeden Klick, dessen Ziel im Dokument hinter einem `[data-tone=loading]`-Platzhalter liegt, mit Datei:Zeile.
   - Nutzen: Alle solchen Stellen kommen in einem Lauf heraus statt mit 1 zu 165 Glück. Kosten: ein `evaluate` je Klick, nur im Stresslauf.

## Für meine Anleitung

1. Punkt 8: Verpufft ein Klick, weil das Ziel rutscht, zuerst prüfen, ob die App einen „Teil ohne Platz“ hat (Höhe des Suspense-Platzhalters gegen die des fertigen Teils). Ein Fix in der App schlägt eine Testhilfe je Knopf. Dazu die archivierte Zeile „Eingabe, während …“ auf Rückfall zählen.
2. Proben mit `page.route` belegen mit einem Zähler, dass die Route griff, oder laufen mit `serviceWorkers: 'block'`. Unsere Seite übernimmt Anfragen über ihren Worker (`clients.claim`), und `page.route` sieht laut Doku dann nichts mehr (D2).

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| D1 Wartebedingung ohne Netzruhe | übernommen in `tests/browser/harness.mjs`: „passBereit“, „PASS_PLATZHALTER“ (`passNeuBeginnen` wartet erst darauf, dann nach Ruhe). Probe in Firefox, 390 px, 16 Läufe: beim Öffnen stehen 2 Platzhalter, `passBereit` wartet 0,2 bis 0,85 s, danach steht der Knopf an seiner Endstelle (3922 px) und auch 2,5 s später noch dort. |
| D2 Beleg mit verzögertem JS ohne Zähler | Wiederholt mit Zähler und mit `serviceWorkers: 'block'` (Probe im Scratchpad): Die Route griff in jedem Lauf 5-mal, mit und ohne Worker; in der lokalen Vorschau steuert der Worker die Seite nicht (`navigator.serviceWorker.controller` leer). Damit ist „auch mit 600 ms verzögertem JS“ belegt. |
| B1 Meldung verschluckt andere Fehler, ohne Zustand | übernommen in `tests/browser/harness.mjs`: „mit Lage des Knopfs“; nur `TimeoutError` wird umformuliert, die Meldung nennt Lage des Knopfs, übrige Platzhalter und Fokus. Unit-Test in `tests/browser-warten.test.mjs`: „passBereit: nennt nur eine Zeitüberschreitung“ (gegen eine Fassung ohne diese Unterscheidung rot). Nachtrag: Bis zur [Schluss-Nachprüfung](2026-12-15-kopf-handy-schluss-nachpruefung.md) (N1) sagte die Meldung in Wahrheit nur „nicht lesbar“, weil die Seitenfunktion eine Konstante aus Node las; seitdem bekommt sie die Auswahl als Argument, Unit-Test „passNeuBeginnen: Meldung ohne Bestätigung“ (gegen die alte Fassung rot). |
| B2 `passAuf` in `spiel-auswahl` | übernommen in `tests/browser/spiel-auswahl.mjs`: „Technik-Prüfung zum späten Fund in PR #160, B2“; `passAuf` wartet mit `passBereit`. |
| B2 gering gefährdete Klicks im Pass, `backupVisible` leer grün | BACKLOG (Phase 1, Punkt 26, Prüfungen von PR #160, (s) und (t)). |
| K1 Sperrklinke sieht RegExp-Namen nicht | Bekannte Grenze wie bei `PASS_ZU`, keine Änderung. |
| Frage 2 und Idee 1 Pass ohne Sprung | übernommen in `BACKLOG.md`: „Pass ohne Sprung“ |
| Frage 3 Fehlerliste | übernommen in `docs/fehler-nicht-wiederholen.md`: „siebenmal, zurück aus dem Archiv“; Titel aus der Zeile „Geschützt“ gestrichen. |
| Frage 4 Häufigkeit | In die Fehlerliste (1 von 165 Firefox-Jobs) und in den PR-Text. |
| Idee 2 Melder „Klick unter Platzhalter“ | übernommen in `BACKLOG.md`: „Klick unter Platzhalter“ (als Netz bei (u) „Pass ohne Sprung“, nicht in der vollen Ideen-Sammlung) |
| Anleitung 1 Teil ohne Platz zuerst prüfen | übernommen in `.claude/agents/technik-pruefer.md`: „Teil ohne Platz hat“ |
| Anleitung 2 Proben mit Zähler oder ohne Worker | übernommen in `.claude/agents/technik-pruefer.md`: „Proben mit `page.route` zählen“ |
