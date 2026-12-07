# Werkzeug-PR E: Code-Prüfung zum Schluss, Paket B (Schritte 3d bis 3i, 4 und 5)

Helfer: `code-pruefer` (opus / high), 07.12.2026. Kopf beim Start `416679f2`, am Ende `abc7d3ee`; der neue Commit ändert nur Unterlagen und die Deckel-Diagnose in `tests/unterlagen.test.mjs`, die Befunde gelten also auch dort. Geprüft in Kopien aus `git archive` (neu: `416679f2`, alt: `origin/test-live`), jeder Fall am echten Haken als Programm mit JSON auf der Standardeingabe, Ersatz-`gh` im PATH (kein Netz); Ordnerwechsel gegen echtes bash mit Ersatz-`git`.

**Ergebnis:** Mit Änderungen. Fünf Befunde vor dem Merge: vier stille Durchlässe am echten Haken (Push nach `main` über einen Git-Alias, Branch-Änderung über die API mit `//` im Pfad, `cd ~""`, `curl` an das Repository selbst) und ein Schalter-Test, der in der CI rot würde. Sonst nichts kaputt: Unit-Satz 693/693, Haken-Vergleich ohne Abschwächung, Gegenproben 66/66.

## Blockiert

Nichts.

## Vor dem Merge beheben

**B1: Push nach `main` über einen Git-Alias aus der Umgebung oder aus `include.path`** (`push-waechter.mjs`, Alias-Prüfung)
- Proben, Start im Repository mit fremdem Commit, alt 0 / neu 0: `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.p GIT_CONFIG_VALUE_0='push origin main' git p`; `printf '[alias]\n\tp = push origin main\n' > <datei>; git -c include.path=<datei> p`; dasselbe mit `GIT_CONFIG_GLOBAL=<datei>`. `GIT_TRACE` zeigt die Auflösung des Alias.
- Ursache: Die Alias-Prüfung kennt nur `-c alias.`, `--config-env` und `git config alias.…`; die `GIT_*`-Prüfung steht hinter `if (pushes.length === 0) return []`.
- Vorschlag: bei `GIT_CONFIG` oder `-c include.` anhalten; besser Git selbst nach dem Alias fragen (Idee 2).

**B2: Schalter-Test wird in der CI rot** (`tests/haken-schalter.test.mjs`)
- Der Software-Bericht von ubuntu-24.04 (`actions/runner-images`, `Ubuntu2404-Readme.md`) führt `parallel 20231122+ds-1`. Der Test liest dann `parallel --help`, `VORSATZ.parallel` hat aber keine langen Schalter. Mit einem Ersatz-`parallel` im PATH nachgestellt: rot. Der Kommentar „Nicht im Container und nicht in der CI“ stimmt für parallel nicht.
- strace steht nicht in der Paketliste des Runners (Annahme, nicht gemessen): Test 1 würde dort rot („strace fehlt hier“).
- Vorschlag: `parallel` in `LANG_UNGELESEN`, Kommentar berichtigen; fehlende Programme in der CI nur melden.

**B3: Pfadschreibweisen umgehen `BRANCH_PFAD` und `TEXT_ENDPUNKT`** (`befehl-teile.mjs`, `pfadLesen`)
- Lesend mit `GH_DEBUG=api` gemessen: GitHub beantwortet `repos/…/wunderkompass//branches/test-live` mit 200, ebenso `/./` und `https://api.github.com:443/repos/…`. `main` hat keine Regel und keinen Schutz (gelesen).
- Proben, alt 0 / neu 0: `gh api -X PATCH repos/Arizona2k/wunderkompass//git/refs/heads/test-live …`, dasselbe mit `/./`, `… repos/Arizona2k/wunderkompass/. -f default_branch=main`, `-X DELETE …/./`, `https://api.github.com:443/…`. Am Text-Wächter ebenso (`…//pulls` mit Modellname im Titel).
- Annahme, nicht gemessen: GitHub löst den Pfad beim Schreiben so auf wie beim Lesen. Merge und Handstart sind nicht betroffen (unbekannte Formen halten dort streng an).
- Vorschlag: In `pfadLesen` Host mit Port abschneiden, `//` zusammenziehen, `.` streichen, bei `..` anhalten.

