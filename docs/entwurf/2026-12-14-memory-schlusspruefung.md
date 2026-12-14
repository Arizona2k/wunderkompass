# Schlussprüfung Memory-PR (PR #154)

Stand: 14.12.2026. Helfer: `schluss-pruefer` (Stufe high), auf `c0e33dde` und dem Kopf `2aaf20cf`. Wortlaut seines Berichts, nur die Nummern der Überschriften sind weggelassen. Seine Probe zur Endkarte ist gesichert als [Text](2026-12-14-memory-schluss-endkarte-probe.mjs.txt); die übrigen Proben und Ausgaben liegen im Scratchpad und gehen mit dem Chat verloren.

**Schlussprüfung PR #154 (Memory), Stufe high.** Geprüft: `c0e33dde` ganz (Diff gegen `origin/test-live`), dazu der während der Prüfung gekommene Kopf `2aaf20cf` (ändert nur `BACKLOG.md`, gelesen). Arbeitskopie am Ende sauber, kein eigener Prozess läuft mehr.

## Ergebnis

**Bereit mit kleinen Punkten.** Nichts blockiert. Am Code fand ich keinen Fehler; vor dem Merge sind vier Sätze in PR-Text und CHANGELOG zu berichtigen und die CI auf dem Kopf abzuwarten.

## Befunde

### Blockierend
Keine.

### Vor dem Merge beheben (alles Text, klein)

**V1 – „die Schrift auf den Karten ist größer“ stimmt nur mit „Größere Schrift“.**
- Stellen: `/tmp/claude-0/s/570581040465/scratchpad/pr-text.md` Zeile 6; `/home/user/wunderkompass/CHANGELOG.md` Zeile 10 („größere Schrift“); `/home/user/wunderkompass/STATUS.md` Zeile 35; `/home/user/wunderkompass/BACKLOG.md` Zeile 253.
- Gemessen alt (Build von `test-live`) gegen neu, Chromium, 360 bis 1280 px:

| | alt | neu, normale Schrift | neu, große Schrift |
|---|---|---|---|
| Name im Länder-Memory unter 700 px | 16 px | 16 px | 18 px |
| Name im Flaggen-Memory unter 700 px | 17 px | **16 px (kleiner)** | 18 px |
| Name ab 700 px (Länder / Flaggen) | 17,6 / 17 px | 17,6 px | 19 px |
| „Land“ / „Hauptstadt“ im Länder-Memory | 12 bis 13 px | 14 px | 16 px |

- Die alte Fassung reagierte auf „Größere Schrift“ gar nicht.
- Vorschlag: „Mit ‚Größere Schrift‘ wachsen die Namen jetzt auf 18 px (ab 700 px 19 px); ‚Land‘ und ‚Hauptstadt‘ haben 14 statt 12 bis 13 px.“ Das eine Pixel weniger im Flaggen-Memory entweder nennen oder dort 17 px lassen (siehe Fragen).

**V2 – „Wortbrüche in allen Spielräumen“ ist zu weit.**
- Stellen: PR-Text Zeile 17, CHANGELOG Zeile 13.
- Die Suite misst 29 Spielräume (ohne klassisches Quiz und Schatzsuche) nur im Anfangszustand einer Runde bei 320 px groß und 360 px normal. Ihr eigener Kommentar sagt es: `/home/user/wunderkompass/tests/browser/umbruch.mjs` Zeile 233.
- Vorschlag: „Wortbrüche im Anfangszustand aller 29 Spielräume und in beiden Memorys mit allen zwölf Ländern“.
- Als Beleg für die Endkarten könnt ihr meine Probe D nennen: 18 Spiele, 320 px groß und 360 px, drei Engines, 108 von 108 ohne Fund.

**V3 – Messwerte: `design-pruefer` 7 passt zu keinem Bericht.**
- Stelle: CHANGELOG Zeile 17.
- `docs/entwurf/2026-12-14-memory-design-pruefung.md` hat D1 bis D8 (acht) plus einen Nebenbefund.
- Die Rasterwahl (`docs/entwurf/2026-12-14-memory-raster-design.md`) hat elf Befunde, vier davon „Muss“; sie fehlen in der Zählung ganz.
- Vorschlag: „`design-pruefer` 8 (D8 nur Hinweis), dazu 11 aus der Rasterwahl vor dem Bau“, oder dazuschreiben, was nicht zählt und warum.
- Die anderen Zahlen stimmen: `code-pruefer` 5, `spieltester` 6, `kinder-redaktion` 7 (plus ein „daneben gefunden“).

