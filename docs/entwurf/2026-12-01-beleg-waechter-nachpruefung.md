# Nachprüfung: Korrekturen aus der Schlussprüfung (Beleg-Wächter)

Stand 01.12.2026, `schluss-pruefer` (fable/high) auf Kopf `a280cf9` (gleich am Anfang und Ende, gepusht, Arbeitsordner sauber). Proben in Kopien im Scratchpad, ohne Browser, etwa 18:58 bis 19:06 Uhr deutscher Zeit. Bericht gekürzt auf Befunde; Entscheidungen von Claude am Ende. Vorgänger: [Schlussprüfung](2026-12-01-beleg-waechter-schlusspruefung.md).

## Ergebnis

Bereit mit kleinen Punkten: Die Korrekturen setzen die Entscheidungstabelle um, nichts blockiert. Drei Sätze im PR-Text richten, vier kleine Entscheidungen.

## Vor dem PR-Link richten (PR-Text)

- **T1** „drei Lehren, zwei davon nach der Schlussprüfung ergänzt“: Ergänzt wurden zwei Einträge, aber nur einer ist eine der drei neuen Lehren; der andere („Während eines laufenden Tests committet oder neu gebaut“) ist älter. Der CHANGELOG sagt es richtig.
- **T2** „alle umgesetzt oder mit Grund im BACKLOG“ stimmt für K7 nicht (bleibt mit Grund so, steht nicht im BACKLOG).
- **T3** `portable-flows` steht noch „auf `1628b2d`“, `tests/browser/harness.mjs` ist in `a280cf9` geändert. Nach den Läufen in WebKit und Firefox umstellen; Haken bei `pnpm run check` erst setzen, wenn `node scripts/beleg.mjs HEAD` belegt sagt.

## Klein

- **N1** `curl` mit Adresse in einer Variable geht durch (`U=…/pulls/7/merge; curl -X PUT $U …`, `API=https://api.github.com; curl -X PUT $API/…/merge`). Vorschlag (geprobt): zweite Hälfte der Bedingung, `$` in einem Wort von curl und `github.com` und merge oder dispatch irgendwo im Befehl. Weiter offen, nach dem Maßstab „nur das Naheliegende“ in Ordnung: `curl -K datei`, nicht dekodierbarer Pfad, httpie, GraphQL über curl.
- **N2** Beleg bei „älter grün, neuer rot (failure)“: Der Code belegte (irgendein grüner Lauf), kein Testfall legt das fest. Ein neuerer roter Pflicht-Check auf demselben Commit ist meist ein wackliger Test. Bewusst entscheiden und als Fall festhalten.
- **N3** Der Name `SCHNELLPRUEFUNG` im Wächter ist nicht an den Jobnamen in `quality.yml` gebunden; wird der Job umbenannt, hält jeder Merge mit „noch nicht begonnen“ an.
- **N4** Grenzen der Sperre: nur eine Richtung; `QA_DIST` über einen Symlink auf `dist/` sperrt nicht (`realpathSync` schlösse es); eigene Vorschau-Server ohne `run.mjs` setzen keine Marke; `vite build` direkt geht vorbei; Meldung schreibt „…Z UTC“ doppelt.
- **N5** Neue Fehlalarme nur in konstruierten Formen (`gh issue create --title pr --body merge`) und bei lesendem `curl` mit „merge“ im Pfad. Kein Aufruf aus `CLAUDE.md`, Kurzbefehlen, Helfer-Anleitungen oder `.github/` ist betroffen.

## Fragen

1. K8 in den großen Suiten: Nach der Prüfkette einmal `node tests/browser/run.mjs --suite full research core`.
2. Der Kommentar „Ohne Eintrag gilt die Standardgrenze von 60 s“ in `tests/haken.test.mjs` ist nicht belegt.
3. Weiter offen: ob der Proxy `curl -X PUT` an `api.github.com` durchlässt (steht im PR-Text).

