# Dritte Nachprüfung Schriften-PR, Korrektur `8539bff..8608632`

Stand: 01.12.2026. Bericht des `schluss-pruefer` (fable/high) zur Korrektur nach der [zweiten Nachprüfung](2026-12-01-schriften-schlusspruefung-nachpruefung-2.md). Einordnung von Claude am Ende.

## 1. Ergebnis

Bereit mit kleinen Punkten: nichts blockiert, N1 bis N3 und K1 bis K4 sind erledigt. Drei kleine Textstellen bleiben, die erst nach den Beleg-Läufen dran sind.

Kein Browser und kein Vorschau-Server gestartet, nichts geändert. Kopf am Ende `8608632`, Arbeitsordner sauber. Die Prüfkette startete 13:02:41 UTC, 13 s nach dem Commit.

## 2. Befunde

### Blockierend / vor dem Merge beheben

Keine.

### Kleinigkeiten

Alle drei erst nach den Beleg-Läufen, damit kein `commitAmEnde` entsteht. A und B sind reine Unterlagen und fallen unter die Übertrag-Regel.

- **A – Die Einordnung zu N3 sagt mehr, als dasteht.** Die Einordnung in der zweiten Nachprüfung sagt, „PR-Text und CHANGELOG-Kommentar“ nennten offen die Schritte 60, 90, 150. Im `CHANGELOG.md` steht dazu kein Satz, im Kommentar der Suite nur „vorher nur Stufe 1 mit Grenze 60“. PR-Text (Zeile 29) und BACKLOG nennen es richtig. Halbsatz im CHANGELOG ergänzen oder die Einordnung berichtigen.
- **B – Der Nachtrag im Technik-Bericht datiert den Tipp zu früh.** `docs/entwurf/2026-12-01-schriften-technik-spaete-funde.md` sagt „Seit `181bbb3` misst die Suite … mit allen drei Stufen und aufgeklapptem Tipp“. Der Tipp kam erst mit `8608632`.
- **C – Falscher Verweis im Kommentar von `umbruch-karten`.** `tests/browser/umbruch.mjs:142-143` verweist auf „BACKLOG, Schritt 7, K4“. Der Eintrag steht in `BACKLOG.md:259` unter „Aus Schritt 2“, Unterpunkt „Aus der Schlussprüfung“. Testdatei: jetzt nicht anfassen, sondern mit Idee 1 aus dem BACKLOG zusammen ändern.

## Antworten auf die vier Punkte

**1. N2: Der Tipp wird jetzt aufgeklappt; gleiche Zahlen sind genau das erwartete Ergebnis.**
- **Code:** Der Tipp liegt als `<details>` direkt in `.journey-task` (`app/journey-inquiry.tsx:13`). `zustand.tun` wartet auf `data-task-level=N`, der neue Tipp entsteht im selben Durchgang. Die neue Zeile in `alleSeiten` öffnet danach `'.journey-task details'`.
- **Nichts schließt ihn wieder:** `LearningDetails` steuert `open` nicht. `app/hash-route.ts:32` setzt Aufklapper nur zurück, wenn `history.state.wunderOpen` eine Liste ist. Nach `location.hash = …` ist der Zustand leer, und ein Stufenwechsel löst keinen Routenabgleich aus.
- **Warum die Zahlen gleich bleiben:** Gezählt werden nur Wörter mit erlaubter Silbentrennung. Die gibt es bei diesen Breiten nur in `.quiz-answer > span` (`app/kern/kern.css:252-254`) und im Kapiteltitel unter 340 px (`app/journeys.css:53`). Ein Tipp kann die Zahl also nie erhöhen. Ein Bruch dort wäre ein Fund, der Lauf wäre rot.
- **Probe von 12:51 UTC:** Mit derselben Anweisung waren 160 Tipps je Fall offen, ohne Fund.
- **Grenze der Aussage:** Die gleichen Zahlen beweisen das Aufklappen nicht. Es stützt sich auf den Code und die frühere Probe; die Suite selbst prüft es nicht (Idee 1).
- **Fassung der Läufe:** `umbruch.mjs` wurde zuletzt 12:58:29 UTC geändert, vor allen drei Läufen. Alle drei Berichte zeigen „höchstens 150“ und „96 Reiseseiten“. Die eingecheckte Fassung lief also in allen drei Engines.

