# Schlussprüfung PR #148 „Startseite und Wissenskarte laden ruhig“

08./09.12.2026, Helfer `schluss-pruefer`, Stufe high. Geprüfter Kopf `ffcdf53`, Basis `origin/test-live` (`b887f05`). Ein Neustart des Containers unterbrach die Prüfung; der Helfer setzte sie mit seinen Notizen fort. Seine Proben lagen im Scratchpad und gehen mit dem Chat verloren; die Messwerte stehen unten. Entscheidungen jeweils unter „Was daraus wurde“.

## Ergebnis

Bereit mit kleinen Punkten: nichts blockiert. Vor dem Merge zu beheben: eine sichtbare Nebenwirkung auf fünf Wissenskarten (V1) und ein falscher Satz im PR-Text (V2).

## Befunde

### Vor dem Merge beheben

- **V1: Die nummerierte Legende unter fünf Zeichnungen ist verrutscht** (zweite Nebenwirkung der CSS-Reihenfolge).
  - `.science-keyed-labels .topic-diagram-label` (`app/science-diagram.css`) und `.topic-illustration .topic-diagram-label` (`app/article-atlas.css`) sind gleich stark. Bisher kam `science-diagram.css` nachgeladen und damit später; jetzt steht sie vorn in der Haupt-CSS und verliert.
  - Folge auf `#world/topic/science-comet` bei 390 px: Die Zeile „Ionenschweif ungefähr weg von der Sonne“ steht mittig statt linksbündig, jede Zeile ist 12 px höher (28 → 40 px), die Liste 36 px.
  - Betroffen: alle fünf Karten mit nummerierten Marken (`science-heat-transfer`, `science-elasticity`, `science-symmetry`, `science-cell`, `science-comet`), 390 und 1280 px, alle drei Engines, auch als Tagesentdeckung.
  - Durchgerutscht, weil der Stilvergleich der Design-Prüfung keine dieser Karten enthielt.
  - Vorschlag: den Wähler auf `.science-diagram-labels.science-keyed-labels .topic-diagram-label` verstärken (an einer gepatchten Kopie der gebauten CSS: 0 Unterschiede zur Basis auf allen fünf Karten, 390 und 1280 px, Chromium). Dazu ein Testschritt in `wissenskarte`.
- **V2: Im PR-Text ist „105 bzw. 153 px weit unter dem Falz“ falsch.** 105 und 153 px sind der Betrag der Verschiebung, nicht ihre Lage. Mit gespeichertem Pass erscheint die Karte „Weiter entdecken“ 25 bis 100 ms nach der Überschrift. Sie liegt bei 768×1024, 1280×800, 1440×900 und 390×844 im ersten Bildschirm, nur bei 360×640 darunter.

### Kleine Punkte am Text

- **K1:** Startpaket im PR-Text „255 121 Byte gzip“; der Build der Prüfkette auf `ffcdf53` hat 255 110.
- **K2:** „`kern-huelle` in drei Engines grün“ gilt mit dem Fall „Tierwelt 390“ lokal nur für Chromium; Firefox und WebKit belegt die CI auf `3205c26` und `ffcdf53`.
- **K3:** „Stilvergleich über 42 Seiten“ sind 19 Wissensspuren der Startseite und 23 Seiten; die fünf Karten aus V1 fehlten.
- **K4:** Der Nachweis eines Schaubilds ändert sich auch in der Tagesentdeckung (16 → 14 px, Innenabstand kleiner, Schaubild 16 px niedriger); gewollt, also nennen.
- **K5:** Die Messwerte „Funde vor dem Merge“ im CHANGELOG fehlen noch.
- **K6:** Der rote Lauf um 23:02 UTC (`kh2.log`, Test erwartete schon den neuen Titel, Build war noch alt) fehlt in der Liste der Prüfungen.
- **K7:** Die Lehre zur CSS-Reihenfolge steht in der Fehlerliste nur als Satz; V1 ist derselbe Fehler ein zweites Mal im selben PR.

### BACKLOG

- **B1:** Die Startseiten-Fälle von `ladenOhneSprung` legen nur die Tagesentdeckung fest; Kopfmotiv und Wissensspur würfelt die App (`app/discovery-visit.mjs`). Heute sind alle 19 Spuren bei 0 px; eine künftige Spur mit Sprung machte die CI nur manchmal rot.
- **B2:** `color: transparent` gilt nur für `.world-photo img`; `.discovery-context-photo img` und `.discovery-game-preview img` zeigen in Firefox beim Laden weiter den Alt-Text.
- **B3:** Bleibt eine Bildanfrage ohne Fehlerereignis hängen, steht eine leere Fläche ohne Text.
- **B4:** `WorldPhoto` ohne `immediatePhoto` noch in `app/world-games.tsx` und `app/knowledge-book.tsx`.
- **B5:** Bei 1280 px bewegten sich in 1 von 3 Läufen mit gespeichertem Pass Suche und Knöpfe im ersten Bildschirm um 21 bis 32 px (Schriftwechsel).

### Fragen

