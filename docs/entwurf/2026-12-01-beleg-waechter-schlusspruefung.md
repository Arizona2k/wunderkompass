# Schlussprüfung: Beleg-Wächter und schnellerer Paketspiegel

Stand 01.12.2026, `schluss-pruefer` (fable/high) auf Kopf `1628b2d` (Basis `test-live` = `0e312c5`, Kopf am Anfang und Ende gleich, kein offener PR). Bericht gekürzt auf Befunde; Entscheidungen von Claude am Ende. Vorgänger: [Code-Prüfung fertiger Stand](2026-12-01-beleg-waechter-code-pruefung-final.md).

## Ergebnis

Bereit mit kleinen Punkten. Nichts blockiert, vier Punkte vor dem Merge beheben.

## Vor dem Merge beheben

- **V1 `curl` an GitHub geht am Wächter vorbei** (`.claude/hooks/beleg-waechter.mjs:118`, nur `gh` wird gelesen). `curl -X PUT https://api.github.com/repos/…/pulls/7/merge -d '{"sha":"…"}'` und `curl -X POST …/dispatches` enden mit Exit 0. Der Proxy meldet `curl` selbst an (`curl https://api.github.com/user` gibt 200 ohne eigenen Kopf, GET auf `…/pulls/130/merge` gibt 204); ob er PUT und POST durchlässt, ist nicht geprobt. Vorschlag: `curl` und `wget` an `github.com` mit `merge` oder `dispatch` in der Adresse anhalten.
- **V2 `.superpowers/` kostet jeden Beleg**, sobald der Ordner existiert: `.gitignore` nennt ihn nicht, `scripts/beleg.mjs` zählt unverfolgte Dateien seit W2 mit (Probe mit echtem pnpm 11). Auch `zeiten-verlauf.jsonl` bekäme `+geändert`. Vorschlag: `.superpowers/` in `.gitignore`.
- **V3 PR-Satz zu den großen Suiten stimmt nicht mit dem Protokoll.** Chromium (9 Suiten) startete auf `4750a13+geändert`, endete auf `fbef918`, `dist/` um 16:51 UTC während des Laufs neu gebaut; WebKit `engine-journeys` endete auf `fbef918+geändert`, `dist/` um 17:02 UTC neu gebaut. Nach der eigenen Regel belegt keiner der beiden Läufe einen Commit (Fehlerliste „Während eines laufenden Tests committet oder neu gebaut“). Sachlich geringes Risiko: `harness.mjs` war beim Lauf gleich dem Kopf. Sauber auf dem Kopf: `portable-flows` in WebKit und Firefox.
- **V4 W1 behebt den echten Fall nicht.** Bei SHA `81a1f9d` ist der abgebrochene Pflicht-Check der neuere (PR-Lauf 14:38 UTC), der grüne der ältere (Handstart 13:12 UTC); `node scripts/beleg.mjs 81a1f9d…` sagt weiter „nicht belegt … cancelled“. Der Test deckt nur die umgekehrte Reihenfolge. Vorschlag: Für den Beleg reicht irgendein fertiger grüner Pflicht-Check auf der SHA (derselbe Commit ist derselbe Code); für den Merge bleibt „neuester“ richtig.

## Klein

- K1 Schalterwert, der wie ein Unterbefehl heißt: `gh -t api api -X PUT …/merge`, `gh --jq pr api -X PUT …`, `gh -q status api …` gehen durch; gh 2.89 sendet `PUT …/merge`. Vorschlag (geprobt): jedes Wort aus `GH_BEFEHLE` einmal als Unterbefehl lesen.
- K2 Der Einstellungstest prüft die Zeitgrenze des Beleg-Wächters nicht (`timeout` entfernt, `1`, `"120"`, `timeot` bleiben grün).
- K3 `STATUS.md` nennt diese Datei schon, PR-Text hat `[x]` bei „schluss-pruefer (folgt)“.
- K4 PR-Satz „belegt jede nur ihren eigenen Stand“: Bei zwei überlappenden Ketten bekommt nur die später gestartete einen Beleg. Besser: „belegt keine den Stand der anderen“.
- K5 Eine Code-Änderung, die vor `--merken` wieder weg ist (auch Stash, Branchwechsel hin und zurück), bekommt einen Beleg. Bekannte Grenze, nennen.
- K6 Auto-Merge vor dem Start der Engine-Schnellprüfung: Steht nur der Pflicht-Check da, ist das Einschalten frei; nach dem Einschalten prüft niemand einen späteren Push.
- K7 Fehlalarme bei Branchnamen mit `merge` oder `dispatch` in schreibenden Aufrufen; `$N` in `pulls/$N` (PATCH) und `actions/runs/$RUN/rerun-failed-jobs` halten mit Absicht an.
- K8 `inSucheTippen`: Die Endprüfung des Feldinhalts entfällt, wenn die Treffer schon beim ersten Blick sichtbar sind.
- K9 Alter Stand, alle vier Wächter: `bash <<'EOF' … EOF`, `echo "…" | bash`, `alias g=gh`, `python3 -c`, `node -e` werden nicht als Befehl gelesen (Push-Wächter: `git push --force origin main` im Heredoc geht durch).

