# Zweite Code-Nachprüfung zu PR #150: Korrekturen nach der Schlussprüfung (09.12.2026)

Bericht des `code-pruefer` (opus/high), ungekürzt. Geprüft: `55de01da..2daec8f0`, die Korrekturen nach der [Schlussprüfung](2026-12-09-css-pruefung-schlusspruefung.md) (V1, V2, K1, K2) in `scripts/css-reihenfolge.mjs`, `tests/css-reihenfolge.test.mjs`, Gegenproben; Unterlagen nur auf Zahlen. Vorige Runden: [Code-Prüfung](2026-12-09-css-pruefung-codepruefung.md), [Code-Nachprüfung](2026-12-09-css-pruefung-code-nachpruefung.md). Proben in einer `git archive`-Kopie im Scratchpad (gehen mit dem Chat verloren; ihre Ergebnisse stehen hier).

## Ergebnis

Der Commit ist **bereit**. Ich habe keinen blockierenden Befund. Zwei kleine Lücken in Doku und Tests kannst du nachziehen, sie halten den Merge nicht auf.

Geprüfter Stand: Kopf `2daec8f0` am Anfang und am Ende. Der Hauptordner war sauber. Alle Proben liefen in einer eigenen `git archive`-Kopie.

## Befunde

**Kritisch / wichtig:** keine.

**klein**

1. **Eine Art von Paaren sucht das Werkzeug nicht, und der Kopf nennt sie nicht als Grenze** (`scripts/css-reihenfolge.mjs:409`).
   - `ohneSchluessel` greift nur, wenn **beide** Schluss-Teile Klassen haben. Nicht gesucht wird also der Fall „eine Seite nur Element, die andere nur Klasse ohne Element“.
   - Beispiel: `.k span` gegen `li .a`, beide [0,1,1]. Beide treffen `<li class="k"><span class="a">`. Es gibt keinen gemeinsamen Schlüssel, und `ohneSchluessel` greift nicht.
   - Die Fälle `div.a` gegen `div.b` (Element-Schlüssel) und `.a` gegen `span.b` (neu über `ohneSchluessel`) sind gedeckt.
   - Messung mit einer Variante, die diese Paare zusätzlich sucht:
     - **Mit** Klassenfilter ändert sich nichts: Lernreisen 40, Hilfe 21, `--nachgeladen` 6, Rückblicke 5 und 4.
     - **Ohne** Filter kommt je ein Paar dazu (1988 und 1879): `globals.css:29 «.journey-outline li .active»` gegen `science-diagram.css:8 «….science-explanation-diagram:not(…)>svg»`. Das ist kein echter Konflikt.
   - Es gibt 1519 Regeln mit nur einem Element im Schluss-Teil und 1719 mit nur Klassen.
   - Vorschlag: im Kopf unter „Grenzen“ einen Satz ergänzen. Oder die Variante übernehmen: Auf echtem Code ändert sie kein Ergebnis und kostet kaum Zeit.

2. **Kein Test, wenn eine Datei aus der Fixture ganz aus dem Code verschwindet** (`scripts/css-reihenfolge.mjs:569`).
   - Ersetzt man `dateien` durch `[...cssModule(quelleAlt), ...cssModule(quelleNeu)]`, fehlen `alt.start` und `neu.start`. Die Testdatei bleibt dann grün.
   - Der Code selbst ist richtig. Ungeprüft ist nur der Weg „Datei steht in der Fixture, aber kein Code importiert sie mehr“. Dann muss der Bericht „nur alt geladen“ melden.
   - Weitere Mutationen: Ohne `teile` in `geladen` wird nur nebenbei „Fester Fall W1“ rot (über den Fall `getrennt`). Vertauschte Beschriftung neu/alt macht den neuen Wanderbericht-Test rot.
   - Vorschlag: im Test „Wanderbericht: neue oder entfallene Datei“ einen dritten Fall über den Fixture-Weg (`ordnung(q, ['k.css','g.css'], 'main.tsx')`), in dem `k.css` in keinem `main.tsx` mehr steht.

3. **Der echte Fall im neuen Test bricht ohne Erklärung ab** (`tests/css-reihenfolge.test.mjs:191`).
   - Fällt `help-dialog guide-dialog` in `app/earth-explorer.tsx:402` weg, zeigt die Meldung nur die Paarliste. Die anderen echten Fälle sagen in dem Fall „Fall nicht mehr da … einen anderen nehmen“.
   - Vorschlag: vorher prüfen, ob die Klassenkombination noch da ist, mit derselben Art Meldung.

