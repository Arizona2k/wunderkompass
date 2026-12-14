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
