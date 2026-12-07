# Code-Prüfung Werkzeug-PR E, Schritt 3d („Push nach cd, sudo und env wie getopt“)

Stand: 07.12.2026. Helfer: `code-pruefer` (opus / high). Geprüft: Commit `2dfd2266` (Basis `0d8afeeb`) als Kopie (`git archive`). Der Branch stand am Ende auf `0a86d4cd`; der ändert `push-waechter.mjs` und `befehl-teile.mjs` nicht, die Befunde gelten also auch dort.

**Ergebnis:** Mit Änderungen. Drei Fehler im neuen Code lassen einen Push im falschen Ordner oder nach `main` still durch (V1 bis V3), dazu eine alte Lücke (V4). Nichts ist kaputt: Unit-Satz 680/680, Gegenproben `e3d` 43/43.

**Wie geprobt:** Zwei Wegwerf-Repositories, „eins“ sauber, „zwei“ mit einem Commit von fremdem Autor. Jeder Befehl lief in echtem bash 5.2.21 mit einem Ersatz-`git`, das bei `push` nur `pwd -P` ausgibt, danach durch den Wächter. „Loch“ heißt: bash pushte in „zwei“, der Wächter gab Exit 0.

## Vor dem Merge beheben

**V1: `&&` am Zeilenende zählt als neue Kette** (`.claude/hooks/befehl-teile.mjs`, Zählung `kette` in `lesen`).
- Nach `&&`, `||` und `|` geht die Liste in bash über Zeilenumbrüche, Leerzeilen und Kommentare weiter. `lesen` zählt beim Zeilenumbruch trotzdem eine neue Kette; ein `cd` auf der nächsten Zeile gilt dann als „Anfang einer Kette“ und damit als sicher.
- Löcher (Start in „zwei“): `false &&⏎cd <eins>; git push …`, dasselbe mit `# Kommentar` hinter `&&` oder mit Leerzeile, `git diff --quiet HEAD~1 &&⏎  cd <eins>⏎git push …`.
- Vorschlag (in der Kopie geprobt, alle vier halten an, `cd x &&⏎git push` geht weiter durch): Merker `offen` nach `&&`, `|`, `||`; beim Zeilenumbruch nur `kette++`, wenn nicht offen. Fälle in `PW_CD`, Gegenprobe.

**V2: `~` in Anführungszeichen gilt als HOME** (`push-waechter.mjs`, Ziel mit `~`).
- `lesen` entfernt die Anführungszeichen; `"~"`, `'~/x'` und `\~` sehen dann aus wie ein freies `~`. bash setzt dort nichts ein, `cd` scheitert, mit `;` läuft der Push im ungeprüften Startordner.
- Löcher: `cd "~"; git push …`, `cd '~/'; …`, `cd \~; …`, `cd "~"/unten; …`.
- Vorschlag: Fängt das Ziel mit `~` an und steht ein zitiertes `~` im Befehl, anhalten. Fall und Gegenprobe.

**V3: `env -S` trennt bei `\_` nicht** (`befehl-teile.mjs`, `envTeilen`).
- In GNU env 9.4 ist `\_` außerhalb von "…" ein Worttrenner (Quelle `src/env.c`, gemessen: `env -S 'printf\_[%s]\_a'` gibt `[a]`). `envTeilen` macht daraus ein Wort mit Leerzeichen.
- Löcher: `env -S 'pkill\_node'` (Prozess-Wächter), `env -S 'git\_push\_origin\_main'` (Push-Wächter, bash pushte wirklich), `env -S 'pnpm\_run\_check'` (lange Prüfungen).
- `${VAR}` setzt env selbst aus der Umgebung ein: `env -S '${X} node'` geht durch, wenn X nur in der Umgebung steht.
- Harmlos: `#` am Wortanfang und `\c` beenden in GNU den Text.
- Vorschlag: `\_` außerhalb von "…" beendet das Wort; `${` im Wert von `-S` macht das Ergebnis unbekannt (streng). Die Mutation „Backslash-Zweig entfernt“ blieb grün, es fehlt ein Test.

**V4 (alt): Befehl als ein Wort in `watch`, `script -c`, `flock -c`, `su -c`.**
- Push-Wächter Exit 0, bash führte den Push aus: `watch -n 99999 'git push origin main'`, `script -qc 'git push origin main' /dev/null`, `flock /tmp/l -c 'git push origin main'`. `su -c '…'` ebenso Exit 0. Gleiches gilt für `pkill` und `pnpm run check`.
- Die Matrix probt nur `watch -n 1 <wörter>`, nicht die übliche Form mit Anführungszeichen.
- Vorschlag: `watch` liest die restlichen Wörter verbunden wie `sh -c`; `script/flock/su/runuser -c <text>` wie `bash -c`. Umschreibung „watch (zitiert)“ in die Matrix.