1. Soll das neue Aussehen der Legende aus V1 gelten? Empfehlung des Prüfers: den alten Stand herstellen, der PR will fertige Seiten nicht ändern.
2. Zeigt eine Wissensspur in „Eine Frage. Zwei Welten.“ ein nummeriertes Schaubild?

## Geprüft und in Ordnung

- Beleg der Prüfkette grün auf `ffcdf53` (734 von 734 Unit-Tests); Pflicht-Check und Engine-Schnellprüfung grün auf `3205c26` und `ffcdf53`; Vorschau zeigt `ffcdf53`, Rauchtest dort grün.
- Kein Sprung beim Laden (Chromium, Ablauf wie `ladenOhneSprung`), überall 0 px: alle 19 Wissensspuren bei 390 und 1440 px (76 Läufe, 47 Kopfmotive), 129 Tagesentdeckungen bei 390 px, alle 204 Wissenskarten bei 390 px und zehn davon bei 320, 768 und 1440 px, alle sieben Welt-Übersichten bei 390 und 1440 px.
- `ladenOhneSprung` allein viermal gleichzeitig: Firefox und WebKit je 12 von 12 grün.
- Fotomaße alt und neu gleich; die neuen Container kapern keine `@container`-Abfrage; `color: transparent` wirkt nur auf die Textfarbe.
- Pass, IDs und Hash-Links unberührt; `offline-cold` in Chromium und WebKit grün.
- Stilvergleich aller berechneten Eigenschaften über alle 14 Schaubild-Karten, sieben Karten mit Foto oder Ortskarte und zehn Tagesentdeckungen (390 und 1280 px): außer V1, K4 und der gewollten Bildfarbe kein Unterschied.
- 204 Karten, 92 mit Bild, alle mit Sofortdaten; `homePhoto` deckt sich mit `world-photos.json`.

## Nicht geprüft

Tagesentdeckungen bei 768 bis 1440 px (Lauf ging beim Neustart verloren); Sprünge auf Karten, Spuren und Welten nur in Chromium; kein Pixelvergleich des fertigen Bildes; die Vorher-Zahlen nicht selbst nachgemessen; keine eigenen Gegenproben am Unit-Test; keine echten Geräte, kein gebremstes Netz.

## Ideen

1. **Stilvergleich als Werkzeug:** Wandert CSS zwischen Startpaket und nachgeladenem Teil, vergleicht ein Skript die berechneten Stile alt gegen neu über alle Karten mit Schaubild, Ortskarte oder Zeichnung und über die Tagesentdeckungen.
2. **Startseiten-Fall ohne Zufall:** `ladenOhneSprung` legt Spur und Kopfmotiv fest oder läuft über alle 19 Spuren, dazu ein Fall mit gespeichertem Pass.

## Für meine Anleitung

1. Wandern CSS-Dateien zwischen nachgeladenem Teil und Start-CSS, alle berechneten Eigenschaften alt gegen neu über jede Karte vergleichen, die Klassen aus den gewanderten Dateien trägt (Kennungen aus dem Bauteil lesen), nicht nur über die Seiten aus dem Helferbericht.
2. Kopfmotiv und Wissensspur sind zufällig; über Wiederholungen decken und die gedeckten Spuren zählen. Sätze wie „unter dem Falz“ je Breite mit Lage und Fensterhöhe nachmessen, auch mit gespeichertem Pass.

## Was daraus wurde

- **V1:** behoben wie vorgeschlagen in `app/science-diagram.css`; der alte Stand gilt (Frage 1, Empfehlung übernommen). Neuer Schritt `nummerierteLegendeLinks` in `tests/browser/wissenskarte.mjs` (Komet, 390 und 1440 px, Satz `ci`, also bei jedem PR in drei Engines), gegen den alten Build rot geprobt.
- **Frage 2:** nein. Die acht Wissensspuren in `app/discovery-data.ts` nennen keine der fünf Karten.
- **V2, K1 bis K4, K6:** im PR-Text berichtigt; K4 auch im CHANGELOG.
- **K5:** Messwerte vor dem Merge eingetragen.
- **K7:** Die Zeile „Teil oder Foto ohne Platz“ in `docs/fehler-nicht-wiederholen.md` nennt jetzt den Test und die Regel „alle Karten mit Klassen der gewanderten Datei vergleichen“. Ein allgemeines Werkzeug (Idee 1) steht in `BACKLOG.md`, nach dem [Vorausdenken](2026-12-09-technik-vorausdenken-pr148.md) als „Statische CSS-Prüfung, vor Umbau-Schritt 3 „Hülle““ statt eines Stilvergleichs im Browser.
- **B1 und Idee 2, B2 bis B5:** in `BACKLOG.md` bei den Unterpunkten zum Fuß der Startseite und beim Baustein „Bildplatz“.
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/schluss-pruefer.md` („Gleich starke Regeln in zwei Dateien wechseln still den Sieger“, „Zufall der Startseite und Sätze zur Lage“); Punkt 1 auch in `.claude/agents/design-pruefer.md` („Die Seiten wählst du nach den Klassen der gewanderten Datei“), weil die fünf Karten dort ebenso fehlten.