**B4: zitierte Tilde nur halb erkannt** (`push-waechter.mjs`, `zitierteTilde`)
- In bash wird `~` nicht eingesetzt, sobald im Wort bis zum ersten freien `/` etwas zitiert ist. Gegen echtes bash: `cd ~""; git push origin claude/x` und `cd ~\/; git push origin claude/x` pushen im Startordner, der Wächter rechnet `/root` und lässt durch (alt 2 / neu 0).
- Vorschlag: auch `~[^\s/]*["'\\]` zählt als zitierte Tilde; beide Formen in die bash-Tabelle.

**B5: `curl` und `wget` an das Repository selbst gehen durch** (`beleg-waechter.mjs`, `erkennen`)
- CLAUDE.md verspricht „das Repository selbst …, auch über … curl, wget“. Proben, alt 0 / neu 0: `curl -X DELETE https://api.github.com/repos/Arizona2k/wunderkompass`, `curl -X PATCH …/repos/Arizona2k/wunderkompass -d '{"name":"neu"}'`, `-d @/tmp/x.json`.
- Vorschlag: `curl` und `wget` an `api.github.com` in schreibender Form immer anhalten.

## Später

- **S1 (alt): Merge nach `main` über die Basis des PR.** `gh api -X PATCH …/pulls/<n> -f base=main` geht durch, ein Merge danach ginge nach `main`. `pr.base.ref` wird ohnehin geholt. Vorschlag: Merge und Auto-Merge nur bei `base.ref === 'test-live'`.
- **S2 (alt): `gh alias set`** umgeht Merge- und Branch-Prüfung (`gh alias set mm 'api -X PUT …/merge'`). Vorschlag: `gh alias set|import` anhalten.
- **S3: GraphQL:** `updatePullRequestBranch` und `updatePullRequest(baseRefName:"main")` fehlen in `GRAPHQL_BRANCH` (GraphQL geht hier laut CLAUDE.md ohnehin nicht).
- **S4: Prozess-Wächter:** `P=$!; : ${P:=$PPID}; kill $P` und `unset P` davor gehen durch (alt ebenso); `P=$!; source ./x.sh; kill $P` (Grenze „Skripte aus Dateien“).
- **S5 (alt): lange Läufe:** `pnpm --loglevel error run check`, `pnpm --reporter append-only run check`, `npm -w . run check`, `bun run check` gehen durch.
- **S6: Fehlalarm im Sicherungs-Haken:** `git worktree add --detach <ordner> HEAD` bei ungepushtem Branch meldet „1 Commit(s) auf losgelöstem Stand“. Vorschlag: `rev-list --count <stand> --not --remotes --branches`.
- **S7: Exit-Codes bei Signalen im Push-Wächter** (143, 130, 129): kein Durchlass, Exit 2 passte aber besser zu „im Zweifel anhalten“.

## Geprüft und in Ordnung

- 3d-Funde V1, V3, V4 halten an; V2 nur für zitiertes `~` davor (B4).
- 3g: 38 Formen gemessen, darunter `-XDELETE`, `--method PUT`, letzte `-X` zählt, implizites POST, `--input`, `%2F`, Großschreibung, `?` und `#`, `gh repo edit`, `repo rename`; Lesen bleibt frei.
- 3h: Merge-Commit mit Leerzeichen am Zeilenende, fremder Mail, Konfliktlösung und Pass-Datei halten an; Lint im Nebenordner mit dem ESLint des Hauptordners.
- Push-Ziele `main` und `test-live` in neun Schreibweisen; Alltagsbefehle an allen fünf Bash-Wächtern ohne Fehlalarm; 3e (corepack, `node --run`, `run.mjs` nach `cd`); D4 (nameref, Funktion, `eval`, `trap`, `alias`, `export` mit `$PPID`); Signaltest des Push-Wächters; Text-Wächter für Releases und Kommentare an Commits; `fehlerlisteFunde`.
- Unit-Satz 693/693; `scripts/haken-vergleich.mjs`: 2153 Fälle, keine Abschwächung; Gegenproben `e3g` 13/13, `e3i` 4/4, `e4` 19/19, `e3h` 30/30.