## Später

**S1: weitere Formen, bei denen bash anders rechnet** (alle geprobt, alle Loch):
- `set -P` oder `set -o physical` vor `cd link/..` (bash rechnet physisch, der Wächter logisch).
- `export HOME=<zwei> && cd && git push …` (der Wächter nimmt das HOME des Hakens).
- `export CD\PATH=…` oder `CD""PATH=…`: Die CDPATH-Suche nimmt den Rohtext, die GIT_*-Suche entfernt vorher Anführungszeichen und Backslashes.
- `pushd <zwei>; dirs -c; popd; git push …` (`dirs -c` leert den Stapel, popd scheitert).
- Scheiternde Umleitung am cd (`cd <eins> >/gibtsnicht/x; …`, `<fehlt`, `>&7`): cd läuft nicht.
- `trap 'cd <zwei>' DEBUG; git push …`, `enable -n cd; …`.
- `\r` im Text (für bash Teil des Worts), `c${X}d <zwei>` (nur `startsWith('$')` geprüft).
- Vorschlag: vor dem Push anhalten bei `set` mit P oder `physical`, `shopt`, `dirs`, `trap`, `enable`; bei jeder Angabe von HOME, PWD, OLDPWD, CDPATH (Text ohne Anführungszeichen); bei `\r` und bei `$` oder Backtick irgendwo im Programmwort; Umleitungen an cd, pushd, popd nur nach `/dev/null`, `>&1`, `>&2`. Billig wäre auch ein Halt bei `rm`, `mv`, `rmdir`, `git worktree` vor dem cd.

**S2 (alt, gleiche Fehlerart wie der sudo-Fund): weitere Vorsätze mit Schalterwert.** Durch den Prozess-Wächter gehen `exec -a x pkill node`, `xargs --max-args 1 pkill`, `xargs --delimiter , pkill`, `ionice --class 3 pkill node`, `stdbuf --output L pkill node`; `exec -a x pnpm run check` und `ionice --class 3 pnpm run check` auch am Wächter für lange Prüfungen. Vorschlag: `schalterLesen` mit Tabellen auch für exec, xargs, ionice, stdbuf, watch, timeout. `parallel` und `nsenter` fehlen noch im BACKLOG.

**S3: Meldungen.** `cd -P x`, `cd -e x`, `cd -@ x` melden „Mehr als ein Ziel“; `cd ~+`, `cd ~-` melden „Heimatordner eines anderen Benutzers“; eine Datei als Ziel heißt „gibt es nicht“; der Halt „nicht einfach“ zählt alle Gründe auf statt des gefundenen. Häufigster Fehlalarm: `cd X && git push … 2>&1 | tail -3` hält wegen der Pipe an, obwohl sie den Ordner nicht ändert.

**S4: Lücken in den Tests.** Grün blieben die Mutationen: `popd` mit Angaben entfernt (`pushd x && popd -n && push` fehlt), Halt „`~` ohne HOME“ entfernt, Backslash-Zweig von `envTeilen` entfernt, `T` aus `SUDO.kurz` und `--group` aus `SUDO.lang` gestrichen, `--` in `vorsaetzeAb` entfernt, `roh.length === teile.length` entfernt (nur Absicherung). Rot und gedeckt: `pushd` ohne Ziel, `cd` ohne HOME, `ketten` leer, `-u` ohne Wert bei env.

## Geprüft und in Ordnung

- Unit-Satz 680/680, `tests/haken.test.mjs` 24/24, Gegenproben `e3d` dreimal 43/43, `git show --check` sauber.
- sudo-Tabellen gegen sudo 1.9.15p5 (`src/parse_args.c`): stimmen, nur `--no-update` fehlt (ohne Wert, ohne Wirkung). env gegen coreutils 9.4: Schalter stimmen; `-a/--argv0` gibt es in 9.4 nicht (Wächter strenger, schadet nicht).
- Gegen echtes bash richtig: logische Symlinks, `..` hinter fehlendem Ordner, pushd/popd-Stapel über zwei Ebenen, `cd ''`, `cd -L --`, Kommentar, Zeilenfortsetzung, Heredoc, mehrere Pushes, `git -C ../x push` nach cd, CDPATH aus der Umgebung, cd als Funktion oder alias, `builtin cd`, `time cd`, `{ cd; }`, `eval 'cd …'` (halten an), `OLDPWD=…; cd -`.
- `einfach` richtig falsch bei Klammern, Pipes, `||`, `&`, `$( )`, Backticks, Steuerwörtern, alias, Zuweisung allein, Vorsatz vor cd, Shell-Eingaben, `find -exec`.

## Nicht geprüft

