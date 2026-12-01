# Code-Prüfung: Beleg-Haken-Entwurf (vor dem Einbau)

Stand 01.12.2026, `code-pruefer` (opus/high) auf [Entwurf Beleg-Haken](2026-12-01-beleg-haken-entwurf.md). Zeilenangaben „Z.“ beziehen sich auf den Entwurf. Proben liefen im Scratchpad (Skripte und Test-Zusatz ausgepackt, Schreibweisen mit einer Probeliste). Bericht hier gekürzt auf die Befunde; Entscheidungen von Claude am Ende.

## Ergebnis

Noch nicht bereit zum Einbau. Code und eigener Test laufen (2/2 grün, ESLint sauber), aber: Die Sperre vor dem Merge verdoppelt eine Prüfung, die GitHub schon erzwingt, und kostet einen neuen Chat 10 bis 25 Minuten. Belege gehen im normalen Ablauf verloren. Mehrere naheliegende Schreibweisen kommen am Wächter vorbei.

## Blockierend

**K1 – Merge und Auto-Merge doppelt gesperrt.** Regelsatz von `test-live` (`gh api repos/Arizona2k/wunderkompass/rules/branches/test-live`): Ohne grünen Pflicht-Check „Required quality checks“ kein Merge, `strict_required_status_checks_policy: true`, kein direktes Schreiben. Der Pflicht-Check führt genau die Schritte von `pnpm run check` aus. Ein lokaler Beleg fügt beim Merge nichts hinzu, hält aber einen neuen Chat (PR in Chat A, „ok“ in Chat B) 10 bis 25 Minuten auf. Vorschlag (a) Merge und Auto-Merge aus dem Wächter nehmen, oder besser (b) `belegFuer` nimmt einen fertigen, grünen Check-Run „Required quality checks“ für genau diese SHA als zweiten Beleg an.

## Wichtig

- **W1** Einbau-Schritt 5 vergisst die Soll-Tabelle `SOLL` in `tests/haken.test.mjs` (vergleicht `.claude/settings.json` per `deepEqual`, jede Datei in `.claude/hooks/` muss dort stehen). Gegenprobe: falscher Matcher oder falsches Ereignis muss rot werden.
- **W2** Schreibweisen, die durchrutschen: `$N` als PR-Nummer, `$R/pulls/…`, ganze Adresse `https://api.github.com/repos/…`, `?x=1` am Ende, `-X=PUT`, Auto-Merge mit POST oder PATCH (welche Methode einschaltet, ist unbekannt), Handstart mit `--input` (POST), Workflow über seine Nummer statt Dateinamen, `gh workflow run`, `gh pr merge`. Vorschlag: Endpunkt bereinigen, Muster `pulls/[^/]+/(merge|ccr/auto_merge)` und `actions/workflows/[^/]+/dispatches`, Auto-Merge: jede Methode außer GET und DELETE, `--input` heißt POST, `$` in Endpunkt, `sha` oder `ref` anhalten („bitte ausschreiben“), `gh workflow run` und `gh pr merge` streng anhalten, `-X=` bereinigen. Jeden Fall in den Test.
- **W3** Eine umbenannte Code-Datei gilt als „nur Unterlagen“ (`git mv app/x.ts docs/x.md`). Gegenmittel: `--no-renames -z` in beiden Diffs, Testfall.
- **W4** „Danach nur `.md`“ passt nicht zur Übertrags-Regel (`docs/fehler-nicht-wiederholen.md`): zu streng für `.claude/**`, `docs/**`, `tests/*.test.mjs` (die prüft der Pflicht-Check), zu locker für `.md` in `public/`, `app/`, `content/`. Vorschlag: eine einzige exportierte Pfadliste in `scripts/beleg.mjs`, die Fehlerliste verweist darauf.
- **W5** Belege verfallen, wenn während der Prüfkette gesichert wird (Laufend sichern, Helferberichte). Vorschlag: `--merken` belegt `start.head`, wenn der Start gesichert war und seitdem nur Übertrags-Pfade geändert sind.
- **W6** `--merken` von Hand schreibt einen Beleg aus einem alten Startpunkt. Vorschlag: `--start`/`--merken` nur mit `npm_lifecycle_event === 'check'`, Startdatei danach löschen, Testfall.
- **W7** Nebenordner: Beleg und Wächter schauen in verschiedene Ordner. Vorschlag: Verlauf unter `git rev-parse --git-common-dir`, Startdatei je Worktree unter `--git-dir`.
- **W8** Statischer Import: Fehlt `scripts/beleg.mjs`, endet der Haken mit Exit 1, und Claude Code lässt den Aufruf durch. Vorschlag: erst laden, wenn ein Aufruf erkannt ist (`await import` in `try`), sonst anhalten.

## Klein