**V4 – „gemessen zwischen 320 und 561 px“ ist kein durchgehender Bereich.**
- Stelle: PR-Text Zeile 5.
- Eigene Messung am alten Build, 300 bis 720 px in 4-px-Schritten, drei Engines:
  - „Deutschland“ im Länder-Memory bricht bis 396 px und wieder von etwa 561 bis 608/612 px.
  - Im Flaggen-Memory bricht es bis 364/368 px.
  - Dazu „Frankreich“ bis 356/360 px, „Australien“ bis 352 px, „Canberra“ bis 324/332 px, „Brasilien“ bis 312 px.
- Vorschlag: „bis 396 px und noch einmal um 561 bis 610 px“.
- Der neue Build hat im selben Lauf keinen einzigen Wortbruch (normale und große Schrift, beide Paarsätze).

**V5 – Offene Enden.**
- CI auf dem Kopf `2aaf20cf` lief um 13:28 UTC noch: Firefox grün, Pflicht-Check und WebKit `in_progress`. Der Satz „Auf GitHub alle Läufe grün ab 41ba53b“ ist bis `c0e33dde` belegt (alle drei Jobs grün).
- Platzhalter SCHLUSS steht noch in PR-Text und CHANGELOG. Der CHANGELOG-Eintrag hat 2332 Bytes; mit den Korrekturen aus V1 bis V3 unter 2500 bleiben.

### Später (BACKLOG)

**S1 – Seite springt am Handy nach „Karten wieder zudecken“.**
- Stelle: `/home/user/wunderkompass/app/kern/memory-spiel.tsx` Zeilen 47 bis 51, `focus()` ohne `preventScroll`.
- Fall: 390 × 664 px, zuletzt aufgedeckte Karte in den oberen zwei Reihen, Knopf knapp über der Leiste. Nach dem Tippen springt die Seite von scrollY 575 auf 165 (rund 410 px), in allen drei Engines.
- Das kann sogar helfen (das Feld ist wieder im Bild), ist aber nirgends entschieden und von keinem Test gedeckt. Bewusst entscheiden, etwa `focus({preventScroll: true})` plus `scrollIntoView({block: 'nearest'})`.

**S2 – `memoryRound` kann selten zufällig rot werden.**
- Stelle: `/home/user/wunderkompass/tests/browser/portable-flows.mjs` Zeilen 225 und 226.
- Die beiden neuen `assert.ok` schlagen fehl, wenn die gemischte Runde kein Fehlpaar hat; nach meiner Rechnung 1 von 10395 Läufen.
- Vorschlag: feste Runde aus dem Pass wie in `memorySieg`.

**S3 – Endkarte im Memory hat unten mehr Luft.**
- Gemessen bei 390 und 1280 px: 29 bis 32 px bis zum Kastenrand gegen 22 px im Nachbar-Spiel (`.game-feedback` plus `padding: 4px 0 10px`).
- Passt in den vorhandenen BACKLOG-Punkt „verglichener Kasten“.

**S4 – Unterlagen.**
- `docs/entwurf/2026-12-14-memory-texte-kinder-redaktion.md` Zeile 40 sagt noch „Symbol `kompass`“; im Code steht `spiel`.
- „Unsicher 2“ dort (liest ein Vorleseprogramm die eben aufgedeckte Karte?) ging an Code- und Design-Prüfung. Beide führen Bildschirmleser unter „Nicht geprüft“, im BACKLOG steht nichts dazu.
- Ebenso offen ist die doppelte Ansage: `.game-feedback` mit `aria-live` umschließt die Endkarte mit `role="status"` (`memory-spiel.tsx` Zeile 67).

## Fragen

- Ist das eine Pixel weniger im Flaggen-Memory unter 700 px (17 → 16 px bei normaler Schrift) gewollt? Es folgt aus dem gemeinsamen Baustein; der Design-Prüfer hat es nicht angesprochen.

