# Code-Prüfung Werkzeug-PR D (Haken und Deckel-Tests)

Stand 08.12.2026, PR #145. Helfer `code-pruefer` (opus, high), Kopf ff92e1df (Schritt 3a, Zwischenstand mit rotem Ideen-Test). Der Bericht steht wörtlich darunter, die Entscheidungen am Ende. Die Probe-Dateien im Scratchpad gibt es nach dem Chat nicht mehr.

## Bericht: Code-Prüfung Werkzeug-PR D „Weniger Papier“ (PR #145), Kopf ff92e1df

Die Kopf-SHA war am Anfang und am Ende dieselbe: ff92e1dfb737f303d48036c7695decf8982207f2. Geprüft habe ich in einer eigenen Kopie aus `git archive ff92e1df`, mit echtem `public/` und `git init`/`add`. Die Zahl der Dateien stimmt mit dem Commit überein (1765). Im Hauptordner gibt es nur eine neue, nicht eingecheckte Datei `docs/entwurf/2026-12-08-werkzeug-d-ideen-auswahl.md`; sie hat meine Läufe nicht berührt.

### 1. Ergebnis
**Mit Änderungen.** Die Haken haben sich nachweislich nur im Text geändert, und alle elf d3-Gegenproben werden rot. Es gibt aber zwei Lücken im Deckel der Ideen-Sammlung: fette Absätze werden nicht gezählt (in 3b schon geplant), und `###` hat keinen festen Fall. Dazu wird das Kürzen in 3b einen bestehenden Test rot machen, den der Plan noch nicht nennt. Und eine achte Haken-Meldung verweist noch auf CLAUDE.md.

### 2. Befunde

**Blockierend:** keine. Der rote Ideen-Test ist der angekündigte Zwischenstand.

**Vor dem Merge beheben**

- **V1: Fette Absätze und Folgezeilen gehen am Deckel von 30 vorbei.** Stelle: `tests/unterlagen.test.mjs:224`.
  - Gezählt werden nur Zeilen, die mit `- ` beginnen.
  - Geprobt: Diese Fälle ergeben alle `[]`, also keinen Fund:
    - 30 Ideen und dazu 50 Zeilen der Form `**Neue Idee (Anlass):** Beschreibung.`
    - 40 Ideen als `* Idee`, als `1. Idee`, als `-⇥Idee` oder als `> - Idee`
    - eine Folgezeile ohne Einrückung direkt nach `- x` (für Markdown gehört sie zum Punkt)
  - Das ist kein Trick: Heute stehen 18 solche Absätze in der Sammlung, 9 davon sind Ideen (laut Entwurf zur Ideen-Auswahl).
  - In dessen „Was daraus wurde“ ist „höchstens sechs Zeilen ohne „- ““ für 3b schon geplant. Dabei bitte:
    - `* `, `+ ` und `1. ` am Zeilenanfang als Idee zählen oder verbieten;
    - je einen festen Fall „7 Zeilen ohne „- ““ und „Folgezeile ohne Einrückung“ aufnehmen;
    - eine Gegenprobe ergänzen, die die neue Grenze abschaltet.