4. **BACKLOG-Satz zur Zahl 114 ist unscharf** (`BACKLOG.md`, „Lücken der Paarsuche“). Dort steht „die frühere Zahl 114 galt vor der Schlussprüfung“. Laut Schlussprüfung K3 stammt 114 von `c943ddc7`. Auf `55de01da` messe ich ohne Filter 138, wie die Schlussprüfung. Vorschlag: „114 auf c943ddc7, vor V1 zuletzt 138“.

## Geprüft und in Ordnung

**1. `ohneSchluessel`**
- Die Bedingung `!(a.schluss.element && b.schluss.element)` ist richtig:
  - zwei gleiche Elemente laufen über den Element-Schlüssel,
  - zwei verschiedene Elemente können nicht dasselbe Element treffen,
  - `*` zählt als „kein Element“.
- Keine Doppelzählung: `gesehen` gilt je `a`, und die Bedingung ist in a und b symmetrisch. Darum liefern `gleichstaende(A,B)` und `(B,A)` dieselben Paare.
- `x !== y` weglassen ändert nichts (Mutation grün, die Paare kommen ohnehin über `index`).
- Lässt man die Element-Bedingung weg, ändert sich auf echtem Code keine Zahl (40/21/6/5/4). Der Schutz liegt allein im festen Fall, und die Gegenprobe dort wird rot.
- Laufzeit:
  - Lernreisen-Fall 331 ms auf 470 ms, `--nachgeladen` 117 ms auf 137 ms.
  - Testdatei dreimal: 1,28 s, 1,30 s, 1,47 s, Testrunner meldet 1,22 s.
  - Die teuersten Tests sind die beiden echten Fälle mit je rund 0,4 s.

**2. `partner`-Map:** Sie ist mathematisch gleichwertig zur alten Prüfung, auch bei x === y: wahr, wenn x in irgendeiner Gruppe steht. Gemessen über alle 700 569 Klassenpaare aus dem CSS (plus `nie-da`) gegen die alte Funktion: 0 Abweichungen.

**3. V2, die neue Zeile im Wanderbericht**
- Auf dem Weg „derselbe Code plus Fixture“ (Unit-Test, Skript ohne `--alt`) kann sie nur erscheinen, wenn eine Datei der Fixture heute auf keinem Weg mehr lädt. Dann stimmt die Meldung.
- Grund: `geladenAlt` umfasst die Fixture, alle Teile und die Schein-Teile, also alles aus `geladenNeu`.
- Eine Datei, die `cssModule()` kennt, die aber kein Ladeweg erreicht, steht in keinem der beiden Sätze. Sie gibt keine Zeile, und ihre Paare überspringt schon `beziehung === null`. Das ist richtig so.
- Lückenlos: Jedes Paar, das wegen `null` übersprungen wird, enthält eine Datei, die genau ein Stand lädt, und die steht dann in der Zeile.
- Deine Messungen decken sich mit meinen: In den Rückblicken, im Lernreisen- und im Hilfe-Fall erscheint keine solche Zeile.

**4. Neue Tests und Gegenproben**
- Alle fünf `alt`-Texte kommen genau einmal vor.
- `gegenprobe3.txt`: 36 von 36 erkannt, jede beim erwarteten Test (ELEMENT, ELEMENT, GLEICH, GLEICH, WANDER). Gesamt 0 von 113 Lücken, `EXIT 0`.
- NOT und `or`: Ohne `/i` bzw. ohne `or` fällt das Paar weg, nachgerechnet.

**5. Zahlen gegen die Werkzeug-Ausgabe** (gemessen auf 2daec8f0, in Klammern 55de01da)

| Messung | 2daec8f0 | 55de01da |
|---|---|---|
| Lernreisen fest | 40 Paare in 3 Dateipaaren | 31 in 2 |
| Hilfe fest | 21 | 14 |
| `--nachgeladen` | 6 | 2 |
| Rückblicke | 5 und 4 | 5 und 4 |
| ohne Filter, Rückblick 4356 | 1987 | 138 |
| ohne Filter, `--nachgeladen` | 6436 | 703 |

- 19 Tests, 36 Gegenproben, 3477 Regeln: alles stimmt.
- Die 7 neuen Hilfe-Paare sind genau die beschriebenen (`max-height`, `width`, `padding` von `.help-dialog` und `.parent-guide` gegen `.guide-dialog`).
- CHANGELOG-Messwerte: 7 + 16 + 2 + 8 = 33. Die 16 sind B1–B4 und S1–S4 aus der Code-Prüfung sowie W1, W2 und K1–K6 aus der Nachprüfung. Die 8 der Schlussprüfung sind V1–V4 und K1–K4.

