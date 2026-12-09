# Haken-Proben: Fallliste und Ablauf

Stand: 07.12.2026 (Werkzeug-PR E, Schritte 1 bis 3f und Funde der Code-Prüfungen zu Schritt 2, 3d und zum Schluss). Für jeden PR, der einen Bash-Haken in `.claude/hooks/` ändert, und für alle, die ihn prüfen (`code-pruefer`, `schluss-pruefer`). Anlass: In Werkzeug-PR A2 fanden die Prüfer elf Haken-Fehler, sieben davon auf derselben Achse (wo steht `cwd`, wie findet Git das Repository), und in drei Runden des Tier-PR immer neue Umschreibungen. Statt jede Form von Hand zu proben, laufen sie jetzt als feste Fälle.

## Ablauf

1. **Matrix** (läuft in `pnpm test`, gut 5 s): `tests/haken-proben.test.mjs` lässt jeden Fall aus `tests/haken/faelle.mjs` im selben Prozess laufen, mit derselben Fehlerbehandlung wie als Haken.
   - Jeder Grundfall jedes Bash-Wächters („soll anhalten“ und „brauchen wir“) in jeder Umschreibung aus `tests/haken/umschreibungen.mjs`.
   - Push- und Beleg-Wächter in jedem Git-Umfeld aus `tests/haken/umfeld.mjs`.
   - Bekannte Lücken stehen mit Grund und Plan in `LUECKEN` und `GIT_LUECKEN`. Schließt sich eine, wird der Test rot („Lücke geschlossen“): Eintrag streichen. Ein Eintrag ohne passenden Fall ist auch rot (Tippfehler im Schlüssel).
   - Fälle, die ein Wächter mit Absicht strenger entscheidet, als ihr Ziel allein verlangt, stehen mit Grund in `STRENG` und `GIT_STRENG` (z. B. ein sauberer Commit, gepusht mit `GIT_DIR=`: hält an, weil Git dann anderswo nachsieht, als der Wächter prüft).
2. **Vergleich alt gegen neu** (von Hand, gut 70 s): `node scripts/haken-vergleich.mjs [--alt <ref>] [--neu <ref>]`, Standard `origin/test-live` gegen die Arbeitskopie. Dieselben Fälle laufen als Programm gegen beide Stände. Jeder Wechsel von „hält an“ zu „lässt durch“ ist eine Abschwächung (Exit 1), Abstürze auch. Ausnahme: Soll der Fall laut Matrix durchgehen (`soll: 0`), ist es ein behobener Fehlalarm; er wird eigens gemeldet, macht den Lauf aber nicht rot. „Strenger“ wird nur gemeldet. Beides prüfen, ob gewollt. Vor jedem PR, der einen Bash-Haken ändert, und in der Schlussprüfung. Geprobt am 07.12.2026: ein abgeschaltetes Force-Push-Verbot gab 34 Abschwächungen.
3. **Gegenproben** (von Hand): `node scripts/gegenprobe.mjs haken [--kennung <anfang>]` baut absichtliche Fehler in eine Kopie ein (`tests/gegenproben/haken.mjs`) und verlangt, dass genau der dafür gedachte Test rot wird. Jeder neue Testfall eines Hakens bekommt hier eine Gegenprobe: Ein Fall, der auch mit dem alten Haken grün ist, schützt nichts (Nachprüfung Fleisch-Paket 1, N1).

## Achsen der Matrix

