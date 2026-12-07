---
name: pruefen
description: Vor einer Übergabe in WunderKompass – komplette Prüfkette laufen lassen, passende Helfer je nach Änderung beauftragen und die Ergebnisse gesammelt und ehrlich berichten.
---

# /pruefen – Prüfen vor der Übergabe

1. **Was hat sich geändert?** `git diff origin/test-live...HEAD --stat` und `git status --short`. Ordne die Änderungen ein: Text, Fakten, Design, Code, Bilder.
2. **Prüfkette:** Im Cloud-Container `export PATH=/opt/node24/bin:$PATH`, dann `pnpm run check` (typecheck, lint, test, build, Browser-CI-Satz) im Hintergrund mit `timeout: 7200000` (der Wächter für lange Prüfungen verlangt das). Lange Ausgaben in eine Datei im Scratchpad umleiten und das Ende lesen. Bei Rot: Ursache klären und beheben, nicht blind wiederholen.
3. **Stresslauf** (vor jedem PR): `QA_FRAME_DELAY_MS=150 pnpm run test:browser -- --browser webkit`, ebenfalls im Hintergrund mit `timeout: 7200000` (rund 6 Minuten, ohne Bremse rund 5; gemessen am 24.11.2026). Jedes Bild der Seite kommt dabei 150 ms später, ähnlich wie auf einem ausgelasteten CI-Rechner (`tests/browser/stresslauf.mjs`). Takte (`setTimeout`) bremst er nicht; Fehler, bei denen die Seite etwas erst im nächsten Takt setzt, findet er darum nicht (BACKLOG „Stresslauf auch für Takte“). Rot heißt meist: Die Seite setzt etwas erst im nächsten Bild, der Test fragt sofort. Erst die Ursache klären (Seite, Test oder Bremse), dann beheben; die Verzögerung nicht senken. Braucht den Build aus Schritt 2.
4. **Rauchtest-Bilder:** `pnpm run test:smoke` und die Bilder in `.qa-output/browser/chromium/smoke/` selbst ansehen. Bei sichtbaren Änderungen danach `/vorschau` (Stand auf die Vorschau, warten bis `READY`, Rauchtest gegen sie, Link in den Bericht).
5. **Helfer je nach Änderung** (parallel beauftragen, mit genauer Fundstelle und kleinem Auftrag). Vorher: Steht jeder nötige Helfer in der Helferliste dieses Chats? Fehlende von Hand einsetzen (`CLAUDE.md`, Abschnitt Helfer): als `general-purpose` mit den Parametern `model` und `effort` aus seiner Datei, nie still weglassen.
   - Texte für Kinder → `kinder-redaktion`
   - neue oder geänderte Aussagen, Zahlen, Verbindungen → `fakten-pruefer`
   - sichtbare Änderungen → `design-pruefer` (Breiten 320, 390, 768, 1280, 1440 px)
   - sichtbare Änderungen an Abläufen (Spiel, Karte, Labor, Reise, Bedienung) → `spieltester` mit Rolle, Ziel und Gerät je Auftrag (z. B. „6 Jahre mit Elternteil am Handy: Finde etwas über Elefanten“), nicht „alles prüfen“
   - Code, besonders Pass, IDs, Links, Offline → `code-pruefer`
   - neue Bilder → `bild-recherche` (Nachweis prüfen)
   - jeder PR mit App-, Inhalts-, Test- oder Werkzeugänderung → zuletzt `schluss-pruefer` (Fable) auf dem fertigen Diff samt PR-Text und Liste der gelaufenen Prüfungen, parallel zu den großen Suiten (`CLAUDE.md`, „Schlussprüfung mit Fable“). Den Abschnitt „Prüfung“ im PR-Text schreibt Claude nach jedem neuen Commit von Grund auf neu aus den Läufen dieses Kopf-Commits, nicht aus der vorigen Fassung fortgeschrieben: In A1 waren 9 von 12 Funden der Schlussprüfung veraltete Sätze aus früheren Runden (Vorausdenken A1, Idee 2)
   - am Phasenende und wenn ein Fehler erst spät auffiel (z. B. erst in der CI-Vollprüfung oder in `test:full`) → `technik-pruefer`, Pflicht, bevor die Korrektur gemeldet wird
6. **Befunde behandeln:** Blockierendes sofort beheben und Schritt 2 und 3 wiederholen. Alles andere ins `BACKLOG.md`.
7. **Am Phasenende zusätzlich:** `pnpm run test:full` im Hintergrund mit `timeout: 7200000` (lokal mit `-- --browser all` oder gezielt `--browser webkit <suite>`; dazu der CI-Job „Vollprüfung“ in allen drei Engines; ohne PR nach `main` von Hand starten, `workflow_dispatch` auf dem Branch) und eine Schlussprüfung des ganzen Branches mit dem `schluss-pruefer`, Stufe `xhigh`; sie gilt als Messung (Modell-Prüfung, 07.12.2026). Vorher „Vorübergehende Modell-Ausnahmen“ in `STATUS.md` lesen: Läuft eine Ausnahme noch, das dort genannte Ersatzmodell nehmen (am Phasenende `opus` mit `xhigh`). Der Aufruf gibt `effort: "xhigh"` mit (die Kopfzeile sagt `high`). Danach im Protokoll des Laufs nachsehen, ob Modell und Stufe ankamen (`grep -o '"effort":"[a-z]*"' <protokoll> | sort | uniq -c`, ebenso `"model"`; Protokolle unter `~/.claude/projects/-home-user-wunderkompass/<sitzung>/subagents/agent-*.jsonl`, Helferart in `agent-*.meta.json` daneben), und beides in den Kopf des gesicherten Berichts schreiben. Kommt `xhigh` nicht an, läuft die Prüfung noch einmal als `general-purpose` mit der Anleitung des `schluss-pruefer` als Auftrag, Modell aus seiner Kopfzeile und `effort: "xhigh"`. Dieser Weg ist mit genau diesem Modell und dieser Stufe geprobt (Ein-Satz-Auftrag, 07.12.2026: beide Antworten laut Protokoll so); auch danach wieder im Protokoll nachsehen, sonst Ersatz wie bei einer Modell-Ausnahme. Dazu prüft der `technik-pruefer` Modelle und Stufen der Helfer (Punkt 5 seiner Anleitung).
8. **Bericht** an den Nutzer, ehrlich und kurz:
   - Was wurde geprüft, mit welchem Ergebnis (grün / rot / nicht geprüft)?
   - Welche Helfer-Befunde gab es, was ist behoben, was steht im BACKLOG?
   - Was wurde nicht geprüft (zum Beispiel echte Geräte, Bildschirmleser, Firefox oder WebKit, wenn sie nicht liefen)?

Keine Prüfung als bestanden melden, die nicht gelaufen ist. Teilprüfungen heißen Teilprüfungen.