**Einordnung der 4 neuen nachgeladenen Paare (Bericht, Abschnitt 5): stimmt am Code**
- `mechanics-force-choices` steht mit `visual-choice` zusammen (`app/book-mechanics-figure.tsx:16`). Die Buchfigur kommt nur über `book-mechanics-study` und nie in `people-evidence`.
- `rate-mal-naechste-karte` steht nur in `app/kern/karte/wissenskarte.tsx:151`. `.guided-path` (`app/learning-journeys.tsx:88`) enthält nur die Einleitung, einen Knopf und die Liste der Reisen.
- `knowledge-link book-topic-link` steht nur in `app/book-study.tsx:27-28`. `nature-study-body`, `animal-inquiry` und `mehr-erfahren` binden `book-study` nicht ein.

**Ganzer Unit-Satz** in der Kopie auf 2daec8f0: 754 von 754 grün, `EXIT 0`, 67,6 s.

## Nicht geprüft

- Kein Build, kein Browser, kein `pnpm run check` (wie gewünscht).
- Die übrigen 8 neuen Lernreisen-Paare (etwa `.game-room .game-room-header` gegen `.journey-reader .reader-toolbar`; beide Klassen stehen zusammen in `app/game-shell.tsx:13`) habe ich nicht einzeln eingeordnet. Sie gelten nur für den gedachten Fall „Lernreisen fest“.
- Die Unterlagenänderungen außer den Zahlen (Fehlerliste, Anleitung des `schluss-pruefer`, STATUS, Bauplan Hülle) habe ich nicht inhaltlich gelesen.
- Der Text-Wächter war nicht Gegenstand dieser Prüfung.

## Ideen

1. **Partnersuche statt Filtern über alle Regeln:**
   - Was es bringt: `ohneSchluessel` würde billiger und gleichwertig. Die beiden echten Fälle sind heute die teuersten Tests (je rund 0,4 s, etwa ein Drittel mehr als vorher).
   - Wie: `klassenGruppen()` gibt zusätzlich `partner(x)` heraus. Für jede Schluss-Klasse von `a` holt man die Regeln über `index.get('.' + y)` für jeden Partner `y`, statt `mitKlasse` ganz zu filtern.
   - Nebeneffekt: Diese Suche würde die Lücke aus Befund 1 sichtbar machen, statt sie still zu lassen.
2. **Selbstprüfung „Schlüsselart“ in den Test:** Je Paar von Schluss-Teil-Arten (nur Element / nur Klasse / beides / keins) zählt ein Test, ob `gleichstaende` sie überhaupt vergleichen kann. Die Arten-Matrix hätte V1 und auch Befund 1 ohne Einzelfall gezeigt. Das passt zur BACKLOG-Idee „Klassen am selben Element“.

## Für meine Anleitung

1. `/usr/bin/time -f "%e s" node …` zusammen mit `git … rev-parse` im selben Aufruf hält der Push-Wächter an („Programm steht erst zur Laufzeit fest“). Vorschlag für die Anleitung: Laufzeiten mit `date +%s.%N` vor und nach dem Befehl messen, oder `git` in einen eigenen Aufruf legen.
2. Für Analyse-Werkzeuge mit Filter: Jede Mutation zweimal zählen, mit und ohne Filter (bei `gleichstaende` mit `zusammen = () => true`). Die Lücke aus Befund 1 zeigte sich nur ohne Filter (+1), mit Filter war es 0.

## Was daraus wurde

- **1:** Grenze im [Bericht](2026-12-09-css-pruefung.md) unter „Grenzen“ genannt. Statt eines Satzes im Kopf des Skripts schließt die Partnersuche aus dem Werkzeug-PR W die Lücke (Idee 1; mit W, der dieselbe Stelle ohnehin umbaut).
- **2:** behoben. Dritter Fall im Test „Wanderbericht: neue oder entfallene Datei“ über den Weg der Fixture (`k.css` steht in der Fixture, kein Code importiert sie).
- **3:** behoben. Der echte Fall in „Fester Fall: zwei Klassen am selben Element“ prüft vorher, ob `help-dialog guide-dialog` noch da ist, mit „Fall nicht mehr da …“.
- **4:** behoben im BACKLOG („114 auf c943ddc7, vor V1 zuletzt 138“).
- **Idee 1 und 2:** in `BACKLOG.md` („Selbstprüfung „Klassen am selben Element““, ergänzt um die Arten-Matrix und die Partnersuche; mit W).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/code-pruefer.md` („zählst du jede Mutation mit und ohne Filter“, „Laufzeiten misst du mit `date +%s.%N`“).
