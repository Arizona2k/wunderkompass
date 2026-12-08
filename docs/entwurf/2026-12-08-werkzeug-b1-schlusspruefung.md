# Schlussprüfung PR #142 „Stabiler und schneller prüfen“ (B1)

Stand 08.12.2026, `schluss-pruefer` (Stufe `high`) auf Kopf `44f073cb`. Bericht gekürzt auf Befunde und Belege; die Entscheidung von Claude steht am Ende.

## Ergebnis

Bereit mit kleinen Punkten. Nichts blockiert. Vor dem Merge fehlen Belege auf dem Kopf (V1) und kleine Korrekturen an Unterlagen (V2 bis V4).

## Vor dem Merge beheben

**V1: Belege auf dem Kopf**

- Geänderte `full`-Suiten liefen seit ihrer Änderung noch nie (`journeys`, `core`, `playground`, `challenge`, `animals`, `engine-journeys`, `offline-resilience`, `offline-cold-full`). Erst nach grünem `test:full -- --jobs 2` mergen. `test:full` schreibt `generatedAt` in `exports/content/index.json` neu, die Protokollzeile heißt darum `+geändert`; im PR-Text erklären, Datei danach zurücksetzen.
- Firefox und WebKit sehen drei geänderte `full`-Suiten nicht (`animals`, `engine-journeys`, `offline-resilience`); beide Rennen dieses PR zeigten sich nur dort. Vorschlag: diese drei in Firefox und WebKit, oder die Vollprüfung von Hand auf GitHub.
- „8 von 8 gebremste Läufe grün“ ist keinem Commit zuordenbar (Läufe in einer Arbeitskopie ohne Git, teils vor `d57e0e8b`, alle vor `neueRunde`). Vorschlag: 8-mal gebremst in Firefox zu zweit auf dem Kopf, sonst im PR-Text sagen.
- Stresslauf (`/pruefen`, Schritt 3) nur auf `8fd741d9`; danach bekamen 19 Testdateien `klickNachBild`. Einmal auf dem Kopf wiederholen.

**V2: BACKLOG verliert die Randprobe „Enter gedrückt halten“.** Der als erledigt gestrichene Punkt `tasteAuf` hatte als letzten Satz eine „Probe am Rand“, nicht umgesetzt. Nachgemessen („Lebensräume“, Chromium, Firefox, WebKit, je 1280 und 390 px; Fokus auf der richtigen Antwort, Enter mit Wiederholung alle 60 ms): nach 60 ms Rückmeldung mit Fokus auf „Nächste Aufgabe“, nach 240 ms schon „AUFGABE 2 VON 5“; die Erklärung ist in allen sechs Fällen übersprungen, danach bleibt der Fokus auf der Frage. Eine echte Tastatur wiederholt erst nach rund einer halben Sekunde; kurzes Drücken ist nicht betroffen. Vorschlag: eigener offener BACKLOG-Punkt mit Messwert; Abhilfe `event.repeat` auf „Nächste Aufgabe“ überhören. Altes Verhalten, nicht in diesem PR.

**V3: Zusammengelegte Fehlerlisten-Zeile verliert zwei Gegenmittel**: „(ein `waitForFunction` auf `activeElement` ist ein Warte-Schritt)“ und „Nachstellen mit `QA_FRAME_DELAY_MS=150` und einer Pause vor Enter“; der Grundsatz „vor der Taste auf den Fokus warten, den die Seite setzt“ steht nur noch als Liste von Hilfen da. Der Archiv-Nachtrag hält den Zwischenstand aus B1 fest, nicht den Wortlaut von `test-live`. Alte Titel stehen noch in `tests/browser/harness.mjs` und `tests/browser-tasten.test.mjs` (dort auch ein Titel „Klick, während die Seite noch rollt“, den es nie gab).

**V4: PR-Text und CHANGELOG gegen Diff**

- Prüfliste fehlt (Platzhalter); hinein gehören die roten Protokollzeilen mit Grund: 22:58:34 UTC WebKit `spiel-auswahl` gebremst auf `4d27e935+geändert` (Gegenprobe alter Stand), 23:20:22 UTC Firefox `animal-game-saves` gebremst auf `3465f71a` (der BACKLOG-Fall), 23:44:50 UTC Chromium `spiel-fokus` auf `17387cbd+geändert` (Gegenprobe), in der Kopie 00:23:28 und 00:34:08 UTC (Gegenproben).
- „55 Klicks in 19 Suiten“: 56 Aufrufe in 19 Dateien, darunter Hilfsdateien.
- „Rennen in `learning-tasks`“: Hilfsdatei; die Stelle läuft nur in `journeys` (Satz `full`, nur Chromium).
- „alle sechs Stellen“: Sechs sind umgestellt; `spiel-auswahl.mjs:474` liest nach einem Stufenwechsel einmal (sicher, Setter). „alle“ streichen.
- „alle 7 umgesetzt“ stimmt, der `code-pruefer` sah aber nur `8fd741d9`; im PR-Text sagen.
- Messwerte: wer die Dauer nachträgt, steht nicht in STATUS; die Funde der Schlussprüfung fehlen. Überschrift 07.12., Merge am 08.12. `CLAUDE.md` „Seitenwechsel im Test“ nennt `klickNachBild` nicht.

