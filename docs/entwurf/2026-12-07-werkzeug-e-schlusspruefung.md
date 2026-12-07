# Schlussprüfung Werkzeug-PR E „Arbeitssystem-Paket“ (07.12.2026)

`schluss-pruefer` (Modell und Stufe nach `CLAUDE.md`, Stufe `high`). Basis `origin/test-live` = `d28a1b79`; genau gelesen bis `52451846`, mitgelesen `1abc5fee`, `a7960d6c`, `52869bb7`; Kopf am Ende `52869bb7` (gepusht, Arbeitsbaum sauber). Bericht gekürzt auf die Befunde; die Proben lagen im Scratchpad des Chats.

## Ergebnis

Bereit mit kleinen Punkten: nichts blockiert, vier Punkte vor dem Merge beheben, davon einer, der den Pflicht-Check wahrscheinlich rot macht.

## Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben

- **V1 Pflicht-Check wahrscheinlich rot durch `busybox`** (`tests/haken-schalter.test.mjs`, Tests 2 und 3; Tabelle in `.claude/hooks/befehl-teile.mjs`): Die Tests 2 und 3 laufen für jedes Programm im PATH, auch wenn es in `NICHT_INSTALLIERT` steht. Das Ubuntu-24.04-Abbild enthält `busybox-static`, im Container fehlt es; sein Hilfetext nennt nur `--list[-full]` und `--install`, die Tabelle zusätzlich `--list-full` und `--help`. Nur als Textprobe belegt (Hilfetext aus dem entpackten Paket). Vorschlag: in beiden Schleifen wie in Test 1 in der CI nur melden. Gleiches Risiko bei `unbuffer`, falls `expect` auf dem Runner liegt.
- **V2 Neuer Fehlalarm bei `case … ;; *) … esac`** (`programmVarianten` in `.claude/hooks/befehl-teile.mjs`): Das Muster `*` einer späteren Zeile gilt als Programmname und passt auf jedes wichtige Programm. `case "$(git branch --show-current)" in claude/*) echo ok;; *) echo nein;; esac` hält der Push-Wächter an, mit `kill 1234` dahinter der Prozess-Wächter, mit `pnpm run check` im Text der Wächter für lange Prüfungen. Mit den Haken von `416679f2` ging alles durch; ein Fehlalarm, keine Umgehung. Vorschlag (in einer Kopie geprobt): in `lesen` runde Klammern zählen und bei einer `)` ohne öffnende Klammer in einem Befehl mit `case` die Wörter davor verwerfen; `*) git push origin main`, `*) pkill node` und `*) pnpm run check` halten weiter an. Rest: `*|b)` hält weiter an. Dazu ein Grundfall `soll: 0`.
- **V3 `/vorschau` empfiehlt einen Befehl, den der Push-Wächter jetzt anhält** (`.claude/skills/vorschau/SKILL.md`, „Fehlt `vorschau` auf GitHub“): `commit-tree 'HEAD^{tree}' -p HEAD` → „Eltern nur origin/…“. Geprobter Ersatz: `-p origin/claude/<name>`.
- **V4 Haken-Tabelle in `CLAUDE.md` für Schritt 6 nicht nachgeführt**, der PR-Text sagt es aber: Push-Wächter wirkt bei jedem `git`-Befehl (unbekannter Unterbefehl hält auch ohne Push an), Befehle vor dem Push, die Branches oder Einstellungen ändern, gespeicherte Umlenkungen; Beleg-Wächter: Merge und Auto-Merge nur bei Basis `test-live`, `gh alias set|import`, `curl`/`wget` an das Repository selbst (auch lesend).

### BACKLOG oder klein

