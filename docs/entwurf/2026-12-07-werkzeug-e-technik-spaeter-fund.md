# Technik-Prüfung zum späten Fund von Werkzeug-PR E (07.12.2026)

Helfer: `technik-pruefer`. Er lief nach dem Merge von PR #140 (Merge-Commit `0ab315a`), weil `STATUS.md` ihn nach jedem späten Fund vorsieht. Auftrag: den späten Fund aus dem Pflicht-Check prüfen, nicht „Vorausdenken“ (das kommt nach B1).

Der Fund: Der Pflicht-Check von PR #140 war auf Kopf `7c813ea4` rot (692 von 693, Job 146981863371). Ein Wegwerf-Repository in `tests/haken.test.mjs` rief `git merge --no-commit` ohne eigene Git-Identität auf. Der Container hat Name und Mail global gesetzt, der Runner der CI nicht. Die Korrektur kam vor dem Merge (Fehlerliste, Gegenprobe `e6-git-identitaet`).

## Ergebnis

Das Gegenmittel reicht für den gemeldeten Fall. Für die Art des Fehlers reicht es nicht: Es gilt nur für `tests/haken.test.mjs`, und für alle anderen Testdateien bleibt es ein Vorsatz. Empfohlen ist genau eine kleine Änderung: Die Git-Umgebung wird an einer Stelle gleichgezogen, in `scripts/test-runtime.mjs`.

## Testlauf

- `CI=1 GIT_CONFIG_GLOBAL=/dev/null pnpm test`: 693 von 693 grün, Exit 0, 46,9 s. Rot wurde nichts. Der Test meldete nur zwei Dinge: die Zeilen zu den Schaltern aus `haken-schalter` und „Fehlerliste bei 39096 Bytes, Deckel 40000“.
- Zusätzlich lief eine strengere Probe ohne `CI=1`, damit der Schaltertest streng bleibt. Dabei waren alle Git-Variablen des Containers und `TERM` entfernt, gesetzt waren `GIT_CONFIG_GLOBAL=/dev/null` und `GIT_CONFIG_NOSYSTEM=1`. Ergebnis: 693 von 693 grün, 45,7 s.
- Ohne die globale Datei meldet `git var GIT_COMMITTER_IDENT` auch im Container „unable to auto-detect email address“, Exit 128. In diesem Punkt verhält sich der Container dann wie der Runner.

## Befunde

**bald**

1. **Die Gleichstellung gilt nur in einer Datei.** Fundstelle: `tests/haken.test.mjs:24` setzt `GIT_CONFIG_GLOBAL` nur für sich selbst. Für alle anderen Testdateien steht in der Fehlerliste nur ein Vorsatz („vor dem Push einmal mit … laufen lassen“). Heute legt keine andere Testdatei ein Wegwerf-Repository an; `hover` und `unterlagen` lesen nur mit `git ls-files`. Die nächste Datei mit Wegwerf-Repository hätte den Schutz aber nicht.
2. **Weitere Unterschiede bei Git sind nicht abgedeckt.**
   - Der Container setzt `GIT_EDITOR=true` und über `GIT_CONFIG_COUNT=3` drei Einstellungen von der Befehlszeile (`credential.interactive`, zwei `url.…insteadOf`). `GIT_CONFIG_GLOBAL=/dev/null` schaltet beides nicht ab.
   - Ein künftiges `git commit` ohne `-m` liefe darum im Container still durch und hielte auf dem Runner an. Heute gibt es keinen solchen Aufruf: Alle Commits in den Tests nutzen `-m`, alle Merges `--no-edit` oder `--no-commit`.
   - Dazu kommt `/etc/gitconfig`: Im Container stehen dort LFS-Filter, den Inhalt beim Runner kennt der Prüfer nicht (Annahme).
   - Der Push-Wächter entfernt alle `GIT_*`-Variablen schon vor seinem Testlauf (`.claude/hooks/push-waechter.mjs:692`), die globale Datei aber nicht.

**klein**