## Nicht geprüft

Gegenproben `e3e`, `e3f`, `e5`; Schalter-Test auf einem echten Runner; Schreibwirkung der Pfadformen und von `curl` bei GitHub (nicht erlaubt); Zeitbedarf des Text-Wächters; Rest von `befehl-teile.mjs` außerhalb der genannten Stellen.

## Ideen

1. Ein Normalisierer für alle API-Pfade in `pfadLesen` (Host mit Port, `//`, `.`, `..`), dazu eine Matrix-Achse „Pfadschreibweisen“ für Beleg- und Text-Wächter.
2. Git selbst nach Aliasen fragen: Bei einem Unterbefehl, den Git nicht kennt, anhalten oder Git nach dem Alias fragen; das schließt B1 und die „bewusste Grenze“ früher geschriebener Aliase zugleich.

## Für meine Anleitung

1. Bei Shell-Proben mit echtem bash jeden Fall mit `timeout 5 bash -c …` starten (`watch -n 99999 '…'` hing).
2. Tests, die installierte Programme vergleichen, gegen den Software-Bericht des Runners prüfen: „Container gleich CI“ ist eine Annahme (B2).

## Was daraus wurde

Alle Befunde vor dem Merge sind in Werkzeug-PR E, Schritt 6 behoben, jeder mit Testfall in `tests/haken.test.mjs` und Gegenprobe (`e6-…` in `tests/gegenproben/haken.mjs`). Eigener Fund beim Einbau: `git -c remote.origin.push=…` am Push und gespeicherte Umlenkungen in den Git-Einstellungen gingen durch; beide halten jetzt an.

- B1: behoben. Ein Git-Unterbefehl, den Git nicht als eigenen Befehl kennt, hält an; das deckt Aliase aus Umgebung, `include.path` und früher geschriebene Aliase.
- B2: behoben. `tests/haken-schalter.test.mjs` meldet in der CI fehlende Programme nur; `parallel` liest der Wächter bei langen Schaltern bewusst nicht.
- B3: behoben. `pfadLesen` liest `//`, `.` und Port wie GitHub, `..` gilt als nicht lesbar.
- B4: behoben. Auch eine Tilde mit Zitiertem dahinter gilt als zitierte Tilde.
- B5: behoben. `curl` und `wget` an das Repository selbst halten an.
- S1: behoben. Merge und Auto-Merge gehen nur für PRs nach `test-live`.
- S2: behoben (wie S1 in Paket A).
- S3: behoben. `updatePullRequestBranch` und `updatePullRequest` stehen in `GRAPHQL_BRANCH`.
- S4, S6, S7: offen, stehen im BACKLOG (Rest aus der Code-Prüfung zum Schluss, Punkte 1 bis 3).
- S5: behoben (wie S2 in Paket A).
- Idee 1: Normalisierer übernommen in `.claude/hooks/befehl-teile.mjs` („GitHub liest repos/o/r//branches“); die Matrix-Achse steht in `BACKLOG.md` („Pfadschreibweisen“).
- Idee 2: übernommen in `.claude/hooks/push-waechter.mjs` („Diesen Unterbefehl kennt Git nicht als eigenen Befehl“), als Anhalten statt Nachfragen.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md` („timeout 5 bash -c“, „Container gleich CI“).
