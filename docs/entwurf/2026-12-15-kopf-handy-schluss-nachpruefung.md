# Schluss-Nachprüfung PR #160 „Kartenkopf am Handy“ auf 4a670b7c (15.12.2026)

Helfer: `schluss-pruefer` (fable, high). Auftrag: Nachprüfung des Kopfs 4a670b7c nach der [ersten Schlussprüfung](2026-12-15-kopf-handy-schlusspruefung.md) auf 021fc8c2, mit den Behebungen in 3bb02b5e und dem dritten späten Fund ([Bericht](2026-12-15-spaeter-fund-pass-neu.md)). Der Bericht steht unten wörtlich; Pfade ins Scratchpad sind Proben des Helfers (Scratchpad), sie liegen nicht im Repository.

---

Geprüfter Kopf: `4a670b7c5216f35deb0e19ff8a821666cdbca960`, Delta seit meiner ersten Prüfung: `3bb02b5e`, `4a670b7c`. Prüfzeit 20:32 bis 20:45 Uhr (deutsche Zeit, 15.12.2026). Ich habe nur gelesen und im Scratchpad geprobt, keinen Server und keinen Browser gestartet; `git status` ist am Anfang und am Ende leer, der Kopf ist nicht gewandert, der PR-Text (Scratchpad, Stand 19:33:03 UTC) hat sich seit meinem Lesen nicht geändert.

## Ergebnis

Bereit mit kleinen Punkten: nichts blockiert; ein Fund in der neuen Hilfe `passNeuBeginnen` und einige Sätze gehören vor dem Merge geklärt. Die Vollprüfung von Hand auf 4a670b7c läuft noch.

## Blockierend

Nichts.

## Vor dem Merge beheben

