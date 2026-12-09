# Code-Prüfung PR #152 „Nachführung zu PR #151: Beleg-Wächter hält PR-Titel mit Zustand an“

Bericht des `code-pruefer` (opus/high), ungekürzt. Geprüft wurde der Code auf `e66e7a7`, nach den Korrekturen der Schlussprüfung (K1 bis K3). Seine Proben lagen im Scratchpad und gehen mit dem Chat verloren; die Ergebnisse stehen unten. Was daraus wurde, steht am Ende.

**Ergebnis:** PR #152 kann gemergt werden. Nichts blockiert, und nichts muss vor dem Merge behoben werden. Es gibt drei kleine Befunde und zwei Stilpunkte.

Kopf-SHA am Anfang war `e66e7a7`, am Ende `1d1e914`. Den Code habe ich auf `e66e7a7` geprüft. `1d1e914` ändert nur Unterlagen, Anleitungen und eine Kommentarzeile in `tests/haken/umfeld.mjs`, keinen Code. `git diff --check origin/test-live...1d1e914` ist sauber.

## Befunde

### Blockierend
keine

### Vor dem Merge beheben
keine

### Klein

**K-a: Zwei Formen aus dem Kopfkommentar haben keinen Testfall.**
Ort: `.claude/hooks/beleg-waechter.mjs:85` (`TITEL_ZUSTAND`) und `tests/haken.test.mjs`, Block `mitTitel`.
- Ich habe in meiner Kopie zwei Teile des Musters gestrichen:
  - Mutation `\[?(?:WIP|Draft)\b` → `\[?(?:WIP)\b`: `haken.test.mjs` bleibt ganz grün (exit 0).
  - Mutation `|WIP|Draft)\)\s*$` → `|WIP)\)\s*$`: ebenfalls grün.
- Der Grund: „[Draft] Hülle 3a“ trifft schon den Zweig mit eckigen Klammern. „Draft“ ohne Klammer am Anfang und „(Draft)“ am Ende prüft kein Fall. Der Kopfkommentar verspricht aber beide Formen.
- Vorschlag: In die Halte-Liste „Draft: Hülle 3a“ (Teil `Draft`) und „Hülle 3a (Draft)“ (Teil `(Draft)`) aufnehmen. Zur Gegenprobe zählen die beiden Mutationen oben, je mit eigener Kennung.

**K-b: Die Zusätze in der Klammer werden je nach Wort verschieden behandelt.**
Ort: `.claude/hooks/beleg-waechter.mjs:85`.
- Gemessen gegen die echte Konstante (Probe titel.mjs, Fälle in faelle.txt, beide im Scratchpad):
  - „Hülle 3a (Entwurf, CI läuft)“ hält an.
  - „Hülle 3a (Draft, CI läuft)“ und „Hülle 3a (WIP, CI läuft)“ bleiben frei.
  - „Entwurf: Hülle 3a“ hält an, „Zwischenstand: Hülle 3a“ bleibt frei.
  - „Hülle 3a (Entwurf – CI läuft)“ und „(Entwurf; CI läuft)“ bleiben frei, ebenso „Hülle 3a [Entwurf]“ und „Hülle 3a [WIP]“ am Ende.
- Im Alltag wahrscheinlich ist vor allem die Form mit Komma. Sie kommt aus der Commit-Regel „(Zwischenstand, Tests rot)“ und aus dem echten Fall mit „(Entwurf)“.
- Vorschlag:
  - In der Klammer am Ende `(?:Entwurf|WIP|Draft)(?:,[^)]*)?` statt nur bei „Entwurf“.
  - Am Anfang `Zwischenstand\s*:` neben `Entwurf\s*:`.
- Die beiden Formen mit Strich oder Semikolon und die eckigen Klammern am Ende halte ich für selten. Ein Fall für sie lohnt sich nicht.

**K-c: Fehlalarme bei plausiblen Titeln, die einen Bindestrich oder einen Entwurf als Inhalt haben.**
Ort: `.claude/hooks/beleg-waechter.mjs:85`.
- Diese Titel halten an, obwohl der Zustand dort Inhalt ist:
  - „Draft-PRs gleich nach dem ersten Commit öffnen“ → „Draft“
  - „WIP-Grenze für Helfer“ → „WIP“
  - Ursache für beide: `\b` greift vor `-`.
  - „Entwurf: Lernreisen 2.0 für die Hülle“, ein naheliegender Titel für einen reinen Entwurfs-PR nach Arbeitsablauf Schritt 1.
  - „Stilproben (Entwurf, Variante C)“