## BACKLOG

- Klick-Sperrklinke kennt Alltagsformen nicht, die ihr Kommentar nicht als Grenze nennt (`const a = room.locator('.quiz-answer').first(); await a.click();`, Variable aus einem Aufruf, zweiter Deklarator, Weiter-Knopf als Locator-Variable, `page.click('.quiz-answer')`, Klick im Ternär); heute keine solche Stelle im Bestand. Geprobter Vorschlag: als Namen jede Deklaration ohne `await` nehmen, deren Anfangswert `.quiz-answer` oder einen Weiter-Knopf enthält (0 Meldungen im Bestand, vier Variablen-Formen erkannt, zwei eigene erlaubte Fälle frei; die Testfälle der Datei damit nicht gefahren).
- `neueRunde` meldet rund 7 KB, weil `orders` mitkommt; besser nur `items`, `stufe`, `index`, `roundDone`.
- Namensfalle: in `spielAuswahl` verdeckt eine lokale Funktion gleichen Namens die neue Hilfe.

## Fragen

- `bildAbwarten` hat keine Zeitgrenze: bekäme eine Seite im Hintergrund kein Bild, hinge `page.evaluate` bis zur Zeitgrenze der Suite, ohne Meldung. Nicht belegt (`backup` mit zwei Tabs in allen drei Engines grün); klären mit einer Mini-Probe (zweite Seite, `bringToFront`).
- Kachel nach dem Neuladen unsichtbar: bleibt im BACKLOG; kann ein echter Fehler für Kinder sein.

## Geprüft und in Ordnung (Auszug)

- Keine weitere unsichere Lesestelle von `gameSessions` in `tests/browser` (alle durchgesehen).
- `neueRunde` verdeckt nichts; „schreibt schon im Klick“ gemessen: nach „Neue Runde“ steht die Runde in allen drei Engines in 5 von 5 Fällen im Mikrotask desselben Klicks im Pass.
- GitHub auf `44f073cb` grün; Beleg der Prüfkette grün; Zahlen der Gegenproben und Sperrklinken stimmen; in den übrigen Suiten wortweise nur Klick gegen `klickNachBild` oder `tasteAuf`, keine Zusicherung entfernt; kein App-, Paket- oder Workflow-Diff.

## Ideen

1. `generatedAt` in `scripts/export-content.mjs` nur bei geändertem Inhalt schreiben.
2. Läufe aus Kopien zuordenbar machen: bei `commit: "unbekannt"` eine Prüfsumme über `tests/browser/*.mjs` ins Protokoll.

## Für meine Anleitung

1. Streicht ein PR einen BACKLOG-Punkt als erledigt, jeden Teilsatz des alten Punkts gegen den Diff halten.
2. Eigener Server: `node … &` als eigene Zeile starten, nicht in einer `&&`-Kette (sonst ist `$!` die Shell); `kill` und `pgrep` in getrennten Aufrufen.

## Was daraus wurde

Stand 08.12.2026, Entscheidung Claude.

| Punkt | Entscheidung |
|---|---|
| V1 `test:full -- --jobs 2` | läuft vor dem Merge; `exports/content/index.json` danach zurückgesetzt, im PR-Text erklärt |
| V1 Firefox und WebKit | Vollprüfung von Hand auf GitHub auf dem neuen Kopf (alle drei Engines, alle Gruppen) |
| V1 8 gebremste Läufe, Stresslauf | auf dem neuen Kopf im Hauptordner wiederholt; der alte Beleg im PR-Text als Arbeitskopie benannt |
| V2 | übernommen: eigener offener BACKLOG-Punkt „Enter gedrückt halten“ mit Messwert, Hinweis am gestrichenen Punkt |
| V3 | übernommen: beide Gegenmittel und der Grundsatz zurück in die Zeile (Platz durch Kürzen anderswo), Archiv-Nachtrag mit dem Wortlaut von `test-live`, alte Titel in den Kommentaren ersetzt |
| V4 | übernommen: Prüfliste mit roten Zeilen, Zahlen und Namen berichtigt, Datum 08.12., Messwerte mit diesen Funden, Satz zu `klickNachBild` in `CLAUDE.md` |
| BACKLOG-Punkte | Namensfalle und 7-KB-Meldung gleich im PR behoben; Klick-Sperrklinke mit geprobtem Vorschlag ins BACKLOG |
| Fragen | `bildAbwarten` ins BACKLOG (Mini-Probe zuerst); Kachel bleibt im BACKLOG |
| Ideen 1 und 2 | BACKLOG, Ideen-Sammlung |
| Für meine Anleitung 1 und 2 | übernommen in `.claude/agents/schluss-pruefer.md`: „Gestrichene BACKLOG-Punkte Satz für Satz“, „als eigene Zeile“ |
