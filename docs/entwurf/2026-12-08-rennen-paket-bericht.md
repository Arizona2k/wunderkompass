# Bericht: Rennen-Paket (Werkzeug)

Stand 08.12.2026, Claude. Grundlage: [Plan](2026-12-08-rennen-paket-plan.md). Nur Tests und Werkzeuge. An der App ändert sich nichts, für Kinder auch nichts. Helfer: `code-pruefer` ([Bericht mit Entscheidungen](2026-12-08-rennen-paket-codepruefung.md)), `schluss-pruefer` ([Bericht mit Entscheidungen](2026-12-08-pr147-schlusspruefung.md)).

## Was gebaut ist

1. **`passWarten(page, pruefung, arg, {meldung, timeout = 5000, zeige})`** in `tests/browser/harness.mjs`, Regel 6.
   - Die Hilfe wartet, bis die Prüfung im Pass der Seite etwas Wahres liefert, und gibt diesen Wert zurück.
   - Wirft die Prüfung, solange ein Feld noch fehlt, wartet sie weiter.
   - Schlägt sie fehl, steht in der Meldung, was im Pass steht: Fassung, `updatedAt`, die Spielstände, der letzte Fehler der Prüfung und, mit `zeige`, ein eigener Ausschnitt. Ein Abbruch, etwa weil die Seite weg ist, heißt „Warten brach ab“ und nicht „Zeitgrenze“. Nach einem Neuladen fragt Playwright im neuen Dokument weiter. Der Fehler der Prüfung wird bei jeder Abfrage ohne Fehler gelöscht, damit die Meldung keinen alten Fehler zeigt (Code-Prüfung K2).
2. **Sperrklinke `tests/browser-pass-lesen.test.mjs`** mit der Liste `tests/fixtures/pass-lesen.json`.
   - Gezählt wird jedes `localStorage.getItem(` in Browser-Suiten. Nicht gezählt werden Kommentare, die Vorgabe vor dem ersten Laden (`if (!`), andere Schlüssel und `harness.mjs`.
   - Legt eine Lesestelle eine eigene Hilfe an (`const state = p => p.evaluate(…`), zählt jeder Aufruf `state(` und jede Übergabe `evaluate(state` mit, bis zur nächsten Anlage desselben Namens (Code-Prüfung V1). Sonst bliebe ein neues `await state(p)` direkt nach einem Klick grün, genau die Fehlerart der Fehlerliste.
   - Nur nach `getItem(` gezählt: anfangs 170 Stellen, nach dem Umstellen 134. Mit den Aufrufen der Hilfen stehen 445 Stellen in 64 Dateien in der Liste, seit der Schlussprüfung (V1, Hüllen um Lesehilfen) 459; sie sinken nach und nach (BACKLOG, „Rest aus dem Rennen-Paket“).
3. **`bereichOeffnen(page, id, {tippen, danach, wennNoetig})`**:
   - Die Hilfe klickt einen Bereich der Leiste und verlangt in 2 s seine Adresse. Gewartet wird im Takt von 50 ms, weil route-focus die Bilder der Seite anhält.
   - Die leere Adresse gilt als `#home`: „Start“ ändert sie nicht, sondern meldet nur `wunder-home` (`app/hash-route.ts`).
   - Steht die Seite schon auf der Adresse, sagt `danach`, woran man sieht, dass der Klick ankam. Fehlt `danach`, hält die Hilfe gleich an; ein `danach`, das schon vor dem Klick sichtbar ist, ebenso, denn es beweist nichts.
   - Mit `wennNoetig` klickt sie auf der Zieladresse gar nicht. Das brauchen drei Stellen, die nach „Alle Spiele“ oder einem Pass-Import im offenen Spiel schon auf `#games` stehen (Code-Prüfung B1; im Chromium-Lauf vorher rot).
   - Umgestellt sind 44 Stellen in 15 Dateien. Der Plan nannte 42; das war nach Zeilen gezählt, nach Treffern sind es 44, und die Gegenprobe gegen den alten Stand bestätigt das.
   - Die Sperre `leistenKlickStellen` in `tests/browser-tasten.test.mjs` hält `bereich(…).click(`/`.tap(` an, auch über einen Namen und in `klickNachRuhe(`, `klickNachBild(` und `tasteAuf(` (Code-Prüfung K1). Ein Name gilt bis zur nächsten Anlage desselben Namens; ohne diese Grenze gab es einen Fehlalarm in discovery-central, weil dort ein Knopf im Netz ebenfalls `start` heißt.
4. **`passSchliessen(page, {art, oeffner, nachricht})`**: `art` ist `klick`, `tippen` oder `taste`. Umgestellt sind 14 Stellen in 11 Dateien. Eine Zeichenkette statt Optionen und eine unbekannte `art` lehnt die Hilfe mit klarer Meldung ab. Die Sperre `passKnopfStellen` hält Klick, Tippen, `activate(`, `tasteAuf(`, `klickNachRuhe(` und `klickNachBild(` auf „Entdeckerpass schließen“ außerhalb von `harness.mjs` an, auch mit dem Namen in Backticks. Zwei Stellen bleiben:
   - `pass-atlas` setzt nur den Fokus für den Fokusring.
   - `audit-ui:36` nimmt die eigene Hilfe `closeAndFocus`, der der Name als Argument übergeben wird; das erkennt die Sperre nicht (Grenze im Kopf).