- **Umschreibungen** (für die Shell derselbe Aufruf): Programm mit Pfad, `bash -c`, `sh -lc`, Shell mit Pfad, `eval`, Klammer, Block, `&&`, `||`, `;`, neue Zeile, Zeilenfortsetzung, Pipe, Umleitung, Hintergrund, `$(…)`, Backticks, `if`, Vorsatz `A=1`, `env`, `env` mit Pfad, `time`, `nohup`, `exec`, `command`, `sudo -E`, `sudo -u root`, `env -S '…'`, `env -S` mit `\_` statt Leerzeichen, `setsid`, `nice` (auch `nice -5`), `timeout`, `stdbuf` (auch `--output L`), `ionice` (auch `--class 3`), `watch` (auch zitiert und mit `-x`), `script -qc`, `flock` (auch mit `-c`), `su -c`, `runuser -u`, `exec -a`, `chrt`, `taskset`, `strace`, `trap '…'`, `coproc`, Anführungszeichen mitten im Wort (`gi""t`), `xargs` (auch `--max-args 1`), `find -exec` (auch mit Pfad und mit Programm aus einer Variablen), `$(which …)`, `command -v` in Backticks, Programm aus einer Variablen (auch mit `export` und Pfad, mit `$(which …)` und weitergereicht an `bash -c`), Shell-Eingaben (Heredoc in `bash` und `sh -s`, Here-String, Pipe von `echo`, `printf` und `cat` in eine Shell, `bash -o …` mit Heredoc und mit `-c`), `alias` und Skripte anderer Sprachen (`python3 -c`, `node -e`, `python3` mit Heredoc). Die drei Skriptformen stehen für Push- und Prozess-Wächter in `STRENG`: Dort hält auch ein erlaubter Befehl im Skript an (nächster Abschnitt).
- **Git-Umfelder:** Wurzel, Unterordner, Nebenordner (`git worktree`), Symlink, `-C` relativ (auch aus einem Unterordner), `--git-dir` und `--work-tree` relativ (auch von außerhalb des Arbeitsbaums: dort nennt Git relative Pfade ab dem Aufrufordner), Vorsatz `GIT_DIR=` und `env GIT_DIR=`, Vorsatz für jede weitere Variable aus `GIT_PFAD_VARIABLEN` und für `GIT_ALTERNATE_OBJECT_DIRECTORIES` (alle in `GIT_STRENG`: Der Push-Wächter hält jede `GIT_*`-Angabe im Befehlstext an), `GIT_LITERAL_PATHSPECS=1` in der Umgebung (auch aus einem Unterordner), `cd` davor, `cd` und `pushd` aus dem Ordner darüber (mit `&&` und `;`, mit `popd`, über `~`, in den Unterordner, zurück aus dem Unterordner, in den Nebenordner, über den Symlink), dazu `(cd … && git push)` und `env -C` in `GIT_STRENG` (nächster Abschnitt).
- **Ziele im Push-Umfeld:** fremder Autor, Leerzeichen am Zeilenende im Unterordner, Pass-Datei mit Umlaut im Namen, Unit-Tests rot nur im Stand des Commits (die Arbeitskopie wäre grün), sauberer Commit.
- **Ziele im Beleg-Umfeld:** Merge und Auto-Merge mit neuer Zeile `#NNN` gegen dieselbe Zeile mit echter Nummer.

## Shell-Eingaben und Skripte (Schritt 3c)

- **Shell-Eingaben** liest `befehl-teile.mjs` als Befehl, wenn der Text feststeht: `bash <<'EOF'`, `sh -s <<EOF`, `bash <<< '…'`, `bash -`, `source /dev/stdin`, `echo '…' | bash`, `printf … | sh`, `cat <<'EOF' | bash`, `… | tee | bash`. Variablen mit festem Wert aus demselben Befehl werden eingesetzt, `alias NAME=WERT` wie eine Variable.
- **Skripte anderer Sprachen** (python, node, perl, ruby, php, awk, bun, deno, tsx mit `-c`, `-e`, `--print`, `eval` oder Code von der Standardeingabe) liest kein Wächter als Befehl. `befehlLesen` liefert ihren Text als `skripte`, und jeder Wächter hält an, sobald darin seine Stichwörter stehen (Tabelle). Die Meldung empfiehlt für reine Textänderungen das Datei-Werkzeug (Edit, Write); ein Probeskript als Datei im Scratchpad (`node <pfad>.mjs`) ist frei.
- **Inhalt unbekannt** (`curl … | bash`, `git log | python3`, `bash <(…)`, `source <(…)`, `bash < <(…)`): Dann prüft der Wächter seine Stichwörter im ganzen Befehl.

| Wächter | hält ein Skript an mit |
|---|---|
| Push | `git` und `push` (nicht `.push(`, nicht `push-waechter`) |
| Prozess | `kill`, `pkill`, `killall`, `killpg`, `skill`, `fuser`, `kill-port` |
| lange Prüfungen | `pnpm`, `npm` oder `yarn` mit `check`, `test:full`, `test:browser` (nicht `test:browser:webkit`), `node … --run` mit einem dieser Skripte, oder `node … run.mjs` ohne `--liste` (dann gilt es als lang) |
| Beleg | `gh` oder `github` und `merge`, `dispatch` oder `workflow run` |
| Text | `gh` oder `api.github.com` und `pulls` oder `issues` und `title`, `body`, `commit_title` oder `commit_message` |

