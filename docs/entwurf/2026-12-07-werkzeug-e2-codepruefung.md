# Code-Prüfung Werkzeug-PR E, Schritt 2 („gemeinsame Git-Hilfe“)

Stand: 07.12.2026. Helfer: `code-pruefer`. Geprüft: Diff `ebaac4cf..570ec040` als Kopie (`git archive`); spätere Stände (3a, 3b) nicht.

**Ergebnis:** Mit Änderungen bereit, nichts blockiert. Zwei Punkte vor dem Merge beheben, weil die nächsten Schritte darauf aufbauen.

## Vor dem Merge beheben

**V1: Relative `GIT_OBJECT_DIRECTORY`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR` und `GIT_ALTERNATE_OBJECT_DIRECTORIES` rechnet `gitOrt` falsch um, mit neuem stillem Durchlass.**
- Stelle: `.claude/hooks/befehl-teile.mjs` (Schleife über `GIT_PFAD_VARIABLEN`, Block für die Alternates); der Kommentar sagt „so wie Git sie dort liest“.
- Gemessen mit Git 2.43: `GIT_DIR` und `GIT_WORK_TREE` liest Git ab dem Ordner nach allen `-C` (stimmt im Code). Objekte, Index, Alternates und Common-Dir liest Git ab der Wurzel des Arbeitsbaums, weil es vorher dorthin wechselt; nur die Suche nach dem Repository prüft sie ab dem Aufrufordner. Ab dem Aufrufordner gilt alles nur, wenn `GIT_DIR` ohne Arbeitsbaum gesetzt ist. Aus `a/b`: `GIT_INDEX_FILE=idx git add` legt `arbeit/idx` an, `GIT_OBJECT_DIRECTORY=objs git hash-object -w` schreibt nach `arbeit/objs`, `GIT_ALTERNATE_OBJECT_DIRECTORIES=alt1` wird zu `arbeit/alt1`.
- Probe am Haken als Programm, alt gegen neu: Objekte nur in `arbeit/objs`, `arbeit/unten/objs` leer, Umgebung des Hakens `GIT_OBJECT_DIRECTORY=objs`, `cwd` = `arbeit/unten`, auf `claude/fremd` ein Commit mit fremdem Autor (Git liest „Fremd“). `git push origin claude/fremd`: alter Haken Exit 2 („falscher Autor“), neuer Haken **Exit 0**. Ursache: `gitOrt` zeigt auf `unten/objs`, dort fehlt der Commit, `rev-parse --verify --quiet …^{commit}` endet mit Exit 1, das zählt als „Quelle gibt es nicht“.
- Wahrscheinlichkeit: Im Befehlstext hält die Z3-Regex solche Angaben an; treffen kann es nur, wenn die Variable in der Umgebung des Hakens steht (heute nie). Trotzdem beheben: Kommentar beschreibt die Semantik falsch, der Test prüft die Annahme nur im zufällig passenden Fall (`GIT_INDEX_FILE` mit gesetztem `GIT_DIR`), und `faelle.mjs` behauptet, Z3 sei geschlossen; die zweite Hälfte von Z3 ist jetzt schlechter als vorher.
- Nebenpunkt (gemessen): `start` wird lexikalisch mit `path.resolve` bestimmt, Git wechselt bei `-C ..` physisch; aus einem Symlink auf `arbeit/a/b` landet Git in `arbeit/a`. Betrifft nur die Umrechnung der Umgebungsvariablen.
- Vorschlag: nur `GIT_DIR` und `GIT_WORK_TREE` absolut machen (ab `realpathSync(ordner)` und den `-C`); bei relativem `GIT_OBJECT_DIRECTORY`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR` oder `GIT_ALTERNATE_OBJECT_DIRECTORIES` anhalten, oder Git nach den echten Pfaden fragen (`rev-parse --path-format=absolute --git-path objects --git-path index --git-common-dir`, gemessen: liefert `arbeit/objs` und `arbeit/idx`). Kommentar, Testfall (Unterordner ohne `GIT_DIR`) und die Zeile in `faelle.mjs` berichtigen.

