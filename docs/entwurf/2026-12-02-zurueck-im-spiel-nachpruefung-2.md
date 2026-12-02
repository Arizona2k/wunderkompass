# Nachprüfung 2 „Zurück im Spiel und ruhige Kacheln“

> Bericht des `schluss-pruefer` (fable / high) zur Korrektur von F1 und den Punkten der [Nachprüfung](2026-12-02-zurueck-im-spiel-nachpruefung.md), von Claude unverändert gesichert. Pfade zum Scratchpad des Chats gelten nur in diesem Chat. Was daraus wurde, steht am Ende.

**Stand:** 14:15 Uhr deutscher Zeit (13:15 UTC).

**Geprüfter Stand:** Kopf `5a93f94` (gepusht, Arbeitsbaum sauber). `git diff 318d076 HEAD | sha256sum` beginnt mit `4b67de7252b3`, am Anfang (noch ungesichert) und am Ende gleich. Ich habe im Repository nichts geändert.

### 1. Ergebnis

**Bereit mit kleinen Punkten.** F1 ist vollständig behoben, und die neue Bedingung stiehlt keinen Fokus. Vor dem Merge bleiben eine Zeile im Test und vier Stellen im PR-Text. Offen sind das Ergebnis des großen Laufs und `pnpm run check`.

### 2. Befunde

**Blockiert den Merge:** nichts.

**Vor dem Merge beheben (alle klein)**

**T1 – `passNeu` schließt den Pass per Klick, danach klickt Fall 3 die Kachel** (`tests/browser/spiel-auswahl.mjs:487–488` und `:515`)
- Das ist wörtlich der Fall aus der Fehlerliste, Zeile 66 („wer nach dem Schließen … weiter unten klickt, schließt mit `dialogSchliessen`“).
- **Gemessen** (390 px, drei Engines): Nach „Pass neu“ steht die Seite hinter dem Pass auf y=6035. Der Pass verschwindet, 5 bis 14 ms später springt die Seite auf y=0 und der Fokus auf „Entdeckerpass öffnen“.
- **Risiko heute klein:** Bei mir war der Sprung beim ersten Blick nach `hidden` in allen drei Engines schon durch. Die Suite war auch mit `QA_FRAME_DELAY_MS=150` grün.
- **Vorschlag, geprobt:** nach Zeile 488 eine Zeile `await fokusZurueck(page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}), '…')`. Der Patch liegt im Scratchpad unter `nach/t1.patch`. Damit ist `spiel-auswahl` in Chromium (49,8 s) und WebKit (62,6 s) grün; Firefox habe ich damit nicht laufen lassen.

**P1 – PR-Text, Abschnitt „Prüfung“: „Jeder Lauf …“ stimmt nicht ganz**
- Die Liste der roten Läufe beginnt um 11:33 UTC.
- Es fehlen neun rote Zeilen von 09:47 bis 10:17 UTC (Tests wurden an die Spiel-Adresse angepasst) und `playground` um 10:30:19 UTC (Satz `full`).
- Entweder eine Zeile dazu, oder die Überschrift sagt „seit der Schlussprüfung“.

**P2 – Großer Lauf und „byte-gleich“**
- Der Lauf startete 12:31 UTC auf `318d076+geändert`; der Commit `5a93f94` kam 12:32:51 UTC, also während des Laufs. Das Protokoll wird `commitAmEnde` `5a93f94` zeigen. Das gehört in den PR-Text.
- Die Tabelle in `docs/entwurf/2026-12-02-zurueck-im-spiel-nachpruefung.md:151` sagt „nach dem Commit … auf dem endgültigen Build“. Das widerspricht dem PR-Text („vor dem Commit“).
- „Ein Build aus `KOPF` ist byte-gleich“ ist bisher nur für zwei Builds aus dem Arbeitsbaum belegt (`dist-f1` gegen `dist-f2`, bei mir `diff -rq` leer). Den Beleg liefert erst `diff -rq dist <dist-f1>` nach `pnpm run check` auf dem endgültigen Kopf.

**P3 – „Vorher“-Sätze im PR-Text**
- Drei Sätze beschreiben Fehler, die es nur in diesem PR gab, nie auf `test-live`: B1 („sprang nach rund 2 Sekunden“), „Pass neu“ (`#games` zweimal) und W1 (Spiel unter dem Spielplatz).
- Besser „in der ersten Fassung dieses PR“. Der F1-Satz macht das schon richtig.