5. **Umstellen, wo es zählt** (Plan, Schritt 3):
   - `spiel-auswahl`: 13 Stellen werden 4; `neueRunde` ist der erste Nutzer von `passWarten`. In `wissenVertiefenNachLaden` wartet die Suite nach dem Kachelklick zuerst auf die Oberfläche, damit die 5 s nur dem Pass gelten (Code-Prüfung V2).
   - Die Warte-Kopien in `backup` (11 werden 2), `research` (8 werden 1), `playground` (7 werden 1), `discovery-central` (14 werden 11) und `pass-spielstaende` (4 werden 2). Paare aus Warten und gleich danach Lesen sind zu einem Aufruf zusammengefasst, der den gelesenen Wert zurückgibt.
6. **Gegenproben:** 22 neue Einträge, 12 in `tests/gegenproben/pass-lesen.mjs` und 10 in `tests/gegenproben/tasten.mjs` (Leiste und Pass-Knopf), davon 6 nach der Code-Prüfung und 2 nach der Schlussprüfung. Alle 22 sind erkannt, 0 Lücken.
7. **Vier veraltete Haken-Gegenproben berichtigt.** Beim Lauf aller Gegenproben fiel auf, dass vier Einträge in `tests/gegenproben/haken.mjs` nichts mehr prüften; auf `test-live` ist es genauso. Nach Änderungen an Push- und Beleg-Wächter hatte niemand diese Liste laufen lassen.
   - `e3c-here-string-ungelesen`: Die gelöschte Zeile beginnt eine if/else-Kette, ohne sie war der Haken unlesbar und jeder Test rot. Jetzt bleibt ein leeres `if`.
   - `e3f-push-alias`: Der Alias-Fall war doppelt gesichert, weil der Aufruf `git p` auch als unbekannter Unterbefehl anhält. Neuer Fall: einen Alias nur anlegen (`git config alias.p push`), das hält allein die Alias-Prüfung an.
   - `e3g-branch-curl-standardbranch`: Auch diese Prüfung war doppelt gesichert, durch den Pfad `repos/<owner>/<repo>`. Neuer Fall: das Repository über seine Nummer (`/repositories/123`), dann steht der Standardbranch nur im Inhalt.
   - `e3h-worktree-vor-cd`: ist jetzt eine bekannte Lücke, weil jedes `git worktree` vor dem Push schon als Stand-Änderung anhält. Das prüft die neue Gegenprobe `e3h-worktree-stand`.
   - Gegenmittel: `node scripts/gegenprobe.mjs --betroffen <basis>` wählt jede Liste, deren Liste, Testdatei oder Zieldatei der Diff berührt. Der Lauf ist Pflicht in `/pruefen`, Schritt 2, die Lehre steht in der Fehlerliste. Ein Probelauf seit 7c09854f wählte `gegenprobe`, `haken`, `pass-lesen`, `tasten` und `unterlagen`.

## Entscheidungen in Schritt 3 (was nicht umgestellt ist)

| Suite | Warum nicht jetzt |
|---|---|
| `spiel-fokus` | Hat schon eigene Warteschleifen (50 × 100 ms) mit klarer Meldung. Die Prüfung `spiel.richtig` läuft in Node und lässt sich nicht in die Seite reichen. Ein Umbau brächte nichts. |
| `wissenskarte` (Hilfsdatei `tests/browser/karte-stufen.mjs`) | Die Stufenwahl schreibt den Pass im selben Klick (Setter, Regel 6). Das einmalige Lesen danach ist dort richtig, ein Rennen gibt es nicht. |
| `retained-answer-wording`, übrige Dateien | Gleiche Art wie die umgestellten Paare. Sie sinken nach und nach mit der Liste, damit der Diff klein bleibt und nicht jede Suite des Satzes `full` laufen muss (Plan, Abwägungen). |

**Frist:** `passWarten` wartet 5 s, die ersetzten `waitForFunction` warteten so lange, wie die Seite allgemein wartet (20 bis 25 s). Der Pass wird einen Durchgang nach dem Klick geschrieben, also in Millisekunden. Nur nach dem Einspielen der 2,6 MB großen Sicherung in `backup` bleibt es ausdrücklich bei 25 s.

**Bekannte Schwäche, schon vorher da (Code-Prüfung K3):** In `research` wartet die Stelle nach „Modell zurücksetzen“ auf einen Stand, der schon vor dem Klick galt. Unschädlich, weil dort nur geprüft wird, dass Felder erhalten bleiben: Liest die Stelle zu früh, stehen die alten, gleichen Werte da. Einen echten Fehler, bei dem das Zurücksetzen diese Felder löscht, könnte sie aber übersehen. Ins BACKLOG.

## Proben (in Chromium, eigene Testseite, nicht im Repository)

