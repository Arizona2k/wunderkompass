# Schlussprüfung Werkzeug-PR A2 „Wächter“ (07.12.2026)

Bericht des `schluss-pruefer` (Modell und Stufe laut Anleitung: fable / high) zum fertigen Diff von PR A2, Teile A2 bis A6, geprüfter Kopf `8d129294`. Wörtlich gesichert; Rahmen der Übergabe weggelassen, Pfade im Scratchpad gekürzt. Was daraus wurde, steht unten unter „Was daraus wurde“.

## 1. Ergebnis

Bereit mit kleinen Punkten: nichts blockiert den Merge, aber drei Punkte sollten vorher behoben werden (V1 bis V3, je eine Zeile).

Geprüfter Kopf: `8d1292946db0cd2831eb216bcf159e77161f122d`. Am Ende unverändert, Arbeitskopie sauber.

## 2. Befunde

### Vor dem Merge beheben

**V1 – Platzhalter-Sperre greift aus einem Unterordner nicht** (`.claude/hooks/beleg-waechter.mjs:190`, mit `cwd: ordner` aus Zeile 303)
- Der Vergleich läuft mit `-- CHANGELOG.md STATUS.md BACKLOG.md` im `cwd` der Eingabe. Git liest diese Pfade relativ zum `cwd`; aus einem Unterordner ist der Vergleich leer.
- Fall (Wegwerf-Repo, Ersatz-`gh` wie in `belegUmgebung`, neue Zeile „Gemergt mit PR #NNN." in STATUS.md):

  | `cwd` | Merge | Auto-Merge |
  |---|---|---|
  | Wurzel | Exit 2 | Exit 2 |
  | `docs` | Exit 0, kein Text | Exit 0, kein Text |
  | `docs/entwurf` | Exit 0, kein Text | Exit 0, kein Text |

- Der Weg ist echt: Im Hauptchat bleibt ein `cd docs/entwurf` für die nächsten Aufrufe bestehen.
- Vorschlag, in einer Kopie geprobt (danach Exit 2 in allen sechs Fällen, Dateiname in der Meldung bleibt richtig): `...PLATZHALTER_DATEIEN.map(datei => `:(top)${datei}`)`.
- Dazu fehlt ein Fall in `tests/haken.test.mjs` (Test „Platzhalter #NNN …"): `waechter(befehl, extra, <Unterordner>)`. Kein Fall dort setzt heute ein `cwd` unterhalb der Wurzel.

**V2 – Push aus einem Unterordner: Fehlalarm „Unit-Tests rot"** (`.claude/hooks/push-waechter.mjs:232`)
- `git archive <quelle>` packt aus einem Unterordner nur diesen Unterordner (nachgesehen: aus `docs/` beginnt das Archiv mit `archiv/…`).
- Fall (Wegwerf-Repo, `cwd` = `repo/sub`, grüner Test): Exit 2, „Unit-Tests rot … Cannot find module …/wk-push-tests-…/test.mjs". Aus der Wurzel: Exit 0.
- Im echten Repository fehlte dann `./scripts/test-runtime.mjs`, also ebenfalls ein Fehlalarm. Ein Durchlass ist es dort nicht.
- Bei einem Testskript, das auf einem Teilbaum grün endet, würde aber der ganze Baum als grün gemerkt.
- Vorschlag, in einer Kopie geprobt (danach Exit 0, Merker geschrieben, Wegwerf-Ordner weg): `archiv: ziel => git('-C', wurzel, 'archive', '--format=tar', …)`. Dazu ein Fall mit `pushMit(…, cwd = Unterordner)`.

**V3 – `STATUS.md` sagt nicht, wer die „folgt"-Werte von A2 nachträgt**
- `CHANGELOG.md:17` endet mit „`schluss-pruefer` folgt … *Späte Funde:* folgt. *Dauer:* folgt."
- Die alte Zeile „Messwerte offen: … der nächste Arbeits-PR trägt sie nach" ist aus `STATUS.md` gestrichen, ohne Ersatz für A2.
- Vorschlag: eine Zeile „Messwerte offen: späte Funde und Dauer von PR A2, trägt der nächste Arbeits-PR nach".

### BACKLOG (klein)

- **K-a – Frist-Rechnung des Text-Wächters gilt nur je Textdatei.**
  - `.claude/hooks/text-waechter.mjs` ruft `suitenPruefen` je Feld.
  - PR anlegen (title und body) oder Squash (commit_title und commit_message) kann darum 2 × 3 × 15 s = 90 s brauchen, mehr als die 60 s Frist.
  - `tests/haken.test.mjs:895` rechnet nur 3 × 15 + 10.
  - Praktisch unkritisch: Der echte PR-Text brauchte 47 ms. Nur wenn jeder Lauf 10 bis 15 s hinge, ginge der Aufruf still durch.
  - Vorschlag: Aufrufe aller Dateien sammeln und einmal prüfen.
- **K-b – Push-Wächter räumt bei SIGTERM und SIGINT nicht auf.**
  - Der `exit`-Handler in `.claude/hooks/push-waechter.mjs` läuft nur bei `process.exit`.
  - Probe im Wegwerf-Repo: Nach `kill -TERM` oder `kill -INT` an den Haken läuft der Testprozess weiter (State S), und `wk-push-tests-*` bleibt liegen. Im echten Repository wäre das eine Kopie des ganzen Stands, rund 60 MB je Abbruch.
  - Bei eigener Frist ist alles sauber (Exit 2, Ordner weg).
  - Vorschlag, geprobt (Test beendet, Ordner weg, Exit 143/130): `for (const [signal, code] of [['SIGTERM', 143], ['SIGINT', 130], ['SIGHUP', 129]]) process.on(signal, () => process.exit(code));` gleich nach dem `exit`-Handler.
- **K-c – Text-Wächter prüft nur `pulls` und `issues`.**
  - `repos/…/commits/<sha>/comments -f body=…` und `releases` gehen durch (heute nicht in Gebrauch).
  - Modellnamen zählen nur als ganze Wörter: „Fable5" ginge durch.
- **K-d – Alter Stand, gleiche Ursache wie V1:** `.claude/hooks/push-waechter.mjs:218`, `git ls-tree <quelle> -- <pfad>` ist ebenfalls relativ zum `cwd`. Aus einem Unterordner wird ein Symlink dann nicht als Symlink erkannt (nicht geprobt, nur gelesen).
- **K-e – Gegenproben lassen Ordner liegen:** vier `/tmp/wk-push-tests-*` (je 164 KB, 09:32 bis 10:56 UTC), vermutlich aus den Mutationen zum Aufräumen bei Frist.
- **K-f – `STATUS.md:70–71` ist vorab geschrieben:** „`schluss-pruefer`: … A2 geprüft (Bericht folgt)" und „Vorausdenken nach A2 läuft während der CI". Beides muss beim Merge stimmen.

## 3. Fragen

- **Verwaister Vorschau-Server:** PID 31812 (`node tests/browser/preview-server.mjs`, `QA_PORT=40669`, `QA_DIST=/home/user/wunderkompass/dist`, Elternprozess 1) läuft seit 11:46 Uhr deutscher Zeit. Er stammt nicht von mir, vermutlich aus dem abgebrochenen Lauf `check-a2b`. Bitte prüfen und mit `kill 31812` beenden.
- **Abbruch durch den Nutzer:** Schickt Claude Code einem Haken dabei SIGTERM? Davon hängt ab, wie oft K-b vorkommt. Klären ließe es sich mit einem Probe-Haken, der Signale in eine Datei schreibt.
- **`sudo -E` und `ImageVersion`** in `scripts/ci-systempakete.sh`: Ob die Variable auf dem Runner ankommt, zeigt erst das Job-Log des PR (Hinweis „Paketcache: <Version>: …").

## 4. Geprüft und in Ordnung

- **Prüfkette:** grün auf dem Kopf. `node scripts/beleg.mjs HEAD` meldet „Prüfkette grün auf 8d12929 (lokal, 2026-12-07T11:11:34Z)". Unit-Tests 671/671, Chromium 26 Suiten, WebKit `backup` und `offline-cold`, kein `commitAmEnde`.
- **GitHub:** kein offener PR, keine Check-Runs für den Kopf.
- **Text-Wächter:** eigene Probe mit 66 Fällen.
  - Alle gesperrten Schreibweisen halten an, darunter `gh -t api api …`, `/usr/bin/gh`, `bash -c`, `%69ssues`, `--input`, `@-`, relativer Pfad, Datei im selben Aufruf, `curl` und `wget`.
  - Alle gebrauchten Aufrufe aus `CLAUDE.md` sind frei.
  - Echter Titel und PR-Text gehen durch (Exit 0, 47 ms).
- **Korrekturen der Code-Prüfung:**
  - W1: Workflow und Test gelesen; Job `anlegen` ohne `cache: pnpm`, `probe` weiter mit unbedingter Installation.
  - W2 und K1: eigene Proben.
  - K3: `ABGESCHWAECHT` entspricht der einen Lücke.
  - K4: Kommentar vorhanden.
  - Gegenproben-Log: 18 + 1 + 1 erkannt, je Exit 0.
- **Platzhalter am Kopf:** genau drei neue Zeilen mit `#NNN` (CHANGELOG.md:8, STATUS.md:25 und 48). Aus der Wurzel hält der Wächter also bis zum Ersetzen an.
- **Zahlen:**
  - 130 Gegenproben (52 + 47 + 31) stimmen mit der festen Liste überein.
  - Fehlerliste „eine neue Zeile, vier nachgeführt" stimmt mit `git diff -U0`.
  - „fünf Bash-Wächter", `code-pruefer` 6 und die Merge-Zeiten von #137 und #138 stimmen.
- **Push-Wächter:** eigene Frist sauber (Exit 2, Ordner weg, Test beendet). Der Merker für den Baum des Kopfs liegt vor.
- **Regeln:** keine Modellnamen im PR-Text, keine neuen Pakete, keine abgeschwächten Prüfungen gefunden. `squash_merge_commit_message` ist `COMMIT_MESSAGES`; gemergt wird mit `merge_method=merge`.
- **Unterlagen:** Diffs von `CLAUDE.md`, BACKLOG, Helfer-Anleitungen und PR-Vorlage gelesen. Kein alter Wortlaut übrig; die erledigten BACKLOG-Einträge sind durchgestrichen.

## 5. Nicht geprüft

- **CI auf GitHub:** gibt es noch nicht. Offen sind W1 auf dem Runner, der Hinweis „Paketcache", der Trefferweg, der Pflicht-Check und die Engine-Schnellprüfung (Firefox lief lokal nicht).
- **PR-Text, Abschnitt „Prüfung":** steht noch als „ABSCHNITT FOLGT NACH DEN LÄUFEN".
- **Gegenproben:** die 127 älteren nicht selbst nachgefahren, nur Log und Listen gelesen.
- **`tests/unterlagen.test.mjs`:** keine eigenen Mutationen (Tausch und Löschen) an der Altberichte-Liste.
- **Merge-Probe:** keine mit anderen offenen PRs, weil es keine gibt.
- **Einstellungen:** Die Wirkung von `.claude/settings.json` (Frist 60 s des Text-Wächters) nicht am installierten Programm geprobt.

## Ideen

1. **Eine gemeinsame Wurzel für alle Haken.** `befehl-teile.mjs` bekommt eine Hilfe, die die Git-Wurzel zum `cwd` bestimmt, und alle Git-Aufrufe mit Pfaden laufen von dort. Dazu in `tests/haken.test.mjs` je Haken ein Fall „`cwd` ist ein Unterordner". Anlass: V1, V2 und K-d haben dieselbe Ursache, und kein Test deckt sie.
2. **Schritt für die PR-Nummer in den Kurzbefehl.** `grep NNN .claude/skills` ist leer; die Regel steht nur in `CLAUDE.md` Punkt 7 und im Stopp-Text. In `/pruefen` oder beim PR-Anlegen sollte stehen: Nummer gleich nach dem Anlegen ersetzen und pushen, bevor auf die CI gewartet wird. Sonst läuft die CI einmal umsonst.

## Für meine Anleitung

1. Punkt 10, Haken mit Git: immer auch mit `cwd` in einem Unterordner proben. Pfadangaben, `git archive` und `git ls-tree` sind relativ zum `cwd` (A2: ein stiller Durchlass, ein Fehlalarm).
2. Eigene Proben für Merge- oder Handstart-Befehle als Skriptdatei im Scratchpad schreiben, nicht als Shell-Zeile mit Variablen: Der Beleg-Wächter hält sonst die Probe selbst an („Programm steht erst zur Laufzeit fest").

Proben (im Scratchpad der Sitzung, Ordner `sp-a2/`): `nnn/probe.mjs` (V1) und `nnn/probe2.mjs` (V1 mit Korrektur), `pw2/` (V2), `hk2/push-waechter.mjs` (Korrektur zu V2), `bw/.claude/hooks/beleg-waechter.mjs` (Korrektur zu V1), `hk/push-waechter.mjs` (Vorschlag zu K-b), `probe-text.mjs` (Text-Wächter, 66 Fälle).

## Was daraus wurde

- **V1** behoben: Der Beleg-Wächter vergleicht die drei Dateien mit `:(top)` vor dem Pfad, also ab der Wurzel (`.claude/hooks/beleg-waechter.mjs`). Der Test „Platzhalter #NNN“ in `tests/haken.test.mjs` prüft Merge und Auto-Merge aus `docs` und `docs/entwurf`; Gegenprobe `a4-platzhalter-im-unterordner`.
- **V2** behoben: Der Push-Wächter bestimmt die Wurzel mit `git rev-parse --show-toplevel` und ruft alle Git-Befehle mit `-C <wurzel>` auf (`gitPruefen` in `.claude/hooks/push-waechter.mjs`). Fall „aus einem Unterordner“ im Test der Unit-Tests vor dem Push; Gegenprobe `a2-archiv-im-unterordner`.
- **V3** behoben: `STATUS.md` nennt unter „Nächster Schritt“ die offenen Messwerte von A2; PR E trägt sie nach.
- **K-d** behoben, mit derselben Änderung wie V2. Fall „Symlink aus einem Unterordner“ im Lint-Test; Gegenprobe `a2-ls-tree-im-unterordner`.
- **K-a, K-b, K-c, K-e:** ins BACKLOG für PR E (Abschnitt „Arbeitssystem-Paket nach dem Tier-PR“, Eintrag „Aus der Schlussprüfung von Werkzeug-PR A2“).
- **K-f** erledigt: Die beiden Zeilen in `STATUS.md` („Helfer beim Einstieg“) sind so gefasst, dass sie beim Merge stimmen.
- **Fragen:** Den verwaisten Vorschau-Server (PID 31812) hat Claude mit `kill 31812` beendet. Ob Claude Code einem Haken beim Abbruch SIGTERM schickt, klärt PR E mit K-b. Ob `ImageVersion` auf dem Runner ankommt, zeigt das Job-Log des PR (Hinweis „Paketcache“).
- **Idee 1:** ins BACKLOG für PR E (selber Eintrag wie K-a).
- **Idee 2:** übernommen in `CLAUDE.md` (seit Werkzeug-PR D in `.claude/skills/pr/SKILL.md`): „bevor auf die CI gewartet wird“.
- **Für meine Anleitung 1:** übernommen in `.claude/agents/schluss-pruefer.md` (seit Werkzeug-PR E als Matrix und Fallliste in `docs/haken-proben.md`): „Push- und Beleg-Wächter in jedem Git-Umfeld“.
- **Für meine Anleitung 2:** übernommen in `.claude/agents/schluss-pruefer.md` (seit Werkzeug-PR E als Matrix und Fallliste in `docs/haken-proben.md`): „als Skriptdatei im Scratchpad“.

## Nachprüfung (Kopf `0044a433`, 07.12.2026)

Gleicher Helfer, gleiche Stufe, auf dem Stand mit den Korrekturen zu V1, V2, V3 und K-d. Ergebnis: **bereit mit kleinen Punkten.** V1, V2, V3 und K-d sind behoben, aber die Korrektur zu V2 öffnete einen neuen stillen Durchlass (N1), und die Messwerte-Zeile zählte zu wenig (N2).

### Vor dem Merge beheben (Nachprüfung)

- **N1 – Push mit relativem `--git-dir` aus einem Unterordner ging ungeprüft durch** (`.claude/hooks/push-waechter.mjs`, `gitPruefen`). Das neue `-C <wurzel>` stand hinter den Optionen des Push-Befehls; ein relatives `--git-dir` galt danach ab der Wurzel und zeigte ins Leere. Jeder Git-Aufruf scheiterte, der `catch` hielt die Quelle für „gibt es nicht“, und nichts wurde geprüft. Fall: `cwd` = `arbeit/unten`, Commit mit fremdem Autor, `git --git-dir=../.git --work-tree=.. push origin claude/f` (ebenso mit getrennten Werten): alter Haken Exit 2, neuer Exit 0, Vorschlag Exit 2. Im Repository benutzt niemand `--git-dir` beim Push, gegenüber `test-live` war es trotzdem eine Abschwächung. Vorschlag: die Wurzel nur nehmen, wenn Git von dort dieselbe Wurzel sieht; dazu Testfall und Gegenprobe.
- **N2 – Messwerte im CHANGELOG zählten nicht alle Punkte** (`CHANGELOG.md`, Zeile „Messwerte“): 8 statt 9 Punkte des Berichts, K-f fehlte ohne Grund, N1 kam dazu. Die Nachprüfung gehört als Abschnitt in diesen Bericht, sonst verweist `STATUS.md` („die Korrekturen nachgeprüft“) auf nichts.

### BACKLOG (Nachprüfung)

- **N3 – `:(top)` wirkt nicht mit `GIT_LITERAL_PATHSPECS=1`** (`.claude/hooks/beleg-waechter.mjs`): Git liest `:(top)STATUS.md` dann wörtlich, der Vergleich ist leer (alter Haken Exit 2, neuer Exit 0). Die Variable ist hier nicht gesetzt, also rein vorsorglich; `git --no-literal-pathspecs` liest die Angabe wieder richtig (nur am Git-Befehl geprobt).
- **N4 – `git --work-tree=.. push` aus einem Unterordner meldet weiter fälschlich „Unit-Tests rot“**, beim alten wie beim neuen Haken: ein Fehlalarm, kein Durchlass.

### Fragen (Nachprüfung)

- `STATUS.md` sagt, „Vorausdenken“ nach A2 startete während der CI des PR. Das stimmt nur, wenn der `technik-pruefer` wirklich vor dem Merge startet.
- „Befunde vor dem Merge behoben, die Korrekturen nachgeprüft“ in `STATUS.md` stimmt erst, wenn N1 und N2 erledigt sind.
- Die Zeile „Messwerte offen“ in `STATUS.md` ist eine weitere neue Zeile mit dem Platzhalter; der Beleg-Wächter hält bis zum Ersetzen an, das ist gewollt.

### Geprüft und in Ordnung (Nachprüfung)

- V1 aus sieben Orten (Wurzel, `docs`, `docs/entwurf`, Symlink, Nebenordner, Unterordner des Nebenordners, `.git`), Merge und Auto-Merge, drei Köpfe; nebenbei behoben: eine `docs/STATUS.md` mit Platzhalter hielt den alten Haken fälschlich an.
- V2 und K-d in 22 Fällen und einem Bare-Repository, alt gegen neu: Unterordner, Symlink, `-C` absolut und relativ, Nebenordner; Tests liefen im ganzen Stand, Merker unter der Wurzel des Arbeitsbaums, rot hält mit echter Meldung an, ohne Arbeitsbaum wie vorher.
- Gegenproben (die drei neuen und `a4-alle-dateien`), Zahlen (133 Kennungen, Fehlerliste zwei neue und vier nachgeführte Zeilen, 26 Stellen des Unterlagen-Tests), Unterlagen, V3, PR-Text ohne Modellnamen (Text-Wächter Exit 0).

### Nicht geprüft (Nachprüfung)

Prüfkette auf `0044a433` (lief noch), CI auf GitHub, Abschnitt „Prüfung“ im PR-Text, ganzes `tests/haken.test.mjs` und `pnpm run lint`, Lint mit echtem ESLint aus einem Unterordner, ob das Ersetzen der PR-Nummer in `scripts/beleg.mjs` als Übertrags-Pfad zählt.

### Ideen (Nachprüfung)

3. **Push-Wächter: Git-Fehler ist nicht „Quelle fehlt“.** Der `catch` in der Schleife lässt jeden Git-Fehler als „gibt es nicht“ durch; daran hing N1. Besser vor der Schleife prüfen, ob das Repository lesbar ist (`rev-parse --git-dir`), und sonst anhalten; der Fall „kein Repository“ (Tests mit leerem Ordner) bleibt frei. Für PR E.

### Für meine Anleitung (Nachprüfung)

3. Punkt 10: Setzt eine Korrektur Optionen vor oder hinter die Optionen eines Befehls (`-C`, `--git-dir`, `--work-tree`), jede Option mit relativem Wert aus einem Unterordner proben, alt gegen neu.

Proben im Scratchpad der Sitzung, Ordner `sp-a2-nach/`: `pw/probe.mjs` und `pw/probe2.mjs` (Push-Wächter), `fix/v.patch` (Vorschlag zu N1), `bw/probe.mjs` (Beleg-Wächter), `text-probe.mjs` (Text-Wächter am PR-Text).

### Was daraus wurde (Nachprüfung)

- **N1** behoben: Der Push-Wächter setzt `-C <wurzel>` nur, wenn Git von der Wurzel aus dieselbe Wurzel und dasselbe Repository sieht (`--show-toplevel` und `--absolute-git-dir`, also strenger als der Vorschlag: auch ein relatives `--git-dir`, das zufällig auf ein anderes Repository zeigt, fällt auf); sonst bleibt alles im Ordner wie vor A2. Testfall mit beiden Schreibweisen im Test „Push-Wächter prüft die Commits der Quelle im Wegwerf-Repository“; Gegenprobe `a2-wurzel-ungeprueft`, Kennungen jetzt 134.
- **N2** behoben: Die Messwerte zählen alle Punkte beider Durchgänge, K-f mit Grund, wieso er nicht zählt; dieser Abschnitt steht im Bericht.
- **N3, N4:** ins BACKLOG für PR E (selber Eintrag wie K-a).
- **Fragen:** Der `technik-pruefer` startet „Vorausdenken“ nach A2, sobald der PR offen ist und die CI läuft; die Zeile in `STATUS.md` stimmt damit beim Merge. Die Platzhalter ersetzt Claude gleich nach dem Anlegen des PR.
- **Idee 3:** ins BACKLOG für PR E (selber Eintrag).
- **Für meine Anleitung 3:** übernommen in `.claude/agents/schluss-pruefer.md` (seit Werkzeug-PR E als Matrix und Fallliste in `docs/haken-proben.md`): „`--git-dir` und `--work-tree` relativ“.

## Nachprüfung 2 (Kopf `f21803ad`, 07.12.2026)

Gleicher Helfer, gleiche Stufe, nur der Diff `0044a433..f21803ad` (N1, N2 und Unterlagen). Ergebnis: **bereit mit kleinen Punkten.** N1 und N2 sind behoben, nichts blockiert den Merge, nichts muss vorher behoben werden.

### BACKLOG (Nachprüfung 2)

- **Z1 – Die strengere Hälfte von N1 hat keinen Test** (`.claude/hooks/push-waechter.mjs`, `tests/haken.test.mjs`). Mutation in einer Kopie: `--absolute-git-dir` gestrichen (der alte Vorschlag). Der Test und die Gegenprobe `a2-wurzel-ungeprueft` bleiben grün. Fall: `cwd` = `arbeit/unten`, fremder Autor, `git --git-dir=../.git --work-tree=<arbeit absolut> push origin claude/fremd`, über der Wurzel liegt ein zweites Repository; Kopf Exit 2, ohne `--absolute-git-dir` Exit 0. Zusatzfall geprobt (rot mit der Mutation, grün mit dem Haken); eine eigene Gegenprobe bräuchte eine neue Prüfkette, darum PR E.
- **Z2 – Zwei neue Sätze sind ungenau.** Fehlerliste und Kommentar im Push-Wächter sagen, ein relatives `--git-dir` *oder `--work-tree`* lenke ins Leere; das gilt nur für `--git-dir` (mit `--work-tree=..` allein hielt auch der Haken von `0044a433` bei fremdem Autor an). Im BACKLOG heißt es bei N4 „wie vor A2“; richtig ist „wie vor der Korrektur zu V2“, dazu der Fehlalarm bei einem sauberen Commit mit `--git-dir=../.git --work-tree=..` aus einem Unterordner.
- **Z3 – Zwei alte Durchlässe, beide gleich auf `test-live`.** `GIT_DIR=<anderes Repository>/.git git push origin claude/x` (auch mit `env`) aus einem anderen Ordner: Exit 0 bei fremdem Autor, weil `befehl-teile.mjs` den Vorsatz wegwirft. Relatives `GIT_OBJECT_DIRECTORY` oder `GIT_COMMON_DIR` in der Umgebung des Hakens, `cwd` im Unterordner: ebenso Exit 0 (hier nicht gesetzt). Idee 3 fängt das allein nicht: `rev-parse --verify --quiet` endet dort mit Exit 1 wie bei „Quelle fehlt“.

### Fragen (Nachprüfung 2)

- Der Lauf auf `0044a433` trägt im Laufprotokoll `commitAmEnde: …+geändert`, weil während des Laufs Dateien geändert wurden; im PR-Text bitte nur den Lauf auf dem Endstand nennen und bis zu dessen Ende nichts im Ordner ändern.
- Das Log der Gegenprobe `a2-wurzel-ungeprueft` ist eine Minute älter als der Commit; der eigene Lauf mit dem alten Haken bestätigt das Ergebnis.

### Geprüft und in Ordnung (Nachprüfung 2)

- Die 22 Fälle alt gegen neu: beide `--git-dir`-Fälle alt Exit 0, neu Exit 2; die übrigen 20 und das Bare-Repository gleich.
- 23 Grenzfälle, ob die zweite Abfrage abschwächt: kein Fall, in dem neu durchlässt, wo `test-live` anhält; fünf Fälle hält neu an, wo alt durchließ (`-C unten --git-dir=../.git …`, Symlink auf den Unterordner, Nebenordner, `GIT_DIR=../.git GIT_WORK_TREE=..` in der Umgebung des Hakens); „strenger als der Vorschlag“ stimmt.
- Testfall mit dem Haken aus `0044a433` rot, mit dem Kopf grün; Gegenprobe erkannt.
- Messwerte (12 von 13 Punkten, K-f mit Grund), 134 an allen Stellen, BACKLOG und `STATUS.md`, Abschnitt „Nachprüfung“ treu wiedergegeben, Satz in der Anleitung, PR-Text ohne Modellnamen.

### Nicht geprüft (Nachprüfung 2)

Ende der Prüfkette auf `f21803ad`, CI auf GitHub, Abschnitt „Prüfung“ im PR-Text, ganzes `tests/haken.test.mjs` und `pnpm run lint` (belegt die Prüfkette), der Rest des PR außerhalb dieses Diffs.

### Ideen (Nachprüfung 2)

4. **PR E, Wächter und `GIT_*`:** Der Push-Wächter hält einen Push mit Vorsatz `GIT_DIR=`, `GIT_WORK_TREE=`, `GIT_OBJECT_DIRECTORY=` oder `GIT_COMMON_DIR=` an (im Rohtext suchen) und startet seine eigenen Git-Aufrufe ohne relative `GIT_*` der Umgebung oder hält bei ihnen an. Das schließt Z3 und macht Idee 3 vollständig. Nicht geprobt.

### Für meine Anleitung (Nachprüfung 2)

4. Punkt 10: Wird ein eigener Vorschlag strenger umgesetzt, die Mutation „zurück auf den Vorschlag“ gegen den neuen Testfall proben; bleibt er grün, fehlt ein Fall für den strengeren Teil.
5. Punkt 10: Bei Wächtern mit Git-Aufrufen Vorsätze `GIT_*=` vor dem Befehl und relative `GIT_*` in der Umgebung des Hakens mitproben, immer auch gegen `test-live`.

Proben im Scratchpad der Sitzung, Ordner `sp-a2-nach2/`: `pw/probe.mjs` (22 Fälle), `pw/probe3.mjs` mit Varianten gegen `test-live` und den alten Vorschlag, `mut.patch` und `test.patch` (Z1).

### Was daraus wurde (Nachprüfung 2)

- **Z1** behoben: Zusatzfall im Test „Push-Wächter prüft die Commits der Quelle im Wegwerf-Repository“ (relatives `--git-dir` mit absolutem `--work-tree`, Repository über der Wurzel), vor dem Einbau gegen die Mutation ohne `--absolute-git-dir` geprobt. Eine eigene Gegenprobe kommt mit PR E.
- **Z2** behoben: Kommentar in `.claude/hooks/push-waechter.mjs`, Satz in der Fehlerliste und N4 im BACKLOG berichtigt.
- **Z3:** ins BACKLOG für PR E (selber Eintrag wie K-a) und in `STATUS.md` unter „Als Nächstes“.
- **Fragen:** Der PR-Text nennt nur die Prüfkette auf dem Endstand; während ihres Laufs blieb der Ordner unverändert. Die Gegenprobe lief auf demselben Stand von Haken, Test und Gegenprobenliste, der danach committet wurde; geändert wurden währenddessen nur Unterlagen.
- **Idee 4:** ins BACKLOG für PR E (selber Eintrag).
- **Für meine Anleitung 4:** übernommen in `.claude/agents/schluss-pruefer.md`: „zurück auf den Vorschlag“.
- **Für meine Anleitung 5:** übernommen in `.claude/agents/schluss-pruefer.md` (seit Werkzeug-PR E als Matrix und Fallliste in `docs/haken-proben.md`): „`GIT_*` in der Umgebung“.
