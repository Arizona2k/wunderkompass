# Vorprüfung Schriften für Design-Umbau Schritt 2

> Helferbericht (technik-pruefer, sonnet), von Claude unverändert gesichert. Entwurf bzw. Befund, noch nicht umgesetzt.

**Ergebnis:** Die Pakete sind brauchbar, aber drei Annahmen im Entwurf stimmen so nicht.

- Das Ziel „höchstens etwa 150 KB für alle Schriften“ ist mit Fontsource-Dateien nicht zu halten. Die Dateien von Andika und Bricolage zusammen haben 261 KB. Das Ziel gilt nur für den Start der Seite.
- Die Bricolage-Datei mit nur der Achse `wght` sieht anders aus als die Stilprobe: Überschriften werden bis etwa 8 % breiter.
- Bei Andika gibt es einen Namensschutz („Reserved Font Name“), den Fontsource aus seinen Lizenzangaben weggelassen hat.

Alle Messungen liegen in `/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/schriften-probe/`. Im Repository habe ich nichts geändert.

## 1. Pakete

**Ergebnis:** Alle drei Pakete haben die Version 5.3.0 als neueste, veröffentlicht am 19.07.2026. Das ist weit älter als 7 Tage. Lizenz laut `package.json` ist `OFL-1.1`.

**Beleg:**
- `npm view @fontsource/andika time --json` zeigt `"5.3.0": "2026-07-19T03:36:06.656Z"`. Bei `@fontsource-variable/bricolage-grotesque` steht `2026-07-19T03:49:43Z`, bei `@fontsource/bricolage-grotesque` `2026-07-19T03:37:20Z`. Das Datum heute ist der 30.11.2026.
- Die Konfiguration `minimumReleaseAge: 10080` steht in `pnpm-workspace.yaml:4`.
- Probelauf in einer Wegwerf-Kopie mit pnpm 11.25.0: `pnpm add --lockfile-only --save-exact @fontsource/andika@5.3.0 @fontsource-variable/bricolage-grotesque@5.3.0`. pnpm nahm beide an.
- Die Pakete haben keine weiteren Abhängigkeiten.

**Teilmengen:** Es gibt je `latin` und `latin-ext`, dazu `vietnamese`, bei Andika auch `cyrillic` und `cyrillic-ext`. Die `unicode-range` ist bei beiden Schriften und in beiden Paketen gleich und stimmt wörtlich mit der von Nunito in `app/kern/kern.css:5-21` überein:
- `latin`: `U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,...`
- `latin-ext`: `U+0100-02BA,U+02BD-02C5,...`

**Fallstrick:** Die CSS-Dateien je Teilmenge (`latin-400.css`, `latin-ext-400.css`) haben keine `unicode-range`. Importiert man beide, lädt der Browser immer beide.
- Nur die gesammelten Dateien (`400.css`) haben die Bereiche, aber sie binden auch Cyrillic und Vietnamese ein.
- Die Offline-Liste nimmt jede `.woff2` im Build auf. Das würde unnötig Offline-Platz kosten.
- **Empfehlung:** wie bei Nunito eigene `@font-face`-Regeln in `kern.css` schreiben, mit `url('@/node_modules/@fontsource/andika/files/andika-latin-400-normal.woff2')` und den Bereichen oben. Nur `latin` und `latin-ext`, `format('woff2')`, kein `.woff`. Dann landen nur diese Dateien im Build.

**Bricolage, welches Paket?** Das variable Paket hat vier Fassungen, die statischen Stärken gibt es nur im anderen Paket:
- `wght`
- `opsz` (zusätzlich optische Größe)
- `wdth`
- `standard` (alle drei Achsen, das ist die 131-KB-Datei der Stilprobe)

Das statische Paket `@fontsource/bricolage-grotesque` hat Stärken 400 bis 800, die Stilprobe nutzt aber Zwischenstufen (650, 680, 720, 740, 760, 780). Darum ist das variable Paket nötig.