**V2: Die neuen Zweige sind kaum durch Tests gedeckt.** Acht Mutationen in der Kopie, je `tests/haken.test.mjs` und `tests/haken-proben.test.mjs` (vorher 23 von 23 grün): alle acht blieben grün. Wichtig:
- Z3-Regex nur noch für `GIT_DIR` bleibt grün: Die Matrix kennt nur die Vorsätze `GIT_DIR=` und `env GIT_DIR=`. Vorschlag: Umfelder mit `GIT_OBJECT_DIRECTORY=…` und `GIT_WORK_TREE=…` als Vorsatz, am besten aus einer Liste erzeugt.
- `GIT_PFAD_VARIABLEN` nur `['GIT_DIR','GIT_INDEX_FILE']` und der Alternates-Block abgeschaltet bleiben grün (hängt an V1).
- Beleg-Wächter: `gitOrtFuer` gibt bei einem Fehler `null` statt anzuhalten, bleibt grün; beim Handstart entfiele dann still die Prüfung „lokal weiter als gepusht“.
- `rev-parse`: jeder Fehler heißt „Quelle fehlt“ (`push-waechter.mjs`), bleibt grün (bekannter offener Zweig). Billiger Testfall, gemessen: lose Objektdatei eines Commits überschreiben, dann endet `rev-parse --verify --quiet …^{commit}` mit Exit 128. Härtung, die auch V1 abfängt: Exit 1 heißt nur „Quelle fehlt“, wenn auch `rev-parse --verify --quiet <quelle>` ohne `^{commit}` scheitert (gemessen: Ref da, Objekt fehlt → mit `^{commit}` Exit 1, ohne Exit 0); sonst anhalten mit „Objekt fehlt“.
- Harmlos (gelesen, nicht gemessen): `--bare` bleibt in den Optionen, `ETIMEDOUT` im ersten `catch` nicht weitergegeben, Halt „kein Arbeitsbaum“ abgeschaltet; die Wächter halten dann über andere Wege oder einen Absturz an.

## Später

- **S1:** Die Z3-Regex lässt sich mit Anführungszeichen umgehen (`export GI""T_DIR=arbeit/.git; git push …`, `env "GI""T_DIR=…" git push …`; alt und neu Exit 0 bei fremdem Autor). Absichtliches Umgehen, kein Versehen. Vorschlag: auf `befehl.replace(/["'\\]/g, '')` suchen; `${G}_DIR` bleibt bewusste Grenze (Satz im Kommentar). Ein `export` aus einem früheren Aufruf ist kein Weg (Umgebung bleibt zwischen Bash-Aufrufen nicht erhalten; `CLAUDE_ENV_FILE` bekommt von `session-start.sh` nur `PATH`).
- **S2:** `git -c safe.directory=* push origin claude/fremd` bei fremdem Besitzer: alt Exit 0 (stiller Durchlass), neu Exit 2 („dubious ownership“). Echte Verbesserung durch Idee 3; die Meldung könnte sagen, dass `-c` nicht mitgeprüft wird.
- **S3:** Fehlalarme der Z3-Regex möglich, wenn der Text `GIT_…` enthält (z. B. Nachricht mit `GIT_DIR` im selben Aufruf wie der Push). `grep` über `.claude/`, `scripts/`, `.github/`: kein gebrauchter Push mit `GIT_*`.
- **S4 (alt):** Ist die Wurzel nicht der echte Arbeitsordner (`--git-dir` ohne `--work-tree` aus einem Unterordner, `--work-tree=/tmp`), entfällt der Lint still (keine `eslint.config` dort); bei `ebaac4cf` genauso. Gehört zu B4.

## Geprüft und in Ordnung

