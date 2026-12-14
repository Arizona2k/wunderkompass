# Vierte Code-Runde zu PR #150, Kopf 1198b269 (09.12.2026)

Helfer: `code-pruefer` (opus/high); 09.12.2026, rund 09:50 bis 09:54 Uhr deutscher Zeit. Auftrag: nur `git diff 2daec8f0 1198b269 -- tests/` (Korrekturen aus der dritten Runde und N2 der [Schluss-Nachprüfung](2026-12-09-css-pruefung-schluss-nachpruefung.md)). Vorher: [dritte Runde](2026-12-09-css-pruefung-code-nachpruefung-2.md). Bericht ungekürzt; Proben lagen im Scratchpad (gehen mit dem Chat verloren, die Ergebnisse stehen hier).

**Ergebnis:** PR #150 ist auf 1198b269 bereit. Alle neuen Zusicherungen prüfen, was ihr Kommentar sagt. Mit der passenden Mutation wird jede an ihrer eigenen Zeile rot, ohne sie ist sie grün. Es gibt nur einen kleinen, freiwilligen Befund.

Der Kopf war 1198b269 am Anfang, nach den Testläufen und am Ende. `git status` im Hauptordner blieb vorher und nachher sauber.

## Befunde

**Klein (freiwillig):** `tests/css-reihenfolge.test.mjs:190` prüft den Fall „Element nur auf einer Seite“ nur mit dem Element auf der Seite A (`button.a` gegen `div .b`).
- Eine Mutation, die nur die Seite B ausschließt, bleibt grün: In `scripts/css-reihenfolge.mjs:409` vor `!(a.schluss.element …` den Ausdruck `!b.schluss.element && ` einsetzen. Die ganze Testdatei bleibt dann grün.
- Die naheliegende echte Fehlform wird erkannt: `!(a.schluss.element || b.schluss.element)` macht Zeile 190 rot.
- Auf dem echten CSS ändern beide einseitigen Mutationen 0 Paare mit dem Filter `klassenGruppen` und je 2 von 158 326 ohne Filter. Gezählt habe ich alle Dateipaare in beiden Richtungen.
- Vorschlag: die Gegenrichtung als Zusicherung daneben setzen, `gleichstaende(regeln('div .a{color:red}','a.css'), regeln('button.b{color:blue}','b.css')).length === 1`.

## Geprüft und in Ordnung

**1. Jede neue Zusicherung, mit Mutation in einer eigenen Kopie (`git archive 1198b269`, in der Kopie `git init` und `git add -A`):**
- **`css-paar-element-nur-eine-seite`:** Der `alt`-Text kommt in `scripts/css-reihenfolge.mjs` genau einmal vor (Zeile 409). Die Mutation macht nur Zeile 190 rot.
- **`css-paar-nur-vorfahren-zusammen`:** Der `alt`-Text kommt genau einmal vor (Zeile 409, `zusammen` im Filter `ohneSchluessel`). Die Mutation macht nur Zeile 192 rot.
  - Der ältere Fall `() => false` erkennt diese Mutation nicht: Dort fängt die Prüfung der Vorfahren in Zeile 419 das Paar ab. Die neue Zusicherung schließt also eine echte Lücke.
- **Wanderbericht, dritter Fall (Weg der Fixture):** Ohne `...alt.start, ...neu.start` wird Zeile 208 rot, ebenso ohne `...alt.start` allein. Das ist die Mutation aus meiner dritten Runde, die vorher grün blieb.
- **Vorprüfung „Fall nicht mehr da“:** Ich habe `help-dialog guide-dialog` in `app/earth-explorer.tsx:402` der Kopie zu `help-dialog` gekürzt. Dann wird Zeile 195 rot, mit der neuen, verständlichen Meldung.

**2. Bau des Falls „nur die Vorfahren stehen zusammen“:**
- Fehlt die Bedingung `zusammen` für die Schluss-Klassen, meldet `gleichstaende` ein Paar:
  - `a` gegen `b` ist „nicht zusammen“, darum steht `.y .b` heute nicht in `ohneSchluessel`.
  - Mit der Mutation kommt es hinein. In Zeile 419 sind dann `nurA = [x, a]` und `nurB = [y, b]`, und `zusammen(x, y)` ist wahr. So entsteht ein Paar über `color`.
