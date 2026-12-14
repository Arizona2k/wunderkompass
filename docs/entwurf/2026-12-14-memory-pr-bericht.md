# Memory-PR: Bericht (14.12.2026)

Kleiner Fix-PR gleich nach 3a (BACKLOG Phase 3). Ziel: Ländernamen in beiden Memorys ganz lesbar, flache Karten am Handy, ein Baustein für beide Spiele. Rasterwahl: [Design-Prüfung](2026-12-14-memory-raster-design.md).

## Rot gegen den alten Stand

Suite `umbruch-spiele` gegen den Build von `origin/test-live` (`81b7ab9`, `QA_DIST`), alle drei Engines, 14.12.2026:

- Spielräume (29, ohne klassisches Quiz und Schatzsuche) bei 320 px groß und 360 px normal: in allen Engines sauber; getrennt 0 (Chromium, WebKit) bzw. 1 (Firefox bei 320 px groß), bei 360 px überall 0.
- Memory-Namen: rot in allen Engines.
  - 320 px groß: „Deutschland“, „Frankreich“, „Australien“, „Canberra“ (Länder-Memory), „Deutschland“, „Frankreich“, „Australien“ (Flaggen-Memory).
  - 360 px: „Deutschland“ in beiden, „Frankreich“ im Länder-Memory nur in Chromium.
  - 390 px groß und 561 px: „Deutschland“ im Länder-Memory.
- Ein Fehlalarm im ersten Lauf: Das Flaggenzeichen nur für Vorleseprogramme in `CountryFlag` (`sr-only`) stand 17 px „unter der Karte“. `textAusserhalb` überspringt solchen Text jetzt (Kasten von 1 px, der abschneidet).
- Siegkarte (neuer Schritt `memorySieg` in `portable-flows`, 390 × 664 px, Chromium): Nach dem letzten Paar lag „Abenteuer geschafft!“ bei 919 px, die untere Leiste beginnt bei 600 px, der Fokus lag auf BODY. Der erste Entwurf legte das letzte Paar unten ins Feld; dort lag die Karte schon im Bild (468 px), weil Playwright vor dem Tippen zur Karte rollt. Darum ist das letzte Paar jetzt das oberste.

## Grün mit dem neuen Stand

- `umbruch-spiele` mit dem ersten Raster (2 Spalten bis 429 px, 3 bis 699 px, 4 ab 700 px): grün in Chromium (91 s), Firefox (95 s) und WebKit (102 s).
- Größere Schrift: Gemessen, wie breit die Karten innen sind und wie breit der längste Name ist (alle drei Engines gleich bis auf 1 px). Längster Name fett: 97 px bei 16 px, 110 px bei 18 px, 116 px bei 19 px. Innen: 121 px bei 320 px (2 Spalten), 107 px bei 430 px (3 Spalten), 124 px bei 480 px, 127 px bei 700 px (4 Spalten). Darum mit großer Schrift 18 px und 2 Spalten bis 479 px, ab 700 px 19 px; dazu die Fälle 479, 480 und 700 px mit großer Schrift.
- `umbruch-spiele` und `portable-flows` mit größerer Schrift und gleich großer Endkarte (Haken noch innen, `memorySieg` noch mit dem letzten Paar unten): grün in Chromium, Firefox und WebKit (Lauf von 13:02 bis 13:08 Uhr).

## Haken über dem Text

- Auf dem Bild bei 320 px mit großer Schrift lag der grüne Haken einer gefundenen Karte über „Hauptstadt“. Neue Prüfung `hakenUeberText` in `tests/browser/umbruch.mjs` (Fall „Memory-Namen“): Sie schneidet den Kasten des Hakens mit jeder Textzeile der Karte.
- Gegenprobe gegen den Build mit dem alten Haken (24 px, 6 px vom Rand), Chromium: rot in drei Fällen, nicht nur im bekannten: 320 px groß (5 × 20 px über „Hauptstadt“), 430 px normal (5 × 2 px) und 480 px groß (3 × 5 px), je 12 Karten.
- Ein kleinerer Haken nur für flache Karten hätte 430 und 480 px nicht gelöst und bei 320 px groß nur 1 px Luft gelassen. Darum sitzt der Haken jetzt auf der Ecke der Karte (22 px, zur Hälfte außerhalb, weißer Ring); die Karte schneidet nichts mehr ab (`overflow: hidden` entfällt). Der Haken ragt höchstens 9 px hinaus, weniger als der Abstand der Karten (10 px), und bleibt im Bild (gemessen bei 320 px groß, 430 und 768 px: rechter Rand 313, 423 und 752 px, kein Querscrollen).
- `umbruch-spiele` und `portable-flows` mit Haken an der Ecke, Weitertippen und oberstem Siegpaar (Stand 7d442f61, Lauf bis 13:18 Uhr): grün in Chromium (19,9 s und 109,7 s), Firefox (29,2 s und 118,8 s) und WebKit (39,1 s und 128,9 s).

## Texte nach der Kinder-Redaktion

[Bericht](2026-12-14-memory-texte-kinder-redaktion.md): Hinweis nach dem, was offen ist (kein Lob mehr nach einem Fehlpaar), „Lass dir Zeit“, „Kein Paar. Tippe weiter!“, „Diese zwei passen nicht zusammen.“, „Karten wieder zudecken“ als Nebenknopf, Flaggen-Memory „Flaggen und Länder“, Siegtexte gleich gebaut, „Dein Stempel ist im Entdeckerpass.“ (stimmt auch beim zweiten Sieg), Flaggen-Beschreibungen ohne doppelten Doppelpunkt. Neu geprüft: `memoryRound` (`portable-flows`) tippt nach dem ersten Fehlpaar eine neue Karte an und prüft, dass nur sie offen ist.