## 2. Größe

Bytes der woff2-Dateien, gemessen:

| Datei | latin | latin-ext |
|---|---|---|
| Andika 400 | 19 208 | 81 416 |
| Andika 700 | 19 472 | 81 428 |
| Bricolage nur `wght` (200–800) | 41 344 | 18 668 |
| Bricolage `wght` + `opsz` | 76 888 | 30 736 |
| Bricolage `standard` (wie Stilprobe) | 131 548 | 53 588 |

**Summe aller Dateien:**
- Andika (latin + latin-ext, 400 und 700) = 201 KB.
- Mit Bricolage `wght` = 261 KB.
- Mit Bricolage `wght` + `opsz` = 308 KB.

**Beim Start geladen (nur `latin`):**
- Mit Bricolage `wght` = 80 KB.
- Mit Bricolage `wght` + `opsz` = 116 KB.
- Heute bei Nunito `latin` = 39 KB, beide Dateien zusammen = 75 KB.

Gemessen in Chromium, Firefox und WebKit (siehe Frage 4): `latin-ext` lädt nur, wenn ein Zeichen aus dem Bereich vorkommt.

**Was ist der Grund?** Andikas `latin-ext` hat 1101 Zeichen (Fontsource-Datei, 1257 Glyphen) und ist darum 81 KB groß. Die App braucht daraus nur diese Zeichen: ā ă ī ł ń ō ū ż ș Ṭ. Das habe ich in `app/` und `content/` gezählt, jeweils 1- bis 12-mal.

**Verkleinern geht,** aber nur mit eigenem Zuschnitt mit `pyftsubset` (fonttools). Das habe ich in der Wegwerf-Kopie getestet:

| Zuschnitt von Andika latin-ext | Größe je Stärke |
|---|---|
| `U+0100-017F` | 9,5 KB |
| `U+0100-024F, U+1E00-1EFF, U+2020, U+2113` | 25 KB |
| nur die 12 oben genannten Zeichen | 4 KB |

Ein eigener Zuschnitt ist aber eine „veränderte Fassung“ im Sinne der Lizenz (Frage 3): Wir müssten ihn umbenennen. Er bringt zusätzlich ein Werkzeug in den Build oder eine eingecheckte Binärdatei.

**Empfehlung:**
- Das Budget in zwei Zahlen fassen: `fontBytesStart` (nur `latin`, Obergrenze etwa 130 KB) und `fontBytes` (alle `.woff2`, Obergrenze etwa 320 KB bei `wght`+`opsz`). Die Messung in `scripts/performance-budget.mjs` summiert dazu getrennt nach `latin` im Dateinamen.
- Erst bei Bedarf eigenen Zuschnitt von Andika `latin-ext` nehmen. Das ist kein Muss: `latin-ext` lädt nur auf Seiten mit solchen Namen.
- Nicht ratsam: `latin-ext` nur in 400 liefern. Dann würde fetter Text synthetisch verfettet und mischt sich im Wort mit echter Schrift.

**Wichtig, Bricolage `wght`:** Die `wght`-Datei ist auf die kleinste optische Größe festgelegt (`opsz` 12), also die breiteste und lockerste Fassung. Das habe ich in Chromium gemessen. Die Breite von „Il Igel Insel“ (780, 56 px) ist 291 px mit `wght`, 268 px mit `opsz` und `font-optical-sizing:auto`, 253 px bei `opsz` 96. Die Stilprobe C hat in `c.css:31` `font-optical-sizing:auto` und lädt die `standard`-Datei. Die Überschriften der Stilprobe sind darum bei großer Schrift enger. Ein Vergleichsbild liegt unter [`bricolage-achsen-vergleich.png`](2026-11-30-schriften-vorpruefung/bricolage-achsen-vergleich.png) (Kopie aus dem Scratchpad). Die Achse `wdth` braucht niemand: In `c.css` steht `font-stretch` nur im `@font-face`.
- **Empfehlung:** `opsz`-Fassung nehmen (Achsen `wght` + `opsz`, 107 KB gesamt, 77 KB davon `latin`). Nur diese entspricht dem gezeigten Design und den 12ch-Umbrüchen der `.frage`. Mit `wght` wären es 47 KB weniger, aber ein anderes Aussehen; die Entscheidung muss der Nutzer mit dem Bild treffen oder Claude wählt `opsz` ohne Rückfrage, weil die Stilprobe freigegeben ist.
- Die „Il“-Frage sieht in allen Fassungen lesbar aus (Bild oben, Stärken 650 bis 780). Echte Titel prüfen bleibt trotzdem Aufgabe des Schritts.