**P4 – Haken-Änderung fehlt unter „Werkzeug“**
- `.claude/hooks/lange-pruefung.mjs` lässt `--liste` frei durch (Fall in `tests/haken.test.mjs`). Ein Halbsatz genügt.

**Später / BACKLOG**

- **Suche im offenen Spiel → dasselbe Spiel: Fokus auf `<body>`.**
  - Fall: „Kreuz und quer“ offen, Suche „Kreuz und quer“ wählen, mit Taste oder Maus.
  - Das ist auf `test-live` genauso (gemessen: Basis `618f017` und Stand mit F1, Chromium). Kein Rückschritt.
  - Ursache: Die Adresse ändert sich nicht, und `searchGame` (`app/earth-explorer.tsx:296`) kennt den Fall „gleiche Adresse“ nicht. `navigateFromGuide` (Zeile 117) kennt ihn.
  - Der Weg fehlt in der BACKLOG-Idee „Alle Wege ins Spiel“.
- **Fall 4 (zwei Tabs) ist auch auf dem alten Code grün.** Er schützt „Spiel zu, Adresse `#games`“ im zweiten Tab, nicht den neuen Zurück-Weg. Zurück im zweiten Tab prüft er nicht.
- **`[role="alertdialog"]` hat heute keinen Weg.** Beide Rückfragen (Pass zurücksetzen, Pass wiederherstellen) führen auf `games`, nie in ein frisches Spiel. Die Ergänzung schadet nicht.

### 3. Fragen

- **Großer Lauf:** `journeys` lief um 13:15 UTC noch, nach 43 Minuten. Die Stelle, an der sie zweimal rot war (Pass-Navigation, rund 920 bis 960 s), ist durch: Die Audit-Bilder sind von 12:46 bis 12:47 UTC, die Suite schrieb um 13:14 UTC weiter Bilder. Ein grüner Lauf dauert deutlich länger als die roten (in der CI 2082 s). Das Ende liegt eher nach 13:50 UTC als um 13:20.
- **Tastatur-Variante der Suche** (`spiel-auswahl.mjs:561` und `:590`): `focus()` auf einem Treffer der Suche tut nach meinem Lesen nichts, Enter wählt dann den ersten Treffer. Das geht gut, solange „Kreuz und quer“ oben steht. Nicht gemessen. Klären: vor dem Enter prüfen, dass der gesuchte Treffer `aria-selected` hat.

### 4. Geprüft und in Ordnung

**F1 auf allen Wegen aus einem Dialog ins Spiel**
- **Die drei Wege im Test, drei Engines, 390 px Tippen und 1280 px Tastatur:** Suche, Pass „Mission beginnen“, Pass „Fortsetzen“ → Fokus `learning-main`. Mit reduzierter und mit normaler Bewegung gemessen.
- **Suche → andere Spielfamilien** (Chromium): „Wer lebt wo?“, „Stimmt das wirklich?“, „Flaggen-Forscher“, „Tier & Lebensraum“ → `learning-main`.
- **Suche im offenen Spiel → anderes Spiel** (Chromium): `learning-main`. Auf `test-live` war das `<body>`.
- **Hilfe und „Für Eltern“** haben keinen Weg in ein Spiel (nur Lernreise, Pass, Hilfe).

**Stiehlt die Bedingung Fokus?**
- **Weg:** Spiel öffnen → Zurück → Dialog öffnen → „Vor“. Der Dialog bleibt offen, die Adresse wechselt auf ein frisches Spiel.
- **Gemessen** mit Pass, Suche und „Für Eltern“, je in drei Engines, ohne und mit F1.
- **Ergebnis:** Mit F1 gibt es einen Fokus-Schritt mehr; Radix holt den Fokus sofort zurück. Am Ende liegt er auf demselben Element wie ohne F1, und Tab bleibt im Dialog.

**Schlagen die neuen Testfälle an?**
Ich habe die neuen Schritte mit weichen Zusicherungen gegen alte Builds laufen lassen, in drei Engines.

| Zusicherung | alter Kopf `132ef0c` | ohne F1 (Pass-Weg neu) | mit F1 |
|---|---|---|---|
| `spielAusDialog`, alle sechs (3 Wege × 2 Geräte) | rot | rot | grün |
| Fall 1, Zurück nach „Pass neu“ | rot | grün | grün |
| Fall 3, Zurück nach Pass-Datei | rot | grün | grün |
| Fall 4, zweiter Tab | grün | grün | grün |

