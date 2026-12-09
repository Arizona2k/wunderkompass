# Statische CSS-Prüfung (PR #150), Bericht

Stand: 09.12.2026. Auftrag: BACKLOG „Statische CSS-Prüfung, vor Umbau-Schritt 3 „Hülle““ ([Vorausdenken zu PR #148](2026-12-09-technik-vorausdenken-pr148.md), 9.1, 10.1, Ideen 1 und 2). Nachgebessert nach der [Code-Prüfung](2026-12-09-css-pruefung-codepruefung.md) (B1 bis B4, S1b, S1e, S3, S4) und ihrer [Nachprüfung](2026-12-09-css-pruefung-code-nachpruefung.md) (W1, W2, K1 bis K6), danach nach der [Schlussprüfung](2026-12-09-css-pruefung-schlusspruefung.md) (V1 bis V4, K1, K2).

## Was gebaut ist

- `scripts/css-reihenfolge.mjs` liest den statischen Importgraph ab `migration/main.tsx`: welches CSS das Startpaket in Vites Reihenfolge lädt und welche Pakete der App-Code dort lädt. Damit bestimmt es für je zwei CSS-Dateien die Reihenfolge auf allen Ladewegen (`ordnung()`: „<“, „>“, „offen“ oder „nie geladen“). Gemeldet werden Regelpaare, deren Sieger wechseln kann: gleicher Schluss-Teil, gleiche Spezifität, gleiche `@layer`, Bedingungen, die zugleich gelten können, gleiche Wichtigkeit, anderer Wert. Aufrufe und Grenzen stehen im Kopf der Datei.
- `tests/css-reihenfolge.test.mjs` hat 19 Tests und braucht rund 1 s in `pnpm test`.
  - Das Startpaket wird mit `tests/fixtures/start-paket.json` verglichen (CSS und Pakete). Weicht es ab, nennt die Meldung die Kandidatenpaare und `--schreiben`.
  - Feste Fälle: W1 (auch auf dem Weg „jetziger Code plus alte Fixture“), V1, zwei Klassen am selben Element (`.help-dialog` gegen `.guide-dialog`, Schlussprüfung V1), eine Datei, die nur ein Stand lädt (V2), und ein echter Fall aus dem Code. Dafür wird im Speicher `LearningJourneys` fest statt nachgeladen importiert; die Meldung muss `.journey-meta` nennen, ohne Rahmen und in `@media(max-width:560px)`.
  - Gegenprobe der Probe (Nachprüfung, W1 und Idee 1): Ein, zwei und alle sieben Bereiche von `app/earth-explorer.tsx` werden zugleich fest geladen; jede Beziehung, die sich gegen den echten alten Graph ändert, muss auch auf dem Weg des Tests als geändert gelten.
  - Gegenfälle: `:not` auf beiden Seiten, Breiten, die sich ausschließen, `@layer`, `!important`, Pseudoelement, Spezifität.
  - Ladewege an zwei kleinen Beispielen: eine Kette, die mehr als eine Runde braucht, schon geladenes CSS, ein Lader im Startpaket.
  - Dazu Klassengruppen aus zusammengesetzten `className`, Kurzformen und die Reihenfolge des Build-Plugins an einem Schein-Bundle.
- `build/start-paket.ts` vergleicht bei jedem Build Vites echte CSS-Liste des Startpakets mit derselben Fixture. Weichen sie ab, hält der Build an und zeigt beide Listen. So fällt auf, wenn der statische Graph und Vite auseinanderlaufen. Die Reihenfolge berechnet `startCss()`, das der Unit-Test prüft.
- 38 Gegenproben in `tests/gegenproben/css-reihenfolge.mjs`, alle erkannt, jede beim erwarteten Test.
- Mitgenommen aus der [Code-Nachprüfung zu PR #148](2026-12-09-pr148-code-nachpruefung.md):
  - `nummerierteLegendeLinks` prüft zuerst, dass der Komet eine Zeichnung zeigt (K1).
  - Ein neuer Fall prüft die Legende in der Tagesentdeckung, über `withPage(…, {vorbereiten})` und `festeTagesentdeckung` (K2). Zeigt der Komet dort ein Foto, nennt der Test jetzt den Grund (S4).
  - Der nie erreichte Fotosynthese-Zweig ist aus `app/science-diagram.tsx` und `app/science-diagram.css` gestrichen (Idee 1).

## Proben der Annahmen

1. **Der Importgraph stimmt mit Vite überein.** Das Plugin bestätigt Menge und Reihenfolge im echten Build. Gegenprobe: Mit vertauschter Reihenfolge in der Fixture hält der Build an. Die Reihenfolge im fertigen CSS stimmt mit der Fixture überein.
2. **Rückblick auf PR #148:**
   - `--alt 4356c29a^1 --neu 4356c29a` (der Commit, der `science-diagram.css` ins Startpaket holte, 2,9 s) nennt 5 Paare, genau die bekannten Fälle:
     - den Nachweis der Schaubilder (W1, zwei Regeln aus `discovery.css`),
     - die nummerierte Legende (V1),
     - den Fotosynthese-Zweig,
     - ein drittes Paar, siehe unten.
   - Am Merge-Stand (`--alt 0dcb3bf6^1 --neu 0dcb3bf6`, 3,1 s) sind es 4 Paare. V1 fehlt dort zu Recht, denn es war schon behoben (0,3,0).
   - Das dritte Paar ist `.discovery-pair .science-diagram-labels` gegen `.science-diagram-labels.science-keyed-labels` (`padding`).
     - Es greift, wenn eine Zeichnung mit nummerierter Legende (Wärme, Elastizität, Symmetrie, Zelle, Komet) als Entdecker-Paar auf der Startseite steht.
     - Seit PR #148 gilt dort der Abstand des Paars (8px 0) statt 16px 24px. So hat die Korrektur von W1 auch den Nachweis darunter gestellt: Im Paar gilt der Stil des Paars. Das ist stimmig und bleibt so.
     - Die erste Fassung dieses Berichts nannte das Paar fälschlich V1 (Code-Prüfung, B4).
   - Mit den Korrekturen aus Code-Prüfung und Schlussprüfung bleiben beide Rückblicke gleich lang, die Prüfung wird also nicht lauter.
3. **Ein nachgeladener Teil wird fest geladen** (Code-Prüfung, B1). Im Speicher nachgestellt: `LearningJourneys` statt `lazy(…)` fest importiert, Weg des Unit-Tests (jetziger Code plus alte Fixture).
   - Vorher meldete die Prüfung „Keine Regelpaare“.
   - Jetzt nennt sie 40 Regelpaare in 3 Dateipaaren, darunter `.journey-meta` (`gap`) und `.chapter-diagram figcaption` (`font-size`). Vor der Schlussprüfung waren es 31 in 2, so viele wie mit dem echten alten Graph; 9 kamen mit den Paaren zweier Klassen am selben Element dazu (V1). Die erste Fassung nannte 33, das waren die Zeilen samt Überschriften (Nachprüfung, K1).
   - Davon kamen 7 durch die Rahmen-Regel dazu (B2), etwa `.journey-meta` in `@media(max-width:560px)` gegen dieselbe Regel ohne Rahmen. Das wäre ein echter Wechsel des Siegers auf Handybreite.
   - Eines kam durch die vollständigen Klassengruppen dazu (S1b).
   - Ebenso nachgemessen: Wird die Hilfe fest geladen, sind es 21 Regelpaare statt 14, jetzt mit den 7 Paaren an der Dialogbox selbst (`max-height`, `width`, `padding` von `.help-dialog` und `.parent-guide` gegen `.guide-dialog`).
4. **Mutationen** (Code-Prüfung, B3): 13 Umbauten an `ordnung()` und `gleichstaende()` blieben vorher grün. Die wichtigen davon sind jetzt Gegenproben, alle erkannt:
   - Fixpunkt nach nur einer Runde,
   - Reihenfolge im Teil verdreht,
   - Startpaket hinter Nachgeladenem,
   - schon geladenes CSS rückt neu ein,
   - Lader im Startpaket,
   - Pseudoelement egal,
   - `:not` nur auf Seite a.
5. **Paare, deren Sieger vom Klickweg abhängt** (`--nachgeladen`, Idee 1, 0,2 s).
   - Der erste Lauf nannte 37 Paare. Danach gab es zwei Berichtigungen:
     - Ein Teil, der eine der beiden Dateien gar nicht lädt, entschied mit.
     - Paare ohne gemeinsame Klasse im Schluss-Teil bleiben nur, wenn die Klassen, die nur je eine Seite hat, zusammen in einem `className` stehen.
   - Danach blieben 2 Paare, seit der Schlussprüfung (V1) sind es 6, alle keine echten Konflikte:
     - `.book-light-figure .visual-choice` (`book.css`) gegen `.people-evidence .visual-choice` (`people-evidence.css`): Die Buchfigur und der Personen-Beleg stehen nie ineinander.
     - `.guide-dialog>.primary-button` (`guide-dialog.css`) gegen `.guided-path .primary-button` (`journeys.css`): Der Dialog liegt in einem Portal am Ende der Seite, nie in `.guided-path`.
     - Neu: `.book-mechanics-figure .mechanics-force-choices` (`book.css`) gegen `.people-evidence .visual-choice` (`display`, `gap`): beide Klassen am selben Element in `app/book-mechanics-figure.tsx`, aber die Buchfigur steht nie im Personen-Beleg.
     - Neu: `.guided-path .primary-button` (`journeys.css`) gegen `.wissenskarte .rate-mal-naechste-karte` (`karte.css`, `line-height`): `.guided-path` enthält nur seinen eigenen Knopf und die Liste der Reisen (`app/learning-journeys.tsx:88`), keine Wissenskarte.
     - Neu: `.animal-inquiry .knowledge-link` (`animal-inquiry.css`) und `.wissenskarte-mehr-inhalt .knowledge-link` (`karte.css`) je gegen `.nature-study-body .book-topic-link` (`nature-study.css`, `min-height`): Beide Klassen stehen nur zusammen in `app/book-study.tsx` (Wissensbuch), nie in einer Tierfrage, einer Karte oder einer Naturerklärung.
   - Das gilt nur unter diesem Filter. Ohne ihn sind es 6436 Paare (vor V1, ohne die Paare verschiedener Klassen: 703). Eine Stichprobe des code-pruefer (`.animal-illustration` gegen `.chapter-diagram` bei `figcaption`) war unbedenklich, die übrigen sind nicht einzeln angesehen.
   - Die Liste bleibt ein Aufruf zum Nachsehen, keine Sperre.

## Entscheidungen

- **„Sieger alt gegen neu“ über alle Dateipaare** (für Regeln, die zwischen Dateien wandern) kommt nicht jetzt. Es wird der erste Schritt von 3a im Bauplan der Hülle: eine Liste vor und eine nach dem Umbau, die Kandidaten nimmt der `design-pruefer` ab.
  - Als Sperrklinke wäre diese Liste zu laut (262 Kandidaten laut Vorausdenken).
  - In denselben Schritt kommen die Liste `--nachgeladen` als Fixture, die nur schrumpfen darf (Idee 1 der Code-Prüfung), und der Abgleich der nachgeladenen Teile mit dem Build (S2).
- **Kein Stilvergleich im Browser** in `check` oder in der CI. Er bleibt die Abnahme einzelner Kandidaten.
- **Pakete im Startpaket** stehen in derselben Fixture (Idee 2). Rutscht `d3-geo` wieder ins Startpaket, wird der Test rot, auch wenn die Größengrenze noch hält.
- **Bedingungen:** `@media`, `@supports` und `@container` trennen nicht, nur `@layer` trennt. Ein Paar fällt nur weg, wenn sich die Breiten aus `@media` ausschließen (B2).

## Grenzen

Was die Prüfung nicht sieht (Einzelheiten im Kopf von `scripts/css-reihenfolge.mjs`):
- Verschiebungen zwischen `app/globals.css` und den Dateien, die sie per `@import` einbindet (`kern/kern.css`, `discovery.css`, `article-atlas.css`, `pass-atlas.css`, `playground.css`, `foundation.css`, `research.css`), und Verschiebungen innerhalb einer Datei: Das Werkzeug sieht sie als eine Datei. Gefunden vom `technik-pruefer` bei der Prüfung des Bauplans der Hülle (M1); genau das bewegt Schritt 3a, darum wird „Sieger alt gegen neu“ dort Paare auch innerhalb einer Datei bilden.
- Regeln ohne Element und Klasse im Schluss-Teil, also mit einem Attribut, `:is()`/`:where()`, `*`, einer ID, `:root` oder einer Pseudoklasse am Ende. Das sind 231 von 3477 Regeln. Bis zur Nachprüfung waren es 151: Eine Klammer teilte den Schluss-Teil, Regeln mit Attribut am Ende bekamen den Vorfahren als Schlüssel, andere verloren ihre Klasse (W2). Seither kam über alle Dateipaare ein Gleichstand dazu (`.speech-button` in `kern.css` gegen `karte.css`), keiner fiel weg.
- Ineinander geschachtelte Elemente ohne gemeinsame Klasse im Schluss-Teil.
- Ein Schluss-Teil nur mit Element gegen einen nur mit Klasse (`.k span` gegen `li .a`). In den heutigen Vergleichen gäbe es mit Klassenfilter kein solches Paar, ohne Filter eines ([zweite Code-Nachprüfung](2026-12-09-css-pruefung-code-nachpruefung-2.md), Befund 1); über alle Dateipaare, gleich in welcher Reihenfolge, 79, fast alle an drei Regeln in `globals.css`, keins echt ([Schluss-Nachprüfung](2026-12-09-css-pruefung-schluss-nachpruefung.md), N1). Die Partnersuche aus dem Werkzeug-PR W schließt die Lücke (BACKLOG).
- Regeln einer Datei, die nur einer der beiden Stände lädt: Der Bericht nennt die Datei („Nicht verglichen …“), die Regeln sieht ein Mensch an (Schlussprüfung V2).
- `:not` an einem äußeren Teil, das schließt ein Paar ganz aus.
- Regeln mit `!important` gegen solche ohne.
- Klassen aus Variablen im `className`.
- Die Reihenfolge nachgeladener Teile setzt das Modell nach Modulen, Vite setzt geteilte Chunks davor (S2).

Jede Stelle mit `import('…')` zählt als möglicher Weg: lieber ein Paar zu viel als eins zu wenig.