- Die Abwandlung „Filter über alle Klassen statt über die Schluss-Klassen“ macht ebenfalls Zeile 192 rot.
- Der Filter `[x, y].sort().join() === 'x,y'` ist eindeutig und unabhängig von der Reihenfolge, nachgerechnet:
  - wahr für `(x,y)` und `(y,x)`;
  - falsch für `(a,b)`, `(x,b)`, `(a,y)`, `(x,x)` und `('x,y','')`.
  - Klassennamen enthalten ohnehin kein Komma.
- Auch `zusammen(y, x)` im Filter (vertauschte Reihenfolge) wird erkannt, an Zeile 186.

**3. `tests/fixtures/gegenproben-kennungen.json`:**
- Die Liste ist nach Codepunkten sortiert, enthält keine Doppelten und hat 533 Einträge. Im Diff kommen nur 2 Einträge hinzu (die Liste wächst nur).
- `tests/gegenproben.test.mjs` prüft Vollständigkeit und Sortierung, Zeilen 24 bis 28. Der Test ist grün.

**Läufe im Hauptordner:**
- `node --import ./scripts/test-runtime.mjs --test tests/css-reihenfolge.test.mjs tests/gegenproben.test.mjs`: 24 von 24 grün, Exit 0.
- `node scripts/gegenprobe.mjs css-reihenfolge`: 38 von 38 erkannt, jede beim erwarteten Test, 0 Lücken, Exit 0, rund 21 s.
- `git diff --check 2daec8f0 1198b269 -- tests/` ist sauber.
- Seit 2daec8f0 hat sich an `scripts/` und `app/` nichts geändert.

## Nicht geprüft

- Den ganzen Unit-Satz (`pnpm test`) habe ich nicht laufen lassen; der Auftrag nannte nur zwei Dateien. Meine Anleitung verlangt ihn immer. Da sich seit 2daec8f0 nur Test-Code geändert hat, ist das Risiko gering. Vor dem Merge sollte trotzdem ein voller Unit-Lauf auf 1198b269 vorliegen, etwa aus `pnpm run check`.
- Keine Browser-Läufe (wie im Auftrag).
- Die geänderten Unterlagen habe ich nicht inhaltlich gelesen.

## Ideen

1. Die Arten-Matrix aus der BACKLOG-Idee „Selbstprüfung Klassen am selben Element“ sollte beide Richtungen (A gegen B und B gegen A) abdecken. Dann fiele eine einseitige Mutation wie die im Befund von selbst auf.

## Für meine Anleitung

1. Eine Kopie aus `git archive` braucht `git init -q && git add -A` auch für `tests/css-reihenfolge.test.mjs`, weil `arbeitsordner()` dort `git ls-files` aufruft. Ohne das sind in der unveränderten Kopie 4 Tests rot. Die Anleitung nennt das bisher nur für `tests/hover.test.mjs`. Vorschlag: allgemein „jede Kopie aus `git archive` vor Unit-Läufen mit `git init` und `git add -A`“.

## Was daraus wurde

- **Befund (klein):** behoben: Die Gegenrichtung (`div .a` gegen `button.b`) steht als Zusicherung neben Zeile 190, dazu die Gegenprobe `css-paar-element-nur-andere-seite` mit genau der Mutation aus dem Befund (39 Gegenproben).
- **Nicht geprüft, ganzer Unit-Satz:** Lint und alle Unit-Tests liefen beim Push im Stand jedes Commits (Push-Wächter), auch auf 1198b269 und dem Kopf danach; dazu der Pflicht-Check der CI.
- **Idee 1:** im BACKLOG beim Punkt zu den Klassen am selben Element („in beiden Richtungen“; mit W).
- **Für meine Anleitung 1:** übernommen in `.claude/agents/code-pruefer.md` („Jede `git archive`-Kopie braucht vor Unit-Läufen“).
