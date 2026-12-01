# Schlussprüfung Fleisch-Paket 1

- **Helfer:** `schluss-pruefer`, Modell fable, Stufe high
- **Datum:** 30.11.2026, fertig gegen 19:27 Uhr deutscher Zeit
- **Auftrag:** letzte Prüfung des fertigen Diffs `origin/test-live...9b366b0` (Branch `claude/loving-euler-7r1t6p`) mit PR-Text-Entwurf und Liste der gelaufenen Prüfungen, vor dem PR-Link
- **Entscheidung:** am Ende unter „Entscheidung“ (Claude, 01.12.2026). Bericht im Wortlaut.

## 1. Ergebnis

Bereit mit kleinen Punkten: Kinder verlieren nichts und die Spiel-Logik stimmt auf allen Wegen, aber vier Sätze in PR-Text und CHANGELOG-Entwurf stimmen nicht, und der neue Lint-Schritt lässt drei Fälle still durch.

Geprüft habe ich `git diff origin/test-live...9b366b0`. Während der Prüfung kam `41e0be9` dazu (siehe „Nicht geprüft“).

## 2. Befunde

### Blockiert den Merge
Keine.

### Vor dem Merge beheben

**V1. Lint-Schritt lässt Umbenennungen, Umlaut-Namen und Merge-Änderungen still durch.**
`.claude/hooks/push-waechter.mjs:158`. Im Wegwerf-Repository geprobt (echte `eslint.config.mjs`, Gegenstelle mit `update-ref`, kein Push):

| Fall | Erwartet | Ergebnis |
|---|---|---|
| `git mv alt.cjs neu.cjs` und unbenutzte Variable dazu (Git meldet `R082`) | 2 | **0** |
| Neue `a.cjs` mit Warnung, im nächsten Commit rein umbenannt nach `b.cjs` | 2 | **0** |
| `docs/entwurf/größe-messen.cjs` mit Warnung | 2 | **0** |
| Warnung nur im Merge-Commit (eigene Seite schon gepusht) | 2 | **0** |
| Symlink `link.mjs` auf eine saubere Datei | 0 | **2** (Fehlalarm) |

- **Ursachen:** `--diff-filter=AM` wirft den Status `R` weg. Git schreibt Umlaut-Namen in Anführungszeichen mit `\303…`, darum passt `LINT_DATEIEN` nicht. `git log` zeigt für Merges keinen Diff. Bei einem Symlink liefert `git show` den Zielpfad als Text.
- **Vorschlag:** `git('log', '-z', '-m', '--no-renames', '--diff-filter=AM', '--name-only', '--format=', ...bereich).split('\0').map(p => p.trim())`. Diese Abfrage lieferte in der Probe bei den vier Durchlass-Fällen die richtigen Namen. Symlinks (Modus 120000 in `git ls-tree`) überspringen. `-m` listet bei einem Merge von `test-live` mehr Dateien; das kostet nur Zeit.
- **Dazu:** Fälle in `tests/haken.test.mjs` (ab Zeile 182) für Umbenennung, Umlaut-Name und Symlink.
- **Unterlage anpassen:** `docs/fehler-nicht-wiederholen.md:53` sagt „alle … Dateien, die die ungepushten Commits ändern“. Das stimmt erst nach der Korrektur.
- Kein Blocker, weil der Pflicht-Check der CI Lint weiter fängt.

**V2. PR-Text Zeile 32 und CHANGELOG-Entwurf: „Je Tier halten alle Listen die Grenzen 33 % und 25 %“ stimmt nicht.**
`je-tier.cjs` auf dem Kopf, alle 48 Tiere:
- Blauwal auf Profi (gespielt): einzige kürzeste in 100 %.
- Entdecker: Panda und Blauwal kürzeste 100 %, Meeresschildkröte und Sepia längste 100 %, Papageitaucher längste 60 %, sieben weitere bei 50 %.
- Richtig ist der Satz nur für die Listen, die dieser PR ändert und die gespielt werden.
- Vorschlag: „Die geänderten, gespielten Listen halten je Tier …“. Dieselbe Stelle im CHANGELOG-Entwurf („je Tier innerhalb der Grenzen 25 % und 33 %“, `docs/entwurf/2026-11-30-fleisch-paket-pr-entwurf.md:92`).
- Das ist die Lehre „Zahl ohne Menge“ aus diesem PR, im PR-Text wiederholt.