- Unter den 151 bisherigen Titeln steht keine dieser Formen. Ein Fehlalarm kostet nur ein Umbenennen.
- Den Befehl aus dem Stopp-Text (`gh api -X PATCH …/pulls/7 -F title=@<datei>`) habe ich gegen Beleg-, Text- und Push-Wächter geprobt: alle exit 0. Ein neuer CI-Lauf folgt nicht, denn `quality.yml` reagiert nicht auf `edited`.
- Vorschlag:
  - `WIP` und `Draft` am Anfang nur vor Leerzeichen, Doppelpunkt, `]` oder dem Ende zählen lassen: `(?=[\s:\]]|$)` statt `\b`.
  - „Entwurf:“ so lassen, wie es ist; die Schlussprüfung wollte diese Form als K1.
  - Mindestens „Draft-PRs …“ als freien Fall aufnehmen, damit die Grenze festgehalten ist.

### Stil

**S-a: Der Kommentar über `titelPruefen` ist seit K1 überholt.**
Ort: `.claude/hooks/beleg-waechter.mjs:311`.
- Dort steht: „Nur eine Klammer am Ende zählt: „Entwurf „Kniffliger spielen““ (#106) und „Bauplan-Entwurf“ sind Inhalte“.
- In `9521fa9` stimmte das für „Entwurf“. Seit `e66e7a7` zählen am Anfang auch „[Entwurf]“ und „Entwurf:“.
- Vorschlag: „Bei ‚Entwurf‘ zählen nur die Klammer am Ende, ‚[Entwurf]‘ und ‚Entwurf:‘ am Anfang: …“.
- Kopfkommentar (Zeilen 34 bis 42) und Kommentar über der Konstante (Zeilen 82 bis 84) stimmen mit dem Code überein. Zwei Kleinigkeiten:
  - Am Anfang zählen auch „[WIP]“ und „[Draft]“; das ist unter „WIP“ und „Draft“ ungefähr mit gemeint.
  - „(Zwischenstand …)“ trifft auch „(Zwischenstandsbericht)“, praktisch egal.
- Die Namen B1 und B2 im Kopfkommentar passen zu `docs/entwurf/2026-12-09-pr152-schlusspruefung.md`.

**S-b: Der Stopp-Text passt bei `#NNN` nicht ganz, und die Konstante ist sehr lang.**
- Bei einem Fund `#NNN` sagt der Stopp-Text (Zeile 318) „Den Zustand zeigt GitHub selbst“. `#NNN` ist aber ein Platzhalter, kein Zustand. Ein Halbsatz je Fundart wäre klarer.
- Die Zeile mit `TITEL_ZUSTAND` hat rund 170 Zeichen. Teile mit Namen (Klammer am Ende, Anfang, Platzhalter) wären lesbarer. Das ist reiner Stil.

## Geprüft und in Ordnung

- **Diff gelesen**, dazu `prLesen`, `platzhalterPruefen`, `zielPruefen` und `fundPruefen`:
  - Der Titel wird in beiden Zweigen nach `zielPruefen` und vor `pruefeLaeufe` geprüft, ohne eigenen Aufruf.
  - Fehlt der Titel, gilt er als leer und ist frei. Das betrifft nur die Testumfelder; GitHub nennt den Titel immer.
  - `fund[0].trim()` mit Leerzeichen am Ende ist durch einen Fall abgedeckt.
- **Alle 151 bisherigen Titel** (prs.tsv der Schlussprüfung) habe ich gegen die Schlüsselwörter durchgesehen. Nur #151 trägt einen Zustand. Der eigene Titel von #152 bleibt frei, auch wenn er „#151“ und „Zustand“ enthält.
- **Gegenproben `pr151-titel-*`:**
  - Jeder `alt`-Text steht genau einmal in `.claude/hooks/beleg-waechter.mjs`.
  - Alle 9 sind in meiner Kopie rot geworden, und zwar nur am gedachten Test „Beleg-Wächter: Merge und Auto-Merge nur bei grünen Läufen …“.
  - Ich habe es zweimal laufen lassen, mit eigenem Skript, ganzer `tests/haken.test.mjs`, `NODE_TEST_CONTEXT` gelöscht, TAP-Ausgabe gelesen. `scripts/gegenprobe.mjs` habe ich nicht gestartet.
  - Die Kennungsliste wächst um 9 und enthält genau diese 9.
- **Drei weitere eigene Mutationen** wurden rot: Leerzeichen am Ende (`\)\s*$` → `\)$`), Zusatz nach „Zwischenstand“, „WIP“ in der Klammer am Ende. Die beiden grünen Mutationen stehen unter K-a.
- **Ganzer Unit-Satz in einer Kopie von `e66e7a7`:**
  - Aufbau: `git archive` mit echtem `public/`, `git init` und `git add -A`, `node_modules` verlinkt und nicht in Git.
  - Befehl: `node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"`.
  - Ergebnis: 785 von 785 grün, Exit 0, 45 s. Protokoll im Scratchpad (unit.log).
- **Unterlagen gegen Code:** `/pr` Schritt 1, die Haken-Tabelle in `CLAUDE.md` und `docs/haken-proben.md` passen zum Verhalten.

## Nicht geprüft

- `scripts/haken-vergleich.mjs`: Den hat schon die Schlussprüfung laufen lassen, ich habe ihn nicht wiederholt.
- Deinen laufenden `scripts/gegenprobe.mjs haken --kennung pr151`: Er lief bei dir, sein Ergebnis habe ich nicht gesehen.
- Echte Aufrufe an GitHub (Merge, PATCH) habe ich nicht gemacht; die Haken habe ich nur über die Standardeingabe geprobt.
- Lint und Typecheck habe ich nicht selbst laufen lassen.

## Ideen

1. **Den Titel schon beim Anlegen und Umbenennen prüfen.** Der Text-Wächter liest `title` bei POST und PATCH an `pulls` ohnehin, auf Modell- und Suitennamen. Mit derselben Konstante (exportiert aus einer gemeinsamen Datei, nicht kopiert) würde ein Zustand schon dort gemeldet, nicht erst beim Merge. Das ist dieselbe Fehlerart wie in #151, nur früher abgefangen.
2. **Die Liste der Titel als Fixture mit Test ablegen.** Die 151 echten Titel aus `prs.tsv` als `tests/fixtures/pr-titel.json` (Nummer und Titel, ohne Personenangaben), dazu ein Test: Nur #151 darf anhalten. Dann zeigt jede spätere Erweiterung des Musters sofort, welche echten Titel sie fälschlich trifft. Eben das habe ich hier von Hand nachgefahren.

## Für meine Anleitung

1. Bei Haken mit einem Muster zusätzlich verlangen: jeden Zweig der Alternation einzeln streichen und zählen, ob ein Test rot wird. Die vorhandenen Gegenproben deckten nicht alle Zweige ab; „Draft“ war zweimal verdeckt, weil ein anderer Zweig denselben Fall trifft (K-a).
2. Vermerken, dass Gegenproben schon über eigenes Ersetzen des `alt`-Texts in der Kopie und eine ganze `tests/haken.test.mjs` mit TAP-Reporter belegbar sind (rund 35 s je Mutation). Das hilft, wenn der Auftraggeber `scripts/gegenprobe.mjs` gleichzeitig laufen lässt.

## Was daraus wurde

Entschieden von Claude am 09.12.2026, alles im selben PR.

- **K-a:** behoben. Halte-Titel „Draft: Hülle 3a“, „Hülle 3a (Draft)“ und „WIP“ (Ende des Titels); Gegenproben `pr151-titel-draft-anfang` und `pr151-titel-draft-ende`.
- **K-b:** nicht umgesetzt. Die Formen, die das Projekt wirklich nutzt, halten an: „(Entwurf)“ aus dem echten Fall und „(Zwischenstand, Tests rot)“ aus der Commit-Regel. „(WIP, …)“, „(Draft, …)“ und „Zwischenstand:“ am Anfang kommen in 151 Titeln nie vor; neue Fälle nur nach einem Vorfall oder für Alltagsformen (`CLAUDE.md`, Haken).
- **K-c:** behoben für „Draft-…“ und „WIP-…“: Nach „WIP“ und „Draft“ am Anfang zählt nur Leerzeichen, „:“, „]“ oder das Ende. Freie Titel „Draft-PRs gleich nach dem ersten Commit öffnen“ und „WIP-Grenze für Helfer“, Gegenprobe `pr151-titel-bindestrich`. „Entwurf:“ und „(Entwurf, …)“ bleiben Zustände, wie die Schlussprüfung (K1) es wollte; ein Fehlalarm dort kostet ein Umbenennen.
- **S-a:** behoben. Der Kommentar über `titelPruefen` nennt die drei Formen mit „Entwurf“.
- **S-b:** Stopp-Text behoben: Bei `#NNN` sagt er „Der Platzhalter gehört durch die echte PR-Nummer ersetzt“, der Test prüft beide Fassungen. Die Konstante bleibt eine Zeile: Die Gegenproben setzen an ihrem Wortlaut an, und der Kommentar darüber zerlegt sie in Worten.
- **Idee 1:** nicht übernommen. Der Beleg-Wächter hält den Titel vor dem Merge an, dort, wo er Schaden anrichtet; früher gemeldet spart nur ein Umbenennen, kostet aber eine gemeinsame Datei für zwei Haken und neue Fälle im Text-Wächter.
- **Idee 2:** nicht übernommen. Das Muster ändert sich selten, und die freien Titel im Test enthalten die echten Grenzfälle (#106, „Bauplan-Entwurf“); bei der nächsten Änderung am Muster prüft der Prüfer wieder alle Titel über alle Seiten der API (Anleitung des `technik-pruefer`).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/code-pruefer.md`: „Streich jeden Zweig einer Alternation einzeln“, „Text in der Kopie selbst ersetzen und die ganze Testdatei laufen lassen“.