## Geprüft und in Ordnung

- **Endkarte, alle 20 Stellen von `SpielGeschafft`:**
  - 18 Spiele in vier Umgebungen (Chromium mobil 390 × 664, Chromium 1280, WebKit 390, Firefox 390) mit echter Bewegung, 72 Fälle: nach dem Sieg ganz im Bild über der Leiste, Fokus auf dem Titel, genau ein sichtbarer Kasten; nach Neuladen kein Rollen und kein Fokus.
  - Die zwei alten gespeicherten Runden (`legacy-round`, Lebensräume und Detektiv) in drei Engines: gleiches Ergebnis, `finished: true` im Pass.
- **Wege in ein schon gewonnenes Spiel** (direkt, Hash-Wechsel, Zurück, Vor, Spieleliste, Pass auf und zu, Neuladen), drei Engines: nirgends Rollen oder Fokus auf die Endkarte.
  - Zwei Tabs: Pass danach in alter Form.
  - Pass-Wiederherstellung baut den Spielraum neu auf (`key={local.restoreRevision}`); nur gelesen.
- **Fokus nach dem Zudecken** (beide Memorys, drei Engines; Taste, Maus, Tippen, Neuladen mit zwei offenen Karten): immer auf der zuletzt aufgedeckten Karte, Tab geht zur nächsten Karte, Rahmen nur nach Tastatur.
  - „`offen[1]` fehlt“ kann bei sichtbarem Knopf nicht eintreten, weil `sanitizeMemorySession` beim Laden repariert.
- **Pass:** Formen `{cards, open, matched}` und `{cards, open, found}` mit `label`/`type` und `text`/`kind` unverändert, `sanitizeMemorySession` unverändert.
- **Gegenproben:**
  - Der Tastenschritt in `memoryRound` wird ohne den `focus()` in allen drei Engines rot.
  - `hakenUeberText` findet fünf künstliche Fehler (Klasse umbenannt, Haken fehlt, doppelt, über Text, im Textfluss).
- **Raster:** 2 Spalten bis 429 px, 3 ab 430, 4 ab 700; mit großer Schrift 2 bis 479 px. Stimmt mit dem PR-Text.
- **Belege:**
  - `node scripts/beleg.mjs HEAD`: grün auf `c0e33dd`, danach bis `2aaf20c` nur Übertrags-Pfade.
  - `check2.log` endet mit EXIT 0.
  - Die Zeilen im Laufprotokoll passen zu jedem Satz im Abschnitt „Prüfung“: gezielte Läufe, Firefox mit drei Suiten, Rauchtest, gebremster WebKit-Lauf mit 25 Suiten, Stilvergleich, CSS-Reihenfolge, Gegenprobe 64 von 64.
  - Rote Zeilen im Protokoll und die drei roten Jobs auf `65071abd` sind die beabsichtigten Rot-Belege (einzige rote Suite `umbruch-spiele`).
- **Vorschau:** Der Dateibaum von `vorschau` (`fc34aeb4`) ist gleich dem von `2aaf20cf`; Rauchtest dagegen grün.
- **Übriges:**
  - Suitennamen mit `--liste` gültig.
  - Keine Modellnamen in PR-Text, Titel, Betreffzeilen und App.
  - Gestrichener BACKLOG-Punkt Satz für Satz gedeckt (`GameWin` und `Finish` sind weg).
  - Flaggen-Beschreibungen in der Stichprobe richtig.
  - Fehlerliste hat die neuen Zeilen.
- **Design-Prüfer:** lief auf `7d442f61`. Die Kasten-Änderung aus `c0e33dde` (sein Vorschlag D1) sah er nicht selbst; ich habe sie an allen 20 Stellen gemessen.

## Nicht geprüft

- Der Abschluss der CI auf `2aaf20cf`.
- Echte Geräte und Bildschirmleser.
- Offline nur über die grünen Suiten, keine eigene Probe.
- Pass-Import in einem offenen Spielraum im Browser (nur gelesen).
- Ob „Deutschla / nd“ genau so brach: Ich maß „Deutschl / and“ bei 320 px und „Deutschlan / d“ bei 390 px; bei 360 px nicht nachgemessen.
- Die Bilder für den Nutzer.

## Ideen