3. **Eine Aussage im Auftrag stimmte nicht.** „Auf dem Runner fehlte `strace`“ ist falsch: Das Log des roten Jobs (Image ubuntu-24.04, Version 20261129.29.1) zeigt „strace: Kurzschalter wie in /usr/bin/strace“. Schon die Schlussprüfung E (K1) nannte das eine ungemessene Annahme. Das Muster bleibt trotzdem: zwei echte Fälle (`busybox` liegt auf dem Runner, die Git-Identität fehlt dort) und eine falsche Annahme.
4. **Der Schaltertest vergleicht in der CI weiter mit den Programmen des Runners.** `tests/haken-schalter.test.mjs:94` und `:104` überspringen nur die Programme aus `NICHT_INSTALLIERT`. Maßstab ist laut Kommentar aber der Container. Ein neues Runner-Image mit anderem Hilfetext könnte den Pflicht-Check rot machen, ohne dass der PR etwas geändert hat (Annahme, unter 24.04 unwahrscheinlich). Vorschlag: nicht vorsorglich ändern; wird es einmal ohne Änderung im PR rot, in der CI nur noch melden.
5. **Root gegen normalen Benutzer.** Der Container läuft als root, der Runner als `runner`. `scripts/ci-systempakete.sh:76-77` startet sich ohne root mit `sudo` neu; der Weg mit dem Ersatz-`sudo` (`tests/ci-systempakete.test.mjs:44`) läuft darum nur auf dem Runner. Ein künftiger Test auf fehlende Rechte (`chmod 000`) wäre im Container blind. Vorschlag: als „Nicht abgedeckt“ vermerken.
6. **Irreführender Kommentar.** `tests/haken.test.mjs:1129` sagt „Node aus /opt/node24/bin, wenn es ihn gibt (wie in der CI)“. Auf dem Runner gibt es `/opt/node24` nicht. Gemeint ist „Node 24 wie in der CI“.
7. **Die Fehlerliste ist fast voll:** 39 096 von 40 000 Bytes. Der nächste späte Fund erzwingt eine Verdichtung mitten in einer Korrektur.

## Allgemeines Gegenmittel: Empfehlung

**`scripts/test-runtime.mjs` stellt die Git-Umgebung jedes Testlaufs wie auf dem Runner ein.**

- **Was sich ändert:** `GIT_CONFIG_GLOBAL=/dev/null` und `GIT_CONFIG_NOSYSTEM=1` setzen, alle übrigen geerbten `GIT_*` löschen (wie der Push-Wächter es schon tut). Dazu ein Kommentarblock mit den bekannten Unterschieden: Git-Einstellungen, Programme (`haken-schalter`), root gegen `runner`, `/opt/node24`, Proxy, flacher Checkout.
- **Sperrklinke:** Ein Test prüft, dass `GIT_CONFIG_GLOBAL` gleich `/dev/null` ist und `GIT_EDITOR` fehlt, dazu eine Gegenprobe „Zeile entfernt → rot“.
- **Geprobt:** Ein `--import`-Skript erreicht die Prozesse der Testdateien; mit dieser Umgebung ist die ganze Suite grün.
- **Wirkt überall, wo `pnpm test` läuft:** bei `pnpm run check`, im Push-Wächter (er führt das `test`-Skript aus dem Commit aus), in der CI.
- **Kosten:** etwa 6 Zeilen, 1 Test, 1 Gegenprobe. Testdauer unverändert (45,7 gegen 46,9 s, Rauschen).
- **Nutzen:** Der Fall vom 07.12.2026 wäre schon beim Push von Commit `424c6e31` (17:48 UTC) aufgefallen, nicht erst im Pflicht-Check. Das hätte rund 20 Minuten und einen CI-Lauf gespart. Der Vorsatz in der Fehlerliste und `CI=1` im Satz des `schluss-pruefer` können danach entfallen.
- **Behalten:** `tests/haken.test.mjs:24` bleibt, denn `node --test tests/haken.test.mjs` ohne `--import` ist ein dokumentierter Befehl.

**Wovon er abrät:**

- `CI=1` lokal oder im Push-Wächter: Damit meldet `haken-schalter` fehlende Programme nur noch, und gerade im Container laufen die Haken. Aus demselben Grund ist `CI=1` im Satz des `schluss-pruefer` unnötig.
- Einen zweiten, CI-nahen Lauf im Push-Wächter: rund 45 s mehr bei jedem Push, bei einer Frist von 150 s.
- Nur eine Liste der Unterschiede: wieder ein Vorsatz. Als Kommentar neben dem Code, der wirkt, ist sie gut.
- Den Weg über `package.json` (`GIT_CONFIG_GLOBAL=/dev/null node …`): Er entfernt `GIT_EDITOR` und `GIT_CONFIG_COUNT` nicht.

## Geprüft und in Ordnung

