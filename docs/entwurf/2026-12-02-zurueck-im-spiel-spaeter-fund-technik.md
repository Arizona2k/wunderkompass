# Technik-Prüfung zum späten Fund in PR #135 „Zurück im Spiel“ (02.12.2026)

Auftrag: Nach dem späten Fund in der Engine-Schnellprüfung WebKit (Testschritt drückte nach einer Antwort eine Taste, bevor die Seite den Fokus im nächsten Bild verschoben hatte) prüft der `technik-pruefer`, ob Ursache und Korrektur stimmen, ob das Gegenmittel reicht und was die Arbeitsweise ändern sollte (`CLAUDE.md`, „Helfer müssen laufen“: nach jedem späten Fund). Geprüfter Stand: Commit `936628c` und die damals noch nicht committeten Änderungen an Fehlerliste und CHANGELOG. Keine Browser-Läufe (Auftrag).

## Was daraus wurde

| Punkt | Entscheidung | Wo |
|---|---|---|
| B1 Wiederholungsfall, Regel verallgemeinern, Wege aufzählen | übernommen, vor dem Merge | `docs/fehler-nicht-wiederholen.md`, „Tastendruck, während die Seite den Fokus noch verschiebt“ |
| B2 Rennen in `learning-tasks.mjs:75-76` | ins BACKLOG (alter Test, nur in der Vollprüfung; ein Lauf von `journeys` hielte den Merge auf) | `BACKLOG.md`, Werkzeug-PR „Werkbank und Prüfwahl“ |
| B3 klare Meldung in `fokusNachAntwort` | übernommen; Gegenprobe auf einer Mini-Seite: rot mit „er liegt auf `<button id="x">Nächste Aufgabe</button>`“, grün im richtigen Fall | `tests/browser/harness.mjs` |
| 2 `tasteAuf` mit Sperrklinke statt zweitem Stressmodus | übernommen als Plan, mit Gegenprobe vor dem Einbau | `BACKLOG.md`, Werkzeug-PR |
| 3 Satz im `schluss-pruefer` | übernommen | `.claude/agents/schluss-pruefer.md`, Punkt 5 |
| 5 „Install webkit“ 16:48 von 20 Minuten | als Wiederholung vermerkt und in den Werkzeug-PR vorgezogen | `BACKLOG.md`, „Paketspiegel: hängende Einzelpakete“ |
| Idee 1 Eingabe in der Zwischenzeit gewinnt | Ideen-Sammlung, nicht eilig | `BACKLOG.md`, Ideen-Sammlung |
| Idee 2 Liste der Fokuswege über `tasteAuf` | Teil des Werkzeug-PR-Eintrags | `BACKLOG.md` |
| Für meine Anleitung 1 und 2 | übernommen | `.claude/agents/technik-pruefer.md`, Punkt 8 |

Zur Dauer von `journeys` (Punkt 2): Der Bericht nennt rund 16 Minuten; das waren die beiden roten Läufe am 02.12. (958 s und 923 s). Der grüne Lauf im ganzen Vollprüfungssatz brauchte 2627 s (44 Minuten). Im BACKLOG steht darum die längere Zahl.

Korrekturen aus der [Nachprüfung 4](2026-12-02-zurueck-im-spiel-nachpruefung-4.md) zum wörtlichen Bericht unten: Der Kommentar zum ersten Fall steht in `tests/browser/spiel-fokus.mjs:157-158`, nicht 153-154 (S3). Das Suchrezept `grep -n requestAnimationFrame app | grep focus` findet nur einzeilige Stellen; in Fehlerliste und Anleitungen steht darum die Fassung mit `-A3` (V1). „Install webkit“ meldete das Skript mit 16:47 Minuten; am 01.12. waren es vier Installationen in der Grenze, nicht zwei (S3).

## Bericht (wörtlich)

## Ergebnis
Die Ursache ist schlüssig belegt, und die Korrektur sitzt richtig im Test, nicht in der Seite. Es ist aber schon das zweite Mal, dass dieser Fehler passiert: Der erste Fall vom 25.11.2026 steht nur als Kommentar in einer Suite und fehlt in der Fehlerliste. Deine Suche hat eine weitere betroffene Stelle in der Vollprüfung übersehen. Nichts blockiert den Merge.

## Befunde

**1. Ursache und Korrektur**

