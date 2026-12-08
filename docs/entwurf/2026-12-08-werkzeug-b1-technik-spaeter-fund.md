# Technik-Prüfung: späte Funde in PR #142 (B1) und Vorausdenken

Stand 08.12.2026, `technik-pruefer` auf Kopf `44f073cb`. Bericht gekürzt auf Befunde, Antworten und Vorschläge; die Entscheidung von Claude steht am Ende.

## Ergebnis

Beide späten Funde sind seltene Rennen, die eine einzelne Engine nur alle paar Dutzend Läufe zeigt (etwa 1 von 22 bis 1 von 34). Die lokale Prüfkette hat sie nicht übersehen, weil WebKit fehlte: Sie lief in WebKit, ist aber so gebaut, dass sie dieses Rennen nicht sehen kann. Der Fix für (b) ist richtig, schließt aber die Fehlerart nicht. Diese Lehre ist schon die dritte ihrer Art.

- (a) Firefox, Job 147043081513: `animal-game-saves` nach dem Neuladen, Spielkachel unsichtbar (nicht nachgestellt).
- (b) WebKit, Job 147093958014 auf `d57e0e8b`: `spiel-auswahl` las die erste Runde eines frisch geöffneten Spiels aus dem Pass, bevor die Seite sie schrieb (behoben in `44f073cb` mit `neueRunde`).

## Befunde

**Dringend**