**Grenzen** (kein Wächter liest sie): Skripte aus Dateien (`bash x.sh`, `python3 x.py`, `< datei`), Text, den erst ein Programm erzeugt (`base64 -d | bash`), und Wörter, die `xargs` von der Standardeingabe anhängt.

## Ordner des Pushs (Schritt 3d)

Stehen `cd`, `pushd` oder `popd` vor einem Push, rechnet der Push-Wächter nach, in welchem Ordner der Push läuft, und prüft die Commits dort (M4a). Das geht nur, wenn `befehlLesen` den Befehl einfach nennt: nur Aufrufe mit `&&`, `;` und Zeilenumbruch dazwischen, jeder so, wie die Shell ihn ausführt (kein Steuerwort, keine Variable als Programm, kein alias, kein Vorsatz vor `cd`). Nach `&&`, `||` und `|` am Zeilenende geht die Kette in der nächsten Zeile weiter, auch über Leerzeilen und Kommentare (Code-Prüfung zu 3d, V1). Gerechnet wird mit dem Startordner, `HOME` und einem eigenen Stapel für `pushd` und `popd`; `..` nimmt wie in bash den letzten Teil des Pfads weg (logisch, ohne `-P`), aber nur, wenn es den Pfad bis dahin als Ordner gibt (in bash scheitert `cd nichtda/../x`; mit `;` danach liefe der Push im alten Ordner). Das Ziel muss es als Ordner geben. Grenze: Der Wächter sieht nach, was es beim Aufruf gibt; legt ein Befehl davor Ordner an, löscht oder verschiebt er sie, rechnet er mit dem alten Stand.

Streng (hält an, auch wenn der Push im Ziel sauber wäre): alles, was nicht einfach ist, Variablen und Muster im Ziel, `cd -`, `cd -P`, `pushd` ohne Ziel oder mit `+N`/`-n`, `popd` ohne eigenes `pushd`, mehrere Ziele, `~name`, `~` in Anführungszeichen oder nach `\` (dort setzt die Shell den Heimatordner nicht ein, `cd` scheitert; V2), `~` ohne `HOME`, ein relatives Ziel ohne `./` oder `../`, wenn CDPATH gesetzt ist (Umgebung oder Befehl), `source` und `.` vor dem Push, Ordnerwechsel nur für einen Befehl (`env -C`, `sudo -D`, `sudo -R`, `sudo -i`) und ein `cd` mitten in einer Kette mit `&&` (`true && cd x; git push …`: Das `cd` läuft nur, wenn alles davor gelingt). Die Meldung empfiehlt `git -C <ordner> push -u origin claude/<name>`.

Gerechnet wird ab dem Ordner, den Claude Code dem Haken als `cwd` mitgibt (fehlt er: `CLAUDE_PROJECT_DIR`, sonst der Arbeitsordner des Haken-Prozesses).

## Vorsätze und ihre Schalter (Schritt 3f)

Vorsätze (`sudo`, `env`, `nice`, `timeout`, `xargs`, `su`, `flock`, `watch` und weitere) lesen ihre Schalter aus der Tabelle `VORSATZ` in `befehl-teile.mjs`, so wie getopt: Kurzschalter aus der getopt-Zeichenkette des Programms (`u:` nimmt einen Wert, `h::` einen freiwilligen, gebündelt wie `-iu root`, `+` am Anfang: Schalter nur vor dem Programm), lange Schalter mit, ohne und mit freiwilligem Wert, eindeutig abgekürzt wie `--us`. Nach einem unbekannten oder mehrdeutig abgekürzten Schalter und bei einem Vorsatz ohne lesbares Programm (`strace` mit langem Schalter, `parallel`) gilt das Programm als erst zur Laufzeit bekannt (`$(sudo)`): Jeder Wächter hält dann an, sobald sein Stichwort im Befehl steht (`sudo --gibtsnicht x pkill node`), `sudo --gibtsnicht ls` geht durch. Was den Code an eine Shell gibt (`su -c`, `script -c`, `flock … -c`, `watch '…'`, `trap '…'`), liest der Wächter als Befehl.

`tests/haken-schalter.test.mjs` (in `pnpm test`) vergleicht die Tabelle mit den Programmen im Container und in der CI: Die getopt-Zeichenkette muss genau so in der Programmdatei stehen, die langen Schalter wie im Hilfetext, bei `exec`, `command`, `time` und `builtin` wie in `help -s`. Wo Hilfe und Programm abweichen, steht die am Programm geprobte Ausnahme im Test. Ein neuer Vorsatz kommt zuerst in die Tabelle, dann zeigt der Test, ob seine Schalter stimmen; fehlt das Programm im Container, gehört die Quelle der Tabelle nach `NICHT_INSTALLIERT`.

## Funde der Code-Prüfung zum Schluss (Schritt 6)

- **Programm nicht fest:** Muster im Programmnamen (`gi? push`, `g[i]t`, `{git,}`) und `{}` hinter `find -exec` oder `xargs -I` liest `befehl-teile.mjs` als jede passende Möglichkeit aus `WICHTIGE_PROGRAMME`. Ein Programm aus `$(…)` mit einer langen Prüfung im Befehl gilt auch beim Wächter für lange Prüfungen als lang.
- **Push-Wächter:** Ein Git-Unterbefehl, den Git nicht als eigenen Befehl kennt, hält an (ein Alias aus Einstellungen, `include.path` oder der Umgebung kann einen Push verstecken). Ebenso: Befehle, die vor dem Push Branches oder Einstellungen ändern; `commit-tree` mit fremdem Autor, Eltern außerhalb von `origin/…` oder einem Modellnamen; Dateien im Git-Ordner neben dem Push; Einstellungen zu remote, push, url, branch und include am Push (`-c remote.origin.push=…`); gespeicherte Umlenkungen (`remote.origin.push`, `pushurl`, `mirror`, `pushInsteadOf`); abgekürzte lange Schalter (`--force-w`, `--del`, `--mi`).
- **Beleg- und Text-Wächter:** `pfadLesen` liest `//`, `.` und `api.github.com:443` wie GitHub, `..` gilt als nicht lesbar. Merge und Auto-Merge gehen nur für PRs nach `test-live` und nur, wenn der Titel keinen Zustand wie „(Entwurf)“ oder `#NNN` trägt (Formen über `TITEL_ZUSTAND`, Fälle im Test des Beleg-Wächters). `gh alias set` und `gh alias import` halten an, ebenso `curl` und `wget` an das Repository selbst und GraphQL `updatePullRequestBranch` und `updatePullRequest`.
- **Wächter für lange Prüfungen:** Schalter mit Wert (`--reporter`, `--loglevel`), `-w` mit und ohne Wert, `bun`.