Alt gegen neu am Haken als Programm im Umfeld der Haken-Proben: `-C ""` (Wurzel und Unterordner), `--git-dir=.git -C ..`, `--git-dir` ohne `--work-tree` (Pass, rot, sauber), `-C .git --bare`, `--namespace`, `--work-tree=/tmp` (rot), in der Umgebung `GIT_WORK_TREE` ohne `GIT_DIR`, relatives `GIT_DIR`, relatives `GIT_COMMON_DIR` im Nebenordner: alt und neu gleich richtig. `--super-prefix` hält neu an (Push scheitert ohnehin). `-c` bleibt in `gitOrt` erhalten; `Halt` und `ETIMEDOUT` werden in beiden `catch` weitergereicht; „not a git repository“ entsteht mit denselben Optionen und derselben Umgebung wie beim Push; die Ausnahme für `soll: 0` in `haken-vergleich.mjs` stimmt mit der Matrix.

## Nicht geprüft

Ganzer Unit-Satz, `haken-vergleich` und Gegenproben nicht wiederholt; Stand `1deb5d24` und später nicht; `core.worktree` nur gelesen; Alternates mit C-Quoting nicht geprobt.

## Ideen

1. `gitOrt` fragt Git nach allen Pfaden (`rev-parse --path-format=absolute --absolute-git-dir --show-toplevel --git-common-dir --git-path objects --git-path index`), statt sie selbst auszurechnen; bei relativen Alternates anhalten.
2. Matrix-Achse „Umgebung des Hakens“ aus `GIT_PFAD_VARIABLEN` erzeugen: jede Variable relativ aus einem Unterordner (gleichnamige Ordner auf beiden Ebenen) und jede als Vorsatz im Befehl (Z3).

## Für meine Anleitung

1. Eigene Git-Proben mit Push in ein Wegwerf-Remote als Skriptdatei im Scratchpad (Commit und Push im selben Aufruf hält der Push-Wächter an); `docs/haken-proben.md` Punkt 4 sagt das bisher nur für den Beleg-Wächter.
2. Relative `GIT_*`-Pfade liest Git je nach Variable ab dem Aufrufordner (`GIT_DIR`, `GIT_WORK_TREE`) oder ab der Wurzel des Arbeitsbaums (Objekte, Index, Alternates, Common-Dir): jede Variable einzeln proben, auch aus einem Unterordner ohne `GIT_DIR`; für jeden neuen Zweig eines Hakens eine Mutationsprobe in der Kopie.

## Entscheidung (Claude)

| Punkt | Entscheidung |
|---|---|
| V1 | Annehmen, Weg „Git fragen“ (Idee 1): `gitOrt` fragt Git nach Repository, Wurzel, Common-Dir, Objekten und Index, absolut; relative Alternates in der Umgebung halten an. Fall „Umgebung des Hakens“ je Variable aus einem Unterordner; Kommentar und `faelle.mjs` berichtigen. |
| V2 | Annehmen: Vorsätze für jede Variable aus der Liste (Z3), Fall „`gitOrtFuer` hält bei Fehler an“, beschädigtes Commit-Objekt (Exit 128) und die Härtung „Ref da, Objekt fehlt“; je eine Gegenprobe zu den acht Mutationen. |
| S1 | Annehmen, klein: Regex auf den Text ohne Anführungszeichen und Backslashes; Grenze `${G}_DIR` als Satz im Kommentar. |
| S2 | Annehmen, klein: Meldung nennt `-c`. |
| S3 | Kein Handlungsbedarf (geprüft, kein gebrauchter Push mit `GIT_*`). |
| S4 | Zu B4 (Schritt 3h). |
| Anleitung 1, 2 | In `.claude/agents/code-pruefer.md` und `docs/haken-proben.md` übernehmen. |

## Was daraus wurde

Stand 07.12.2026, Commit nach Schritt 3b.

