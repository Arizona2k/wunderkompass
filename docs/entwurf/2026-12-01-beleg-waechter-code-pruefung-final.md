# Code-Prüfung: Beleg-Wächter, fertiger Stand

Stand 01.12.2026, `code-pruefer` (opus/high) auf Kopf `ee64193` (Branch lief während der Prüfung bis `fbef918` weiter, nur CHANGELOG und STATUS). Bericht gekürzt auf Befunde; Entscheidungen von Claude am Ende. Vorgänger: [Prüfung des Entwurfs](2026-12-01-beleg-haken-code-pruefung.md).

## Ergebnis

Bereit mit Änderungen. Fehlerfälle halten an, pnpm 11 setzt `npm_lifecycle_event` im ersten und letzten Schritt auf `check`, Alltagsaufrufe bleiben frei (65 Schreibweisen geprobt). Drei wichtige Befunde.

## Wichtig

- **W1 Mehrere Läufe je SHA.** `filter=latest` liefert den neuesten Lauf je Check-Suite, nicht je Name. Ein Handstart legt auf derselben SHA eine zweite Suite mit eigenem „Required quality checks“ an (`checks` und `engines` haben kein `if:`). Echter Fall: SHA `81a1f9d…` hat zweimal „Required quality checks“ (Suite 126210997878 `cancelled`, Suite 126178902654 `success`); `belegFuer` sagte „nicht belegt … cancelled“. Beim Merge sperrt ein alter abgebrochener Lauf. Vorschlag: je Name nur den neuesten Lauf über alle Suiten werten, in `scripts/beleg.mjs:100` und `.claude/hooks/beleg-waechter.mjs:98-107`, mit Testfall.
- **W2 Unverfolgte Dateien bekommen einen Beleg** (`scripts/beleg.mjs:48`, `--untracked-files=no`; `merken` sieht sie auch nicht). Probe: `app/a.ts` importiert `./neu`, `app/neu.ts` nur angelegt → Beleg, `beleg.mjs HEAD` Exit 0. Genau „git add vergessen“. Im Hauptordner gibt es heute keine unverfolgten, nicht ignorierten Dateien, `--untracked-files=all` kostet also keine Fehlalarme. Dieselbe Lücke in `gitStand()` (`tests/browser/run.mjs:187`).
- **W3 Schreibweisen am Wächter vorbei** (mit echtem gh 2.89 über `GH_DEBUG=api` belegt): gebündelte Kurzschalter `-iXPUT`, `-iX PUT`, `-if ref=…`, `-iXPOST`; Schalter vor dem Unterbefehl `gh -X PUT api …`, `gh -i api …`, `gh --hostname=github.com api …`, `gh workflow -R o/r run …`, `gh pr -R o/r merge 5`. Vorschlag: Unterbefehl erst nach Überspringen der Schalter bestimmen, Bündel auflösen, jeder Fall in den Test.

## Klein

- k1 Vorfilter `/\bgh\b/` auf den rohen Text lässt `g''h api …` und `g\h api …` durch; `G=gh; $G api …` wird nicht streng behandelt.
- k2 Endpunkt nicht dekodiert (`…/pulls/5/%6Derge` geht durch, GitHub nimmt den Pfad an); `M=merge; … pulls/5/$M` geht durch, weil der Schlüssel nur im Text gesucht wird.
- k3 Fehlalarme durch Schlüssel im ganzen Text, z. B. `-F body=@/tmp/merge.md` an PATCH, Kommentaren oder GraphQL-Abfragen.
- k4 Wirft `befehlTeile` oder `erkennen`, endet der Wächter mit Exit 0.
- k5 Kein `timeout` am Haken-Eintrag; mehrere gh-Anfragen zu je 20 s können die Standardgrenze von 60 s erreichen (ob eine Zeitüberschreitung durchlässt, nicht geprüft).
- k6 Startdatei je Worktree, nicht je Lauf: Zwei Prüfketten nacheinander gestartet, die erste belegt den Stand der zweiten. Gegenmittel geprobt: `--start` und `--merken` haben unter pnpm 11 denselben `process.ppid`.
- k7 `scripts/ci-browser.sh`: Bei gescheiterter Installation fehlen Dauer-Zeile und Warnung (`set -e`).
- k8 Kein Test prüft, dass auch die Vollprüfung `ci-browser.sh` nutzt.
- k9 Gleichlauf-Test bleibt grün bei `continue-on-error: true` oder `if:` an einem Pflicht-Schritt.
- k10 Der Pflicht-Check prüft bei PRs den mit der Basis zusammengeführten Stand; „für genau diesen Commit“ stimmt nur ungefähr.

## Nicht geprüft

Ganzes `pnpm run check` im Hauptordner (gesperrt), ob eine Zeitüberschreitung des Hakens durchlässt, ob `gh workflow -R … run` hier wirklich startet, Spiegel-Logik nur gelesen.