- Die Fehlerliste ist ganz gelesen. Alle 95 Testdateien und die Skripte, die sie aufrufen, sind nach Kindprozessen durchsucht.
- Zeitzone, CI-Variablen (`ImageOS`, `RUNNER_ARCH`, `APT_CONFIG` und weitere), `CLAUDE_CODE_REMOTE` und `CLAUDE_PROJECT_DIR` setzen die betroffenen Tests selbst. `~/.claude` liest kein Test.
- Flacher Checkout: Kein Test liest den Verlauf des echten Repositorys, nur `git ls-files`.
- Die Sätze in `code-pruefer.md` und `schluss-pruefer.md` und die Gegenprobe `e6-git-identitaet` sind vorhanden.
- Ablauf von PR #140 aus der Actions-API: Lauf `47920418594` rot, Lauf `47922648048` grün, PR angelegt 21:12 UTC, gemergt 21:37 UTC. Der Unit-Schritt auf dem Runner dauerte 38,9 s.

## Nicht geprüft

- Den Inhalt von `/etc/gitconfig` und die Werte von `TERM` und `EDITOR` auf dem Runner, weil sie nicht im Log stehen (Annahme). Mit `GIT_CONFIG_NOSYSTEM=1` wäre das egal.
- Ob ein Update des Runner-Images den Schaltertest kippt: Das lässt sich ohne Zugang zum Runner nicht messen.

## Ideen

1. **Runner früh fragen:** In Werkzeug-PRs mit vielen Schritten den PR schon nach dem ersten Schritt öffnen. Dann läuft der Pflicht-Check bei jedem Push auf dem Runner. In PR #140 lagen zwischen dem Commit mit dem Fehler und dem ersten Lauf auf dem Runner gut 3 Stunden. Das kostet nur kostenlose Actions-Minuten.
2. **Diagnosen als Hinweis auf GitHub:** In der CI gibt `haken-schalter` seine Meldung „liegt auf dem Runner / fehlt auf dem Runner“ zusätzlich als `::notice::`-Zeile aus. Dann sieht Claude Unterschiede zwischen Container und Runner über die Annotations des Jobs, ohne das Log zu laden (Annahme, vorher proben).

## Für meine Anleitung

1. Punkt 8 ergänzen: Bei späten Funden der Art „Container ist nicht gleich Runner“ zuerst das Job-Log lesen und jede Aussage über den Runner daran belegen; im Container mit `env | grep ^GIT_` und `git config --show-origin --list` gegenhalten.
2. Unter „Bash nur lesend“ ergänzen: `pnpm test` mit veränderter Umgebung ist erlaubt, wenn der Auftrag es nennt; kein `CI=1` ohne Grund.

## Was daraus wurde

Entschieden von Claude am 07.12.2026 (Regel „Technik frei nach Nutzen“). Die Empfehlung ändert `scripts/`, braucht also die ganze Prüfkette und die Schlussprüfung; darum kommt sie mit B1, der ohnehin die Testwerkzeuge umbaut, und nicht in diese Nachführung.

| Vorschlag | Entscheidung |
|---|---|
| Empfehlung: Git-Umgebung in der Testlaufzeit | **übernommen für B1** in `docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md`: „Git-Umgebung jedes Testlaufs“; danach Vorsatz in der Fehlerliste und `CI=1` im Satz des `schluss-pruefer` streichen. |
| Befunde 1, 2, 5, 6 | **mit der Empfehlung in B1** (Bauplan, Zeile B1: „root gegen `runner`“, „wie in der CI“). |
| Befund 3 | Keine Datei betroffen: Im Repository steht die falsche Aussage nicht mehr (Schlussprüfung E, K1); falsch war nur der Auftrag. Lehre in „Für meine Anleitung“ 1. |
| Befund 4 | **BACKLOG**, nicht vorsorglich ändern: `BACKLOG.md`, „ohne Änderung im PR rot“. |
| Befund 7 | Keine Verdichtung jetzt: Mit B1 fällt der Vorsatz in der Fehlerliste weg, das schafft Platz. |
| Idee 1 | **übernommen** für B1 in `STATUS.md`, seit Werkzeug-PR D (08.12.2026) fest in `.claude/skills/pr/SKILL.md`, Schritt 1: „gleich nach dem ersten Commit als Entwurf“. Passt zu `CLAUDE.md` („ist der PR schon offen, vor dem Einschalten von Auto-Merge“); der Platzhalter bekommt gleich nach dem Öffnen die echte Nummer. |
| Idee 2 | **BACKLOG**: `BACKLOG.md`, „::notice::“. |
| Für meine Anleitung 1 | **übernommen** in `.claude/agents/technik-pruefer.md`: „Container ist nicht gleich Runner“. |
| Für meine Anleitung 2 | **übernommen** in `.claude/agents/technik-pruefer.md`: „mit veränderter Umgebung“. |