1. **(b) ist ein Wiederholungsfall.** Dieselbe Lehre stand schon zweimal nur als Kommentar in einer Suite: `tests/browser/learning-tasks.mjs:89` (seit 04.11.2026, „A visible question can precede useSavedGame's passive mount effects“) und `tests/browser/connected-discoveries.mjs:79` (Commit `45cef38e`, 24.11.2026, aus der Code-Prüfung PR 2, Risiko 8). Die Klasse ist breit: `useSavedGame` hat 129 Aufrufe in 30 Dateien, jeder schreibt den Anfangszustand erst in `useEffect` (`app/saved-games.tsx:23`); in `tests/browser` lesen grob 71 Stellen in 20 Dateien `gameSessions` nur einmal (nicht von Hand nachgezählt). Vorschlag: Zeile in der Fehlerliste auf „dreimal“, Gegenmittel automatisch (V2).
2. **Fehlerliste am Deckel:** 39 934 von 40 000 Bytes; Zeilen mit 952, 983 und 996 von 1000 Bytes. Der Hinweis ab 36 000 Bytes kommt in jedem Lauf und sagt nichts mehr. Vorschlag: in D „Weniger Papier“ auf höchstens 34 000 Bytes verdichten, Anlässe ins Archiv; den Deckel nicht anheben.

**Bald**

3. **(a) hat einen Vorläufer** in der Fehlerliste („Schließen läuft vor dem Start eines Kindes“): Nach dem Neuladen und „Spielen“ bleibt das Spiel offen, die Kachel ist unsichtbar, weil die Spielefläche `hidden` ist. Derselbe Weg steht „mit Absicht ohne Warten“ in `tests/browser/spiel-auswahl.mjs` und lief in 22 Firefox-Läufen seit dem 02.12. grün; wahrscheinlich ein Rest-Zeitfenster des Fixes vom 02.12. Vermuteter Ablauf (unbelegt): `start()` im Effekt meldet das Spiel sofort als offen, `setGame` wartet auf einen eigenen Durchgang des Schedulers; kommt der Klick auf „Spielen“ in die Lücke, erhöht `schliesseSpiel` das Signal, `useZurUebersicht` sieht `game===null`, merkt sich das Signal als erledigt und schließt nichts (`app/zur-uebersicht.ts:8-10`). Für Kinder möglich, aber selten. Vorschlag: „Ursache offen“ an die Vorläufer-Zeile; mit V1 gezielt nachstellen, Korrektur mit `code-pruefer` (alle Wege).
4. **Beleg „zu zweit stabil“ für `--jobs 2` fehlt bisher** (kein Lauf mit `stufe: full` im Verlauf). Zu zweit treten Rennen häufiger auf: gebremste Firefox-Läufe zu zweit vor `klickNachBild` 8 von 27 rot, allein 0 von 10. Vorschlag: vor dem Merge laufen lassen.

**Klein**

5. **Zwei Hilfen namens `neueRunde` in `spiel-auswahl`:** Modulebene `(page, spiel, anzahl, alt)` und lokal in `spielAuswahl` `(stufe, alt)`, die erste wird verdeckt. Vorschlag: die innere umbenennen oder mit V2 zusammenführen. Der Standardwert `alt=[]` nimmt jede Runde passender Länge; an den beiden Öffnungsstellen ist der Pass frisch, das trägt heute.
6. **`CLAUDE.md` nennt nicht alle Testhilfen** (`klickNachBild` und das Warten auf den Pass fehlen). Vorschlag: kein neuer Satz in `CLAUDE.md`; in D die Regeln zu Testhilfen als Kopf von `tests/browser/harness.mjs` sammeln und dorthin verweisen.

## Antworten

- **Warum sah die lokale Prüfkette es nicht?** Nicht wegen Chromium allein: `spiel-auswahl` lief lokal viermal einzeln in WebKit (einmal rot, mit Bremse 150), dazu der Stresslauf mit dem ganzen CI-Satz in WebKit, grün. Ursachen: selten (CI seit 02.12.: WebKit 21 grün, 2 rot; Firefox seit 01.12.: 33 grün, 1 rot) und Bauart: Der Stresslauf bremst nur `requestAnimationFrame`. React plant Effekte über `MessageChannel` (`scheduler@0.27.0`); dieses Fenster weitet keine unserer Bremsen, auch die geplante Takt-Bremse (`setTimeout`) nicht.
- **Reicht das Gegenmittel?** Für `spiel-auswahl` ja (alle übrigen Lesestellen gegen die Schreibwege gelesen: Stufenwechsel und „Neue Runde“ schreiben über Setter sofort, nach dem Neuladen liegt der Stand schon im Pass). Für die Fehlerart insgesamt nein (V2).
- **Anfangszustand in `useSavedGame` synchron schreiben?** Abgeraten: im Zeichnen speicherte ein abgebrochener Durchgang Runden und `lastActivity`, die nie zu sehen waren; als `useLayoutEffect` ein zusätzlicher Durchgang vor dem ersten Bild und Pass-Schreibungen davor (Kosten nicht gemessen), dazu eine andere Reihenfolge der Effekte (war schon einmal Fehlerursache). Kinder hätten keinen Nutzen. Die Lösung gehört in die Tests.
- **Geänderte Suiten vor dem Push lokal in WebKit?** Nein: `spiel-auswahl` braucht dort 58 bis 93 s, der CI-Satz 658 s mit `--jobs 2`; gegen ein Rennen von etwa 1 zu 22 hilft ein Lauf mit etwa 5 %. Seltene Rennen muss man häufiger machen (V1) oder die Fehlerart abstellen (V2).

## Vorausdenken

- **V1: Scheduler-Bremse `QA_SCHEDULER_DELAY_MS`** im Stresslauf: `port.postMessage(null)` ohne Transferliste um N ms verzögern (rund 30 Zeilen in `tests/browser/stresslauf.mjs`; die Kanäle des Service Workers haben Transferlisten und bleiben verschont). Probe gegen den alten Stand von `spielAusDialog` (`d57e0e8b`), dazu ein Versuch, (a) nachzustellen. Etwa 1 Stunde. Annahme ungeprobt: dass die Seite den Kanal ersetzen kann, bevor React ihn anlegt. Nicht in die Prüfkette, bevor es ruhig läuft; zuerst in `/pruefen`, Schritt 3.
- **V2: Hilfe `passWarten` im Harness und Sperrklinke für einmaliges Lesen:** `passWarten(page, pruefung, arg, {meldung})` gibt den Wert zurück und meldet beim Fehlschlag den Pass-Stand (Muster `neueRunde`); dazu eine Sperrklinke nach dem Vorbild `tests/browser-tasten.test.mjs`, die einmaliges Lesen von `gameSessions` je Datei zählt (darf nur sinken), mit Gegenproben. 58 eigene Kopien von `waitForFunction(… localStorage …)` gibt es schon. Etwa 1 bis 1,5 Stunden. Keine Sperre gegen alle 152 Pass-Lesestellen, keine Änderung an der App.
- **V3: Fehlerliste vor dem nächsten späten Fund verdichten** (in D, Ziel höchstens 34 000 Bytes, etwa 30 Minuten).

## Ideen

1. `run.mjs` gibt in der CI je roter Suite `::error title=FAIL <suite> [<engine>]::<erste Zeile>` aus; rote Läufe zählt dann ein Aufruf von `check-runs/<id>/annotations` (heute rund 55 API-Aufrufe und zwei Log-Downloads). Etwa 5 Zeilen.
2. `--repeat N` für einzelne Suiten mit „k von N rot“ in einer Verlaufszeile (Idee seit 24.11. im BACKLOG); in diesem PR liefen rund 50 Schleifen von Hand, teils in einer Kopie ohne Git.

## Für meine Anleitung

1. Punkt 8: Bei einem Rennen, in dem der Pass zu früh gelesen wird, auch `grep -rn -i "effekt\|effect" tests/browser`; dazu der Mechanismus (Effekte über `MessageChannel`, keine Bremse verzögert das).
2. Punkte 9 und 10: Zahlen zu Läufen auch in Verläufen außerhalb des Hauptordners suchen (`find / -name zeiten-verlauf.jsonl`); `stresslaufMs` und `tastenPauseMs` unterscheiden gebremste von normalen Läufen.

## Was daraus wurde

Stand 08.12.2026, Entscheidung Claude.

| Punkt | Entscheidung |
|---|---|
| 1 Wiederholungsfall | übernommen im PR: Zeile „Pass gelesen, bevor die Seite ihn schrieb“ auf „dreimal“ mit den zwei früheren Anlässen; die stärkere Prüfung (V2) als nächster Werkzeug-Schritt ins BACKLOG |
| 2 Deckel | übernommen in D „Weniger Papier“ (Ziel höchstens 34 000 Bytes); im PR nur so viel verdichtet, wie die Einträge hier brauchen |
| 3 Vorläufer von (a) | übernommen im PR: Hinweis „wieder offen“ an der Vorläufer-Zeile, Verweis auf den BACKLOG-Eintrag; Nachstellen mit V1 |
| 4 Lauf zu zweit | läuft vor dem Merge (`pnpm run test:full -- --jobs 2`, Chromium); Firefox zu zweit für die ganze Vollprüfung nicht, weil die Engine-Schnellprüfung den CI-Satz in Firefox und WebKit bei jedem PR fährt |
| 5 zwei `neueRunde` | übernommen im PR: die innere Hilfe heißt jetzt `neueKreuzRunde` |
| 6 Testhilfen in `CLAUDE.md` | in D |
| V1, V2, Ideen 1 und 2 | BACKLOG (V2 und V1 zuerst, Ideen in der Ideen-Sammlung) |
| Für meine Anleitung 1 und 2 | übernommen in `.claude/agents/technik-pruefer.md`: „MessageChannel“, „find / -name zeiten-verlauf.jsonl“, „stresslaufMs“ |