## Neue Fälle

Findet ein Prüfer eine Form, die ein Haken anders entscheidet als gewollt (eine Alltagsform, einen Fehlalarm oder eine Form aus einem echten Vorfall; ein absichtlicher Trick kommt mit Grund ins BACKLOG, `CLAUDE.md`, Haken), kommt sie als Fall in die Matrix, bevor der Haken geändert wird:

- neue Schreibweise eines Befehls → `UMSCHREIBUNGEN` (`tests/haken/umschreibungen.mjs`), dann läuft sie für jeden Wächter (so fand die Zeile „env -S mit \_“ auch die Vorfilter, die im rohen Befehl mit `\b` suchten; jede solche Suche nimmt seitdem `suchText` aus `befehl-teile.mjs`);
- neuer gesperrter oder gebrauchter Befehl → `GRUNDFAELLE` (`tests/haken/faelle.mjs`);
- neuer Ort oder neue Git-Einstellung → `pushUmfelder` oder `belegUmfelder`, dazu ein Zweig in `umfeld.mjs`, wenn ein neues Ziel nötig ist; wie Git den Ort findet, regelt für Push- und Beleg-Wächter nur `gitOrt` in `befehl-teile.mjs` (eigener Test in `tests/haken.test.mjs`), dort zuerst ansetzen;
- nicht sofort behebbar → Eintrag in `LUECKEN` oder `GIT_LUECKEN` mit Grund und Plan (PR, Schritt). Ohne Plan kein Eintrag.

## Was weiter von Hand geprobt wird

Diese Fälle deckt die Matrix (noch) nicht. Wer einen Haken baut oder prüft, probt sie selbst und sagt im Bericht, welche liefen.