**V3. PR-Text Zeile 14 und CHANGELOG-Entwurf: „Auf Profi sind die Fallen der Raubtiere die Beute der anderen Raubtiere“ ist zu stark.**
Gezählt in `app/world-game-tier-fallen.json`: Tiger 4 von 4, Jaguar 3, Gepard 2, Eisbär 2, Löwe 1 (dazu Muscheln, kleine Fische, Insekten). Vorschlag: „… kommen zum Teil aus der Beute der anderen Raubtiere (Tiger alle vier, Löwe eine)“.

**V4. PR-Text Zeile 14: „in den 12 Listen, in denen es stand, steht ein Ersatz“ stimmt für 10.**
Bei Honigbiene Profi und Monarchfalter Entdecker ist „Fleisch“ ersatzlos gestrichen. Die Zahl 12 selbst stimmt (gegen die Basis gezählt).

**V5. Beleg-Lauf im PR-Text ehrlich benennen.**
`.qa-output/browser/zeiten-verlauf.jsonl`:
- CI Chromium: `commit` 9b366b0, `commitAmEnde` „9b366b0+geändert“, gebaut 19:14:16, fertig 19:20:19 deutscher Zeit, 23 Suiten grün.
- CI WebKit: `commit` „9b366b0+geändert“, `commitAmEnde` 41e0be9, beide Suiten grün.
- Grund: der Sicherungs-Commit `41e0be9` (19:20:37) während des Laufs. Er ändert nur `STATUS.md` und zwei Dateien in `docs/entwurf/`, die Übertragsregel greift also.
- Nach dem Buchstaben von Zeile 56 der Fehlerliste belegt aber ein Lauf mit `commitAmEnde` nichts. Der PR-Text sollte beide Commits und den Grund nennen.
- Der laufende Full-Lauf bekommt voraussichtlich `commit` 41e0be9 mit `gebaut` vor diesem Commit. Auch das gehört dazu.

**V6. Kleinigkeiten im PR-Text.**
- Zeile 55 nennt „(Fable)“, einen Modellnamen im PR-Text.
- Zeile 13: Beim Papageitaucher wiederholte die alte Auflösung die Antwort nicht. Sie erklärte den Lebensraum nicht (`docs/entwurf/2026-11-30-tier-pr-spieltest-handy.md:78`). Besser: „nur wiederholten oder nicht zur Frage passten“.

### BACKLOG

**B1. Alias-Weg im echten Browser hat keiner geprüft.**
- Der Spieltester ließ ihn aus (Rolle 3, „nicht basteln“). Keine Browser-Suite hat eine Futter-Runde mit `roundAnswer: 'Fleisch'`.
- `habitat-answer-semantics` und `offline-cold` prüfen den Weg nur für Lebensraum (Walross, „Arktis“). Der Code in `Rounds` (`app/world-games.tsx:62`) ist für beide Spiele derselbe, und der neue Unit-Test deckt die Funktionen. Das Risiko ist klein.
- Vorschlag: `habitat-answer-semantics` um einen Futter-Fall erweitern (Löwe, „Fleisch“, Import, Neuladen, „Nächste Aufgabe“, Stempel). Paket 2 und das Lebensraum-Paket bringen weitere Aliasse.

**B2. Die fünf Raubtiere kommen in keiner Browser-Suite vor.**
`world-game-learning-copy` in `playground` spielt beim Futter Waschbär, Monarchfalter, Meeresschildkröte, Clownfisch und Gorilla. Die neuen Auflösungen und Fallen sieht nur der Unit-Test. Vorschlag: ein Raubtier in die Futter-Gruppe (`tests/browser/world-game-learning-copy.mjs:9`).

**B3. Jaguar-Karte hat niemand angesehen.**
Die Zeile „Was frisst es?“ hat jetzt 165 Zeichen und ist die längste Steckbrief-Zeile aller 48 Tierkarten (die nächste hat 139). Der `design-pruefer` war nicht dabei, der Spieltester spielte nur das Spiel. Bei `/vorschau` einmal bei 320 px mit großer Schrift ansehen.