- **In Ordnung:** `app/kern/spiel-fokus.ts:16-26` setzt den Fokus im nächsten Bild (`requestAnimationFrame`). Das Verhalten der Seite ist gewollt (Spieltest PR 2, Befunde 2 und 3). Ein echtes Kind kann zwischen Antwort und diesem Bild den Fokus nicht anderswohin setzen, darum ist der Test die richtige Stelle.
  - `fokusNachAntwort` (`tests/browser/harness.mjs:201-203`) passt zu allen drei Rückmeldekästen: `.lab-feedback` in world-games und knowledge-challenge, `.game-feedback` in classic. Sie passt auch zu dem Fall, dass der Kasten nicht ins Bild passt; dann liegt der Fokus auf der Überschrift im Kasten.
  - Auf GitHub ist die Engine-Schnellprüfung WebKit für `936628c` grün. Firefox lief noch, als ich nachsah.
- **B1, vor dem Merge (betrifft nur die Unterlagen, die du ohnehin noch committest): Das ist ein Wiederholungsfall.**
  - Der erste Fall: `tests/browser/spiel-fokus.mjs:153-154` nennt denselben Ablauf, „sonst setzt es den Fokus erst nach dem Test auf ‚Richtig!‘, und das Enter unten trifft die Überschrift“. Gefunden hat ihn der `code-pruefer` (Muss 1, 2 von 5 Läufen rot), behoben in Commit `6caf43e` am 25.11.2026.
  - Das stand nie in `docs/fehler-nicht-wiederholen.md`. Darum fand es heute niemand.
  - Vorschlag für den neuen Eintrag (Zeile 68):
    - „Zweites Mal (erstes: `spiel-fokus`, 25.11.2026)“ dazuschreiben.
    - Die Regel verallgemeinern: Nach jeder Aktion, nach der die Seite den Fokus im nächsten Bild setzt, wartet der Test auf genau diesen Fokus, bevor er `focus()` oder eine Taste benutzt.
    - Die Wege aufzählen, nicht nur „nach einer richtigen Antwort“: `zurRueckmeldung`; `zurFrage` und der Abschluss-Fokus bei „Spielstempel sammeln“ (`world-games.tsx:65`, `knowledge-challenge-game.tsx:40`, `classic-reason-game.tsx:40`); „Reisestempel sammeln“ (`learning-journeys.tsx:64`); „Zur nächsten Station“ (`world-reader.tsx:16`); „Noch einmal raten“ (`app/kern/karte/rate-mal.tsx:136`); `ordne-richtig.tsx:40`; `learning-games.tsx:66`; `earth-explorer.tsx:263`; `zurSpielkarte` (`earth-explorer.tsx:204`, bis zu 20 Bilder lang).
    - Dazu `scheduleRouteRestoreNachLaden` (`app/hash-route.ts:110-120`): Sie wartet bis zu 3 s und bricht, anders als `scheduleRouteRestore`, bei `focusin` nicht ab.
- **B2, später (BACKLOG): eine weitere Stelle mit demselben Rennen.**
  - `tests/browser/learning-tasks.mjs:75-76`: `activate("Noch einmal raten")` drückt Enter. Danach fokussiert `rate-mal.tsx:136` im nächsten Bild die erste Antwort. Gleich darauf ruft der Test `activate(antwortKnopf(wahl))` auf, also `focus()` und dann Enter.
  - Kommt das Bild dazwischen, wählt Enter die erste Antwort statt `wahl`. Ist `wahl` falsch und die erste Antwort auch, passt `.is-incorrect` trotzdem, und der Test bleibt still grün, obwohl er die falsche Antwort geprüft hat.
  - Wo es läuft: nur in der Vollprüfung (`journeys` → `learningCorrectionsView` → `learningTaskCorrectionsView`), nur in Chromium, bei 1440 px mit Tastatur.
  - Vorschlag: vor dem zweiten `activate` warten, bis der Fokus auf der ersten `.quiz-answer` liegt.
- **Gegengeprüft, warten richtig:**
  - `spiel-auswahl.mjs:164-166`, `:275` (danach Neuladen), `:404`
  - `playground.mjs:119-121`
  - `route-revisit.mjs:64-70`
  - `karte-stufen.mjs:382-391`
  - `spiel-fokus.mjs:150-178`
  - `wissenskarte.mjs:528`, `pass-spielstaende.mjs:152-156`
  - `waehle`, `passAuf` und `nachStart` in `spielAusDialog`: `fokusImLernbereich` wartet 400 ms, und `scheduleRouteRestore` bricht bei `focusin` ab.
  - Mausklicks sind geschützt, weil Playwright vor dem Klick zwei Bilder lang prüft, ob das Ziel stillsteht. `focus()` und `keyboard.press` warten auf nichts. Gefährdet sind also nur Tastaturwege.