## Fragen

1. Lässt eine Zeitüberschreitung des Hakens (120 s) den Aufruf durch? 2. Welche Methode schaltet `…/ccr/auto_merge` ein? 3. Lässt der Proxy `curl -X PUT` an `api.github.com` durch? 4. Erster CI-Lauf mit dem Spiegel-Rennen: Job-Log lesen, bevor „schneller“ als belegt gilt.

## Geprüft und in Ordnung (Auszug)

Alle 23 Dateien und beide Code-Prüfberichte gelesen; `git diff --check` leer; Autor und Committer aller Commits richtig, keine Modellnamen; 611/611 Unit-Tests in einer Kopie; `node scripts/beleg.mjs HEAD` belegt `1628b2d` über `a0a7947`; Übertrags-Pfade lesen Build und Browser nicht; Wächter greift auch bei Helfern (rund 39 ms je Bash-Aufruf); Merge-Schreibweisen (`--method PUT`, `-XPUT`, doppeltes `sha`, `$'…'`, `env`, `timeout`, Unterschalen, Funktionen, `xargs`, `repositories/<id>`, `:443`, `//`) angehalten oder geprüft; Belegregeln mit echtem pnpm 11 (normaler Lauf, SIGINT, `--merken` von Hand, Worktree, kaputte Startdatei); Spiegel-Skript einmal mit echtem Netz.

## Ideen

1. Sperrmarke für Browser-Läufe: `run.mjs` legt beim Start „Lauf aktiv“ ab, der Build hält an, solange sie steht (Anlass V3; der Satz in der Fehlerliste reichte nicht).
2. `befehl-teile.mjs` liest Heredoc an eine Shell und `… | bash` als Befehl (K9), für alle vier Wächter.

## Für seine Anleitung

1. Bei Wächtern für GitHub-Aufrufe zusätzlich `curl` am Proxy (nur lesend) und Schalterwerte, die wie Unterbefehle heißen (`gh -t api api …`), proben.
2. „Echte Fälle“ aus Vorberichten mit dem fertigen Code selbst nachfahren, nicht dem Testfall glauben. Abbruch mit `timeout -s INT` nachstellen.

## Entscheidungen (Claude, 01.12.2026)

| Befund | Umsetzung |
|---|---|
| V1 | `curl` und `wget` an eine Adresse mit `github.com` und `merge` oder `dispatch` im Pfad halten an („GitHub nur über gh api“); Fälle in „soll anhalten“, `curl …/pulls/7` in „frei“. |
| V2 | `.superpowers/` in `.gitignore`. |
| V3 | PR-Text ehrlich: Teilbeleg für die Suchhilfe; sauber auf dem Kopf nur `portable-flows` in WebKit und Firefox. Gegenmittel ist Idee 1 (Sperrmarke), nicht noch ein Satz. |
| V4 | Beleg über GitHub: irgendein fertiger grüner Pflicht-Check auf der SHA belegt (alle Läufe, nicht nur der neueste); Merge und Auto-Merge werten weiter den neuesten je Name. Fälle: grün älter, abgebrochen neuer → belegt (der echte Fall `81a1f9d`); grün älter, laufend neuer → belegt; nur rot → nicht belegt. |
| K1 | Wie vorgeschlagen: jedes Wort aus `GH_BEFEHLE` einmal als Unterbefehl lesen; Fälle `gh -t api api …`, `gh --jq pr api …`, `gh -q status api …`. |
| K2 | Einstellungstest prüft je Haken auch die Zeitgrenze (Beleg-Wächter 120 s, Start-Haken 600 s). |
| K3 | Mit dieser Datei und dem PR-Text erledigt. |
| K4, K5 | PR-Text und Kommentar in `scripts/beleg.mjs` (bekannte Grenze: zurückgenommene Änderung). |
| K6 | Merge und Auto-Merge verlangen mindestens einen Lauf „Engine-Schnellprüfung“; Grenze „nach dem Einschalten kein Push mehr“ im Kommentar des Wächters und im PR-Text. |
| K7 | Bleibt so: lieber einmal zu streng („bitte ausschreiben“) als ein ungeprüfter Merge. |
| K8 | Endprüfung des Feldinhalts nach der Schleife. |
| K9, Idee 2 | BACKLOG (alter Stand, betrifft alle vier Wächter, eigener PR). |
| Idee 1 | Umgesetzt: `tests/browser/run.mjs` legt je Lauf eine Marke in `.qa-output/laeufe/` ab; `scripts/lauf-sperre.mjs` als erster Schritt von `pnpm run build` hält an, solange ein lebender Lauf denselben Build-Ordner prüft. |

Für die Anleitung des `schluss-pruefer` übernommen: beide Punkte. Für den `code-pruefer`: Punkt 1 (curl und Schalterwerte) in Punkt 4. Lehren in `docs/fehler-nicht-wiederholen.md`.