## 3. Namensschutz

**Andika: ja, es gibt ein Problem.** Die Originalfassung von SIL und die Datei bei Google Fonts (`google/fonts`, `ofl/andika/OFL.txt`) sagen ausdrücklich: „with Reserved Font Names "Andika" and "SIL"“. Die Lizenzdatei im Fontsource-Paket (`LICENSE`) und der Namenseintrag in den woff2-Dateien (Name-ID 0) haben diesen Satz **nicht**. Auch `docs/entwurf/2026-11-25-stilproben/schriften/OFL-andika.txt` ist die Fontsource-Fassung ohne den Satz. Die Dateien in der Stilprobe sind byte-gleich mit Fontsource.

**Was sagt die OFL-FAQ (SIL)?**
- FAQ 2.6: Das Entfernen von Teilen einer Schrift für die Auslieferung (auch ungenutzte Glyphen) ist eine Änderung („modification“). Dann darf der geschützte Name nicht verwendet werden (OFL Punkt 3).
- Fontsource-Dateien sind in Teilmengen zerlegt (von Google gemacht) und umkomprimiert. Streng gelesen sind das veränderte Fassungen unter dem Namen „Andika“.
- Der OFL-Aufsatz „Webfonts and Reserved Font Names“ (openfontlicense.org) lässt gleichwertige Teilmengen unter dem Namen zu, aber nur, wenn die Angaben zum Namensschutz erhalten bleiben. Genau das fehlt bei Fontsource.
- Jeder, der Andika so ausliefert, hat damit ein Randproblem. Google Fonts liefert dieselben Dateien aus und verteilt `OFL.txt` mit RFN-Satz. Die Hoffnung, dass SIL das nicht stört, ist keine Prüfung; ich habe keine schriftliche Erlaubnis gefunden.

**Empfehlung, abgestuft:**
1. Mindestens: in `public/licenses/` die Original-OFL von SIL oder Google Fonts ablegen (mit der Zeile „Reserved Font Names "Andika" and "SIL"“ und dem Urheberhinweis), nicht die Fontsource-Fassung. Mit Dateinamen, Quelle und Fundstelle in der Lizenzseite benennen.
2. Der Nutzer entscheidet das Restrisiko. Ehrliche Aussage: Fontsource-Teilmengen sind formal veränderte Fassungen unter dem Namen „Andika“.
3. Sauber: die unveränderte Schrift von SIL nehmen. SIL liefert eigene WOFF/WOFF2-Dateien und schreibt im FONTLOG „Web fonts are provided in both WOFF and WOFF2 formats“; die Dateien dürfen den Namen behalten, weil sie nicht verändert sind (FAQ 2.2.1). Ich konnte die Release-Dateien nicht herunterladen (GitHub-Zugriff gesperrt, Größe unbekannt). Eine volle Datei ohne Teilmengen wäre vermutlich deutlich größer als die Fontsource-Dateien.
4. Alternative: eigener Zuschnitt (Frage 2) und die Schrift im Namen ändern, zum Beispiel „WunderKompass Text“. Das darf weder „Andika“ noch „SIL“ im Namen enthalten (Name-ID 1, 4, 6) und muss den Urheberhinweis behalten.

