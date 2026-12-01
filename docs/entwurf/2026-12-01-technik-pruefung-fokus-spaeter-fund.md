# Technik-Prüfung: später Fund „Fokus der Hilfe“ (PR #131)

Stand 01.12.2026. `technik-pruefer` (opus / high), kurze Prüfung nach `CLAUDE.md`, „Helfer müssen laufen“.

Hinweis zur Quelle: Der Volltext des Berichts ging bei der automatischen Zusammenfassung des Chats verloren. Hier steht seine Zusammenfassung mit allen Befunden und Vorschlägen. Was Claude daraus gemacht hat, steht jeweils dahinter.

## Anlass

Die Engine-Schnellprüfung (WebKit) auf `efd557f` wurde rot in `kern-huelle`: „leisteVerdecktNichts 320: Fußende (5762.546875) liegt unter der Leiste (504)“ (Lauf 46718801344, Job 142898189402). Auf dem Fehlerbild steht „So geht’s“ mit Fokusrahmen mitten im Bild.

Ursache (von Claude belegt, vom Prüfer bestätigt): `hilfeAufStart` schloss die Hilfe mit Escape und wartete nur, bis der Dialog verschwand. Die App gibt den Fokus einen Takt später zurück (`returnGuideFocus` in `app/earth-explorer.tsx`, über Radix `onCloseAutoFocus`). Liegt der Öffner nicht im Bild, rollt sie ihn dabei in die Mitte. `leisteVerdecktNichts` hatte inzwischen schon ans Seitenende gerollt, dann sprang die Seite zurück. Lokale Probe in WebKit: alte Reihenfolge 1 von 8 gesprungen, mit Warten auf den Fokus 0 von 12.

## Befunde

1. **Korrektur richtig.** `dialogSchliessen` (Escape, verschwunden, dann `fokusZurueck`) trifft die Ursache. Die Ausnahme für die Suche stimmt: `openSearch` merkt sich nur `document.activeElement` (in WebKit nach einem Klick oft keins) und gibt den Fokus ohne Rollen zurück.
   → umgesetzt in `bbec278`.
2. **Dasselbe Muster an zwei weiteren Stellen:** `tests/browser/journey-transfer.mjs:19` und `tests/browser/research-transfer.mjs:24` schließen den Pass mit Escape und klicken gleich danach weiter unten.
   → umgestellt auf `dialogSchliessen`. Beide Suiten danach in Chromium, Firefox und WebKit grün.
3. **Gegenmittel:** ein Satz in der Fehlerliste und in `CLAUDE.md` beim vorhandenen Hinweis zu `fokusZurueck`. Die Lehre soll auch das Klicken nennen, nicht nur Rollen und Messen.
   → umgesetzt.
   Keine automatische Musterprüfung: Viele Suiten sind einzeilig, und Importe schließen den Pass ohne Escape. Eine Prüfung würde oft fälschlich anschlagen.
4. **Kein zusätzlicher WebKit-Lauf in der Prüfkette.** Der Fehler kommt in etwa 1 von 8 Läufen. Ein weiterer WebKit-Lauf kostet 2 bis 3 Minuten je Prüfkette und hätte ihn nur mit Glück gefunden. Die Engine-Schnellprüfung auf GitHub bleibt das Netz dafür.

## Ideen

1. **Stresslauf für Takte** (`QA_TAKT_DELAY_MS`): Ein Init-Skript verzögert `setTimeout(…, 0)` um etwa 100 ms. Dann käme die Fokusrückgabe immer zu spät, und Fehler dieser Art fielen bei jedem Lauf auf statt in 1 von 8. Gedacht als Schritt in `/pruefen`.
   → deckt sich mit dem BACKLOG-Punkt „Stresslauf auch für Takte“. Dort nachgetragen: der Fall aus PR #131 als zweiter Beleg.
2. **`dialogSchliessen` auch mit Schließen-Knopf**, z. B. für `guides` und `storage-feedback`.
   → ins BACKLOG. Lohnt sich erst, wenn eine dieser Suiten nach dem Schließen rollt, misst oder klickt.

## Für meine Anleitung

1. Vor einem Vorschlag, die Prüfkette zu ändern, die Häufigkeit eines wackelnden Fehlers schätzen (Probe oder CI-Verlauf). Bei 1 von 8 hilft ein weiterer Lauf kaum.
2. Bei Fokus-Fehlern den Mechanismus des Öffners nennen: `returnGuideFocus` (Hilfe, Pass, „Für Eltern“) rollt, `openSearch` (Suche) nicht.

→ beide übernommen in `.claude/agents/technik-pruefer.md` (Prüfliste, Punkt 8).