**B4. Lint entfällt im Nebenordner ohne `node_modules` still** (geprobt: Exit 0 trotz Warnung). Das steht so in `CLAUDE.md`, es ist aber genau der Fall „Skripte im Nebenordner“. `/home/user/wk-schriften` hat `node_modules` und ist heute nicht betroffen. Vorschlag: dann mit ESLint und Einstellung des Hauptordners linten.

**B5. Alter Stand, gleiche Ursache wie V1:** Die Pass-Datei-Prüfung (`push-waechter.mjs:150`) übersieht Umlaut-Namen. `daten/päss.json` mit Pass-Kennung ging mit Exit 0 durch, `daten/pass.json` wurde gehalten. Schritte 3 und 4 sehen außerdem keine Änderungen, die nur in einem Merge-Commit stehen. Mit `-z` und `-m` wie in V1 beheben.

**B6. Blauwal auf Profi:** „Krill“ ist in jeder Runde die einzige kürzeste Antwort (alter Stand, siehe V2). Im BACKLOG steht nur die allgemeine Idee einer Obergrenze je Tier (`BACKLOG.md:465`).

**B7. Veralteter Satz:** `BACKLOG.md:271` fragt noch, ob „Fleisch“ beim Dromedar Entdecker-Falle bleiben kann. Die Falle gibt es nicht mehr.

## 3. Fragen

- **Hängt der Haken bei sehr vielen Dateien?** 60 echte App-Dateien brauchten 5,1 s, eine Datei 1,3 s. `.claude/settings.json` setzt keine Frist für den Haken. Ob ein Abbruch den Push durchlässt, habe ich nicht geprüft. Klären: einmal mit künstlich kurzer Frist proben.
- **`animals` (Satz full) laufen lassen?** Die Suite besucht die Jaguar-Karte, prüft dort aber Maß und Quellen, nicht die Steckbrief-Zeile. Ich halte sie für nicht nötig. Wer sicher gehen will: `node tests/browser/run.mjs --suite full animals`.

## 4. Geprüft und in Ordnung

- **„Fleisch“ zählt nur im Futter-Spiel und nur beim eigenen Tier.** Über alle sieben Spiele und alle Aufgaben gerechnet: richtig genau bei Löwe, Gepard, Bengaltiger, Eisbär und Jaguar in `food`.
- **Gespeicherte Runden.** Alle 454 möglichen alten Reihenfolgen der Basis gegen den Kopf gerechnet:
  - 91 werden ungültig und neu gezogen, jede mit der heutigen richtigen Antwort.
  - 363 bleiben gültig und enthalten sie.
  - Eine alte falsche Wahl „Fleisch“ (z. B. Koala) erscheint als „frühere Auswahl“.
- **Wiederholung, Stufen-Vorschlag, Stempel.** Wiederholungsschlüssel `world-game:food:<id>`, `geschafft` und Stempel sind unberührt. `roundAnswer` liest sonst niemand.
- **Neue Runden.** 26 000 gezogene Aufgaben: immer mit richtiger Antwort, nie „Fleisch“, Profi mit 17 Tieren ohne Spinne.
- **Einbau gleich Entwurf.** `anwenden.cjs` mit `entwurf.json` auf eine Basis-Kopie ergibt genau den Kopf, bis auf Neuigkeit, Kommentar und Tests.
- **Messwerte im PR-Text** selbst gegen die Basis nachgemessen (`messen-mit-r7.cjs`): 25,2 → 27,0, 15,8 → 14,4, 2,8 → 5,9, 15,3 → 11,8, kein Text ab 60 % auf Profi. Alle stimmen. Auch 18 → 17 Tiere, 16 alte Antworten, Warnung in `32136b7`.
- **Stimmigkeit.** Karte gegen Spielantwort passt bei allen fünf Tieren. „Was ist neu?“ passt zur Eisbär-Auflösung. Tierdetektiv-Rückmeldung zeigt die neue Beute. Kein „Tapir“ mehr in `app/` und `content/`. Jede Falle ist wörtlich die `diet` eines anderen Tieres.
- **Reste von „Fleisch“.** Im Code nur der Alias. `content/author-world-content.py` steht als veraltet im BACKLOG (Zeile 229). Die Anleitungen sind aktuell.
- **Fakten-Stichprobe** gegen die Zitate in den Prüfberichten im Repository, nicht im Netz:
  - Kaimane: San Diego Zoo „eat spectacled caimans“, WWF Schweiz „Krokodilhaut“.
  - Gepard: Smithsonian „Full sprints last about 20 seconds“.
  - Eisbär: San Diego Zoo „above a seal's breathing hole“, WWF Deutschland Fisch unter „selten auch“.