- k1 Grammatik der Meldungen („Vor dem Merge“, „Vor der Vollprüfung“, „Vor dem Einschalten von Auto-Merge“).
- k2 `-f sha=$SHA` oder `$(…)`: Meldung „unbekannt, erst fetch“ führt in die Irre; besser „SHA ausschreiben“.
- k3 Alter Stand von `origin/test-live` oder `origin/<ref>`: falsches „nur Unterlagen“ oder falsches „erst pushen“.
- k4 Ordner ohne Git: `--start` wirft, `pnpm run check` bricht ab. Abfangen, Hinweis, Exit 0.
- k5 Mit `QA_DIST` prüfen die Browser einen anderen Build; dann keinen Beleg schreiben.
- k6 Umlaute in Dateinamen setzt Git in Anführungszeichen; mit `-z` erledigt.
- k7 Test-Zusatz: `-c commit.gpgsign=false` fehlt in `wegwerfRepo`, Aufräumen mit `t.after`, `/unbekannt/` passt auf den Branch-Namen selbst, Liste „frei“ ohne die wirklich genutzten Aufrufe, Fälle für W2, W3, W5, W6, W7 fehlen.
- k8 Einbau-Schritte: Schritt 6 zielt auf einen Satz, der in `docs/fehler-nicht-wiederholen.md` steht, nicht in CLAUDE.md; es fehlen Kopfkommentar `.claude/hooks/befehl-teile.mjs`, „drei Bash-Wächter“ in CLAUDE.md, Beschreibung von `pnpm run check` in der Befehlstabelle, BACKLOG-Eintrag zum alten Weg über `zeiten-verlauf.jsonl`.
- k9 Andere Wege zum Merge (`POST …/merges`, `PATCH …/git/refs/heads/test-live`, `curl`) verbietet die `pull_request`-Regel von `test-live`; nur festhalten.

## Aufrufe, die frei bleiben müssen (geprobt, Exit 0)

PR anlegen (`-F title=@… -F body=@…`), offene PRs, `commits/<sha>/check-runs`, `actions/runs?…&event=workflow_dispatch`, `actions/runs/<id>/jobs`, `pulls/<n> --jq '.merged, .merge_commit_sha'`, `-X DELETE` und GET auf `…/ccr/auto_merge`, `PATCH pulls/<n>`, `issues/<n>/comments`, `grep "gh api -X PUT" CLAUDE.md`, `git commit -m "gh api …"` und Heredoc. Merge eines reinen Unterlagen-PR bleibt frei.

## Nicht geprüft

Methode, mit der `…/ccr/auto_merge` einschaltet; ob `gh workflow run` hier geht; Ausnahmen im Regelsatz; der Wächter unter echtem Claude Code; `npm_lifecycle_event` unter pnpm 11; ob `pnpm run build` bekannte Dateien ändert; ein ganzes `pnpm run check` mit dem neuen Skript.

## Ideen des Prüfers

1. Grüne CI als zweiter Beleg (deckt K1, wirkt in jedem Chat, liefert die Kopfzeile für den PR-Text).
2. Test, dass `check` in `package.json` und die `run:`-Schritte des Pflichtjobs in `quality.yml` gleich bleiben.

## Für seine Anleitung

1. Bei Haken, die GitHub-Aufrufe sperren, zuerst lesen, was GitHub schon erzwingt (`…/rules/branches/<b>`).
2. Code-Entwürfe ins Scratchpad auspacken und laufen lassen; `git status` vor und nach `pnpm test` vergleichen (Claude arbeitet gleichzeitig im Hauptordner, ein Ergebnis darauf heißt „auf gemischtem Stand“).

## Entscheidungen (Claude, 01.12.2026)

| Punkt | Entscheidung |
|---|---|
| K1 | Übernommen als (b) und weiter geschärft: Merge und Auto-Merge fragen keinen lokalen Beleg mehr, sondern prüfen, was die Branch-Regel nicht erzwingt: Alle Läufe für die SHA sind fertig und grün (Merge), alle außer dem Pflicht-Check sind grün und der Pflicht-Check ist nicht rot (Auto-Merge; GitHub wartet dann auf ihn). So hält der Wächter vor allem eine rote oder laufende „Engine-Schnellprüfung“ an, die kein Pflicht-Check ist. Die Vollprüfung von Hand braucht einen lokalen Beleg oder einen grünen Pflicht-Check für genau den gepushten Kopf des Branch (Anlass D1). Ein neuer Chat muss vor dem Merge nichts neu laufen lassen. |
| W1–W8 | Alle übernommen, je mit Testfall in `tests/haken.test.mjs`. W4: eine Pfadliste (`uebertragbar` in `scripts/beleg.mjs`), die Fehlerliste verweist darauf. W2: zusätzlich `-XPUT`, `-fsha=…` und ein Handstart mit `--input` ohne `-X`. |
| k1–k8 | Übernommen. k3: Der Wächter fragt den Kopf des Branch bei GitHub (`branches/<ref>`), nicht `origin/<ref>`; ist der Branch lokal weiter, heißt es „Erst pushen“. k9 nur festgehalten (GitHub verbietet direktes Schreiben). |
| Ideen | 1 ist K1 (b). 2 übernommen als Test in `tests/browser-suites.test.mjs` („pnpm run check und der Pflicht-Check führen dieselben Schritte aus“). |
| Anleitung | Beide Punkte in `.claude/agents/code-pruefer.md` (Vorgehen, Schritt 3 und 4). |
| Mutationsprobe | 23 absichtliche Fehler in `beleg.mjs` und im Wächter: alle von den Tests gefunden, nachdem zwei Lücken geschlossen waren (ungesicherter Start, der vor `--merken` zurückgenommen wird; Handstart mit `--input` ohne `-X`). |
