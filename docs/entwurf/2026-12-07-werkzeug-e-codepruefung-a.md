# Werkzeug-PR E: Code-Prüfung zum Schluss, Paket A (E0, E1, Schritte 3a bis 3c)

Helfer: `code-pruefer` (opus / high), 07.12.2026, auf Commit `416679f2` (Kopf am Anfang und am Ende gleich), in einer Kopie aus `git archive`. „alt“ heißt die Haken aus `origin/test-live` (`d28a1b79`), „neu“ heißt `HEAD`. Jeder Fall lief am echten Haken als Programm, mit JSON auf der Standardeingabe.

**Ergebnis:** Die Teile aus E0/E1 und 3a bis 3c sind mit Änderungen bereit. Der Vergleich zeigt keine Abschwächung, aber der Push-Wächter lässt Befehle durch, die erst zur Laufzeit entstehen, obwohl die anderen Wächter genau diese Formen inzwischen anhalten.

## Blockiert

Nichts. `node scripts/haken-vergleich.mjs` in der Kopie: 2153 Fälle, „Keine Abschwächung.“, Exit 0, 207 s.
- 53 behobene Fehlalarme, alle nachgesehen und gewollt: 39-mal `command -v pkill`, 11-mal `git push -u origin claude/x` hinter `sudo -u`, `flock`, `runuser`, `exec -a`, `ionice`, `stdbuf`, `xargs --max-args`, `chrt`, `taskset`, `strace` oder `coproc`, dazu `--git-dir`/`--work-tree` relativ mit sauberem Commit und `` `command -v kill` 1234 ``.
- 903 Fälle strenger, alle aus den gewollten Arten in STRENG und GIT_STRENG (Skripte, Heredocs, `env -C`, `alias`, `trap`, `$(which …)`) und den Beleg-Fällen mit `#NNN` in den neuen Umfeldern.

## Vor dem Merge beheben

**V1: Push-Wächter, Programm steht erst zur Laufzeit fest** (Bereich 3b; die anderen Wächter halten dieselben Formen schon an)
- Stelle: `.claude/hooks/push-waechter.mjs`, `befehlPruefen`: `push` wurde nur im selben Teil gesucht, die Wächter für Beleg, Prozess und Text suchen im ganzen Befehl.
- Proben (Ziel test-live), jeweils alt 0, neu 0: `$(echo 'git push …')`, Backticks, `eval "$(echo '…')"`, `bash -c "$(echo '…')"`, `read -r C <<< 'git push …'; $C`, `sh <(echo 'git push …')`, `source <(echo …)`. Dieselben Formen mit `pkill` oder `gh pr merge`: Prozess- und Beleg-Wächter neu 2.
- Wirkung: `main` ist auf GitHub nicht geschützt, dort ist der Push-Wächter der einzige Schutz.
- Vorschlag: Programm mit `$` oder Backtick, oder `<(` als Eingabe einer Shell: `git` und `push` im ganzen Befehl suchen und streng anhalten. In den Umschreibungen fehlen diese Arten ganz, darum blieb die Matrix grün.

**V2: `{}` als Programm und Muster im Programmnamen, alle Wächter** (Bereich 3a/3b, schon alt)
- Stelle: `.claude/hooks/befehl-teile.mjs`. `findBefehle` liefert `{}` als Programm, Muster (`?`, `[…]`, `{a,}`) im Programmnamen werden nicht behandelt.
- Proben, jeweils alt 0, neu 0: `find /usr/bin -name 'gi[t]' -exec {} push … ';'`, `echo git | xargs -I{} {} push …`, `/usr/bin/gi? push …`, `/usr/bin/g[i]t push …`, `{git,} push …`, `/usr/bin/pkil? node`, `find /usr/bin -name 'pkil[l]' -exec {} node ';'`, `/usr/local/bin/g[h] pr merge 5`, `bash <(echo 'gh pr merge 5')`.
- Vorschlag: ein Programmname mit `{}`, `?`, `*`, `[` oder `{…,…}` gilt als „Programm unbekannt“, einmal in `befehl-teile.mjs` gelöst.