- **B3, klein:** `fokusNachAntwort` meldet bei einem Fehlschlag nur „Timeout 5000ms“. Nach Zeile 90 der Fehlerliste („Hilfe verspricht eine klare Meldung“) sollte sie dabei mitschreiben, wo der Fokus liegt (`activeElement.outerHTML.slice(0, 90)`), so wie es `fokusImLernbereich` schon tut.

**2. Reicht das Gegenmittel? Und gibt es eine automatische Prüfung?**

- Ein Satz plus eine Hilfe für eine einzige Stelle reicht nicht. Es ist der zweite Fall, und von 187 Stellen in 61 Dateien steht `focus()` und ein Tastendruck auf einer Zeile.
- **Ich rate von deinem zweiten Stressmodus ab** (Pause vor jedem Tastendruck):
  - Er müsste in Playwright selbst eingreifen (`page.keyboard` und `Locator.prototype.press`). Das bricht leicht, weil wir Playwright immer auf die neueste Version heben.
  - Er braucht einen zweiten Stresslauf je PR (rund 6 bis 8 Minuten).
  - Er dreht für alle Tasten die Reihenfolge um. Damit fällt der Fall weg, den der heutige Stresslauf prüft: Das Bild kommt erst nach der Taste.
- **Ich empfehle `tasteAuf(locator, taste = 'Enter')` in `harness.mjs`:**
  - Ablauf: `focus()`, dann ein Bild der Seite plus einen 0-ms-Takt abwarten (`page.evaluate(() => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))))`). Liegt der Fokus noch auf dem Ziel, drücken; sonst mit klarer Meldung anhalten, etwa „Fokus sprang auf ‚Nächste Aufgabe‘“.
  - Warum das wirkt: Bilder kommen der Reihe nach dran. Ein Bild, das die Seite vor dem `focus()` angefordert hat, läuft darum sicher vor der Prüfung, auch mit der Bremse. Zusammen mit dem Stresslauf, den es schon gibt (`QA_FRAME_DELAY_MS=150`, `/pruefen` Schritt 3), findet das den heutigen Fehler jedes Mal und ohne einen weiteren Lauf. Ohne Bremse macht es den Test sicher: Er drückt nie auf das falsche Ziel.
  - Grenze: Ketten aus mehreren Bildern (`zurSpielkarte`) fängt es nur zum Teil.
  - Umstellen: `waehle` (spiel-auswahl), `activate` (audit-ui, learning-tasks, route-revisit, learning-navigation) und die Stelle aus B2.
  - Dazu eine Sperrklinke als Unit-Test: Die Zahl der Stellen mit `focus()` und Tastendruck darf je Datei nicht steigen. Die Zählung muss je Datei laufen, nicht als Summe, sonst rutscht ein Tausch durch (Lehre aus der Anleitung des `schluss-pruefer`).
  - Aufwand: etwa 1 Stunde und ein Lauf von `journeys` (rund 16 Minuten).
- **Wohin:** in den Werkzeug-PR „Werkbank und Prüfwahl“, nicht in diesen PR. Die Korrektur hier ist belegt; ein Umbau von fünf Hilfen samt `full`-Suite würde den Merge aufhalten. In diesen PR gehören nur B1 und B3.

**3. Helfer-Anleitungen**

