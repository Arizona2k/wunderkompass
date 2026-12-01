# Schlussprüfung Schriften-PR (Design-Umbau Schritt 2)

Helfer: `schluss-pruefer` (fable/high), 01.12.2026. Bericht wie geliefert, gekürzt um Pfade im Scratchpad. Geprüfter Kopf: `3f41042` (Anfang), Kopf am Ende `ef7e07a` (`1707777` und `ef7e07a` nur überflogen). Basis `origin/test-live` = `114e752`. Keine offenen PRs nach `test-live`.

## 1. Ergebnis

**Nicht bereit:** ein roter Pflicht-Test (Exporte), dazu zwei Punkte vor dem Merge (Silbentrennung zu breit, falscher Satz in PR-Text und CHANGELOG).

## 2. Befunde

### Blockiert den Merge

**B1 – Exporte veraltet, `pnpm test` rot.** `app/world-catalog.json:4994` sagt „(Compiler)“, `exports/content/world-topics.json` noch „/Compiler“. `tests/content-integrity.test.mjs:59` war auf `3f41042` und `1707777` rot. Die Prüfkette fand es parallel. Zählt nicht als „nur `schluss-pruefer`“.

### Vor dem Merge beheben

**S1 – Silbentrennung für die ganze Karte gilt unter 380 px auch ohne große Schrift** (`app/kern/karte/karte.css:285-291`, aus dem Korrektur-Commit `3084cec`, den kein Helfer mehr sah). Der Kommentar begründet sie mit 12 Karten bei 320 px mit großer Schrift. Bei 360 px (häufigste Android-Breite) und 375 px (iPhone SE, mini) trennt sie mit normaler Schrift fast jeden Fließtext. Gemessen an allen 204 Karten:

| Fall (normale Schrift) | getrennt stehende Wörter | ohne die Regel nötig |
|---|---|---|
| Chromium 360 px | 2196 auf 201 Karten (davon 1530 in `<p>`) | 13 (10 in Modellknöpfen, 3 Titel mit eigener Regel) |
| Firefox 360 px | 2711 auf 203 Karten | – |
| Chromium 375 px | 1812 auf 200 Karten | 8 (5 Knöpfe, 3 Titel) |
| Basis `test-live` | nur Titel | – |

Beispiel: Elefantenkarte bei 360 px, Tipp: „unter-sucht“, obwohl das Wort ganz in die nächste Zeile passt. Genau der Fall „Korrektur wirkt breiter als der gemeldete Fall“ aus `docs/fehler-nicht-wiederholen.md`. Der Satz „Silbentrennung nur, wo sonst Wörter mitten durch brechen“ in PR-Text und CHANGELOG stimmt so nicht.

Vorschlag (in Chromium an allen 204 Karten geprobt):

```css
@media (max-width: 379px) { .large-reading .wissenskarte { hyphens: auto; hyphenate-limit-chars: 10 4 4; } }
@media (max-width: 339px) { .wissenskarte { hyphens: auto; hyphenate-limit-chars: 10 4 4; } }
.wissenskarte :is(.primary-button, .secondary-button) { hyphens: auto; hyphenate-limit-chars: 10 4 4; }
```

340, 360, 375 px normal: 0 Funde, getrennt nur noch 13, 21, 26 Wörter. 320 px normal und 360 px groß: unverändert 0. 390 px normal: 0 statt 4; 412 px normal: 0 statt 2; 390 px groß: 2 statt 16. Nicht in Firefox und WebKit geprobt; die Knopf-Zeile wirkt im Playwright-WebKit nicht (trennt keine Silben).

**S2 – Wortbrüche ohne Strich in Modellknöpfen bei 380 bis 430 px, die keine Suite sieht.** `umbruch-karten` misst nur 320 px.
- 390 px normal, alle drei Engines: „Vierteldrehung“ (`science-motor`), „Sonnenabstände“ (`science-solar-system`), „zurücksetzen“ (`science-energy`); alle schon auf der Basis.
- Nur Chromium: „Niedrigwasse/r“ (`science-tides`), neu in diesem PR (Wahlknöpfe jetzt in der breiteren Textschrift fett).
- 412 px normal: „Vierteldrehung“ (alt), „Sonnenabstände“ (neu).
- 390 px groß: 16 Funde (Basis 154), u. a. „weiterfahren“, „Kondensieren“, „Zunehmender“, „Steuersignal“, „Widerstand“ (`invention-airplane`, `science-flight`).
Der PR macht es viel besser (390 px normal: 28 → 4). Entweder mit S1 beheben oder mit Grund ins BACKLOG.

**S3 – Falscher Satz in PR-Text und `CHANGELOG.md:11`:** „Steckbrief der Karten unter 560 px nur mit großer Schrift untereinander.“ Im Diff steht der Steckbrief unter 560 px immer untereinander (`karte.css:309-319`). Das ändert jede Karte auf jedem Handy.

### Kann / BACKLOG