- **V2: Das Kürzen macht „Berichte: jeder Vorschlag … „Was daraus wurde““ rot.** Stellen: `tests/unterlagen.test.mjs:422` (`inRepo`) und Test ab Zeile 428.
  - Berichtszeilen der Form „übernommen in `BACKLOG.md` („Stichwort“)“ verlangen, dass das Stichwort in BACKLOG.md steht. Beim Kürzen zieht es in den Verlauf.
  - Geprobt in einer zweiten Kopie: 20 Ideen bleiben, der Rest zieht wörtlich in `docs/archiv/ideen-sammlung-verlauf.md`, die Links sind auf `../../docs/…` umgeschrieben.
    - Ergebnis: 13 Funde in 9 Berichten.
    - Beispiele: „Klick-Wächter im Runner“, „Wackel-Liste in `/weiter`“, „Sperrklinke gegen festgehaltene Anfragen vor `goto`“, „pointerdown“.
    - In 3b werden die 30 Zeilen neu formuliert, also trifft es eher mehr Stichwörter.
  - Vorschlag (wie bei `backlogLinks`): `inRepo('BACKLOG.md')` liefert BACKLOG.md und den Verlauf zusammen. Mit genau dieser Probe-Korrektur waren alle 17 Unterlagen-Tests grün. Dazu ein fester Fall und eine Gegenprobe, die den Verlauf wieder weglässt.
  - Zweite Folge des Kürzens: `a5-backlog-link-kaputt` und `a5-backlog-bericht-fehlt` (`tests/gegenproben/unterlagen.mjs:61-64`) zielen auf Link-Text im BACKLOG.
    - Zieht dieser Text in den Verlauf, passen sie nicht mehr. In meiner Probe hieß das „NICHT ANWENDBAR“.
    - `tests/gegenproben.test.mjs` meldet das von selbst rot. Man muss die Einträge dann nachführen, nicht löschen.

- **V3: Kein fester Fall für `###`, eine Mutation blieb grün.** Ich habe in der zweiten Kopie (grüner Stand) Mutationen eingebaut:
  - `ideenFunde` endet an jeder Überschrift (Zeile 219: `startsWith('## ')` → `startsWith('#')`): beide Ideen-Tests grün. Eine Gruppe `### …` würde die Ideen dahinter vom Zählen ausnehmen.
  - `changelogFunde` teilt auch an `###` (Zeile 255: `/^(?=## )/m` → `/^(?=##)/m`): alle drei CHANGELOG-Tests grün. Teile ab `###` würden dann weggefiltert und nicht gemessen.
  - Vorschlag: je ein fester Fall, nämlich `### Gruppe` mit 31 Ideen darunter (erwartet: Fund) und ein Eintrag mit zwei `###`-Teilen zu je 2000 Bytes (erwartet: Fund). Dazu diese beiden Mutationen als Gegenproben.

- **V4: Eine Haken-Meldung blieb beim alten Wortlaut.** Stelle: `.claude/hooks/beleg-waechter.mjs:142`.
  - Dort steht: „Merge oder Auto-Merge über GraphQL … Bitte die REST-Aufrufe aus CLAUDE.md nehmen.“
  - Die REST-Formen (`-X PUT …/pulls/<n>/merge`, `…/dispatches`) stehen nur noch in `.claude/skills/pr/SKILL.md`; im neuen CLAUDE.md gibt es weder „pulls/“ noch „dispatches“.
  - Vorschlag: „aus dem Kurzbefehl /pr“. Das ist eine Textänderung ohne Verhalten; kein Test erwartet den Wortlaut.
  - Die übrigen Verweise auf CLAUDE.md in den Haken habe ich gegen die neuen Abschnittsnamen geprüft; sie stimmen. Geprüft: „Git“, „Daten“, „Laufend sichern“, „Neuer Chat“, „Übergabe beim Chatwechsel“, „Befehle“, „Feste Regeln“, „GitHub nur über `gh api`“ und das Zitat zum Auto-Merge.

**Später (klein)**

- **S1: Byte-Grenzen sind nicht genau festgehalten.** Stellen: Zeilen 222 und 255.
  - Die Mutation `bytes >= IDEE_BYTES` blieb grün.
  - `CHANGELOG_BYTES = 2000` blieb auch grün; das wäre nur strenger, also kein Schaden.
  - Feste Fälle „genau 700 Bytes → kein Fund, 701 → Fund“ (und dasselbe für 2500) würden das Ende der Grenze festhalten.
