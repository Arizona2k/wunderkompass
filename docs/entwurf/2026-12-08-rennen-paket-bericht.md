# Bericht: Rennen-Paket (Werkzeug)

Stand 08.12.2026, Claude. Grundlage: [Plan](2026-12-08-rennen-paket-plan.md). Nur Tests und Werkzeuge. An der App ändert sich nichts, für Kinder auch nichts. Helfer: `code-pruefer` (Bericht folgt), `schluss-pruefer` (folgt).

## Was gebaut ist

1. **`passWarten(page, pruefung, arg, {meldung, timeout = 5000, zeige})`** in `tests/browser/harness.mjs`, Regel 6.
   - Die Hilfe wartet, bis die Prüfung im Pass der Seite etwas Wahres liefert, und gibt diesen Wert zurück.
   - Wirft die Prüfung, solange ein Feld noch fehlt, wartet sie weiter.
   - Schlägt sie fehl, steht in der Meldung, was im Pass steht: Fassung, `updatedAt`, die Spielstände, der letzte Fehler der Prüfung und, mit `zeige`, ein eigener Ausschnitt. Ein Abbruch, etwa weil die Seite weg ist, heißt „Warten brach ab“ und nicht „Zeitgrenze“.
2. **Sperrklinke `tests/browser-pass-lesen.test.mjs`** mit der Liste `tests/fixtures/pass-lesen.json`.
   - Gezählt wird jedes `localStorage.getItem(` in Browser-Suiten. Nicht gezählt werden Kommentare, die Vorgabe vor dem ersten Laden (`if (!`), andere Schlüssel und `harness.mjs`.
   - Anfangs 170 Stellen in 64 Dateien, jetzt 134 in 64.
3. **`bereichOeffnen(page, id, {tippen, danach})`**:
   - Die Hilfe klickt einen Bereich der Leiste und verlangt in 2 s seine Adresse. Gewartet wird im Takt von 50 ms, weil route-focus die Bilder der Seite anhält.
   - Die leere Adresse gilt als `#home`: „Start“ ändert sie nicht, sondern meldet nur `wunder-home` (`app/hash-route.ts`).
   - Steht die Seite schon auf der Adresse, sagt `danach`, woran man sieht, dass der Klick ankam. Fehlt `danach`, hält die Hilfe gleich an.
   - Umgestellt sind 44 Stellen in 15 Dateien. Der Plan nannte 42; das war nach Zeilen gezählt, nach Treffern sind es 44, und die Gegenprobe gegen den alten Stand bestätigt das.
   - Die Sperre `leistenKlickStellen` in `tests/browser-tasten.test.mjs` hält `bereich(…).click(`/`.tap(` an, auch über einen Namen. Ein Name gilt bis zur nächsten Anlage desselben Namens; ohne diese Grenze gab es einen Fehlalarm in discovery-central, weil dort ein Knopf im Netz ebenfalls `start` heißt.
4. **`passSchliessen(page, {art, oeffner, nachricht})`**: `art` ist `klick`, `tippen` oder `taste`. Umgestellt sind 14 Stellen in 11 Dateien. Eine Zeichenkette statt Optionen und eine unbekannte `art` lehnt die Hilfe mit klarer Meldung ab. Die Sperre `passKnopfStellen` hält Klick, Tippen, `activate(` und `tasteAuf(` auf „Entdeckerpass schließen“ außerhalb von `harness.mjs` an. Zwei Stellen bleiben:
   - `pass-atlas` setzt nur den Fokus für den Fokusring.
   - `audit-ui:36` nimmt die eigene Hilfe `closeAndFocus`, der der Name als Argument übergeben wird; das erkennt die Sperre nicht (Grenze im Kopf).
5. **Umstellen, wo es zählt** (Plan, Schritt 3):
   - `spiel-auswahl`: 13 Stellen werden 4; `neueRunde` ist der erste Nutzer von `passWarten`.
   - Die Warte-Kopien in `backup` (11 werden 2), `research` (8 werden 1), `playground` (7 werden 1), `discovery-central` (14 werden 11) und `pass-spielstaende` (4 werden 2). Paare aus Warten und gleich danach Lesen sind zu einem Aufruf zusammengefasst, der den gelesenen Wert zurückgibt.
6. **Gegenproben:** 14 neue Einträge, je 7 in `tests/gegenproben/pass-lesen.mjs` und in `tests/gegenproben/tasten.mjs` (Leiste und Pass-Knopf). Alle 14 sind erkannt, 0 Lücken.

## Entscheidungen in Schritt 3 (was nicht umgestellt ist)

| Suite | Warum nicht jetzt |
|---|---|
| `spiel-fokus` | Hat schon eigene Warteschleifen (50 × 100 ms) mit klarer Meldung. Die Prüfung `spiel.richtig` läuft in Node und lässt sich nicht in die Seite reichen. Ein Umbau brächte nichts. |
| `karte-stufen` | Die Stufenwahl schreibt den Pass im selben Klick (Setter, Regel 6). Das einmalige Lesen danach ist dort richtig, ein Rennen gibt es nicht. |
| `retained-answer-wording`, übrige Dateien | Gleiche Art wie die umgestellten Paare. Sie sinken nach und nach mit der Liste, damit der Diff klein bleibt und nicht jede Suite des Satzes `full` laufen muss (Plan, Abwägungen). |

**Frist:** `passWarten` wartet 5 s, die ersetzten `waitForFunction` warteten so lange, wie die Seite allgemein wartet (20 bis 25 s). Der Pass wird einen Durchgang nach dem Klick geschrieben, also in Millisekunden. Nur nach dem Einspielen der 2,6 MB großen Sicherung in `backup` bleibt es ausdrücklich bei 25 s.

**Bekannte Schwäche, schon vorher da:** In `research` wartet die Stelle nach „Modell zurücksetzen“ auf einen Stand, der schon vor dem Klick galt. Unschädlich, weil dort nur geprüft wird, dass Felder erhalten bleiben: Liest die Stelle zu früh, stehen die alten, gleichen Werte da. Einen echten Fehler, bei dem das Zurücksetzen diese Felder löscht, könnte sie aber übersehen. Ins BACKLOG.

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
- Chromium: die 17 betroffenen Suiten (ermittelt über die Importe, mit `--liste` geprüft): folgt.
- `spiel-auswahl` mit `passWarten` allein vorher in Chromium grün.
- `pnpm run check`, Stresslauf in Firefox und WebKit für die umgestellten Suiten (`/pruefen`, Schritt 3): folgt nach dem Übertrag auf den Arbeitsbranch.
