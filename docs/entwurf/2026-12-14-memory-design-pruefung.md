# Design-Prüfung der beiden Memorys nach dem Memory-PR (14.12.2026)

Helfer: `design-pruefer` (opus / high), Stand 7d442f61, Build auf Port 4174. Wortlaut gekürzt, Messwerte vollständig.

## Umfang

- Chromium: 320 px groß und normal, 390 und 390 groß (390 × 664), 414, 430, 480 groß, 600 groß, 700 groß, 768 und 768 groß, 1280, 1440.
- Firefox: 320 px groß. WebKit: 320 px groß und „iPhone 13“ groß.
- Zustände je Spiel: Anfang, eine Karte offen, Fehlpaar, neue Karte nach dem Fehlpaar, vier Paare, Sieg (letztes Paar oben, echtes Tippen), Fokus per Tab. Endkarte im Länder-Memory, in „Bring’s in die Reihenfolge“ und im Kontinente-Puzzle verglichen. 236 Messfälle je Zustand, 15 Endkarten.

## Gesamteindruck

- 320 px (groß und normal), alle drei Engines: flache Karten (141 × 76 px), kein Wortbruch, kein Überstand, nichts läuft seitlich über.
- 390 und 414 px sauber; die Endkarte rollt ins Bild und bekommt den Fokus, auch in WebKit mit Bewegung.
- 430 bis 699 px (3 Spalten) und 768 px (4 Spalten): alles einzeilig, Flaggen 64 bzw. 88 px breit.
- 1280 und 1440 px: funktioniert; die Schrift in den großen Karten wirkt eher klein.
- Haken: in jeder Breite und Engine gleich, 22 px, ragt 7 px über den oberen und rechten Rand, kein Vorfahr schneidet ihn ab, nie über Text oder Flagge.
- Kontraste: Haken zu weißem Zeichen 5,51:1, Haken zur Karte 4,97:1, zur Seite 4,82:1; kleinster Kartentext 4,97:1; offene Karte 6,15:1; zweiter Knopf Text 8,41:1, Rand 6,24:1. Offene Karten sind voll deckend.
- Fehlpaar-Kasten verschiebt keine Karte (0 px); Tippen auf eine neue Karte deckt zu und öffnet nur sie (drei Engines).

## Befunde

- **D1 – vor dem Merge (klein).** Die Endkarte sieht nicht in allen Spielen gleich aus: im Memory und in „Bring’s in die Reihenfolge“ in einem weißen Kasten (`.game-feedback`), im Kontinente-Puzzle und laut Code in den meisten anderen Spielen ohne Kasten direkt auf dem Papiergrund. Kleinigkeit: In „Bring’s in die Reihenfolge“ hat die Überschrift 33,75 statt 29,5 px Zeilenhöhe (`.classic-learning h3`). Vorschlag: Den Kasten gibt `.game-win` selbst; in `.game-feedback` fällt der doppelte Rahmen weg.
- **D2 – vor dem Merge (klein).** Chromium 1280 px, Tastatur, Fehlpaar: Nach Enter auf „Karten wieder zudecken“ verschwindet der Knopf, der Fokus fällt auf `BODY`, das nächste Tab landet auf „Was ist neu?“. Vermutlich schon vor dem PR so. Vorschlag: Fokus auf die zuletzt geöffnete, jetzt verdeckte Karte.
- **D3 – später.** Unter der Endkarte des Memorys folgt keine nächste Handlung; „Neu mischen“ liegt oben außer Sicht. „Bring’s in die Reihenfolge“ hat dort „Noch einmal bauen“. Vorschlag: Idee 1.
- **D4 – später.** Gleicher Baustein, verschiedene Knöpfe: „Neu mischen“ (Länder-Memory, Familie `classic`) und „Neue Runde“ (Flaggen-Memory, `extra`). War schon vorher so.
- **D5 – später.** 320 px groß, Chromium und Firefox: „Dein Stempel ist im Entdeckerpass.“ bricht in zwei zentrierte Zeilen, der Haken steht weit links vom Text.
- **D6 – später.** Am Handy liegt der Fehlpaar-Kasten hinter der Leiste; sichtbar ist nur „Kein Paar. Tippe weiter!“ in 14 px grau rechtsbündig. Vorschlag: mindestens 16 px in Textfarbe oder ein ruhiger Hinweis an den zwei Karten.
- **D7 – später.** Ab 1280 px sind die Karten 240 × 116 px, der Name 17,6 px: viel leerer Raum. Vorschlag: ab 1024 px Name etwa 20 px.
- **D8 – Hinweis.** „Land“, „Hauptstadt“, Rückseitennummern und Statuszeile haben bei normaler Schrift 14 px (mit großer Schrift am Handy 16 px); kein Handlungsbedarf vor dem Merge.
- Nebenbefund: `:hover` bleibt nach dem Tippen hängen, aber es gibt keine sichtbare Hover-Regel. Harmlos.

## Was gut ist

Haken an der Ecke mit weißem Ring (ohne Farbe erkennbar), flaches 2-Spalten-Raster (am iPhone 13 Titel, Status und zwei Kartenreihen im ersten Bild), Weitertippen statt Sackgasse, zweiter Knopf 48 px hoch, Fokusring 3 px Petrol auch an gefundenen Karten, kein Rahmen um die Endkarten-Überschrift nach Fingerbedienung, Endkarte nach dem Sieg immer ganz über der Leiste.

## Nicht geprüft

Echte Geräte und Bildschirmleser, Android-Textskalierung, Handy quer, die Endkarte in den übrigen Spielen (nur nach Code), das Rundenende der Welt-Spiele, Firefox und WebKit nur bei 320 px groß, ob D2 vor dem PR bestand.

## Ideen

1. **„Noch eine Runde“ in der Endkarte für alle Spiele:** `SpielGeschafft` nimmt optional eine nächste Handlung entgegen. Nutzen: direkt unter dem Lob ein großer Knopf, statt nach oben zu rollen (D3).
2. **Endkarte in die Suite `umbruch-spiele` aufnehmen**, mit Sieg in je einem Spiel mit und ohne `.game-feedback`, und den Kasten vergleichen. Nutzen: Ein Baustein in verschiedenen Hüllen bleibt gleich (D1).

## Für meine Anleitung

1. Ganzseiten-Aufnahmen verändern `scrollY` (Chromium mit `isMobile`): erst messen, dann aufnehmen; Verschiebungen in Seitenkoordinaten.
2. Hintergrundaufrufe brauchen absolute Pfade, auch für Logdateien (eine Logdatei landete im Projektordner und wurde gelöscht).

## Was daraus wurde (Claude, 14.12.2026)

- D1: behoben in diesem PR. Den weißen Kasten gibt `.game-win` selbst (`app/globals.css`), in `.game-feedback` fällt er weg; Bilder vom Kontinente-Puzzle, vom Memory und von „Bring’s in die Reihenfolge“ bei 320 (groß), 390 und 1280 px zeigen denselben Kasten. Die Zeilenhöhe der Überschrift in der Reihenfolge kommt ins BACKLOG.
- D2: behoben in diesem PR (`zudecken` in `app/kern/memory-spiel.tsx`), dazu ein Testschritt mit `tasteAuf` in `memoryRound`; gleich gemeldet als K2 der Code-Prüfung.
- D3 bis D8: BACKLOG, Phase 1, Schritt 3, „Aus den Prüfungen zum Memory-PR“.
- Idee 1 und 2: BACKLOG, an derselben Stelle.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/design-pruefer.md`: „Erst messen, dann ganzseitig aufnehmen“, „auch bei mehreren Läufen mit `&` im selben Aufruf“.