| Vorschlag | Stand |
|---|---|
| V1 | behoben: `gitOrt` fragt Git im Ordner des Befehls nach Repository, gemeinsamem Ordner, Objekten und Index (absolut) und setzt jede gesetzte Pfad-Variable auf den Pfad, den Git nennt; relative Alternates halten an. Neue Fälle im `gitOrt`-Test: Unterordner ohne `GIT_DIR`, Common-Dir mit `-C`, Symlink mit `-C ..`, Alternates. Push-Fall: Objekte nur in `arbeit/objs`, Haken aus `arbeit/unten` hält wieder mit „falscher Autor“ an. |
| V2 | behoben: Vorsätze für jede weitere Pfad-Variable und die Alternates in der Matrix (strenger Fall), Fall „Repository nicht lesbar“ im Beleg-Wächter, kaputtes Commit-Objekt (Exit 128) und „Ref da, Objekt fehlt“ im Push-Wächter. Gegenproben zu den Mutationen 1 bis 5 (Kennungen `e2-v1-…`, `e2-v2-…`, dazu die beiden alten `e2-…` mit neuem Ziel). Mutationen 6 bis 8 (`--bare` bleibt, `ETIMEDOUT` im ersten Block, Halt „kein Arbeitsbaum“) bekommen keine Gegenprobe: Der Prüfer las sie als harmlos, gemessen ist das nicht; die Wächter halten dort über andere Wege oder einen Absturz mit Exit 2 an. |
| S1 | behoben: Z3 sucht im Text ohne Anführungszeichen und Backslashes; vier neue verbotene Pushes, Gegenprobe `e2-s1-anfuehrungszeichen`. Grenze `${G}_DIR` steht im Kommentar. |
| S2 | behoben ohne Test: Die Meldung bei „dubious ownership“ sagt, dass `-c` nicht übernommen wird. Ein fremder Besitzer lässt sich im Container als root nicht nachstellen. |
| S3 | kein Handlungsbedarf |
| S4 | behoben in Schritt 3h mit B4. Fehlen ESLint oder `eslint.config.*` in der Wurzel, nimmt der Lint beides aus dem Hauptordner; fehlen sie auch dort, sagt es ein Hinweis statt still. Fälle im Lint-Test: Nebenordner ohne `node_modules`, `--git-dir=../.git` aus einem Unterordner, `--work-tree` außerhalb. Gegenproben `e3h-lint-hauptordner`, `e3h-lint-hinweis`, `e3h-lint-config` |
| Idee 1 (Git nach allen Pfaden fragen) | übernommen in `.claude/hooks/befehl-teile.mjs` „--git-path“ |
| Idee 2 (Achse „Umgebung des Hakens“) | teilweise übernommen: Vorsätze je Variable in `tests/haken/faelle.mjs` „VORSATZ_UMFELDER“; die Umgebung selbst prüfen der `gitOrt`-Test und der Push-Fall in `tests/haken.test.mjs` „GIT_OBJECT_DIRECTORY: 'objs'“, nicht die Matrix (ein Umfeld je Variable bräuchte ein eigenes Wegwerf-Repository je Fall) |
| Anleitung 1 (Git-Proben als Skriptdatei) | übernommen in `.claude/agents/code-pruefer.md` „Git-Proben“ und `docs/haken-proben.md` „Merge-, Handstart- oder Push-Befehle“ |
| Anleitung 2 (jede `GIT_*`-Variable einzeln proben, Mutationsprobe je Zweig) | übernommen in `.claude/agents/code-pruefer.md` „auch aus einem Unterordner ohne“ und `docs/haken-proben.md` „Git-Variablen in der Umgebung des Hakens“ |

Zwei Lücken fand der volle Gegenproben-Lauf danach (86 von 88 erkannt), beide eingebaut:

- `e1-frist-verschluckt`: Keine Probe erreichte den Weg „Frist läuft in einem Git-Aufruf ab, dessen Fehler der Push-Wächter mit Absicht übergeht“; die Prüfung am Ende von `pruefen` war ungedeckt (schon vor diesem Schritt, im alten Stand nachgemessen). Neuer Fall in `tests/haken.test.mjs` „gebremstes git“: Ein `git` im Pfad hängt nur bei `git show …:package.json`. Die Meldung nennt jetzt die Stelle, an der die Frist zuerst ablief (`fristBei`), nicht die letzte Phase.
- `a4-platzhalter-im-unterordner`: `:(top)` im Beleg-Wächter war neben `gitOrt` (Git läuft ab der Wurzel) eine doppelte Sicherung, die kein Test einzeln sehen konnte. Gestrichen; die Probe steht als `entfallen` mit Grund in der Liste und in `ABGESCHWAECHT` (`tests/gegenproben.test.mjs`).