## Ideen

1. Wächter nach Positivliste: Enthält ein gh-Aufruf nach dem Dekodieren `merge`, `auto_merge` oder `dispatches` und passt er zu keiner bekannten Form, anhalten („Schreibweise unbekannt“).
2. Test „CI-Gleichlauf, ganz“: kein `playwright install` ohne `ci-browser.sh`, jeder Install-Schritt mit `timeout-minutes`, kein Pflicht-Schritt mit `continue-on-error` oder `if:`.

## Für seine Anleitung

1. Bei Haken, die Aufrufe eines CLI-Werkzeugs erkennen, das echte Werkzeug lesend befragen (`GH_DEBUG=api gh … <harmloser 404-Pfad>`): gebündelte Kurzschalter, Schalter vor dem Unterbefehl, %-Kodierung.
2. Proben mit `pnpm run check` im Scratchpad gleich im Hintergrund starten (Haken `lange-pruefung`); Kopf-SHA am Anfang und Ende der Prüfung notieren.

## Entscheidungen (Claude, 01.12.2026)

Alle Befunde übernommen, jeder mit Testfall in `tests/haken.test.mjs` (Ausnahme k4).

| Befund | Umsetzung |
|---|---|
| W1 | `neuesteJeName` in `scripts/beleg.mjs` (exportiert) und im Wächter: je Name der Lauf mit der höchsten ID über alle Suiten, bis zu 2 Seiten zu 100. Fälle: abgebrochen (ID 4) dann grün (ID 9) → belegt; grün (4) dann laufend (9) → „in_progress“; im Wächter zwei Suiten. |
| W2 | `--untracked-files=all` in `ungesichert` (`beleg.mjs`) und in `gitStand()` (`tests/browser/run.mjs`). `merken` zählt unverfolgte Dateien mit. Fälle: unverfolgt beim Start und während der Kette angelegt. |
| W3, k1, k2, Idee 1 | Wächter neu nach Positivliste: Unterbefehl erst nach den Schaltern, gebündelte Kurzschalter aufgelöst (`-iXPUT`), `--` beachtet, Endpunkt dekodiert. An Endpunkten mit `merge` oder `dispatch` hält jede unbekannte Form an (unbekannter Schalter, `$…` in Methode oder Pfad, `--input`, Platzhalter `{owner}`, nicht dekodierbarer Pfad). Kein Vorfilter auf `gh` mehr: `g''h`, `g\h` und `$G` werden erkannt oder streng behandelt. |
| k3 | Schlüsselwörter zählen nur noch im dekodierten Endpunkt; `-F body=@/tmp/merge.md` an einem Kommentar bleibt frei. |
| k4 | Wirft die Zerlegung, hält der Wächter an, sobald der Text `merge`, `dispatch` oder eine %-Kodierung enthält. Ohne Test: `befehlTeile` lässt sich mit keiner Eingabe zum Werfen bringen. |
| k5 | `"timeout": 120` am Eintrag in `.claude/settings.json`; je Anfrage 15 s, höchstens drei Anfragen. Ob eine Zeitüberschreitung durchlässt, bleibt ungeprüft (im Kommentar genannt). |
| k6 | Startdatei merkt sich die Prüfkette (`process.ppid`); `--merken` einer anderen Kette gibt keinen Beleg und lässt den Startpunkt liegen. |
| k7 | `scripts/ci-browser.sh` meldet Dauer und Zusammenfassung über `trap … EXIT`, auch bei Abbruch („abgebrochen (Exit N)“ mit Warnung). |
| k8, k9, Idee 2 | Test „CI: Browser nur über ci-browser.sh mit Grenze, Pflicht-Check ohne Ausnahmen“ in `tests/browser-suites.test.mjs`. |
| k10 | Kommentar in `scripts/beleg.mjs`: Der Pflicht-Check prüft den mit der Basis zusammengeführten Stand; der Handstart läuft nur auf Arbeitsbranches mit Basis `test-live`, darum reicht das. |

Gegenprobe: 27 absichtliche Fehler im Wächter und in `beleg.mjs`, alle von den Tests gefangen.

Nebenfund, nicht in diesem PR: `gh api -X PATCH repos/<o>/<r>/git/refs/heads/test-live` könnte einen Branch ohne `git push` verschieben, also am Push-Wächter vorbei. Die Branch-Regel auf GitHub verlangt für `test-live` einen PR, sie hält das vermutlich schon an. Steht als Idee im BACKLOG.

Für die Anleitung des `code-pruefer` übernommen: beide Punkte (Punkt 3 und 4). Lehre in `docs/fehler-nicht-wiederholen.md` („Haken auf angenommenen Schreibweisen gebaut“).
