---
name: textrunde
description: Neue oder geänderte Kindertexte in WunderKompass in einer festen Runde fertig machen – karten-autor schreibt in Paketen, fakten-pruefer, kinder-redaktion und stufen-pruefer prüfen gleichzeitig, Claude entscheidet in einer Tabelle, nur Geändertes wird nachgeprüft, dann Einbau und Tests.
---

# /textrunde – Kindertexte schreiben und prüfen

Für Karten (Häppchen, „Stimmt das?“, Fragen je Stufe, Fallen, Tipps, Hinweise, Verbindungssätze), Spiele, Rätsel, Labore, Reisen, Missionen und „Was ist neu?“. Wer schreibt, prüft nicht selbst. Claude entscheidet und baut ein.

1. **Vorher lesen:**
   - Gibt es in `docs/entwurf/` schon Entwürfe oder Prüfberichte zum Thema? Darauf aufbauen.
   - `docs/fehler-nicht-wiederholen.md` bis zur letzten Zeile (bricht das Lesen ab, mit Zeilenbereichen weiter), besonders „Texte“.
   - Den Ort der Texte (z. B. `app/world-catalog.json`, `app/animal-inquiries.json`) und die Tests, die sie lesen (Schritt 7).
2. **Entwurf:** `karten-autor` im Hintergrund, höchstens 8 Karten oder Einheiten je Auftrag. Mehrere Pakete laufen gleichzeitig. Jeder Auftrag nennt Ort, IDs, Ziel und Stufe und enthält diese Pflichtsätze:
   - Jede Aussage hat eine Quelle.
   - Ein Verbindungssatz hat höchstens zwei Sätze je Begründung.
   - Ein Hinweis nennt die richtige Antwort nie wörtlich, hat 20 bis 350 Zeichen und passt nicht zu einer falschen Antwort. Ihn gegen die ganze Karte lesen.
   - Keine falsche Antwort steckt ganz oder halb in der richtigen. Keine Antwort ist in mehr als 80 % ihrer Fälle richtig.
   - Eine neue Quelle bei einer Tierkarte steht auch in `app/animal-inquiries.json`.
   - Fachwörter, die Kinder anders kennen könnten, eigens markieren.
   - IDs nie umbenennen oder wiederverwenden.
3. **Sichern:** Je Paket zwei Dateien (bei Paketen mit Nummer, z. B. `-1`):
   - `docs/entwurf/<JJJJ-MM-TT>-<thema>-entwurf.md`: der Entwurf, sofort ablegen und danach nicht mehr ändern. Die Prüfer lesen genau diese Datei.
   - `docs/entwurf/<JJJJ-MM-TT>-<thema>-pruefung.md`: die Berichte als Abschnitte „Fakten“, „Kinder“, „Stufen“ und am Ende „Entscheidung“. Jeden Bericht sofort anhängen, wenn er kommt.
   - Zwei Dateien statt einer, damit kein Prüfer die Berichte der anderen liest, bevor er selbst fertig ist (unabhängige Prüfung).
4. **Prüfen, alle gleichzeitig** auf genau dieser Datei:
   - `fakten-pruefer`: Aussagen, Zahlen, Einheiten, Quellen, echte Verbindungen.
   - `kinder-redaktion`: Verständlichkeit für 5- bis 10-Jährige, Satzlänge, Fachwörter, Ton, Länge.
   - `stufen-pruefer`: nur wenn Fragen, Fallen, Hinweise oder Stufen dabei sind. Fair für Kleine, fordernd für Große, keine Ratemuster.
   - Jeder Auftrag enthält die Pflichtsätze aus Schritt 2.
   - Berichte sofort als Abschnitt in `…-pruefung.md` anhängen.
5. **Entscheiden:** Claude führt alles in einer Tabelle zusammen: Text-ID | Fund Fakten | Fund Kinder | Fund Stufen | Entscheidung mit Grund. Als Abschnitt „Entscheidung“ in `…-pruefung.md`. Wird eine Hauptfrage umgeschrieben, kommen `why` und `wrongReasons` derselben Karte in denselben Auftrag, damit die Auflösung im Ton zur Frage passt (Bronze, Zeitreise Z3).
   - Richtig geht vor einfach. Widersprechen sich Fakten und Kindersprache, wird der richtige Inhalt einfacher gesagt, nicht weggelassen.
   - Reine Geschmacksfragen entscheidet Claude im Ton der übrigen Seite.
6. **Nachprüfen, nur Geändertes:** Nur die geänderten Texte gehen noch einmal hinaus, und nur an den Prüfer, dessen Fach berührt ist. Höchstens zwei Runden. Danach entscheidet Claude und notiert den offenen Punkt im Abschnitt „Entscheidung“.
7. **Einbauen und testen:** Claude baut ein. Bei Änderungen an Inhalten (z. B. `app/world-catalog.json`) zuerst `pnpm run export:data`, sonst meldet `content-integrity` veraltete Exporte. Dann `pnpm test`. Dazu gehören `karten-inhalt` (Verbindungssätze), `challenge` (Hinweise), `animal-learning` (Tierquellen), `gespeicherte-antworten` und `ratemuster` (Fallen). Zahlen in „Was ist neu?“ (z. B. Karten mit Bild) zählt der Einbau aus den Daten, nicht aus den Paketgrößen der Entwürfe; wo es geht, nennt der Text den Zuwachs (Zeitreise Z2).
   - Bei Änderungen an `app/world-catalog.json`, `app/kern/karte/` oder `app/kern/kern.css` danach `pnpm run check` (prüft auch Wortbrüche auf allen Karten und Reiseseiten, aber nur in Chromium) und `node tests/browser/run.mjs --suite ci --browser firefox umbruch umbruch-karten umbruch-reisen` (Firefox trennt am meisten), vor dem Merge die Vollprüfung von Hand (`/pruefen`, Schritt 2).
   - Bringt der Schritt neue Antworten, vor dem Merge die Antwortliste schreiben (`scripts/antworten-stand.mjs`).
8. **Lernen:**
   - Die Abschnitte „Für meine Anleitung“ und „Ideen“ aus jedem Bericht lesen.
   - Passende Vorschläge gleich in die Datei des Helfers übernehmen (`.claude/agents/`).
   - Ein Fund, der wiederkommen kann, kommt nach `docs/fehler-nicht-wiederholen.md`, mit Gegenmittel und im selben PR.