- **Haken sonst.** In der Probe richtig: `git -C`, zwei Quellen, `Quelle:Ziel`, Leerzeichen und Klammern im Namen, `dist/`, Syntaxfehler in `.ts`, nicht committete Änderung, später gelöschte Datei.
- **Unit-Tests.** `haken`, `welt-spiel-antworten`, `ratemuster`, `tier-fallen-muster`, `world-game-runde`, `neuigkeiten`, `world-game-learning-copy`: 71 von 71 grün.
- **Regeln.**
  - Autor und Committer überall Claude, keine Modellnamen in Betreffzeilen.
  - Keine neuen Pakete oder Bilder.
  - Kein Engine-Sonderverhalten in den berührten Dateien.
  - Zusammenführen mit `test-live` und mit `claude/schriften-schritt-2` ohne Konflikt; die PR-Abfrage lieferte keine offenen PRs.
  - Ein normaler Merge passt, ich empfehle keinen Squash.
- **Suiten.** Der laufende Satz (`check`, dann `core`, `offline-cold-full`, `playground`) trifft die geänderten Stellen. `offline-cold` spielt eine Futter-Runde mit dem neuen Tipp, grün in Chromium und WebKit.

## 5. Nicht geprüft

- **`41e0be9`** kam während meiner Prüfung dazu. Davon gelesen: die Dateiliste, die STATUS-Änderung und der PR- und CHANGELOG-Entwurf. Der PR-Text dort ist wortgleich mit dem im Scratchpad. Die übrigen Änderungen sind ungeprüft.
- **Kopf und Nebenordner am Ende:** Hauptordner `41e0be9`, gleich `origin`, Arbeitsordner sauber. `/home/user/wk-schriften` am Anfang und am Ende `d428b28`.
- **Full-Lauf** (`core`, `offline-cold-full`, `playground`) lief noch, es gibt noch keine Protokollzeile.
- **CI auf GitHub** gibt es noch nicht, der PR ist nicht angelegt.
- **Der ganze `pnpm test`**: von mir nicht wiederholt, um den Beleg-Lauf nicht zu bremsen.
- **Kein Browser.** Alias-Weg und Jaguar-Karte habe ich nur am Code geprüft.
- **CHANGELOG-Eintrag** steht noch nicht in `CHANGELOG.md`. Nach dem Eintragen jeden Satz mit Zahl gegen die Messung lesen (V2 bis V4 gelten auch dort).
- **Unterlagen** in `docs/entwurf/` nur überflogen.

## Ideen

1. **Beleg-Prüfer als Skript.** Anlass: Beide CI-Zeilen tragen `commitAmEnde`, obwohl nur Unterlagen gesichert wurden, und die Übertragsregel muss jemand von Hand anwenden. Ein kleines Skript liest `zeiten-verlauf.jsonl` und `git diff --name-only <commit>..HEAD` und sagt „belegt“ oder „belegt nicht, weil …“. Dann kann `/sichern` während eines Laufs committen, ohne dass der Beleg fraglich wird.
2. **Fester Alias-Fall im Browser je Spiel** (siehe B1), aus `tests/fixtures/welt-spiel-antworten.json` erzeugt. Anlass: Der Spieltester darf keinen Pass bauen, und jedes weitere Paket bringt Aliasse.

## Für meine Anleitung