1. **Eine Ansicht „Memory mit gefundenen Paaren“ im Stilvergleich** (oder je PR das geänderte Spiel). Keine der 17 Ansichten zeigt ein Memory; darum fiel nicht auf, dass die Namen bei normaler Schrift nicht größer wurden und im Flaggen-Memory 1 px kleiner (V1).
2. **Endkarte aller Spiele als Fall in `umbruch-spiele`.** Meine Probe gewinnt alle 18 Spiele per Pass-Stand und misst Kasten, Lage und Umbruch: `/tmp/claude-0/s/570581040465/scratchpad/schluss/endkarte2.mjs`. Das deckt den BACKLOG-Punkt „Design-Idee 2“ fast fertig ab; das Scratchpad geht mit dem Chat verloren.

## Für meine Anleitung

1. Sätze wie „größer“, „breiter“, „flacher“ im PR-Text: berechnete Werte alt gegen neu messen, je Schrift-Einstellung (normal, groß) und je Schwester-Spiel. Anlass V1: „größer“ galt nur mit „Größere Schrift“, ein Spiel wurde 1 px kleiner.
2. Die Vorschau trägt einen eigenen Commit (`commit-tree`). Den Stand prüft man über den Baum: `gh api …/git/commits/<sha> --jq .tree.sha` gegen `git rev-parse 'HEAD^{tree}'`, nicht über die Commit-Kennung.

Eigene Proben und Ausgaben liegen in `/tmp/claude-0/s/570581040465/scratchpad/schluss/`. Die wichtigsten Ausgaben: `vorher.jsonl` (Wortbrüche alt gegen neu), `endkarte.jsonl`, `endkarte-umbruch.jsonl`, `alt-runde.jsonl`, `fokus.jsonl`, `wege.jsonl`.

## Was daraus wurde (Claude, 14.12.2026)

- V1: berichtigt im PR-Text, in `CHANGELOG.md`, `STATUS.md` und `BACKLOG.md`: Bei normaler Schrift sind die Namen so groß wie vorher, mit „Größere Schrift“ wachsen sie jetzt mit; „Land“ und „Hauptstadt“ 14 statt 12 bis 13 px.
- Frage: Die 16 px im Flaggen-Memory bleiben. Beide Memorys nutzen einen Baustein, und 1 px weniger unter 700 px (darüber 0,6 px mehr) lohnt keine Ausnahme; PR-Text und BACKLOG nennen es offen.
- V2: berichtigt im PR-Text und in `CHANGELOG.md` mit „Anfangszustand aller 29 Spielräume“ (im CHANGELOG „zu Beginn“); die Probe D steht im PR-Text als Beleg für die Endkarten.
- V3: berichtigt in `CHANGELOG.md`: „`design-pruefer` 8 (… D8 nur Hinweis), dazu 11 aus der Rasterwahl“.
- V4: berichtigt im PR-Text: „bis 396 px Breite und noch einmal um 561 bis 610 px“, dazu die anderen Namen.
- V5: Platzhalter ersetzt; gemergt wird erst, wenn die CI auf dem neuen Kopf grün ist.
- S1: Entschieden am 14.12.2026: Das Rollen bleibt, weil das Feld danach wieder im Bild ist. Test und Blick am echten Handy übernommen in `BACKLOG.md`: „Sprung nach „Karten wieder zudecken““.
- S2: übernommen in `BACKLOG.md`: „`memoryRound` mit fester Runde“.
- S3: übernommen in `BACKLOG.md` beim Punkt zur Endkarte: „29 bis 32 px Luft statt 22 px“.
- S4: Bericht der `kinder-redaktion` berichtigt (Symbol `spiel`); Bildschirmleser übernommen in `BACKLOG.md`: „Bildschirmleser im Memory (S4)“.
- Idee 1: übernommen in `BACKLOG.md`: „Stilvergleich mit einer Ansicht „Memory mit gefundenen Paaren““.
- Idee 2: übernommen in `BACKLOG.md`: „Eine fertige Probe, die 18 Spiele per Pass-Stand gewinnt“; die Probe liegt als Text in `docs/entwurf/`.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md`: „Vergleichswörter im PR-Text nachmessen“, „Vorschau über den Dateibaum prüfen“.