- Ja, ein Satz im `schluss-pruefer` (`.claude/agents/schluss-pruefer.md`, Punkt 5, in den bestehenden Fokus-Satz einfügen, keine neue Zeile). Er hat diesen Diff gesehen und das übernommene Muster nicht bemerkt.
  - Vorschlag: „Testschritte mit `focus()` und einer Taste nach einer Aktion, nach der die Seite den Fokus im nächsten Bild setzt (`grep -n 'requestAnimationFrame' app | grep focus`): Wartet der Test vorher auf genau diesen Fokus? Bei Abläufen, die aus einer anderen Suite übernommen sind, Zeile für Zeile gegen das Vorbild lesen: Ein `waitForFunction` auf `activeElement` ist ein Warteschritt, kein Schmuck (PR #135).“
- Für den `code-pruefer` reicht der verallgemeinerte Eintrag in der Fehlerliste; er liest sie ohnehin. Im Sinn von „Weniger Papier“ ist der Satz im `schluss-pruefer` nur eine Brücke, bis `tasteAuf` und die Sperrklinke stehen.

**4. Hätte es vor dem PR auffallen müssen?**

- Keine automatische Prüfung hätte es gefunden:
  - Lokal kam das Bild immer vor dem `focus()`. Laut Protokoll lief die Suite in WebKit über 10-mal grün.
  - Der Stresslauf schiebt das Bild hinter die Taste.
  - In der CI war es 1 rot von 1 WebKit-Lauf vor der Korrektur.
- Finden konnte es nur ein Mensch beim Lesen: Das Wissen stand in `spiel-fokus.mjs:153` und `playground.mjs:118-119`.
- Die Ursache liegt in der Arbeitsweise, nicht in der Abdeckung: `spiel-auswahl` steht schon im CI-Satz, und die Engine-Schnellprüfung hat es vor dem Merge gefunden, so wie gedacht. Der Beleg-Wächter hat gehalten. Die eigentliche Lücke: Der Fund vom 25.11. kam nicht in die Fehlerliste. Darum braucht es eine automatische Prüfung (`tasteAuf`), keine neue Suite.

**5. Bald, nebenbei gefunden: Zeitgrenze beim Installieren.**

- Im roten Lauf von heute dauerte „Install webkit“ 16:48 min, bei einer Grenze von 20 min für diesen Schritt (`.github/workflows/quality.yml:163-164`). Der Puffer lag bei 16 %, also unter einem Viertel.
- Am 01.12. um 14:39 UTC liefen zwei Installationen mit 20:13 min in die Grenze (rot).
- Über die letzten 25 Läufe: Median etwa 40 s, dazu Ausreißer mit 342, 292 und 264 s.
- Der ganze WebKit-Job brauchte 24:34 min von 35 (30 % Puffer).
- Gehört zum BACKLOG-Punkt „Paketspiegel: hängende Einzelpakete“. Vermerk: Heute trat der Fall „langsam“ wieder auf.

## Geprüft und in Ordnung
- Commit `936628c` (Diff), die nicht committeten Änderungen an Fehlerliste und CHANGELOG.
- `spiel-fokus.ts`, alle `requestAnimationFrame`-Stellen in `app/`, die Fokus-Wiederherstellung in `hash-route.ts`.
- Die Tastatur-Stellen in den Spiel-, Routen- und Karten-Suiten (Liste oben).
- Die Check-Runs für `7404109` und `936628c`, die Schrittdauern aus 25 CI-Läufen, das Zeitenprotokoll.
- Die Anleitungen von `schluss-pruefer` und `code-pruefer`, `/pruefen`, `tests/browser/stresslauf.mjs`.

## Nicht geprüft
- Keine Browser-Läufe (Auftrag). Dass `tasteAuf` den Fehler mit der Bremse jedes Mal findet, ist abgeleitet, nicht geprobt. Vor dem Werkzeug-PR einmal mit `QA_FRAME_DELAY_MS=150` und dem alten Stand von `spielAusDialog` gegenproben.
- Die 187 einzeiligen Stellen mit `focus()` und Taste habe ich nur dort gelesen, wo eine Aktion mit Bild-Fokus davor steht, nicht alle.
- Die Engine-Schnellprüfung Firefox für `936628c` lief noch.
- `~/.claude/launcher-settings.json` nicht angesehen.

## Ideen
1. **Seite: Eine Eingabe in der Zwischenzeit gewinnt, überall.** `zurRueckmeldung`, `zurFrage` und der Abschluss-Fokus setzen den Fokus nur, wenn er noch auf dem gedrückten Knopf oder auf `<body>` liegt. So machen es schon `scheduleRouteRestore` und `fokusImFrischenSpiel`. `scheduleRouteRestoreNachLaden` sollte zusätzlich bei `focusin` abbrechen. Das macht die Seite einheitlich und Tests robuster. Vorher mit `spiel-fokus` belegen, dass die Befunde 2 und 3 aus dem Spieltest bleiben. Ins BACKLOG, nicht eilig.
2. Die Liste der Fokuswege mit Bild aus B1 als Kommentar über `tasteAuf` in `harness.mjs`, damit wer Tests schreibt sie an einer Stelle findet statt in Suitenkommentaren.

## Für meine Anleitung
1. Prüfliste Punkt 8: „Bei einem Fokus- oder Takt-Fund zuerst `grep -rn '<Funktionsname der Seite>' tests/browser` nach Kommentaren absuchen: Steht der Ablauf dort schon als Lehre, ist es ein Wiederholungsfall, und es fehlte der Eintrag in der Fehlerliste“ (heute `spiel-fokus.mjs:153`, Fund vom 25.11.2026).
2. Prüfliste Punkt 8, Satz zum Fokus: Neben `returnGuideFocus` und `openSearch` auch die Fokuswege mit Bild nennen (`grep -n 'requestAnimationFrame' app | grep focus`) und dazu, dass nur Tastaturwege gefährdet sind, weil Mausklicks durch die Stillstandsprüfung von Playwright geschützt sind.