**N1 – Die Meldung von `passNeuBeginnen` nennt nie Lage, Platzhalter und Fokus, sondern immer „nicht lesbar“.**
- Stelle: `tests/browser/harness.mjs`, Z. 339 bis 348. Die Seitenfunktion in `page.evaluate(() => {…})` benutzt die Node-Konstante `PASS_PLATZHALTER` (`document.querySelectorAll(PASS_PLATZHALTER)`), ohne sie als Argument zu bekommen. In der Seite gibt es sie nicht, das ergibt `ReferenceError`, und `.catch(() => 'nicht lesbar')` verschluckt ihn.
- Konkreter Fall (Probe ohne Browser, Seitenfunktion im leeren `vm`-Kontext): Bestätigung bleibt aus → Meldung `„Pass neu beginnen“ geklickt, aber die Bestätigung kam nicht (Klick verpufft?): "nicht lesbar"`. Roh ausgeführt: `ReferenceError PASS_PLATZHALTER is not defined`.
- Folge: Genau der seltene Fall, für den die Meldung gebaut wurde (später Fund 3, Firefox 1 von 165), käme wieder ohne Zustand. Auf Grün oder Rot der Suiten wirkt es nicht.
- Dadurch falsch: PR-Text („nennt die Lage des Knopfs, wenn die Bestätigung ausbleibt“), der Kommentar über `passNeuBeginnen` in `harness.mjs` (Z. 328 f.) und „Was daraus wurde“ B1 in `docs/entwurf/2026-12-15-spaeter-fund-pass-neu.md` (Z. 136).
- Das ist die archivierte Zeile „Hilfe verspricht eine klare Meldung und erreicht den Fall nie“ (`docs/archiv/fehler-geschuetzt.md`, Z. 51; PR #130, #144, jetzt zum dritten Mal). Ihr Schutz (`tests/browser-warten.test.mjs`) prüft bei den neuen Hilfen nur `passBereit`, nicht die Meldung von `passNeuBeginnen`. Entweder zieht die Zeile zurück in die Liste, oder der Test unten kommt dazu und das Archiv bekommt den Vermerk.
- Vorschlag, als Datei-Patch in einer Kopie geprobt (drei Zeilen): `page.evaluate(auswahl => {…  platzhalter: document.querySelectorAll(auswahl).length, …}, PASS_PLATZHALTER).catch(() => 'nicht lesbar')`. Ergebnis der Probe mit Patch: `…(Klick verpufft?): {"knopf":{"oben":3922,"links":24},"platzhalter":0,"fokus":"BODY"}`.
- Dazu ein Unit-Test in `tests/browser-warten.test.mjs`: Ersatzseite, deren `evaluate` den Funktionstext in `vm.runInNewContext` ausführt und deren `alertdialog.waitFor` einen `TimeoutError` wirft; verlangt `"knopf"` in der Meldung und kein „nicht lesbar“. Am heutigen Stand rot, mit Patch grün. Vorlage: meldung-probe.mjs (Scratchpad, Ausgaben meldung-probe.out und meldung-probe-patch.out daneben).
- Kosten: `tests/browser/harness.mjs` ist kein Übertrags-Pfad; nach dem Patch braucht es Prüfkette und Vollprüfung neu, die jetzt laufende Vollprüfung auf 4a670b7c zählte dann nicht mehr. Weg ohne neue Läufe: die falschen Sätze jetzt richtigstellen (PR-Text und Bericht Z. 136 sind Übertrags-Pfade) und den Patch samt Test als offenen Punkt in den nächsten PR legen, der `harness.mjs` anfasst (BACKLOG (s) bis (u)); der Kommentar in `harness.mjs` bliebe bis dahin falsch. Ich empfehle den Patch in diesem PR, weil die Hilfe hier neu ist; mit ehrlichen Sätzen und BACKLOG-Punkt halte ich den zweiten Weg für vertretbar. Die Entscheidung liegt bei Claude.
- Kommt der Patch genau so (drei Zeilen plus Unit-Test), ist er durch meine Probe gedeckt; im Kästchen „Code-Commits nach dem letzten Prüfstand“ steht er dann als eigener Commit mit diesem Vermerk.

**N2 – Sätze im PR-Text (Datei außerhalb des Repositorys, kostet keinen Lauf):**
- „Sieben Stellen in fünf Dateien (vier Suiten)“: Es sind fünf Suiten. `passDesign` (`tests/browser/pass-atlas.mjs`, Z. 115) läuft auch zweimal in `core` (`tests/browser/core.mjs`, Z. 47 und 93, Satz `full`). `core` lief mit der neuen Hilfe noch nie; das deckt erst die laufende Vollprüfung (Gruppe „chromium kern“).
- „Gelaufen auf dem Kopf 4a670b7c: … `rueckwege` grün in Chromium (13 s), Firefox (17 s), WebKit (17 s)“ und die Zeile zu `spiel-auswahl backup pass-atlas kern-huelle`: Im Zeitprotokoll stehen diese Läufe mit `3bb02b5e…+geändert` (Arbeitsstand vor dem Commit; `tests/browser/world-photos.mjs` wurde um 18:44:58 UTC noch geändert, der Chromium-Einzellauf begann davor). Einfach ersetzen durch die Läufe, die es jetzt wirklich auf 4a670b7c gibt: Prüfkette (Chromium, 28 Suiten, `rueckwege` 13,6 s) und Engine-Schnellprüfung der CI (Firefox `rueckwege` 20,3 s, WebKit 17,4 s; alle vier Pass-Suiten dort grün). Der Stresslauf bleibt mit dem Stand „Arbeitskopie vor dem Commit“ benannt.
- „Knöpfe in festen Behältern (untere Leiste, Kopf) gleicht sie nie aus“: Fest (`position: fixed`) ist nur `.kern-leiste` unter 768 px (`app/kern/kern.css`, Z. 449 bis 451). Der Kopf liegt im normalen Fluss, seine Knöpfe werden ausgeglichen wie alle anderen. Der CHANGELOG sagt es richtig („Knöpfe der festen Leiste“).
- Offene „FOLGT“-Stellen und Kästchen: `pnpm run check` ist jetzt belegt (`node scripts/beleg.mjs HEAD`: „Prüfkette grün auf 4a670b7 (lokal, 2026-12-15T19:44:43Z)“, Log endet mit „Exit: 0“); `pnpm test`, Vollprüfung, Vorschau und Nachprüfung nachtragen.
- Messwerte im CHANGELOG (`CHANGELOG.md`, Eintrag PR #160, 2499 Bytes, also nur 1 Byte Luft): „`schluss-pruefer` 3, nur er“ um den Fund N1 der Nachprüfung ergänzen. „Späte Funde: 4“ gegen drei nummerierte im PR-Text: Nr. 2 enthält zwei, ein Halbsatz im PR-Text genügt.

**N3 – Überholte Zahl in einer Unterlage:** `docs/entwurf/2026-12-15-kopf-handy-schlusspruefung.md`, Z. 87 („Was daraus wurde“, V3) nennt „Fehlerliste 16 490 Bytes“; es sind 17 296 (so steht es in PR-Text, CHANGELOG, STATUS). Übertrags-Pfad.

## Später (BACKLOG)

- **Meldung von `passBereit`** (`harness.mjs`, Z. 363) sagt „Platzhalter ‚wird geladen‘“; in der App heißen die beiden „Deine Lernwege kommen gleich …“ und „Deine Sicherung kommt gleich …“ (`app/earth-explorer.tsx`). Ebenso „Lernstand und Fortschritt“ im Kommentar statt der sichtbaren Namen. Wer nach der Meldung im Bild sucht, findet den Wortlaut nicht.
- **Grenzen der Sperrklinke „Pass neu beginnen“** (`tests/browser-tasten.test.mjs`, Z. 263 bis 344) stehen nirgends. Nicht erkannt in meiner Probe: Aufruf mit Umbruch nach der Klammer (`klickNachRuhe(` und der Locator in der Folgezeile, ebenso `activate(`), Name als Konstante, als Objektfeld oder aus einer Funktion, RegExp-Name, `locator('text=…')`, Selektor über Klasse oder `data-slot`, `dispatchEvent`. Zwei mögliche Fehlalarme: Kommentarzeile mit dem Namen in geraden Anführungszeichen ohne Semikolon direkt vor einer Klick-Zeile; Zusicherung mit dem Namen im selben Satz wie ein fremder Klick. Der mehrzeilige Aufruf ist eine Alltagsform, der Rest eher Trick. Vorschlag: als Fälle in den Test „erkennt die üblichen Schreibweisen“ oder eine Zahl je Datei (der Name steht außerhalb von `harness.mjs` heute in `backup.mjs` 1-mal, `kern-huelle.mjs` 5-mal, `spiel-auswahl.mjs` 2-mal).
- **Roter Lauf 18:43:08 UTC** (`rueckwege`, Chromium, Build von 021fc8c2, 42,4 s) hat kein gesichertes Log; die Dauer passt zu einer 30-s-Frist am damaligen Selektor, nicht zu einem `assert`. Der belegte rote Lauf gegen 021fc8c2 ist der von 18:44:37 (rw-021f.log). Im PR-Text steht der unbelegte Lauf nicht; nur für die Akte.
- **V1 (feste Leiste) hat nur den Unit-Fall** in `tests/route-view-restore.test.mjs`; einen Browser-Schritt mit geänderter Fensterhöhe zwischen Weggehen und Zurück gibt es nicht.

## Fragen

- **Breitenwechsel über 768 px zwischen Weggehen und Zurück** (Handy hochkant → quer): Der Öffner in der Leiste ist dann beim Rückweg nicht mehr in einem festen Behälter, `inFestemBehaelter` sagt „nein“, und der Ausgleich rechnet mit einer Lage aus der festen Leiste. Vermutung: Die Seite rollt nach oben; ob der alte Stand das über `fokusInsBild` auch tat, habe ich nicht gemessen (kein Browser erlaubt). Klären: `zurueckNachLeiste` einmal mit `setViewportSize` 390 × 844 → 844 × 390 vor `goBack()`, alt gegen neu.

## Geprüft und in Ordnung

Antworten auf die vier Fragen des Auftrags:

1. **`passBereit` und `passNeuBeginnen` erreichen ihren Fall.** Die Auswahl `.passport-dialog [data-learning-component="status"][data-tone="loading"]` trifft genau die zwei Suspense-Platzhalter in `app/earth-explorer.tsx` (`LearningStatus`, Standard `tone='loading'`, `app/learning-components.tsx` Z. 29 f.). Kein anderes Element im Pass trägt sie: `learning-progress.tsx`, `progress-panel.tsx`, `pass-saved.tsx`, `pass-shell.tsx`, `world-progress.tsx` haben weder `LearningStatus` noch `lazy`; der Fehlerzustand hat `tone="error"`. Ein Durchlauf vor dem Erscheinen der Platzhalter ist nicht möglich: `passBereit` wartet erst auf das sichtbare `.passport-dialog`, und die Platzhalter kommen im selben Zeichnen wie der Dialog (kein Übergangs-Update). Sind die Teile schon geladen, läuft die Hilfe sofort durch; das ist richtig. In `passDesign` ist `progress-panel` an der Stelle schon freigegeben (Z. 76 vor Z. 115). Bleibende Grenze: Die Stimmenauswahl kann die Höhe später noch ändern; dagegen steht `klickNachRuhe`, und BACKLOG (u) nennt die App-Ursache.
2. **Sperrklinke:** am Stand 3bb02b5e rot mit 7 Stellen in 5 Dateien (backup 3, kern-huelle 1, pass-atlas 1, spiel-auswahl 1, storage-feedback 1), auf 4a670b7c 0 Stellen in 138 Dateien, kein Fehlalarm in `harness.mjs` (ausgenommen über `ohne`), `scripts/` wird mitgelesen. Erkannt: Grundform, Leerzeichen, Umbruch vor `.click`, Umbruch im `getByRole`, Name und späterer Klick, spät zugewiesene Variable, `getByText`, `hasText`, `evaluate(e => e.click())`, Schleife über Namen. Grenzen siehe „Später“.
3. **Alle sieben Stellen richtig umgestellt;** der Rückgabewert wird überall wie vorher als Bestätigungsdialog benutzt (`backup.mjs` Z. 56 zweimal und Z. 72, `kern-huelle.mjs` Z. 1349, `pass-atlas.mjs` Z. 115, `spiel-auswahl.mjs` Z. 616, `storage-feedback.mjs` Z. 26). `passAuf` in `spiel-auswahl.mjs` wartet zusätzlich mit `passBereit` (Z. 709).
4. **Zahlen:** 17 296 Bytes (test-live 39 935), CHANGELOG-Eintrag 2499 Bytes, 7 Stellen in 5 Dateien, 1 von 165, sieben Vollprüfungs-Gruppen auf 3bb02b5e grün: stimmen. Abweichungen stehen unter N2 und N3.

Außerdem:
- **Gegenproben der neuen Unit-Tests** in einer Kopie (Scratchpad): `passBereit` ohne Weiterreichen fremder Fehler → rot (22 von 23); ohne eigene Meldung → rot; Suite `rueckwege` gelöscht → rot (2 Tests in `tests/browser-suites.test.mjs`); in den Satz `full` verschoben → rot. Basis je grün (23, 18, 14 Tests).
- **Unit-Tests einzeln:** unterlagen 20/20, browser-tasten 14/14, browser-warten 23/23, browser-suites 18/18, route-view-restore 15/15, browser-pass-schreiben 2/2, browser-pass-lesen 2/2, sichtbar-sperre 2/2.
- **Suitennamen:** `--liste` für alle Namen aus dem PR-Text in `ci` und `full` mit Exit 0.
- **Befunde der ersten Prüfung:** V1 behoben (`&&!inFestemBehaelter(opener)` in `app/hash-route.ts`, Unit-Fall gegen 021fc8c2 rot belegt), V2 behoben (`zurueckNachWissenslink` sichert `.continue-card` vor dem Tipp 0, danach > 0 zu), V3 bis auf N3 behoben.
- **App-Delta in 3bb02b5e** (Seitenknöpfe als Öffner mit `data-route-focus`, Fokus vor `changePage`): Wege Vor, Zurück, Neuladen, letzte Seite und Filter durchdacht, kein Befund. Pass, IDs und Links unberührt; 4a670b7c ändert keine App-Datei.
- **Protokoll und rote Läufe:** Alle roten `rueckwege`-Zeilen seit 021fc8c2 sind Gegenproben oder die Mutation (Logs im Scratchpad), außer dem Lauf ohne Log (siehe „Später“). Kein `commitAmEnde`.
- **GitHub am Ende (20:45 Uhr):** PR #160 offen, Entwurf, Kopf 4a670b7c, kein Auto-Merge. PR-Lauf auf 4a670b7c: Engine-Schnellprüfung Firefox und WebKit grün (je 26 Suiten, darin `rueckwege`, `backup`, `spiel-auswahl`, `pass-atlas`, `kern-huelle`), Pflicht-Check noch in Arbeit. Vollprüfung von Hand ist gestartet: alle sieben Gruppen, Pflicht-Check und beide Engine-Jobs in Arbeit. Auf 3bb02b5e: Handstart 49617591425 mit sieben Gruppen, Pflicht-Check und WebKit grün, Firefox rot (später Fund 3; derselbe Commit im PR-Lauf grün).
- **Fehlerliste** ganz gelesen (73 Zeilen): neue Zeilen 36 und 54 stimmen mit dem Code; der gestrichene BACKLOG-Punkt „Zurück aus der festen Leiste in Firefox und WebKit“ ist gedeckt (`zurueckNachLeiste` läuft ohne Engine-Schranke). Keine Modellnamen im PR-Text.

## Nicht geprüft

- Das Ergebnis der laufenden Vollprüfung auf 4a670b7c und des Pflicht-Checks im PR-Lauf (beide noch in Arbeit); darin der erste Lauf von `core` mit `passNeuBeginnen`.
- Keine eigenen Browser-Proben (laut Auftrag): `passBereit` nicht selbst in drei Engines gemessen (dafür die Probe des `technik-pruefer`, 16 Läufe in Firefox, und die grünen Läufe), V1 nicht mit geänderter Fensterhöhe im Browser nachgestellt, die Frage zum Breitenwechsel offen.
- Der `technik-pruefer` sah nur die erste Fassung der Korrektur (ohne `passBereit` und die neue Meldung); die Endfassung habe nur ich geprüft.
- „Siebenmal“ in Zeile 36 der Fehlerliste habe ich nicht nachgezählt.

## Ideen

1. **Unit-Test „Seitenfunktionen brauchen keine Modulkonstanten“:** Jede Funktion, die `harness.mjs` an `page.evaluate` oder `waitForFunction` gibt, einmal in einem leeren `vm`-Kontext mit Ersatz-`document` ausführen; ein `ReferenceError` ist rot. Anlass N1: Der Fehler lag im einzigen Zweig, den kein grüner Lauf je betritt, und ein `.catch` verdeckte ihn. Nutzen: Meldungen für seltene Rot-Fälle funktionieren, wenn man sie braucht.
2. Keine zweite.

## Für meine Anleitung

1. Bei jeder neuen Testhilfe mit eigener Fehlermeldung den Fehlerzweig einmal auslösen (Ersatzseite, Seitenfunktion im `vm`) und die Meldung lesen: Ein `.catch(() => 'nicht lesbar')` verdeckt einen `ReferenceError` aus einer Modulkonstante in der Seitenfunktion (Nachprüfung PR #160, N1).
2. Bei Sätzen „N Stellen in M Dateien (K Suiten)“ die Suiten über die Aufrufer der Abläufe zählen (`grep` nach dem Funktionsnamen in `tests/browser/*.mjs`, auch `core.mjs`), nicht über die Dateien (dort N2: `passDesign` läuft auch in `core`). Dazu: Das Prüfketten-Log endet mit „Exit: 0“, nicht mit „EXIT“; eine Warteschleife auf die großgeschriebene Form läuft ewig.

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| N1 Meldung von `passNeuBeginnen` sagt nur „nicht lesbar“ | Behoben in diesem PR, wie vorgeschlagen: übernommen in `tests/browser/harness.mjs`: „}, PASS_PLATZHALTER).catch“ (die Seitenfunktion bekommt die Auswahl als Argument; Kommentar darüber nachgeführt). Unit-Test übernommen in `tests/browser-warten.test.mjs`: „passNeuBeginnen: Meldung ohne Bestätigung nennt die Lage des Knopfs aus der Seite“; gegen die alte Hilfe rot mit genau „nicht lesbar“, mit Korrektur grün. B1 im [Bericht zum späten Fund](2026-12-15-spaeter-fund-pass-neu.md) nachgetragen. Fehlerliste: übernommen in `docs/fehler-nicht-wiederholen.md`: „meldete nur „nicht lesbar““ und „Meldungen für den roten Fall einmal auslösen“; Archivzeile „Hilfe verspricht eine klare Meldung …“ mit Vermerk. Prüfkette und Vollprüfung laufen danach neu. |
| N2 Sätze im PR-Text, Messwerte | PR-Text: fünf Suiten (mit `core`), Läufe auf dem Kopf ehrlich benannt (Prüfkette, Engine-Schnellprüfung der CI; der Stresslauf als Arbeitskopie vor dem Commit), „untere Leiste am Handy“ statt „untere Leiste, Kopf“, Halbsatz zu vier späten Funden, offene Stellen gefüllt. CHANGELOG: übernommen in `CHANGELOG.md`: „`schluss-pruefer` 4, nur er“ (dafür „jeder rot gegen den Fehler“ gekürzt). |
| N3 überholte Byte-Zahl | übernommen in `docs/entwurf/2026-12-15-kopf-handy-schlusspruefung.md`: „17 387 Bytes“ (Stand nach dieser Nachprüfung; die Fehlerliste wuchs um die Zeile zu N1). |
| Später 1 Wortlaut der Platzhalter | übernommen in `tests/browser/harness.mjs`: „Deine Lernwege kommen gleich“ (Meldung von `passBereit`), Kommentare dort und in `tests/browser/spiel-auswahl.mjs` nennen „Deine Lernwege“ und „Deine Sicherung“. |
| Später 2 Grenzen der Sperrklinke | übernommen in `BACKLOG.md`: „Grenzen der Sperrklinke „Pass neu beginnen““ ((v), mehrzeiliger Aufruf zuerst). |
| Später 3 roter Lauf ohne Log | Nur für die Akte; im PR-Text steht er nicht. |
| Später 4 und Frage Breitenwechsel | Probe gefahren (Scratchpad), Chromium und Firefox, alt (test-live) gegen neu (4a670b7c), beide Richtungen: alt und neu gleich. Hochkant nach quer landet die Seite oben (`scrollY` 600 → 0), weil „Spielen“ quer im Kopf steht und den Fokus bekommt; quer nach hochkant bleibt die Lesestelle (48 → 48). Keine Verschlechterung, keine App-Änderung; übernommen in `BACKLOG.md`: „Fenster ändert sich zwischen Weggehen und „Zurück““ ((w), zusammen mit dem fehlenden Browser-Schritt zu V1). |
| Idee 1 Seitenfunktionen ohne Modulkonstanten | übernommen in `BACKLOG.md`: „Seitenfunktionen ohne Modulkonstanten“ ((x)); heute deckt der neue Unit-Test nur `passNeuBeginnen`. |
| Idee 2 | Keine (der Helfer nannte nur eine Idee). |
| Anleitung 1 Fehlerzweig auslösen | übernommen in `.claude/agents/schluss-pruefer.md`: „Jede neue Testhilfe mit eigener Fehlermeldung löst du einmal im Fehlerzweig aus“ (Punkt 5). |
| Anleitung 2 Suiten über Aufrufer zählen, Log-Ende | übernommen in `.claude/agents/schluss-pruefer.md`: „über die Aufrufer der Abläufe“ (Punkt 4) und „Exit: <Code>“ (Vorgehen 1; zuerst in Vorgehen 4, nach der [zweiten Nachprüfung](2026-12-15-kopf-handy-schluss-nachpruefung-2.md), K1, angeglichen). |