- **K1 – Android fehlt im Text.** „Der Text springt beim Laden kaum“ gilt nicht für Android: Arial, Liberation Sans, Arimo fehlen dort (Bauplan Zeilen 84 und 158, nicht gemessen).
- **K2 – „Größere Schrift“ macht die Startfrage zwischen 681 und 800 px kleiner** (alt, `app/discovery.css:297`): groß fest 34 px, normal `clamp(28px,5vw,38px)`; 800 px: 38 gegen 34.
- **K3 – `alleStartfragen` misst nur 320 px.** Engste Stelle 801 px groß (10,7 px Luft).
- **K4 – Lücken in `wortbrueche` und `ueberlauf`** (`tests/browser/umbruch.mjs`): Wort mit weichem Trennstrich ganz übersprungen; Wörter über zwei Textknoten je Knoten geprüft; `ueberlauf` sieht nur Knöpfe und Seite; `umbruch-karten` misst nur den Anfangszustand der Karte.
- **K5 –** Kommentar `karte.css:81` nennt noch „Programmierübersetzung/Compiler“; `CLAUDE.md` nennt Daten vom 01.12., im Kopf „Stand: 30.11.2026“.

## 3. Zu den fünf Punkten des Auftrags

1. **Startfrage:** passt. 92 Fragen in 24 Breiten (320–1440 px), mit und ohne große Schrift, Chromium; Grenzbreiten auch Firefox und WebKit. Engste Stellen: 320 px 10,9 px; 361 px groß 14,8 px; 401 px groß 17,8 px; 801 px groß 10,7 px.
2. **Prüfhilfen:** Chromium und Firefox trennen mit Wörterbuch; das Playwright-WebKit trennt gar nicht. Bei 360 px dort 9 Wörter ohne Strich gebrochen, die Suite meldet 0 (im BACKLOG verschoben, vertretbar). Größere Lücke ist die Breite (S2).
3. **Ersatzschriften und Laden:** in Ordnung. Start 115.852 Bytes (Grenze 125.000), gesamt 197.572 (Grenze 210.000); Worker hält `/assets/*.woff2`; fehlt `latin-ext` offline, kommt die Ersatzschrift; Lizenzen, Namen, Prüfsummen stimmen.
4. **Laufweite und Silbentrennung:** 38 stimmt (42 → 4 negative Werte). Silbentrennung zu breit (S1), verwandte Stellen fehlen (S2).
5. **PR-Text und CHANGELOG:** falsch S3, zu glatt S1 und K1. „35 Karten“ ist ein Zwischenstand und nicht nachmessbar (Basis bei 320 px groß: 325 Funde). Übrige Zahlen stimmen.

## 4. Fragen

- **Echtes Safari unter 380 px:** Beachtet es `hyphenate-limit-chars`? Mit S1 entfällt die Frage für normale Schrift.
- **Große Suiten:** In der Liste fehlen `playground`, `research`, `challenge`, `animals`, `engine-journeys`. Deckt die Vollprüfung von Hand sie ab?
- **Belege:** Kein Lauf im Protokoll belegt formal einen Kopf (Chromium `70a0b28+geändert`, Firefox `3f41042+geändert`, WebKit `1707777`, `umbruch-karten` gebaut vor `3084cec`). Inhaltlich passt der Build. Nach B1 und S1 ohnehin neu.

## 5. Geprüft und in Ordnung

Pass, Speicher, IDs, Hash-Links nicht berührt; Autor und Committer aller Commits richtig, keine Modellnamen, `git diff --check` sauber, Pakete gepinnt; Suitennamen stehen in `tests/browser/suites.mjs`; `pnpm test` (nur B1 rot), Lint der geänderten Dateien grün.

## 6. Nicht geprüft

Wissensbuch, Reisekapitel, Spiele und Labore außerhalb des Rundgangs; Karten nach einer Antwort und auf Profi oder Experte; echte Geräte; Typecheck und Build auf dem Kopf; große Suiten; `1707777` und `ef7e07a` nur überflogen; S1-Vorschlag nicht in Firefox und WebKit.

## Ideen

1. **`umbruch-karten` um 390 px mit normaler Schrift erweitern** (10–17 s je Engine) und die Zahl der getrennt stehenden Wörter mit Obergrenze prüfen. Dann fallen Brüche bei der häufigsten Breite (S2) und eine zu breite Silbentrennung (S1) von selbst auf.
2. **`alleStartfragen` an den Grenzbreiten messen** (361, 401, 801 px), Text der Frage direkt in den Link setzen (rund 20 s für 92 Fragen in 24 Breiten).

## Für meine Anleitung

1. Bei Schrift-, Umbruch- oder Layout-PRs die Karten selbst in 360, 390 und 412 px mit normaler Schrift messen und gegen einen Basis-Build im Scratchpad vergleichen. Der Prüf-Build eines laufenden Laufs steht in `QA_DIST` des `preview-server`, nicht immer in `dist/`.
2. Eigene Proben schreiben Ausgaben immer absolut ins Scratchpad; am Ende `git status` prüfen.