- **S2: Die Auflösung der Links hat keinen eigenen festen Fall.** Stelle: Zeile 300.
  - Diese Mutationen blieben grün: `./` im BACKLOG nicht auflösen, `#anker` nicht abschneiden, `%20` nicht dekodieren.
  - Grund: Im BACKLOG gibt es heute keine solchen Links. Der eine Anker-Link wird über den Anker in `new URL` ohnehin richtig gefunden.
  - Vorschlag: eine reine Funktion `linkPfad(datei, ziel)` mit festen Fällen, zum Beispiel:
    - `('BACKLOG.md','./docs/a.md#x')` → `docs/a.md`
    - `('docs/archiv/v.md','../entwurf/a%20b.md')` → `docs/entwurf/a b.md`
  - Dabei auch klären:
    - Ein Link, der aus dem Repository hinausführt (`../…` nach dem Normalisieren), wird heute gegen den Ordner über dem Repository geprüft und sollte selbst ein Fund sein.
    - Ein Link `/docs/…`, auf GitHub ab der obersten Ebene gemeint, würde im Verlauf als `docs/archiv/docs/…` gelesen, also ein Fehlalarm. Heute kommt er nicht vor.
  - Die Umstellung von `zeile` auf `wo` und das entfallene `.replace(/^\.\//…)` schwächen nichts: `posix.normalize` übernimmt `./`, und die Meldung nennt jetzt Datei und Zeile.
- **S3: Der Verlauf zählt jetzt für jeden Bericht als „verlinkt“** (Absicht, gelockert). Ein Bericht, der einen Punkt einer Phase (keine Idee) ins BACKLOG schiebt, wäre auch mit einem Link nur im Verlauf grün. Mehr Schutz gäbe nur eine Regel „nur Ideen-Berichte“. Das würde ich ins BACKLOG legen, nicht jetzt bauen.
- **S4: Randfälle, die laut anhalten, aber eine unklare Meldung geben.** Diese Fälle geben „Abschnitt fehlt“ bzw. „Überschrift fehlt“:
  - `## Ideen-Sammlung (gedeckelt)`, `## Ideen-Sammlung ` mit Leerzeichen am Ende, CRLF;
  - bei CHANGELOG_ALT ebenso CRLF und Leerzeichen am Ende.

  Das ist sicher, aber „fehlt“ führt in die Irre. Besser wäre „fehlt (genau diese Zeile, ohne Zusatz)“.
- **S5: Absichtliche Tricks, die auffallen:** Ein `## ` im Codeblock beendet die Sammlung oder teilt einen Eintrag. Ein zweiter Abschnitt `## Ideen-Sammlung` wird nicht gelesen. Ein neuer CHANGELOG-Eintrag unter CHANGELOG_ALT oder ohne `## ` wird nicht gemessen. Alle geprobt, alle ohne Fund. Vermerk: BACKLOG.
- **S6: Meldung ohne Handlungsanweisung.** Der Byte-Fund der Ideen (Zeile 222) sagt nur „Zeile N: X Bytes, erlaubt sind 700“. Die CHANGELOG-Meldung sagt, was zu tun ist; hier fehlt „kürzen, Einzelheiten in den Bericht“.

### 3. Geprüft und in Ordnung

- **Haken-Vergleich:** `node scripts/haken-vergleich.mjs --neu ff92e1df` lief über 2153 Fälle (alt `origin/test-live`) in 178 s. Ergebnis „Keine Abschwächung.“, Exit 0, und auch kein Fall wurde strenger. Die Diffs von `beleg-waechter.mjs`, `text-waechter.mjs` und `session-start.sh` sind reine Text- und Kommentaränderungen.
- **Ganzer Unit-Satz** in der Kopie (`node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"`): 723 Tests, 722 grün, 1 rot. Rot ist nur der erwartete Test „BACKLOG: Ideen-Sammlung mit höchstens 30 Ideen …“ (149 Ideen und Zeilen über 700 Bytes). `tests/haken.test.mjs`, `tests/haken-proben.test.mjs` und `tests/gegenproben.test.mjs` sind darin grün. Ein Test, der den alten Wortlaut der Meldungen erwartet, existiert nicht (grep über tests/, docs/haken-proben.md, Skills, Agents).
- **Gegenproben:**
  - Der verlangte Lauf `--kennung d3-changelog` auf ff92e1df scheitert wie erwartet am roten Ausgangsstand („unverändert 1: ROT BACKLOG: Ideen-Sammlung …“, Exit 1). Die Läufe mit `d3-ideen-*` scheitern aus demselben Grund, und auf dem echten Stand liefen darum keine der elf.
  - Stattdessen lief der ganze Satz `--kennung d3-` in einer zweiten Kopie, die den gekürzten Stand nachbildet: 20 Ideen bleiben, der Rest zieht wörtlich mit umgeschriebenen Links in den Verlauf, dazu die Probe-Korrektur aus V2. Ergebnis: dreimal unverändert grün, 11 von 11 erkannt, jede vom gedachten Test.
  - Das ist eine Nachbildung, nicht der echte Commit 3b. Auf dem echten gekürzten Stand bitte noch einmal laufen lassen.
  - Die geänderten a5-Einträge (`a5-suite-im-aufruf` jetzt auf `.claude/skills/pruefen/SKILL.md`, `a5-pfad-fehlt`, `a5-kurzbefehl-fehlt`) wurden erkannt. Nur die beiden BACKLOG-Einträge aus V2 waren in der Nachbildung nicht anwendbar.