**V3: Push-Wächter, fremder Autor oder neuer Stand im selben Aufruf** (schon alt)
- Stelle: `pushPruefen` (eine Quelle mit `$` wird als `HEAD` geprüft) und `COMMIT_BEFEHLE`.
- Proben, jeweils alt 0, neu 0: `V=$(git -c user.name=Fremd -c user.email=… commit-tree 'HEAD^{tree}' -p HEAD -m x) && git push origin "$V":refs/heads/claude/neu` (gepusht wird ein Commit mit fremdem Autor, im Wegwerf-Repo belegt); dasselbe mit `-p claude/fremd` und Ziel vorschau; `git update-ref refs/heads/claude/sauber claude/fremd && git push origin claude/sauber`, ebenso mit `reset --hard` und `branch -f`.
- Vorschlag: `update-ref`, `reset`, `branch -f`/`-M`, `commit-tree` und `filter-branch` halten vor einem Push im selben Aufruf an; `$V` aus `commit-tree` nur in der Form des Vorschau-Rezepts.

**V4: Push-Wächter, Force und Löschen mit abgekürzten Schaltern** (schon alt)
- Proben: `git push --force-w origin claude/sauber`, `--force-wi`, `--force-with`, `--delet`, `--del`: jeweils alt 0, neu 0. Mit `--dry-run` im Wegwerf-Repo belegt: Git meldet „(forced update)“ bzw. „[deleted]“.
- Vorschlag: ein eindeutiger Anfang von `--force-with-lease`, `--force-if-includes`, `--delete` oder `--prune` gilt als dieser Schalter.

## Später

- **S1: gh-Aliase umgehen Beleg- und Text-Wächter** (alt): `gh alias set mm 'api -X PUT repos/…/pulls/$1/merge'`, danach `gh mm 140 -f sha=…`; mit `GH_DEBUG=api` belegt. Vorschlag: `gh alias set|import` streng anhalten.
- **S2: Lange-Prüfung-Wächter:** `pnpm --reporter ndjson run check`, `pnpm --loglevel error check`, `$(echo 'pnpm run check')`, `bash <(…)`, `read …; $C` gehen durch. Wirkung gering (`beiFehler: 0`, schützt nur vor einem Abbruch nach 10 Minuten).
- **S3: `scripts/haken-vergleich.mjs` sieht einen Absturz des neuen Haken nicht:** Seit `hakenPruefen` interne Fehler in `beiFehler` umwandelt, erscheint ein Absturz als „strenger“ oder bleibt still. Vorschlag: „interner Fehler“ in stderr als eigene Klasse „Absturz“, Exit 1.
- **S4: Prozess-Wächter, `P=$!; source /tmp/datei; kill $P`** (alt): Die Datei kann P umsetzen. Selten. Vorschlag: `source` oder `.` zwischen Zuweisung und `kill $P` streng anhalten.

## Geprüft und in Ordnung

- E0: Die neuen Übertrags-Pfade in `scripts/beleg.mjs` liest weder eine Browser-Suite noch der Build; der Test hält Kennungen fest, nicht nur eine Zahl.
- `hakenPruefen` und `hakenStarten`: realpath-Vergleich, unlesbares JSON ergibt 0; die Rauchprobe startet jeden Haken als Programm.
- Halt-Würfe in catch-Blöcken: Nur der Push-Wächter verschluckt einen Halt bei Fristablauf, und `fristAus` hält am Ende trotzdem an.
- Alltagsformen ohne Fehlalarm, gewollte Halte (Prüfkette im Vordergrund, `pkill`, `kill -- -$$`, fremder Autor direkt, mit `-C` oder `cd`, Ziel test-live, Commit und Push im selben Aufruf).
- Unit-Satz in der Kopie auf `416679f2`: 693 bestanden, 0 rot.