1. **Zwei Listen:** „soll anhalten“ und „brauchen wir“. Für „brauchen wir“ ein `grep` über `.claude/`, `scripts/`, `tests/browser/` und `.github/` nach Befehlen, die der Haken sperrt (Prozess-Wächter, 30.11.2026). Was gebraucht wird, kommt als Grundfall mit `soll: 0` in die Matrix.
2. **Dateinamen aus Git** (Fleisch-Paket 1: drei stille Durchlässe und ein Fehlalarm): umbenannt und geändert, neu und im nächsten Commit umbenannt, Umlaut im Namen, Änderung nur im Merge-Commit, Symlink. Fälle dazu stehen in `tests/haken.test.mjs`; in der Matrix bisher nur der Umlaut.
3. **Echtes Werkzeug fragen statt annehmen** (Beleg-Wächter, 01.12.2026, W3: neun Schreibweisen gingen vorbei): `GH_DEBUG=api gh … <harmloser Pfad, der 404 gibt>` zeigt Methode und Pfad, ohne etwas zu ändern. Mindestens gebündelte Kurzschalter (`-iXPUT`), Schalter vor dem Unterbefehl (`gh -R <owner>/<repo> pr merge`), `--`, %-Kodierung im Pfad und Schalterwerte, die wie ein Unterbefehl heißen (`gh -t api api -X PUT …/merge`). Andere Wege zum selben Endpunkt: `curl` an die GitHub-API geht über den Proxy, der sich selbst anmeldet (nur lesend proben, z. B. `curl -s https://api.github.com/user`; Schlussprüfung Beleg-Wächter, V1 und K1).
4. **Eigene Proben für Merge-, Handstart- oder Push-Befehle** als Skriptdatei im Scratchpad, nicht als Shell-Zeile mit Variablen; sonst hält der Beleg- oder Push-Wächter die Probe selbst an (Push: Commit und Push im selben Aufruf). Git-Abläufe in einem Wegwerf-Repository ohne echten `git push` (Gegenstelle mit `git update-ref refs/remotes/origin/<branch> <commit>` nachstellen).
5. **Mutation „zurück auf den Vorschlag“:** Setzt Claude einen Vorschlag eines Prüfers strenger um, probt der Prüfer seinen eigenen Vorschlag gegen den neuen Testfall. Bleibt der Test grün, fehlt ein Fall für den strengeren Teil (Nachprüfung 2 A2, Z1).
6. **Lint-Schritt des Push-Wächters** mit der echten `eslint.config.mjs`, nicht nur mit der Test-Einstellung (Nachprüfung Fleisch-Paket 1, N1).
7. **Echter Fall aus einem Vorbericht:** mit dem fertigen Code gegen die echte Quelle nachfahren (z. B. `node scripts/beleg.mjs <sha>`), statt dem nachgebauten Testfall zu glauben; einen Abbruch mit `timeout -s INT` nachstellen (Beleg-Wächter, 01.12.2026, V1 und V4).
8. **Sperren und Marken:** beide Richtungen und alle Wege zum geschützten Gut auflisten (wer schreibt `dist/`, wer liest es, mit welchem Programm) und in einer Kopie SIGTERM, SIGINT, Absturz, Symlink-Pfad und eine alte PID proben.
9. **BACKLOG nachziehen:** Bringt ein PR einen Test oder ein Gegenmittel für einen Haken, `BACKLOG.md` nach dem Dateinamen des Hakens absuchen; ein alter Eintrag „ohne Testfall“ oder „fehlt noch“ veraltet sonst still (Nachführ-PR #132).

10. **Git-Variablen in der Umgebung des Hakens:** Relative `GIT_*`-Pfade liest Git je nach Variable ab dem Ordner nach allen `-C` (`GIT_DIR`, `GIT_WORK_TREE`) oder ab der Wurzel des Arbeitsbaums (Objekte, Index, Common-Dir, Alternates), nach aufgelösten Symlinks. `gitOrt` fragt darum Git selbst (`rev-parse --path-format=absolute … --git-path objects --git-path index`). Wer daran etwas ändert, probt jede Variable aus `GIT_PFAD_VARIABLEN` einzeln, auch aus einem Unterordner ohne `GIT_DIR`, und baut für jeden neuen Zweig eine Mutation ein (Code-Prüfung E2, V1). In der Matrix stehen nur die Vorsätze im Befehl; die Umgebung prüfen der `gitOrt`-Test und der Push-Fall mit `GIT_OBJECT_DIRECTORY` in `tests/haken.test.mjs`.

Wandert ein Handfall in die Matrix, wird er hier gestrichen.