- **Weitere Randfälle** (Probe-Skript in der Kopie): `### ` beendet die Sammlung im echten Code nicht. Zeilen nur aus Leerzeichen und Leerzeichen am Zeilenende lösen keinen Fund aus. Einrückung mit Tab wird erkannt. CHANGELOG-Einträge mit `###` werden als Ganzes gemessen (4019 Bytes → Fund).
- **Sonstiges:** `git diff --check origin/test-live...ff92e1df` ist sauber. `tests/browser/harness.mjs` hat nur Kommentarzeilen bekommen (Regeln 1 bis 10); `playground.mjs` und `lauf-sperre.mjs` haben nur geänderte Kommentare.

### 4. Nicht geprüft

- Der echte gekürzte Stand (3b) existiert noch nicht. Alles dazu ist eine Nachbildung.
- Browser-Suiten: nicht nötig, der Diff berührt nur Kommentare in `tests/browser/`.
- `pnpm run typecheck` und `pnpm run lint` habe ich nicht laufen lassen (Unit-Satz ja).
- Die Inhalte der Unterlagen (CLAUDE.md, Kurzbefehle) habe ich nur dort gelesen, wo Haken oder Tests darauf zeigen.

### Zu Punkt 4 des Auftrags (fehlende Gegenproben)
1. `###` beendet die Sammlung nicht bzw. teilt keinen CHANGELOG-Eintrag (V3; beide Mutationen geprobt, grün).
2. Zeilen ohne „- “ zählen bzw. sind begrenzt (V1; kommt mit 3b).
3. Der Verlauf zählt für Stichwörter in „Was daraus wurde“ (V2; nach der Korrektur).
4. Optional: die genauen Byte-Grenzen (S1) und die Link-Auflösung (S2).

### Ideen
1. **Eine gemeinsame Hilfe „Abschnitt lesen“ für alle Deckel-Tests.** `ideenFunde`, `changelogFunde`, der Fehlerlisten-Deckel und `abschnitte()` (Zeile 349, kennt Codeblöcke) lesen Markdown je für sich. Drei davon kennen keine Codeblöcke und keine Ebenen. Eine Hilfe auf Grundlage von `abschnitte()` würde V3 und S5 auf einmal abfangen, und neue Deckel erben das.
2. **Ein Test, der jeden Stichwort-Bezug „übernommen in `X`“ gegen Umzüge prüft.** Wenn eine Datei Inhalt in ein Archiv abgibt, wäre eine Zuordnungstabelle „Datei → Archiv“ (BACKLOG.md → Verlauf, Fehlerliste → `docs/archiv/fehler-verlauf-bis-2026-12-07.md`), die `inRepo` liest, ein einziger Ort. Anlass: V2. Beim Kürzen der Fehlerliste (Schritt 1) hätte dieselbe Falle zuschlagen können.