| Fall | Ergebnis |
|---|---|
| `bereichOeffnen`: Spielen öffnet `#games` | ok |
| Link rutscht beim Drücken 300 px weg | hält an: „Klick auf „Welten“ verpufft? … Link vorher oben 8, nachher oben 308“ |
| „Start“ auf leerer Adresse ohne `danach` | hält gleich an, mit Hinweis auf `{danach}` |
| „Start“ mit `danach` (Locator) | ok |
| `danach` (Funktion) tritt nie ein | hält an: „nicht eingetreten, was {danach} verlangt“ |
| unbekannter Bereich | „Unbekannter Bereich: nix“ |
| `passSchliessen` mit Zeichenkette / falscher `art` | klare Meldung |
| `passWarten`: noch kein Pass | „… dort steht noch kein Pass“ |
| Pass kommt nach 200 ms | Wert zurück |
| falscher Stand | Meldung mit Fassung, Spielen, Ausschnitt |
| Prüfung wirft erst, dann stimmt der Stand | wartet weiter, Wert zurück |
| Prüfung wirft immer / `zeige` wirft | Fehler steht in der Meldung |
| Seite geschlossen | „Warten brach ab (… closed)“ |
| Prüfung greift auf eine Variable des Tests zu | `fehlerDerPruefung: ReferenceError: erwartet is not defined` |
| zweiter Aufruf danach | kein alter Fehler in der Meldung |

## Prüfungen

- Unit-Tests der Sperrklinken (`browser-pass-lesen`, `browser-tasten`, `browser-warten`, `browser-pass-schreiben`): 37 von 37 grün.
- Lint der geänderten Dateien: ohne Befund.
- Chromium, Stand 905a85a3: Von 17 Suiten liefen 13 durch, dann habe ich den Lauf für die Korrektur angehalten. `habitat-answer-semantics` und `playground` waren rot („Die Seite steht schon auf #games“, B1), die übrigen 11 grün.
- Chromium, Stand nach den Korrekturen: Die 20 betroffenen Suiten (über die Importe ermittelt, mit `--liste` geprüft) sind 20 von 20 grün, in 3560 s mit 2 Jobs. Der Lauf startete auf 15e7577d mit den damals noch nicht committeten Änderungen von d348f0c7; danach änderte sich unter `tests/browser/` nichts mehr. Ein Beleg ist das nicht, der kommt mit `pnpm run check` auf dem Arbeitsbranch.
- Gegenproben `haken` nach der Berichtigung: e3c, e3f (mit e3f-push-alias-lesen), e3g und e3h-worktree-stand erkannt, e3h-worktree-vor-cd als bekannte Lücke grün.
- `spiel-auswahl` mit `passWarten` allein vorher in Chromium grün.
Auf dem Arbeitsbranch (Kopf 40b6bc17, nach dem Übertrag):
- `pnpm run check`: grün (731 von 731 Unit-Tests, CI-Satz Chromium in 415 s, WebKit-Kurzprüfung), Beleg auf 40b6bc1.
- Stresslauf WebKit (`QA_FRAME_DELAY_MS=150 QA_TASTEN_PAUSE_MS=300`, ganzer CI-Satz, 2 Jobs): 24 von 24 Suiten grün, 541 s.
- Stresslauf Firefox mit derselben Bremse: zuerst nur die vier umgestellten Suiten des CI-Satzes mit 1 Job (Teilprüfung, grün, 174 s); auf die Frage der Schlussprüfung danach der ganze CI-Satz mit 2 Jobs: 24 von 24 Suiten grün, rund 9 Minuten.
- Gegenproben `node scripts/gegenprobe.mjs --betroffen origin/test-live`: Listen gegenprobe, haken, pass-lesen, tasten, unterlagen; 419 Fehler, 418 erkannt, 1 bekannte Lücke (e3h-worktree-vor-cd), 0 falsche Tests und Zeitüberschreitungen; rund 14 Minuten.
- GitHub: Pflicht-Check und Engine-Schnellprüfung (Firefox, WebKit) grün; Vollprüfung von Hand ([Lauf](https://github.com/Arizona2k/wunderkompass/actions/runs/48144642971)) in allen 7 Gruppen grün, die längste (Chromium „rest“) 41,5 von 75 Minuten.

Nach der Schlussprüfung (V1: Hüllen um Lesehilfen zählen mit, nur Unit-Test und Liste geändert):
- Gegenproben `pass-lesen` mit den zwei neuen Einträgen: 12 von 12 erkannt.
- `pnpm run check` auf dem neuen Kopf: grün (731 von 731 Unit-Tests, CI-Satz Chromium, WebKit-Kurzprüfung), Beleg auf 07b413c. Ein erster Lauf brach ab, weil der Container neu startete: Der Browser war weg, alle Suiten danach scheiterten nach 0,0 s mit „browser has been closed“; bis dahin waren Unit-Tests und alle Suiten davor grün.
- GitHub auf 07b413c: Pflicht-Check (knapp 12 von 30 Minuten) und Engine-Schnellprüfung grün.