- Mit normaler Bewegung sind die sechs Zusicherungen ohne F1 ebenfalls rot.
- Die Spalte „mit F1“ habe ich so nur in Chromium laufen lassen. In Firefox und WebKit belegen sie deine Läufe und meine Stressläufe.

**Stabilität**
- `spiel-auswahl` mit `QA_FRAME_DELAY_MS=150` gegen `dist-f2`: grün in Chromium (68,7 s), Firefox (78,8 s) und WebKit (79,0 s).
- Die feste Wartezeit von 400 ms (Zeile 577) steht nach dem Verschwinden des Dialogs und hielt im Stresslauf.

**Protokoll gegen den PR-Entwurf**
- Die Angaben stimmen: 11:33 und 11:34 UTC rot, `journeys` 12:00 und 12:19 UTC rot.
- `spiel-auswahl` und `spiel-fokus` sind in drei Engines grün auf dem Build von 12:21:03 UTC.
- `spiel-auswahl` und `offline-cold` liefen mit den endgültigen Testdateien 12:28 bis 12:31 UTC (48,8/29,8, 57,3/38,2 und 58,7/38,0 s).
- Der rote Lauf von 12:20:36 UTC ist die F1-Gegenprobe.
- Seit `0c1c1d2` hat sich kein CSS geändert.

**Zahlen und Namen im PR-Text**
- 14 Ideen (7 + 7), drei Spieltest-Punkte, sieben neue Zeilen in der Fehlerliste plus eine ergänzte, fünf Helfer-Anleitungen: nachgezählt, stimmt.
- Die Spielnamen stehen so in der App.
- Keine Modellnamen im PR-Entwurf und in den Betreffzeilen.
- `--liste` gibt für beide Namenslisten Exit 0.

**Unterlagen in `318d076`**
- U1 bis U3 sind berichtigt.
- Die F1-Zeile in der Fehlerliste, die zwei Sätze in meiner Anleitung und die BACKLOG-Einträge sind da.

**Technik**
- In einer Scratch-Kopie mit den Dateien des Kopfs: `tsc --noEmit` Exit 0, `eslint --max-warnings 0` über die fünf Dateien Exit 0, Unit-Tests `route-view-restore`, `spiel-adresse` und `linkwaechter` 19 von 19.
- `test-live` steht auf GitHub weiter auf `618f017`. Es gibt keinen offenen PR und noch keine CI für `5a93f94`.

### 5. Nicht geprüft

- Ergebnis des großen Laufs, `pnpm run check` und CI auf GitHub.
- Der Abschnitt „Was kann man sich ansehen?“ (wird neu geschrieben).
- „Suche im offenen Spiel“ und die Spielfamilien in Firefox und WebKit (nur Chromium).
- Pass „Fortsetzen“ für klassische und Extra-Spiele eigens (gleicher Code-Weg).
- Die Hilfe im Weg „Dialog bleibt offen“ (sie öffnet nur auf der Startseite).
- Der T1-Vorschlag in Firefox.
- Alles nach `5a93f94`.

**Aufgeräumt:** Meine vier Vorschau-Server (Ports 4471 bis 4475) und zwei Warteschleifen sind mit fester PID beendet. Es läuft nur noch dein Lauf (PID 7721) mit seinem Server (7780).

Meine kurzen Proben liefen von etwa 12:35 bis 13:05 UTC neben `journeys`, je ein Browser zur Zeit. Die Last lag bei gut 2 von 4 Kernen.

### Ideen

1. **Zweck im Laufprotokoll:** Eine Umgebungsvariable (z. B. `QA_ZWECK=gegenprobe`) schreibt ein Feld in `zeiten-verlauf.jsonl`. Dann listet ein Skript „rote Läufe, die keine Gegenproben waren“ für den PR-Text, statt dass sie von Hand gesammelt werden. Anlass: U4 und P1, zweimal fehlten rote Zeilen.
2. **`passSchliessen(page)` in `tests/browser/harness.mjs`:** Klick auf „Entdeckerpass schließen“ plus `fokusZurueck` auf den Pass-Knopf. `dialogSchliessen` kann nur Escape; wer per Knopf schließt, baut die Wartezeile sonst jedes Mal selbst oder vergisst sie (T1).

### Für meine Anleitung

