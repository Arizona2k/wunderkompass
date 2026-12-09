# Statische CSS-Prüfung (PR #150), Bericht

Stand: 09.12.2026. Auftrag: BACKLOG „Statische CSS-Prüfung, vor Umbau-Schritt 3 „Hülle““ ([Vorausdenken zu PR #148](2026-12-09-technik-vorausdenken-pr148.md), 9.1, 10.1, Ideen 1 und 2).

## Was gebaut ist

- `scripts/css-reihenfolge.mjs`: liest den statischen Importgraph ab `migration/main.tsx` (CSS des Startpakets in Vites Reihenfolge, Pakete, die der App-Code dort lädt), bestimmt für je zwei CSS-Dateien die Reihenfolge auf allen Ladewegen (`ordnung()`: „<“, „>“, „offen“ oder nie geladen) und nennt Regelpaare, deren Sieger sich ändern kann (gleicher Schluss-Teil, gleiche Spezifität, gleicher Rahmen, gleiche Wichtigkeit, anderer Wert). Aufrufe und Grenzen stehen im Kopf der Datei.
- `tests/css-reihenfolge.test.mjs` (12 Tests, rund 0,3 s in `pnpm test`): Startpaket gegen `tests/fixtures/start-paket.json` (CSS und Pakete); bei einer Abweichung nennt die Meldung die Kandidatenpaare und `--schreiben`. Dazu feste Fälle W1 und V1, Gegenfälle (`:not`, `@media`, `@layer`, `!important`, Pseudoelement, Spezifität) und die Ladewege an einem kleinen Beispiel.
- `build/start-paket.ts`: vergleicht bei jedem Build Vites echte CSS-Liste des Startpakets mit derselben Fixture und hält den Build mit beiden Listen an, wenn sie abweichen. So fällt auf, wenn der statische Graph und Vite auseinanderlaufen.
- 11 Gegenproben in `tests/gegenproben/css-reihenfolge.mjs`, alle erkannt.
- Mitgenommen aus der [Code-Nachprüfung zu PR #148](2026-12-09-pr148-code-nachpruefung.md): `nummerierteLegendeLinks` prüft zuerst, dass der Komet eine Zeichnung zeigt (K1); ein Fall für die Legende in der Tagesentdeckung über `withPage(…, {vorbereiten})` und `festeTagesentdeckung` (K2); der nie erreichte Fotosynthese-Zweig ist aus `app/science-diagram.tsx` und `app/science-diagram.css` gestrichen (Idee 1). `wissenskarte` (CI-Satz, Chromium) grün, 120 s.

## Proben der Annahmen

1. **Importgraph gleich Vite:** Das Plugin bestätigt Menge und Reihenfolge im echten Build. Gegenprobe: Fixture mit vertauschter Reihenfolge, der Build hält an; die Reihenfolge im fertigen CSS stimmt mit der Fixture überein.
2. **Rückblick auf PR #148** (`--alt 0dcb3bf6^1 --neu 0dcb3bf6`, 3,3 s): Die Prüfung nennt genau die bekannten Fälle, den Nachweis der Schaubilder (W1, zwei Regeln aus `discovery.css`), die nummerierte Legende (V1) und den Fotosynthese-Zweig.
3. **Paare, deren Sieger vom Klickweg abhängt** (`--nachgeladen`, Idee 1, 0,2 s): Der erste Lauf nannte 37 Paare. Zwei Berichtigungen: Ein Teil, der eine der beiden Dateien gar nicht lädt, entschied mit; und Paare ohne gemeinsame Klasse im Schluss-Teil bleiben nur, wenn die Klassen, die nur je eine Seite hat, zusammen in einem `className` stehen. Danach bleiben 2 Paare, beide keine echten Konflikte:
   - `.book-light-figure .visual-choice` (`book.css`) gegen `.people-evidence .visual-choice` (`people-evidence.css`): Die Buchfigur und der Personen-Beleg stehen nie ineinander.
   - `.guide-dialog>.primary-button` (`guide-dialog.css`) gegen `.guided-path .primary-button` (`journeys.css`): Der Dialog liegt in einem Portal am Ende der Seite, nie in `.guided-path`.
   Ein Konflikt, der vom Klickweg abhängt, besteht heute also nicht. Die Liste bleibt ein Aufruf zum Nachsehen, keine Sperre.

## Entscheidungen

- **„Sieger alt gegen neu“ über alle Dateipaare** (für Regeln, die zwischen Dateien wandern) kommt nicht jetzt, sondern als erster Schritt von 3a in den Bauplan der Hülle: Liste vor und nach dem Umbau, die Kandidaten nimmt der `design-pruefer` ab. Als Sperrklinke wäre sie zu laut (262 Kandidaten laut Vorausdenken).
- **Kein Stilvergleich im Browser** in `check` oder der CI; er bleibt die Abnahme einzelner Kandidaten.
- **Pakete im Startpaket** stehen in derselben Fixture (Idee 2): Ein Rückfall von `d3-geo` ins Startpaket macht den Test rot, auch wenn die Größengrenze noch hält.

## Grenzen

Klassen, die erst im Code zusammengesetzt werden, und Regeln mit `!important` gegen solche ohne sieht die Prüfung nicht; jede Stelle mit `import('…')` zählt als möglicher Weg (lieber ein Paar zu viel). Einzelheiten im Kopf von `scripts/css-reihenfolge.mjs`.