**Wichtig, Version:** Fontsource hat Andika **6.101** (aus Google Fonts). Upstream ist seit Juni 2025 **7.000**, mit „significant changes to family structure and glyph metrics“ und neuen Zwischenstärken (laut FONTLOG). Eine spätere Umstellung auf 7.x würde die `size-adjust`-Werte verschieben (Frage 5).

**Bricolage:** Kein Problem. Die Datei bei Google Fonts (`ofl/bricolagegrotesque/OFL.txt`) hat keinen RFN-Satz: „Copyright 2022 The Bricolage Grotesque Project Authors (https://github.com/ateliertriay/bricolage)“. Die Fontsource-Lizenz ist inhaltsgleich.

**Fund bei Bricolage:** Die Datei enthält das Zeichen Ṭ (U+1E6C) nicht, der Name „Rabīndranāth Ṭhākur“ steht in `app/world-catalog.json`. Andika hat es. Gemessen in allen drei Browsern: sonst fällt kein gebrauchtes Zeichen in die Ersatzschrift. **Empfehlung:** die Schriftliste der Überschriften als `Bricolage…, Andika, …` schreiben, dann kommt Ṭ aus Andika statt aus der Systemschrift.

## 4. `unicode-range` in Firefox und WebKit

**Ergebnis:** In Chromium, Firefox und WebKit (alle drei mit dem installierten Playwright des Projekts) ist es identisch und richtig. Gemessen mit meinen eigenen `@font-face`-Regeln und den Dateien aus den Paketen.
- Seite nur mit deutschem Text (Eisbär, Möwe, Straße): geladen werden nur `andika-latin-400`, `andika-latin-700` und `bricolage…latin-wght`. Keine `latin-ext`-Datei.
- Seite mit „Białowieża, Hōryū-ji, Ṭabarī, Mākaha, Mărășești“: zusätzlich `andika-latin-ext-400`, `andika-latin-ext-700` und `bricolage…latin-ext-wght`.
- Die Zeichenprüfung (`document.fonts.load` pro Zeichen, dann Breite mit zwei verschiedenen Ersatzschriften vergleichen): ā ă ī ł ń ō ū ż ș Ṭ Ā Ł Ż werden in Andika 400 und 700 aus Andika gesetzt, nichts fällt in die Ersatzschrift. Bei Bricolage fällt nur Ṭ heraus.

**Grenzen:** Mit dem Test sehe ich nicht, ob Zeichen innerhalb eines Wortes sauber zusammenpassen (Abstände, Höhe). Gemessen sind nur Dateien, Bereiche und Fallback. Das Gesamtbild im Wort hat niemand angesehen. Diese Messung ist noch kein Beleg für Offline: Dazu fehlt `offline-cold` mit den neuen Schriften.

## 5. `size-adjust` und Ersatzschrift

**Ergebnis:** In den Fontsource-Paketen stehen keine solchen Werte (kein `size-adjust`, `ascent-override` in `metadata.json`). Fertige Werte liefert `@capsizecss/metrics` (MIT-Lizenz, Version 4.5.0; die Sammlung `entireMetricsCollection` enthält `andika` und `bricolageGrotesque`). `fontaine` baut auf denselben Daten auf. Im Projekt steht nichts davon (Suche nach `size-adjust|ascent-override|fontaine|capsize` in `app`, `build`, `scripts`, `package.json`: keine Treffer).

**Meine Rechnung** nach Capsize-Formel (Breitenmittel aus Buchstabenhäufigkeit, Ersatzschrift Arial, Daten aus `@capsizecss/metrics`):
- Andika 400: `size-adjust` 104,93 %, `ascent-override` 116,34 %, `descent-override` 37,23 %, `line-gap-override` 0 %.
- Andika 700 (gegen Arial 700): 102,34 %, 119,28 %, 38,17 %, 0 %.
- Bricolage 700 bis 800 (gegen Arial 700): 101,88 %, 91,28 %, 26,50 %, 0 %.
- Das Bricolage-Mittel stammt aus der Datei bei 400/700/800. Die Einzelwerte (400: 470 und 800: 495 auf 1000 Einheiten) unterscheiden sich; bei Überschriften mit 740 bis 780 passen die 700-Werte.

**Empfehlung (kostenlos, ohne neues Paket):**
- Die vier bis sechs Werte als Zahlen in `kern.css` schreiben, je ein `@font-face` „Andika Fallback“ und „Bricolage Fallback“ mit `src: local('Arial')`, `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override:0%`. Die Fallback-Familien kommen in der Schriftliste vor `system-ui, sans-serif`.
- `@capsizecss/metrics` nur zum Nachrechnen aus dem Scratchpad nehmen, nicht als Abhängigkeit. Die Werte ändern sich nur, wenn die Schrift wechselt (siehe Hinweis Andika 7.x).
- Auf Android gibt es kein Arial, dort greift `local('Arial')` womöglich nicht. Dort bleibt ein Rest-Verrutschen. Gemessen habe ich das nicht.
- Zusätzlich `<link rel="preload">` für `andika-latin-400` ist möglich, dann ist die Textschrift meist schon da. Messen mit der Suite `performance` (`homeCls ≤ 0.1`, LCP), vorher und nachher. Bei Vite-Hashnamen braucht das Einbinden über `import url from '...?url'` oder ein Plugin; ob das lohnt, zeigt erst die Messung.

## Nicht geprüft
- Wirkung der Ersatzschrift auf `homeCls`: nicht gemessen, weil ich keinen Build starten darf.
- Android ohne Arial und echte Safari-Geräte (nur Playwright-WebKit).
- Sieht „Białowieża“ im Wort schön aus: nur Dateien und Zeichen geprüft, nicht das Gesamtbild.
- Download der SIL-Original-WOFF2 (GitHub gesperrt), also Größe und Namenseinträge der unveränderten Fassung offen.
- Statische Bricolage-Dateien: Ich weiß nicht, bei welcher optischen Größe sie festgelegt sind; nicht gemessen.
- Ob SIL ein Fontsource-Subset unter dem Namen „Andika“ gutheißt: Das ist eine Rechtsfrage und nicht verbindlich zu beantworten; ich habe keine Erlaubnis gefunden.
- Ob der Brotli-Unterschied (Ausliefern durch Vercel) etwas ändert: woff2 ist schon komprimiert, nicht gemessen.

## Ideen
- Budget in zwei Zahlen (`fontBytesStart`, `fontBytes`) statt „150 KB“.
- Die Stilprobe C schreibt `hyphens: manual`, der Entwurf lässt das zu Recht weg. Kein Nachtrag nötig.
- Nach Schritt 2 eine Prüfung ergänzen: Die Schriftliste der Überschriften enthält Andika als zweite Wahl (wegen Ṭ).
- Wer später auf Andika 7.x umstellt, braucht neue Werte und neue Dateien; das gehört ins BACKLOG, nicht in Schritt 2.

## Für meine Anleitung
- Ich sollte bei Schriftpaketen immer zwei Dinge prüfen: Hat die Lizenz im Paket den Namensschutz (RFN) des Originals? Und enthalten die Teilmengen-CSS-Dateien die `unicode-range`?
- Bei der Größe immer „beim Start“ und „alle Dateien“ trennen, wenn Teilmengen nachgeladen werden.
- Bei variablen Schriften die Achsen im `fvar` auslesen: `wght`-Dateien können auf eine feste optische Größe zugeschnitten sein, dann stimmt das Aussehen nicht mit der Vorlage überein.
- Werkzeuge und Pakete für die Messung nur in der Wegwerf-Kopie (`pip` in einer venv, `npm pack`), und das als Arbeitsweise im Bericht nennen.