1. **Neue Testschritte mit weichen Zusicherungen gegen alte Builds:** Kopie der Testdatei im Scratchpad, `assert.` durch eine Ausgabe „rot/grün“ ersetzt, Funktionen exportiert. So sieht man je Zusicherung, ob sie anschlägt. Eine harte Gegenprobe bricht an der ersten roten Stelle ab und sagt über die späteren Schritte nichts (hier: sechs Fokus-Zusicherungen und Fall 3 rot, Fall 4 auch auf altem Code grün).
2. **Eigene Server sicher beenden:** `echo $!` in einer Klammer mit `nohup` merkt sich die Shell, nicht `node`; nach `kill` liefen die Server weiter. Die PIDs über `pgrep -f preview-server.mjs` und `QA_PORT` in `/proc/<pid>/environ` bestimmen und nach dem Beenden noch einmal nachsehen.

## Was daraus wurde (Claude, 02.12.2026)

| Fund | Entscheidung | Wo |
|---|---|---|
| T1 Pass per Knopf geschlossen, danach gleich ein Klick | behoben, aber nicht mit einer Zeile in der Suite, sondern als Hilfe `passSchliessen` (Knopf plus `fokusZurueck`, deine Idee 2); grün in Chromium, Firefox und WebKit | `tests/browser/harness.mjs`, `passNeu` in `spiel-auswahl`; Fehlerliste (Zeile „Fokus nach dem Schließen eines Dialogs“, noch einmal passiert) |
| P1 rote Läufe ab 09:47 UTC fehlen | im PR-Text ergänzt: die Läufe vor der Schlussprüfung als eigene Zeile, dazu `playground` 10:30 UTC | PR-Text |
| P2 großer Lauf vor dem Commit, „byte-gleich“ unbelegt | PR-Text sagt: Start 12:31 UTC auf `318d076+geändert` (`dist-f1`), Commit `5a93f94` während des Laufs; der Beleg „byte-gleich“ ist `diff -rq` zwischen dem Build von `pnpm run check` auf dem Kopf und `dist-f1`. Tabellenzeile der ersten Nachprüfung richtiggestellt | PR-Text; [Nachprüfung](2026-12-02-zurueck-im-spiel-nachpruefung.md), Zeile „Frage große Läufe“ |
| P3 „Vorher“-Sätze | B1, „Pass neu“ und W1 heißen jetzt „in der ersten Fassung dieses PR“ | PR-Text |
| P4 Haken-Änderung fehlt | Halbsatz zu `lange-pruefung.mjs` (`--liste` geht frei durch) unter „Werkzeug“ | PR-Text |
| Suche im offenen Spiel → dasselbe Spiel | BACKLOG, bei „Alle Wege ins Spiel“ (auf `test-live` genauso, kein Rückschritt) | Ideen-Sammlung |
| Fall 4 auch auf altem Code grün | Schritt ergänzt: Zurück im zweiten Tab führt vor den Spielplatz. Gegenprobe mit einem Build, der nur den Weg aus dem anderen Tab auf die alte Fassung (`replaceHash('games')`) setzt: rot genau an diesem Schritt (Chromium, 44,3 s) | `passNeuBeiOffenemSpiel` in `spiel-auswahl` |
| `alertdialog` ohne Weg | bleibt, schadet nicht und deckt eine künftige Rückfrage | `app/hash-route.ts` |
| Frage großer Lauf | abgewartet; das Ergebnis steht im PR-Text | PR-Text |
| Frage Tastatur-Suche | geklärt: Vor dem Enter wartet der Test, bis der gesuchte Treffer `aria-selected` hat; grün in drei Engines. Die Pfeiltasten-Schleife davor läuft bei „Kreuz und quer“ nie, weil der Treffer schon auf Platz 0 steht; geprobt hat sie der `schluss-pruefer` mit „Tier“ (14 Schritte, alle drei Engines, [Nachprüfung 3](2026-12-02-zurueck-im-spiel-nachpruefung-3.md), S1). Ein Fall mit mehreren Treffern kommt in den Werkzeug-PR | `spielAusDialog` in `spiel-auswahl` |
| Idee 1 Zweck im Laufprotokoll | BACKLOG, Werkzeug-PR | „Werkbank und Prüfwahl“ |
| Idee 2 `passSchliessen` | umgesetzt (T1); die übrigen Suiten ziehen im Werkzeug-PR nach | BACKLOG, „Werkbank und Prüfwahl“ |
| Für meine Anleitung 1 und 2 | übernommen | `.claude/agents/schluss-pruefer.md`, Vorgehen Punkt 4 und Prüfliste Punkt 4 |