Ob Claude Code dem Haken den logischen oder physischen Pfad als `cwd` gibt (zählt nur bei Startordnern mit Symlink); Lint mit der echten Konfiguration; `scripts/haken-vergleich.mjs`; Beleg- und Text-Wächter mit `watch '…'`.

## Ideen

1. Eine Probe „bash gegen Wächter“ als Test: Ersatz-`git`, das bei `push` nur `pwd -P` ausgibt; als Matrix-Achse für den Push-Wächter hätte das V1, V2 und S1 gleich gefunden.
2. getopt-Tabellen aus den echten Schalterlisten prüfen: Ein Test leitet aus den Kurzschalter-Zeichenketten (z. B. sudo `+Aa:BbC:c:D:…`) ab, welcher Buchstabe einen Wert nimmt, und vergleicht mit den Tabellen; dieselbe Form für exec, xargs, ionice, stdbuf, watch (S2). Die Fehlerart „Schalterwert wird Programm“ kam jetzt zum dritten Mal.

## Für meine Anleitung

1. Bei Haken, die Shell-Semantik nachrechnen, jede Form gegen echtes bash mit einem Ersatzprogramm proben, das seinen Ordner ausgibt. Pflichtformen: Trenner am Zeilenende, Anführungszeichen um `~` und Muster, Shell-Optionen (`set -P`), Umgebungsvariablen, die das eingebaute Kommando liest (HOME, CDPATH, PWD), scheiternde Umleitung.
2. Ein Ersatz-`git`, das nur `pwd` ausgibt, sieht `git -C` nicht: `-C` nachbilden oder solche Fälle von Hand bewerten.

## Was daraus wurde

Stand 07.12.2026, Entscheidung Claude.