**2. N1 und N3: Der PR-Text stimmt.**
- Zeile 29: Tipp, Grenzen und die zwei roten Läufe stimmen (60 mit 73 in Chromium, 90 mit 112 in Firefox).
- Zeile 30: 38, 62 und 47 s passen zum Protokoll (38,0 / 61,8 / 47,2). „Karten rund 36 s“ ist der Wert aus der Prüfkette; einzeln waren es 38,9 s.
- Zeilen 61 bis 68: Die Suitenliste gleicht dem Befehl in `STATUS.md`. Probeläufe heißen Probeläufe, mit Stand. `home-visits` ist als Messbaustein-Suite gestrichen.
- Alle Suitennamen stehen als Schlüssel in `tests/browser/suites.mjs`.
- „Scheiterten nur an der Zahl“ ist nicht mehr nachprüfbar, die Berichte sind überschrieben. Es passt aber zu den Grenzen 90 und 150 in den späteren Berichten.

**3. K1 bis K4 und die neuen Sätze stimmen, bis auf A bis C.**
- CHANGELOG: „75 bis 130 s“ stimmt (Chromium rund 75, Firefox 64,8 + 61,8 = 127, WebKit 120). Die Messwerte 33, 14 und 16 sind richtig gerechnet (26 + 7, 7 + 7, 9 + 7).
- `CLAUDE.md`: „gut 3 Minuten“ stimmt (63 + 65 + 62 s).
- `/textrunde` Schritt 7 und `STATUS.md` nennen den Firefox-Schritt.
- `design-pruefer`: „Aufgaben und Tipps“ und die zwei neuen Punkte unter „Nicht gedeckt“ passen zum Code.
- `schluss-pruefer` und Fehlerliste in Ordnung; `QA_PORT` gibt es in `tests/browser/preview-server.mjs`.
- BACKLOG: W2-Nachtrag und beide Ideen stimmen.
- `STATUS.md`: „grün in drei Engines“ meint Probeläufe auf `8539bff+geändert`. Das steht dort nicht dabei; der PR-Text sagt es richtig.

**4. Der W2-Nachtrag stimmt mit dem Protokoll überein.** `engine-journeys` in Firefox: 1161,5 s, fertig 12:57:52 UTC, `3ba7817+geändert`, `commitAmEnde 8539bff`, bestanden. „Probelauf“ und „Beleg ist die Vollprüfung auf GitHub“ sind die richtige Einordnung. Seit 12:38 UTC steht keine rote Zeile mehr im Protokoll.

## 3. Fragen

1. **Soll das Aufklappen über den Code hinaus belegt werden?** Nach den Beleg-Läufen reicht eine Probe von rund 10 s in Chromium, die nach jedem Stufenwechsel `.journey-task details:not([open])` zählt. Nötig ist sie nicht.

## 4. Geprüft und in Ordnung

- Diff `8539bff..8608632` ganz gelesen, `umbruch.mjs` mit `app/journey-inquiry.tsx`, `app/hash-route.ts` und den Trennregeln im CSS.
- Protokoll seit 12:38 UTC und die drei `bericht.json` von `umbruch-reisen`.
- PR-Text, Abschnitte „Tests“, „Arbeitsweise“ und „Prüfungen“.
- `git diff --check` sauber, Autor richtig, keine Modellnamen.
- Pass, IDs, Links und App unberührt; die Korrektur ändert nur Tests und Unterlagen.

## 5. Nicht geprüft

Alle Läufe auf dem Kopf und die Platzhalter im PR-Text. Keine eigene Browser-Messung in dieser Runde. Zusammenführen mit `test-live` nicht geprobt.

## Ideen

1. **Wächter in `alleSeiten`:** Nach dem Aufklappen prüfen, dass unter der Auswahl kein `details:not([open])` übrig ist. Dann beweist die Suite selbst, was diese Runde nur am Code zeigen konnte. Zusammen mit der getrennten Zählung aus dem BACKLOG; nicht geprobt.

## Für meine Anleitung

1. **„Gleiche Zahlen nach einer Erweiterung“ zuerst an der Messgröße prüfen:** Kann der neue Teil die Zahl überhaupt ändern (hier: Silbentrennung nur in Antwortknöpfen)? Wenn nicht, sind gleiche Zahlen kein Beleg, weder dafür noch dagegen.

## Einordnung (Claude)

- **A, B:** nach den Beleg-Läufen berichtigt (reine Unterlagen, Übertrag-Regel). A: Halbsatz im CHANGELOG. B: Datierung im Nachtrag („Tipp seit `8608632`“). Dazu der Hinweis „Probeläufe“ in `STATUS.md`.
- **C:** kommt mit Idee 1 aus diesem Bericht und Idee 1 der zweiten Nachprüfung in einen späteren Testumbau (BACKLOG). Die Testdatei bleibt in diesem PR unverändert, damit die Beleg-Läufe gelten.
- **Frage 1:** Die Probe läuft nach den Beleg-Läufen, weil sie kurz ist und Idee 1 vorbereitet.
- **Idee 1** ins BACKLOG, zusammen mit der getrennten Zählung.
- **Für meine Anleitung 1** in `.claude/agents/schluss-pruefer.md` (Prüfliste 9).