- **K1 „Dort fehlt `strace`“** (CHANGELOG, Fehlerliste, PR-Text): Der Bericht B2 nannte das „Annahme, nicht gemessen“; das Cloud-Manifest enthält `strace`. Belegt war nur `parallel`. Besser: „dem Runner können Programme fehlen oder zusätzlich da sein“.
- **K2 „63,6 → 38,4 kB“:** `origin/test-live` hat 60 101 Bytes (84 Einträge); 63 649 ist der Stand auf dem Branch vor dem Kürzen. 38 382 Bytes, 87 Einträge und „86 + 1“ stimmen.
- **K3 Die drei neuen Commits fehlen in CHANGELOG und PR-Text** (zwei neue Regeln in `CLAUDE.md`, gekürzter Bauplan). Beide Zitate stimmen wörtlich. „Pakete“ im Zitat liest die Regel als Software-Pakete; gemeint sein können auch Arbeitspakete.
- **K4 STATUS, Bauplan und BACKLOG passen im Kern**; aber `BACKLOG.md` „Messwerte für Inhalts-PRs … kommt mit PR D“ widerspricht dem Bauplan („neue Messwerte … entfallen“), und `docs/haken-proben.md` sowie Prüfliste 10 des `schluss-pruefer` sagen noch ohne Einschränkung „schlägst du sie als Fall vor“.
- **K5 Wächter für lange Prüfungen** (`offen && SKRIPT_LANG.test(befehl)`): prüft den rohen Befehl samt Text in Anführungszeichen; `echo "pnpm run check läuft" && "$EDITOR" x` und `$X; pnpm test; git diff --check` halten an. Der Kopfkommentar sagt das Gegenteil.
- **K6 `bash -c $'…'` mit `git` irgendwo im Befehl hält an** („steht erst zur Laufzeit fest“), vor E6 ging es durch. `$'…'` als Argument (`IFS=$'\n'`) geht durch.
- **K7** Dieser Bericht war verlinkt, existierte aber noch nicht; `SCHLUSS-ZAHL` und „GEGENPROBEN“ waren offen.
- **Absichtliche Tricks (nach der neuen Regel nur BACKLOG):** `git send-pack` pusht ohne `push`; ein gespeichertes `url.<x>.insteadOf` wird nicht geprüft (nur `pushInsteadOf`).

## Fragen

- Hat der Runner `ubuntu-24.04` `busybox` oder `unbuffer` im PATH? Klärt der erste CI-Lauf.
- Messwerte „39 verschiedene“: Rechnung stimmt (5 + 9 + 8 + 12 − 3 = 31; 31 + 7 + 1 = 39), nicht gegen die Berichte gezählt.

## Geprüft und in Ordnung

- Rund 230 Alltagsbefehle aus `CLAUDE.md`, den Kurzbefehlen und der Startnachricht gegen alle fünf Wächter: außer V2, V3 und K6 kein Fehlalarm (Commit mit `-c user.name`, `git push -u origin claude/…`, `git -C … push`, alle `gh api`-Aufrufe samt `--jq`, Merge, Squash-Merge, PR anlegen, Auto-Merge, Rerun, `kill <PID>`, Schleifen).
- `zielPruefen` hält bei Basis `main` an und lässt `test-live` durch; unbekannte Unterbefehle halten an; das echte Repository hat keine gespeicherte Umlenkung.
- Gegenproben: 37 erkannt laut Protokoll, `e6-lang-laufzeit` selbst gelaufen: erkannt; Fixture 419 Kennungen.
- `tests/unterlagen.test.mjs` und `tests/linkwaechter.test.mjs` auf `52869bb7` grün; `node scripts/beleg.mjs HEAD` grün auf `416679f`, danach nur Übertrags-Pfade; „App nicht berührt“ stimmt; keine offenen PRs nach `test-live`; Fehlerliste ganz gelesen.

## Nicht geprüft

Schalter-Test mit echtem `busybox`, `unbuffer` oder `parallel`; die CI; `haken-vergleich` und das ganze `pnpm test` nicht selbst gelaufen (nur Protokolle); E0 bis E5 nur im Zusammenhang; Handfälle aus `docs/haken-proben.md` nicht einzeln.

## Ideen

1. Ein Matrix-Block „Shell-Grundformen bleiben frei“: `case` mit `*)`, `if`/`elif`, `for`, `while read`, `[[ … ]]`, `$'…'`, je mit einem `git`-Lesebefehl, `soll: 0`.
2. Keine weitere.

## Für meine Anleitung