## Nicht geprüft

Schritte 2 und 3d (nicht im Auftrag), Browser-Suiten und Build, `git remote-https` direkt.

## Ideen

1. Eine gemeinsame Regel in `befehl-teile.mjs`: Ist ein Programmname nicht fest (`$`, Backtick, `{}`, Muster, `<(` als Shell-Eingabe), meldet die Hilfe „Programm unbekannt“, und jeder Wächter sucht seine Stichwörter im ganzen Befehl. Dazu eine Umschreibungsart „zur Laufzeit“ in die Matrix.
2. Ein Matrix-Ziel „Schalter-Abkürzungen beim Push“, das jede Schreibweise zuerst mit dem echten `git push --dry-run` in einem Wegwerf-Repo prüft und danach den Wächter.

## Für meine Anleitung

1. Eigene Push- und Merge-Proben als Zeichenkette in Probe-Dateien, die über stdin an den Haken gehen, nie als verschleierte Schreibweise in der eigenen Shell. Echte Pushes nur mit `git -C <absoluter Pfad> push --dry-run` an lokale Wegwerf-Repos.
2. Das Hauptrepository ist flach: Den alten Stand holt man mit `git archive origin/test-live .claude/hooks scripts` und legt ihn mit eigenem `GIT_INDEX_FILE`, `write-tree` und `commit-tree` als Ref in der Kopie an. Erst dann läuft `scripts/haken-vergleich.mjs`.

## Was daraus wurde

Alle Befunde vor dem Merge sind in Werkzeug-PR E, Schritt 6 behoben, jeder mit Testfall in `tests/haken.test.mjs` und Gegenprobe (`e6-…` in `tests/gegenproben/haken.mjs`).

- V1: behoben. `bash <(…)`, `source <(…)` und `bash < <(…)` gelten als Skript mit unbekanntem Inhalt; jeder Wächter sucht dann seine Stichwörter im ganzen Befehl.
- V2: behoben. Muster im Programmnamen und `{}` hinter `find -exec` oder `xargs -I` liest `befehl-teile.mjs` als jede passende Möglichkeit.
- V3: behoben. Befehle, die vor dem Push Branches oder Einstellungen ändern, halten an; das Vorschau-Rezept mit `commit-tree` geht nur mit dem festen Autor, Eltern aus `origin/…` und ohne Modellnamen; Dateien im Git-Ordner neben dem Push halten an.
- V4: behoben. Abgekürzte lange Schalter (`--force-w`, `--del`, `--mi`) liest der Push-Wächter wie Git.
- S1: behoben. `gh alias set` und `gh alias import` halten an (Beleg-Wächter).
- S2: behoben. Schalter mit Wert, `-w` mit und ohne Wert, `bun`, `bash <(…)` und ein Programm aus `$(…)` mit einer langen Prüfung im Befehl. Bleibt offen und ist eine Grenze: `read C; $C` (der Text steht nirgends im Befehl).
- S3: behoben. `hakenPruefen` nennt einen internen Fehler jetzt ausdrücklich, und `scripts/haken-vergleich.mjs` zählt ihn nicht als „strenger“.
- S4: offen, steht im BACKLOG (Rest aus der Code-Prüfung zum Schluss, Punkt 1).
- Idee 1: teilweise übernommen: Programme aus Mustern und `{}` liest `.claude/hooks/befehl-teile.mjs` als jede Möglichkeit aus „WICHTIGE_PROGRAMME“; die Umschreibungsart „zur Laufzeit“ für die Matrix steht in `BACKLOG.md`.
- Idee 2: ins BACKLOG übernommen: `BACKLOG.md` („Schalter-Abkürzungen beim Push“).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md` („Proben ohne eigene Gefahr“, „git archive origin/test-live .claude/hooks scripts“).