| Vorschlag | Entscheidung |
|---|---|
| V1 | behoben im Nachtrag zu Schritt 3d: Nach `&&`, `\|\|` und `\|` bleibt die Kette über Zeilenumbrüche, Leerzeilen und Kommentare offen (`lesen` in `befehl-teile.mjs`); Fälle in `tests/haken.test.mjs`, Gegenproben `e3d-v1-zeilenende-neue-kette` und `e3d-v1-offen-bleibt` |
| V2 | behoben im Nachtrag zu 3d: `~` in Anführungszeichen oder nach `\` hält streng an (`wechseln` im Push-Wächter); Fall und Gegenprobe `e3d-v2-tilde-zitiert` |
| V3 | behoben im Nachtrag zu 3d: `\_` trennt außerhalb von "…" wie ein Leerzeichen und ist in "…" ein Leerzeichen (`envTeilen`). `${VAR}` im Wert von `-S` hält nicht eigens an: Es zählt wie `$VAR` als Programm in der Shell (Push-Wächter streng, Prozess-Wächter nicht), als Grenze im Kommentar von `envTeilen` vermerkt. Fälle, Matrix-Zeile „env -S mit \_“, Gegenproben `e3d-v3-unterstrich-im-wort` und `e3d-v3-unterstrich-in-anfuehrungszeichen` |
| Fund beim Beheben | Die Matrix-Zeile „env -S mit \_“ fand, dass vier der fünf Bash-Wächter im rohen Befehl mit `\b` suchten (Vorfilter von Push-Wächter und Wächter für lange Prüfungen, „Programm erst zur Laufzeit“ in Prozess- und Text-Wächter; der Beleg-Wächter sucht ohne `\b`): `git\_push`, `A=1\_pnpm`, `$(echo\_pkill)` und `\_title=` gingen an den Vorfiltern vorbei. Behoben mit `suchText` (`befehl-teile.mjs`) an jeder solchen Stelle, auch in `skriptMit`, wenn der Inhalt eines Skripts unbekannt ist und darum im ganzen Befehl gesucht wird; Gegenproben `e3d-v3-skript-unbekannt`, `e3d-v3-push-vorfilter`, `e3d-v3-lang-vorfilter`, `e3d-v3-prozess-programm-aus-text`, `e3d-v3-text-programm-aus-text`; Lehre in `docs/fehler-nicht-wiederholen.md` |
| V4 | behoben in Schritt 3f: `su -c`, `runuser -c`, `flock … -c`, `script -c` und `watch '…'` geben ihren Code an `sh -c` weiter (`nach` in der Tabelle `VORSATZ`), `watch -x` führt direkt aus; Matrix-Zeilen „watch (zitiert)“, „watch -x“, „script -qc“, Gegenproben `e3f-su-code-fehlt`, `e3f-flock-code-fehlt`, `e3f-watch-ohne-sh` |
| S1 | behoben in Schritt 3h. Vor dem Push hält der Wächter an bei: `set` mit P oder `physical`, `shopt`, `dirs`, `enable`; `trap` mit Code hielt schon vorher an, weil der Leser den Code als eigenen Aufruf liest (eine Gegenprobe ohne `trap` in der Liste blieb grün, darum steht es dort nicht mehr); HOME, PWD oder OLDPWD im Befehl neben einem Ordnerwechsel; `\r`; `$` oder Backtick im Programmwort; Umleitungen an cd, pushd, popd außer nach `/dev/null`, `>&1`, `>&2`. Billig genug, darum gleich mit statt ins BACKLOG: `rm`, `mv`, `rmdir`, `ln` und `git worktree` vor dem Ordnerwechsel. Ein cd in einer Pipe hält an, weil es in einer Unterschale läuft. CDPATH suchte schon seit dem Nachtrag zu 3d ohne Anführungszeichen; jetzt gibt es dazu Fälle mit `CD""PATH` und `CD\PATH`. Bewusste Grenzen stehen im Kommentar über `ORDNER_HINWEIS`: `cp`, `rsync`, `tar` und Ähnliche, die Ordner anlegen oder ersetzen. Alle neuen strengen Fälle sind in echtem bash geprobt (`tests/haken.test.mjs`); Gegenproben `e3h-pipe-cd`, `e3h-umleitung-…`, `e3h-home-pwd`, `e3h-set-p`, `e3h-dirs`, `e3h-rm-vor-cd`, `e3h-worktree-vor-cd`, `e3h-wagenruecklauf`, `e3h-laufzeit-vor-push`, `e3h-cdpath-zitiert` |
| S2 | behoben in Schritt 3f: Alle Vorsätze lesen ihre Schalter aus einer Tabelle (`VORSATZ`: getopt-Zeichenkette, lange Schalter mit, ohne und mit freiwilligem Wert, abgekürzte lange Schalter wie getopt); nach einem unbekannten Schalter gilt das Programm als erst zur Laufzeit bekannt (jeder Wächter hält an, sobald sein Stichwort im Befehl steht). Gegenproben `e3f-getopt-buchstabe-fehlt`, `e3f-optional-wie-lang`, `e3f-plus-permutiert` und weitere |
| S3 | behoben in Schritt 3h. Schalter werden vor der Zahl der Ziele geprüft (`cd -P x` meldet den Schalter). `~+` und `~-` haben eine eigene Meldung, eine Datei als Ziel heißt „ist kein Ordner“. Der Halt „nicht einfach“ nennt den gefundenen Grund (`grund` aus `befehlLesen`). Eine Pipe hinter dem Push hält nicht mehr an: Pipes gelten als einfacher Aufbau, nur ein cd in der Pipe hält an. Gegenproben `e3h-schalter-zuerst`, `e3h-tilde-plus`, `e3h-kein-ordner`, `e3h-grund`, `e3h-pipe-erstes-glied`, `e3h-pipe-nicht-einfach` |
| S4 | Fälle im Nachtrag zu 3d (popd -n, `~` ohne HOME, Backslash in `env -S`), Gegenproben `e3d-s4-popd-mit-angaben` und `e3d-s4-tilde-ohne-home`. `--` vor dem Programm bleibt ohne eigene Gegenprobe: Fehlt die Zeile, nimmt `schalterLesen` das `--` als unbekannten langen Schalter, und die Schleife endet am nächsten Wort wie vorher. Anders wird es nur bei `sudo -- -x git` (Programm „-x“): Dann gilt `git` als Programm, also strenger. Geprobt mit einer Kopie ohne die Zeile. Die Tabellen-Mutationen deckt Idee 2 |
| Idee 1 | umgesetzt in Schritt 3h als Test „Ordnerwechsel gegen echtes bash mit Ersatz-git“ (`tests/haken.test.mjs`). Das Ersatz-git rechnet `git -C` nach und schreibt das Repository auf, aus dem echtes git pushen würde. Der Test prüft zuerst die Tabelle der Fälle gegen bash. Dann läuft jeder Fall von beiden Startordnern, so wie er dasteht und mit getauschten Zielen: rund 370 Proben, je acht zugleich, gut 2 s. Pusht bash in den Ordner mit fremdem Autor, muss der Wächter anhalten. Die Gegenproben `e3h-bash-…` erwarten nur diesen Test und zeigen: Er findet V1, V2 und S1 allein |
| Idee 2 | umgesetzt in Schritt 3f: `tests/haken-schalter.test.mjs` sucht die getopt-Zeichenkette jedes installierten Vorsatzes in seiner Programmdatei und vergleicht die langen Schalter mit seinem Hilfetext; bei den eingebauten Befehlen (`exec`, `command`, `time`, `builtin`) mit `help -s`. Abweichungen zwischen Hilfe und Programm stehen als geprobte Ausnahmen im Test |
| Anleitung 1 | übernommen in `.claude/agents/code-pruefer.md` „Shell-Proben“ |
| Anleitung 2 | übernommen in `.claude/agents/code-pruefer.md` „sieht `git -C` nicht“ |