1. Bei Haken-PRs zuerst die Alltags- und Grundformen gegen neu und alt fahren (Liste aus Kurzbefehlen, `CLAUDE.md`, Startnachricht, Shell-Grundformen), erst danach Umgehungen.
2. Prüfliste 10 an die neue Regel anpassen: „Findest du eine Form, die die Matrix nicht kennt“ gilt für Alltagsformen und Fehlalarme; absichtliche Tricks kommen ins BACKLOG.

## Nachprüfung (Kopf `7c813ea4`)

V1 bis V4 richtig behoben (V1 im Job-Log des Pflicht-Checks bestätigt: der neue Zweig lief für `busybox`). Neu: (1) Pflicht-Check rot, 692 von 693, „Committer identity unknown“ in einem Wegwerf-Repository aus Schritt 3h, ein später Fund; die Korrektur lag schon im Arbeitsbaum. (2) Klein: „Dem Runner können Programme fehlen (belegt: `parallel`)“ ist falsch, `parallel` fehlt dem Container und liegt auf dem Runner. (3) Klein: In der Haken-Tabelle sind die Beispiele „`git fetch`, `git stash`, `git config`“ zu grob; `git fetch origin` und lesendes `git config` gehen durch.

Für meine Anleitung (Nachprüfung): 3. Bei Tests mit Wegwerf-Repository vor dem PR einmal `CI=1 GIT_CONFIG_GLOBAL=/dev/null` setzen und die Testdatei laufen lassen.

## Was daraus wurde

Alle vier Punkte „vor dem Merge beheben“ sind in Werkzeug-PR E behoben, dazu K1 bis K5 und K7; K6 und die Tricks stehen im BACKLOG.

- V1: behoben. `tests/haken-schalter.test.mjs` vergleicht in der CI keine Programme aus `NICHT_INSTALLIERT` („liegt auf dem Runner der CI, im Container nicht“).
- V2: behoben mit dem geprobten Vorschlag in `.claude/hooks/befehl-teile.mjs` („mitCase“); Fälle in `tests/haken.test.mjs` („Schlussprüfung E, V2“), Gegenproben `e6-case-muster` und `e6-case-nur-mit-case` in `tests/gegenproben/haken.mjs`, beide erkannt.
- V3: behoben. `.claude/skills/vorschau/SKILL.md` nennt `-p origin/<Arbeitsbranch>` („Eltern nur aus“).
- V4: behoben. Haken-Tabelle in `CLAUDE.md` („streng vor jedem `git push`“, „nur für PRs nach `test-live`“).
- K1: behoben in `docs/fehler-nicht-wiederholen.md` („zusätzlich da sein“) und im CHANGELOG. K2, K3, K7: behoben im CHANGELOG und im PR-Text. K4: behoben in `BACKLOG.md` („D kommt schlank, ohne neue Messwerte“) und `docs/haken-proben.md` („ein absichtlicher Trick kommt mit Grund ins BACKLOG“). K5: Kopfkommentar in `.claude/hooks/lange-pruefung.mjs` berichtigt („erst zur Laufzeit fest“), das Verhalten bleibt (im BACKLOG). K6 und die Tricks: `BACKLOG.md` („git send-pack“).
- Idee 1: als Fälle in `tests/haken.test.mjs` umgesetzt („Shell-Grundformen bleiben frei“: `case`, `if`/`elif`, `for`, `while read`, `[[ … ]]`); ein eigener Block in der Probenmatrix steht im BACKLOG (`BACKLOG.md`, „Shell-Grundformen“). Idee 2: keine.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md` („Alltags- und Grundformen gegen neu und alt“, „einen absichtlichen Trick meldest du unter BACKLOG“). 3 (Nachprüfung): übernommen in `.claude/agents/schluss-pruefer.md` („Wegwerf-Repository“).
- Nachprüfung (1): behoben in `tests/haken.test.mjs` („GIT_CONFIG_GLOBAL“), Fehlerliste und Gegenprobe `e6-git-identitaet`. (2): Wortlaut berichtigt in `tests/haken-schalter.test.mjs` („die dem Container fehlen“), CHANGELOG und Fehlerliste. (3): `CLAUDE.md` („ohne `origin`“).