### Für meine Anleitung
1. **Gegenprobe bei absichtlich rotem Ausgangsstand:** Den Folgestand in einer zweiten Kopie nachbilden (Daten kürzen bzw. verschieben) und dort `scripts/gegenprobe.mjs` laufen lassen. Dabei zeigen sich auch Tests, die erst durch den Folgeschritt rot werden (hier V2). Das ist ergiebiger als einzelne Mutationen von Hand.
2. **Bei Unterlagen-PRs, die Inhalte in ein Archiv verschieben:** Prüfen, welche Tests Stichwörter oder Links in der Quelldatei erwarten (`grep -n "übernommen in \`BACKLOG.md\`" docs/entwurf`), und die gegenproben-`alt`-Strings auf den verschobenen Text prüfen.

### Probe-Dateien und Protokolle (Überschrift von Claude ergänzt)

Probe-Dateien (nur im Scratchpad):
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/werkzeug/kuerzen.mjs
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/werkzeug/randfaelle.mjs
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/werkzeug/mutation.sh

Protokolle:
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/vergleich.log
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/unit.log
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/gp-d3.log
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/gp-a5.log
- /tmp/claude-0/s/609873593204/scratchpad/cp-d145/unterlagen2.log
## Was daraus wurde

Entschieden von Claude am 08.12.2026, umgesetzt in Schritt 3b von PR #145.

| Befund oder Vorschlag | Entscheidung |
|---|---|
| V1 (Absätze und Folgezeilen) | Behoben: außer den Ideen höchstens sechs Zeilen ohne „- “; `* `, `+ `, `1. `, `> ` und Folgezeilen ohne Einrückung zählen darunter. Fester Fall mit sieben Zeilen, Gegenproben `d3-ideen-absatz-egal` und `d3-ideen-absatz-im-backlog`. |
| V2 (Stichwörter nach dem Umzug) | Behoben wie vorgeschlagen, allgemeiner (Idee 2): Die Liste `ARCHIVE` in `tests/unterlagen.test.mjs` liest zu `BACKLOG.md` den Verlauf und zur Fehlerliste ihr Archiv mit. Zwei feste Fälle, Gegenprobe `d3-archiv-nicht-gelesen`. `a5-backlog-link-kaputt` und `a5-backlog-bericht-fehlt` zielen jetzt auf Links, die nur noch im BACKLOG stehen; dazu `d3-verlauf-link-kaputt`. |
| V3 (`###`) | Behoben: feste Fälle für eine Gruppe `###` in der Sammlung und einen CHANGELOG-Eintrag mit zwei `###`-Teilen, Gegenproben `d3-ideen-ende-an-jeder-ueberschrift` und `d3-changelog-teilt-an-unterueberschrift`. |
| V4 (Haken-Meldung) | Behoben: „aus dem Kurzbefehl /pr“ in `.claude/hooks/beleg-waechter.mjs`. |
| S1 (genaue Grenzen) | Behoben: feste Fälle 700 und 701 Bytes, 2500 und 2501 Bytes, Gegenprobe `d3-ideen-grenze-verschoben`. |
| S2, S4, S5 | Ins BACKLOG, „Markdown-Lesen der Deckel-Tests vereinheitlichen“: zusammen mit Idee 1 in einem Werkzeug-Schritt, weil eine gemeinsame Hilfe alle drei auf einmal löst. Heute kommt keiner der Fälle vor. |
| S3 (Verlauf zählt als verlinkt) | Bleibt so: gewollt, damit eine Idee beim Umzug ihre Links mitnimmt. Eine Regel „nur Ideen-Berichte“ kostet mehr, als sie schützt. |
| S6 (Meldung ohne Anweisung) | Behoben: „kürzen, Einzelheiten in den Bericht“. |
| Idee 1 | Ins BACKLOG, siehe S2, S4, S5. |
| Idee 2 | Übernommen in `tests/unterlagen.test.mjs`: „Was eine Datei wörtlich in ein Archiv abgibt“. |
| Für meine Anleitung 1 und 2 | Übernommen in `.claude/agents/code-pruefer.md`: „bilde den Folgestand in einer zweiten Kopie nach“ und „Folgeschritt rot macht“. |