## Geprüft und in Ordnung (Auszug)

Entscheidungstabelle der Schlussprüfung vollständig im Diff oder PR-Text; neue Tests gegen den alten Stand `1628b2d` rot, auf `a280cf9` 33 von 33 grün; eigene Mutationen 15 von 16 rot (die grüne ändert das Verhalten nicht); echter Fall `81a1f9d` sagt „grün“; `curl`-Regel mit 24 Formen „soll anhalten“ und 14 „brauchen wir“; Reihenfolge der Engine-Pflicht im Wächter; Sperre in der Kopie mit SIGTERM, SIGINT, Absturz, anderer Build, fremde PID, leere Marke; Sperre gegen Prüfkette, CI und Vercel; CI-Satz Chromium auf `a280cf9` sauber; Unterlagen und Regeln (Autor, `git diff --check`, keine Modellnamen).

## Ideen

1. Marke im Vorschau-Server statt in `run.mjs` (schützt auch Spieltester und Proben der Helfer).
2. Gegenrichtung: Der Build legt für seine Dauer eine Marke ab, `run.mjs` hält beim Start an.

## Für seine Anleitung

1. Bei einer Sperre beide Richtungen und alle Wege zum geschützten Gut auflisten und SIGTERM, SIGINT, Absturz, Symlink-Pfad und alte PID in einer Kopie proben.
2. Sätze der Form „N Lehren, M davon ergänzt“ gegen `git diff -U0` zählen; eigene Vorschläge als Datei-Patch einsetzen, nicht mit `String.replace` und `$` im Ersatztext.

## Entscheidungen (Claude, 01.12.2026)

| Befund | Umsetzung |
|---|---|
| T1, T2, T3 | PR-Text gerichtet. `portable-flows` in WebKit und Firefox auf `a280cf9` grün (18:08 und 18:09 UTC, sauberer Stand). |
| N1 | Wie vorgeschlagen; Fälle mit `$U` und `$API/…` in „soll anhalten“, `-H "Authorization: Bearer $T"` an `…/pulls/7` und eine Commons-Abfrage mit `$NAME` in „frei“. |
| N2 | Strenger: Es zählt der neueste fertige Pflicht-Check der SHA, abgebrochene und laufende werden übergangen. Ein neuerer roter Lauf hebt einen älteren grünen auf, dann wartet die Vollprüfung (keine Prüfung blind wiederholen). Fall „älter grün, neuer rot“ → nicht belegt. Der echte Fall `81a1f9d` bleibt belegt. |
| N3 | `tests/browser-suites.test.mjs` liest `SCHNELLPRUEFUNG` aus dem Wächter und prüft, dass der Jobname von `engines` damit beginnt. |
| N4 | Ordner werden mit `realpathSync` verglichen (Test mit Symlink); Zeit in der Meldung als „JJJJ-MM-TT hh:mm:ss UTC“; die übrigen Grenzen im Kopfkommentar von `scripts/lauf-sperre.mjs`, Ideen 1 und 2 ins BACKLOG. |
| N5 | Bleibt so (Meldung zeigt den Weg über `gh api`; im Repository ruft kein Skript GitHub mit `curl` auf). |
| Frage 1 | `research` und `core` in Chromium auf `a280cf9` grün (18:30 UTC, sauberer Stand). |
| Frage 2 | Kommentar ehrlich: Die Standardgrenze hängt von der Version ab und ist nicht nachgesehen, darum stehen feste Zahlen. |
| Frage 3 | Bleibt offen im PR-Text. |

Gegenprobe der Korrekturen: 7 absichtliche Rückbauten (beide Hälften der `curl`-Regel, Filter und Auswahl in der Belegregel, Jobname, `realpathSync`, Zeitformat), alle rot. Für die Anleitung des `schluss-pruefer` beide Punkte übernommen, dazu eine Lehre in `docs/fehler-nicht-wiederholen.md` (Zahlen und „alle“ im PR-Text).