1. **Punkt 10 ergänzen:** Liest ein Haken Dateinamen aus Git, gehören fünf Fälle in die Probe: Umbenennung mit Änderung, neu und dann umbenannt, Umlaut im Namen, Änderung nur im Merge-Commit, Symlink. Anlass: drei stille Durchlässe und ein Fehlalarm in diesem PR.
2. **Punkt 9 ergänzen:** Sätze mit „alle“ oder „je Tier“ gegen die ganze Menge nachmessen (`je-tier.cjs` ohne IDs über alle 48), nicht nur gegen die geänderten Listen. Und am Ende `zeiten-verlauf.jsonl` auf `commitAmEnde` lesen: Auch der Auftraggeber kann während eines Beleg-Laufs committen.

Proben und Messungen lagen im Scratchpad des Chats (`hakenprobe/probe.mjs`, `hakenprobe/probe2.mjs`, `fleisch-wege.mjs`, `analyse.cjs`); sie gehen beim Chatwechsel verloren. Im Repository hat der Helfer nichts geändert.

## Entscheidung

Claude, 01.12.2026, nach dem „Go“ des Nutzers.

| Nr. | Befund | Entscheidung |
|---|---|---|
| V1 | Lint-Schritt: Umbenennung, Umlaut, Merge, Symlink | Behoben wie vorgeschlagen (`git log -z -m --no-renames`, Symlinks mit Modus `120000` aus). Sechs neue Fälle in `tests/haken.test.mjs`, alle grün. Mit dem alten Haken rot gesehen: Umlaut bei der Pass-Datei und „umbenannt und geändert“ (dort hält ein Test beim ersten Fehler an); die übrigen Durchlässe hat der `schluss-pruefer` im Wegwerf-Repository belegt. Dieselbe Leseweise für die Pass-Datei-Prüfung (Umlaut-Teil von B5). Satz in `docs/fehler-nicht-wiederholen.md` angepasst, neue Zeile „Haken liest Dateinamen aus Git“. |
| V2 | „Je Tier halten alle Listen …“ | Berichtigt auf „die geänderten Listen, die gespielt werden“, mit den Ausnahmen über alle 48 Tiere (alter Stand). |
| V3 | „Fallen der Raubtiere sind die Beute der anderen“ | Berichtigt auf „zum Teil“, mit Zahlen je Tier. |
| V4 | Ersatz in 12 Listen | Nachgezählt gegen `test-live`: 10 mit Ersatz, bei Honigbiene (Profi) und Monarchfalter (Entdecker) ersatzlos. Berichtigt. |
| V5 | Beleg-Lauf | Im PR-Text benannt: Commit des Laufs, Sicherungs-Commit währenddessen, Übertrag auf den Kopf. Satz in `/sichern`. |
| V6 | Modellname, Papageitaucher | Modellname gestrichen; Satz zum Papageitaucher berichtigt. |
| B1, B2 | Alias-Weg und Raubtiere im Browser | BACKLOG, mit Paket 2 (bringt weitere Aliasse). |
| B3 | Jaguar-Karte | Angesehen bei 320 px, normal und groß: nichts abgeschnitten, kein Überlauf. Nebenbei: „Tiergruppe“ bricht bei großer Schrift mitten im Wort (alter Stand, alle Tierkarten) → BACKLOG, mit Design-Schritt 2. |
| B4, B5 | Lint ohne `node_modules`, Merge-Änderungen in Schritt 3 und 4 | BACKLOG, Arbeitssystem-Paket. |
| B6 | Blauwal „Krill“ | BACKLOG, Paket 2. |
| B7 | Veralteter Satz zum Dromedar | Im BACKLOG berichtigt. |
| Frage 1 | Frist des Hakens | BACKLOG, Arbeitssystem-Paket (proben, ob ein Abbruch den Push durchlässt). |
| Frage 2 | `animals` laufen lassen | Nicht nötig: Die Suite prüft die Steckbrief-Zeile nicht; die Karte ist von Hand angesehen. |
| Ideen 1, 2 | Beleg-Prüfer, Alias-Fall je Spiel | Idee 1 ergänzt die vorhandene Idee „Beleg-Befehl“ im Arbeitssystem-Paket; Idee 2 steht bei Paket 2. |
| Für meine Anleitung | Fünf Fälle für Haken; „alle“ gegen die ganze Menge, `commitAmEnde` am Ende | Beide übernommen (`.claude/agents/schluss-pruefer.md`, Punkte 9 und 10). |
