# Schlussprüfung, zweite Nachprüfung PR #144 (Delta `1331077f..fbfec14a`), Stufe high

## 1. Ergebnis

Nicht bereit: Der neue Testschritt `readyWartetAufSpielraum` wackelt in WebKit (in meinen Proben 5 von 48 und 5 von 100 unter Last rot). Das ist sehr wahrscheinlich auch die Ursache des roten Laufs von 09:44 UTC, den der PR-Text anders erklärt. Am `ready` selbst und an der App fand ich nichts Blockierendes.

## 2. Befunde

### Vor dem Merge beheben

**V1. `readyWartetAufSpielraum`: `page.goto` hängt 30 s, wenn WebKit die festgehaltene Spieldatei vor `load` anfragt.**
`/home/user/wunderkompass/tests/browser/spiel-auswahl.mjs:440` (Kommentar dazu Zeile 446).
- Der Test hält `world-games-*.js` fest und ruft dann `page.goto(...)`, das auf `load` wartet. Fragt die Seite die Datei vor `load` an, kommt `load` in WebKit erst nach der Freigabe, und die gibt der Test erst nach `goto`.
- Mechanik gemessen (WebKit, 4 Proben gleichzeitig, 100 Durchgänge): 8-mal hing `goto`. Jedes Mal war die Anfrage 412 bis 565 ms nach dem Start da, `readyState` stand auf `interactive`, und nach der Freigabe kam `load` in 38 bis 78 ms.
- Echter Schritt vom Kopf über `run.mjs`, Kopie im Scratchpad, WebKit:

| Fassung | Lauf | Ergebnis |
|---|---|---|
| Kopf | 4 gleichzeitig, je 12 | 5 von 48 rot, je rund 30,9 s, „page.goto: Timeout 30000ms exceeded.“ |
| Kopf | Einzellauf, 3 Durchgänge | 1 von 3 rot, gleiche Meldung |
| Kopf, ohne Last (eigene Probe) | 12 Durchgänge | 0 rot |
| mit `{waitUntil: 'domcontentloaded'}` | 4 gleichzeitig, je 12 | 48 von 48 grün |

- Chromium und Firefox unter derselben Last: je 0 von 100.
- **Vorschlag:** `await page.goto(base + '#games/world/habitats', {waitUntil: 'domcontentloaded'});` (Vorbild `tests/browser/kern-huelle.mjs:285`). Geprobt: Chromium 10 von 10 und Firefox 10 von 10 grün. Die Gegenprobe (`ready` nur bis `bedienbar`) bleibt in allen drei Engines 4 von 4 rot mit „ready wartet, solange das Spiel nachlädt“.
- **Folgen für die Unterlagen:**
  - Der rote Lauf von 09:44 UTC passt zu dieser Ursache, nicht zur „festen Pause“. Laut `bericht.json` in deinem Protokoll standen 5 Prüfpunkte, rot war also Schritt 6 (`readyWartetAufSpielraum`). Rot nach 69,3 s heißt Schrittbeginn bei rund 38 s plus 30 s Frist. Eine zu kurze Pause wäre sofort rot gewesen. Deine eigene Messung reicht nur bis +96 ms, die Pause war 500 ms. Die Meldung des Laufs ist nirgends gesichert (`.qa-output/bedienbar-3engines.log` hat nur PASS/FAIL-Zeilen).
  - PR-Text Zeile 63 („alle geklärt … feste Pause … danach sechs Läufe unter Last grün“) stimmt in zwei Punkten nicht. Erstens die Ursache (oben). Zweitens die Reihenfolge: Die sechs Läufe (`.qa-output/last-webkit-094731`, 09:47 bis 09:50 UTC) starteten laut `zeiten-verlauf.jsonl` auf sauberem `139a8b26`, also noch mit fester Pause. Das Warten auf die Anfrage kam erst um 09:50:00 in die Datei. Mit der neuen Fassung liefen lokal in WebKit drei Läufe grün (09:54, 10:10, 10:11 gebremst), dazu die CI.
  - Der Lauf von 09:20 UTC meldete „ready wartet, solange das Spiel nachlädt“ (`.qa-output/ready-raum.log`). Das passt zur Neuladen-Fassung (WebKit holt die Datei aus dem Speicher, steht so im CHANGELOG), nicht zur festen Pause.
  - Der Kommentar in Zeile 446 („eine feste Pause von 500 ms war einmal rot“) ist damit nicht belegt.
  - Der Fund braucht eine Zeile in der Fehlerliste (etwa: „Test hält eine Datei fest und wartet mit `goto` auf `load`“) und zählt in den Messwerten. Die Fehlerliste hat noch 1 Byte Platz (V4), es muss also zuerst etwas zusammengelegt werden.

**V2. Arbeitskopie, noch nicht committet: `${ungebremst}` steht in einfachen Anführungszeichen.**
`/home/user/wunderkompass/tests/browser/spiel-auswahl.mjs:556`: `report.checks.push('… (B1${ungebremst}); …')`. Die Zeile hat keinen Backtick, im Prüfbericht stünde wörtlich `${ungebremst}`. Der Hinweis aus K4 käme nie an. Vorschlag: Backticks. Der Test lief damit noch nicht (bei mir nur gelesen und an `node -e` nachgestellt).

**V3. `/nach-merge`, Schritt 1: Der Einzeiler liefert nach dem Merge eine leere Liste.**
`/home/user/wunderkompass/.claude/skills/nach-merge/SKILL.md:10` („Einzeiler in `/pruefen`, Schritt 2, mit dem Merge-Commit statt `HEAD`“).
- Geprobt mit dem Merge-Commit von PR #143: `git rev-list origin/test-live..a2fcb615` ergibt 0 Commits. `/nach-merge` meldete also „keine roten Läufe“, auch für diesen PR mit zwei späten Funden.
- `git rev-list a2fcb615^1..a2fcb615` ergibt 3 Commits, bei PR #142 13.
- Vorschlag: „mit `<merge>^1..<merge>` statt `origin/test-live..HEAD`“ ausschreiben.
- Der `/pruefen`-Einzeiler selbst geht: Wörtlich gelaufen, er findet 13 Commits und genau die zwei roten Läufe (`a74c82b6` Engine WebKit, `b422dafb` Pflicht-Check).

**V4. BACKLOG nennt eine falsche Bytezahl.**
`/home/user/wunderkompass/BACKLOG.md:544`: „39 987 Bytes, 13 unter dem Deckel“. Gemessen (`wc -c`, auch auf `7a91d215`): 39 999 Bytes, 1 unter dem Deckel. `fbfec14a` hat eine Zeile verlängert, die Zahl zog nicht mit.

**V5. Zwei Sätze sind sicherer als der Befund.**
- `/home/user/wunderkompass/CHANGELOG.md:14`: „Derselbe Fall erklärt den offenen BACKLOG-Punkt …“.
- `/home/user/wunderkompass/docs/fehler-nicht-wiederholen.md:70`: „B1 in Firefox: anderer Grund“.
- Technik-Prüfung B3 und `BACKLOG.md:560` sagen „plausibel, aber nicht sicher“.
- Vorschlag: „erklärt wahrscheinlich“ im CHANGELOG. In der Fehlerliste bytegleich kürzen, zum Beispiel „wohl anderes“ statt „anderer Grund“.

**V6. PR-Text gegen den Stand.**
- Der Kopf ist nicht mehr `fbfec14`, sondern `7a91d215` (gepusht 10:46:56 UTC). Dazu kommt der Commit mit den Korrekturen aus der Arbeitskopie.
- Der Lauf `playground`, `challenge`, `offline-cold-full` ist grün (10:49:17 UTC, 579 s), hat aber `commitAmEnde: 7a91d215`. In der Sache gilt er für `fbfec14a`, weil `7a91d215` nur Unterlagen, Kurzbefehl und Anleitungen ändert und der Build von 10:29:37 stammt. Der PR-Text sollte das so sagen.
- Die Arbeitskopie ändert Testcode (`spiel-auswahl.mjs`, zwei Unit-Tests), V1 kommt dazu. Danach braucht es `pnpm run check` auf dem neuen Kopf und `spiel-auswahl` in drei Engines. Die Vollprüfung von Hand läuft auf `fbfec14a`. Sie deckt die Testhilfe weiter, solange `harness.mjs`, `run.mjs` und `seitenwechsel.mjs` gleich bleiben.
- Messwerte („21“) um diese Nachprüfung und die Code-Prüfung der Korrekturen nachziehen. Die Platzhalter LAEUFT und FOLGT erst mit fertigen Läufen auf dem Endkopf füllen.

### Später / BACKLOG

- **S1. Zwei `ready` gleichzeitig auf derselben Seite blockieren sich.** `/home/user/wunderkompass/tests/browser/harness.mjs`, `readyRuhig`: Jeder Aufruf setzt den Zähler des anderen zurück. In allen drei Engines war nach 8 s keiner fertig, das Ende wäre die 26-s-Meldung. Heute gibt es keinen Aufrufer (`Promise.all` mit `ready`: 0 Treffer). Vorschlag: ein Satz im Kommentar.
- **S2. Sperrklinke `tests/browser-warten.test.mjs` schlägt auf einen Kommentar an**, der das Muster enthält (Mutation M9 rot). Die Lücken `waitForSelector` und Zeilenumbruch stehen in der Arbeitskopie schon im Kommentar, der Fehlalarm nicht. Passt zum neuen BACKLOG-Punkt „Gemeinsamer Leser für die Sperrklinken“.
- **S3. Unit-Tests merken nicht, wenn `ready` `bedienbar` verliert** (Mutation G8 bleibt grün, das sähen nur die Browser-Suiten).
- **S4. Einzeiler ohne `?per_page=100`:** Auf `fbfec14a` stehen mit dem Handstart schon 14 Check-Läufe, ab 31 fehlten welche.
- **S5. Fehlt die Spieldatei ganz, kostet `ready` 26 s** (Probe mit `route.abort`: 26 185 ms, richtige Meldung). Die Seite zeigt dann „Dein Weltwissen-Spiel braucht noch einen Versuch…“. Kein Test tut das heute.

## 3. Fragen

- Engine-Schnellprüfung WebKit war auf sechs Ständen mit dem Schritt grün (`1e100a8c`, `139a8b26`, `336e4f28`, `fbfec14a` zweimal, `7a91d215`). Die Rate auf dem Runner ist also kleiner als in meiner Lastprobe. Zum Klären: nach V1 dieselbe Probe noch einmal (Aufruf unten), dazu `spiel-auswahl` in WebKit einige Male gleichzeitig.
- Lief `tests/pass-umschreiben.test.mjs` bei den „48 Läufen zu sechst“ (09:33 bis 09:34 UTC) schon mit `effektFertig`? Committet wurde die Änderung erst in `139a8b26` (09:43:56). Die Logs zeigen 48-mal „pass 2, fail 0“, den Dateistand kann ich nicht belegen.

## 4. Geprüft und in Ordnung

- **Wege von `ready`** (drei Engines, 1440 und 390 px):

| Weg | `ready` nach `bedienbar` |
|---|---|
| `#home`, `#games` | 26 bis 141 ms |
| Direktlink Welt- und klassisches Spiel | 146 bis 306 ms, bei sanftem Rollen 356 bis 757 ms, danach rollt nichts |
| fünf ungültige Spiel-Adressen | leiten auf `#games` um, 30 bis 130 ms |
| Seite im Hintergrund | 129 bis 137 ms |
| alle 29 Spiel-Adressen | 0 auffällig, längstes rund 1 s |

- **Fehlerweg in `fbfec14a`:** Am echten Playwright bestätigt: Zeitüberschreitung ist `TimeoutError`, eine geschlossene Seite ein gewöhnlicher `Error`, der unverändert durchkommt. Gegenproben G1 bis G7 sind rot wie erwartet.
- **Sperrklinke:** 34 Stellen in 33 Dateien, gleich in Fixture, CHANGELOG und PR-Text. Die Mutationen neue Kopie, Tausch über Dateien, gelöschter Eintrag, erhöhte Zahl, Unterordner und Hilfsdatei sind alle rot.
- **Kopien von `ready`:** Die in `journeys.mjs` und `audit-ui.mjs` treffen kein Spiel.
- **Unit-Tests:** `tests/browser-warten.test.mjs` und `tests/pass-umschreiben.test.mjs` 24 von 24 grün.
- **Belege:**
  - `node scripts/beleg.mjs HEAD` (vor dem Kopfwechsel): Prüfkette grün auf `fbfec14` (10:39:17 UTC).
  - CI auf `fbfec14a`: Pflicht-Check und Engine-Schnellprüfung je zweimal grün.
  - `336e4f28`: Engine grün, der Pflicht-Check wurde durch den nächsten Push abgebrochen (der PR-Text behauptet dort nichts).
  - Im Delta gibt es keinen roten CI-Lauf.
- **Rote lokale Läufe:** 09:28 (WebKit), 09:51 (Chromium) und 10:07 (Firefox) sind als Gegenproben belegt, 09:54 als angehaltener Lauf plausibel. 09:20 und 09:44 siehe V1.
- **PR-Text:**
  - Die Suitennamen sind gültig (`--liste` für `ci` und `full` Exit 0, `scripts/suiten-im-text.mjs` Exit 0).
  - Keine Modellnamen.
  - „10 von 10“ und „45 Läufe“ stimmen mit den Probe-Logs.
  - Die Messwerte-Summe 21 stimmt rechnerisch.
  - `zurueckImSpiel` läuft bei 390 px, wie die Fehlerliste sagt.
- **„Was daraus wurde“** steht in beiden Berichten, nur B2 ist offen.
- **Fehlerliste** bis zur letzten Zeile gegen den Diff gelesen: Verstoß nur gegen „Gefilterte Ausgabe“ (das Log von 09:44, siehe V1). Den fehlenden Beleg `gleich > 0` in `readyRuhigBeiSanftemRollen` behebt die Arbeitskopie schon (K1).

## 5. Nicht geprüft

- Commit `7a91d215` (neuer Bericht, `/pruefen`, `technik-pruefer.md`, CLAUDE, STATUS, BACKLOG): nur Stat und Diffzeilen überflogen.
- Die Arbeitskopie bis auf V2, und `docs/entwurf/2026-12-08-spieltitel-codepruefung-korrekturen.md`.
- Vollprüfung von Hand auf `fbfec14a`: lief bei Abgabe noch. Auf `7a91d215` lief der Pflicht-Check noch, Engine war grün.
- `home` und `offline-cold-full` mit `passUmschreiben` in Firefox und WebKit (nur über die Vollprüfung).
- Die Rate von V1 auf dem CI-Runner.
- **Zeitfenster meiner Proben:**
  - 10:32 bis 10:37 UTC neben deiner Prüfkette (grün).
  - 10:46 bis 10:58 UTC (11:46 bis 11:58 Uhr deutscher Zeit) mit bis zu vier WebKit-Instanzen. Das überlappte bis 10:49 mit dem Ende deines `full`-Laufs (grün) und am Schluss mit dem Start deines Chromium-Laufs von `spiel-auswahl`.
- **Aufräumen:** Meine Server (Port 4396, PIDs 391 und 5472) sind beendet und nachgesehen. Im Repository habe ich nichts geändert, alle Proben liegen in `/tmp/claude-0/s/904634017233/scratchpad/np2/`.
- **Probe für V1 wiederholen:** `/tmp/claude-0/s/904634017233/scratchpad/np2/probe-goto.mjs`, Aufruf aus dem Hauptordner: `node --import ./scripts/test-runtime.mjs <pfad> webkit <base> 25 load 8000`, viermal gleichzeitig.

## Ideen

1. **Runner sichert die Fehlermeldung selbst:** `run.mjs` schreibt bei FAIL Meldung und Stapel nach `.qa-output/browser/<engine>/<suite>/fehler.txt` und in die Zeile von `zeiten-verlauf.jsonl`. Anlass: Die Meldung von 09:44 UTC war verloren (`bericht.json` mit leeren `errors`), darum blieb die falsche Erklärung stehen.
2. **Neue Schritte mit festgehaltener Anfrage vor dem Commit unter Last proben:** in WebKit 4 gleichzeitig, rund 50 Durchgänge nur dieses Schritts (bei mir zwei Minuten). Die sechs ganzen Suitenläufe unter Last trafen das 5-bis-10-%-Rennen nicht.

## Für meine Anleitung

1. Bei „rote Läufe, alle geklärt“ je Lauf drei Dinge gegen die Erklärung halten: die Dauer bis zum Rot gegen die Lage des Schritts in der Suite (Prüfpunkte in `bericht.json`), den Dateistand beim Start (`commit` ohne „+geändert“ heißt committete Fassung) und ob die Meldung überhaupt gesichert ist. Ein Rot rund 30 s nach Schrittbeginn ist eine Frist, kein `assert`.
2. Hält ein Testschritt eine Anfrage fest (`page.route` mit Warten) und navigiert danach, den Schritt allein viermal gleichzeitig in WebKit proben: Eine vor `load` angefragte, festgehaltene Datei hält dort `load` und damit `goto` auf.

## Was daraus wurde

- V1: behoben in `tests/browser/spiel-auswahl.mjs` (`readyWartetAufSpielraum`): `goto` wartet nur noch bis `domcontentloaded`, der Kommentar nennt die Ursache, die unbelegte Aussage zur festen Pause ist gestrichen. Probe wie oben (WebKit, 4 gleichzeitig unter Last): 100 von 100 grün, dazu `spiel-auswahl` in Chromium, Firefox und WebKit grün. Neue Zeile in der Fehlerliste („Festgehaltene Anfrage hält `goto` auf“), dafür sieben Zeilen gekürzt (Wortlaut davor im Archiv `docs/archiv/fehler-verlauf-bis-2026-12-07.md`). Der PR-Text erklärt den roten Lauf von 09:44 UTC jetzt mit V1.
- V2: Backticks gesetzt (`report.checks` in `wissenVertiefenNachLaden`).
- V3: übernommen in `.claude/skills/nach-merge/SKILL.md` („pulls/<n>/commits?per_page=100“); der vorgeschlagene Bereich mit dem Merge-Commit lief an seiner Stelle im Ablauf wieder leer, weil der Merge-Commit lokal erst in Schritt 4 geholt wird (dritte Nachprüfung, N1), darum kommen die Commits jetzt von GitHub.
- V4: Bytezahl im BACKLOG auf den neuen Stand gebracht (nach dem Kürzen 39 974 Bytes).
- V5: CHANGELOG sagt „erklärt wahrscheinlich“, die Fehlerliste „wohl anderer Grund“.
- V6: PR-Text auf den Endkopf gebracht (Kopf, Läufe mit Stand, Vollprüfung, Messwerte mit dieser Nachprüfung und der Code-Prüfung der Korrekturen).
- S1, S3, S5: übernommen in `BACKLOG.md` („`ready`: kleine Grenzen“).
- S2: übernommen in `BACKLOG.md` („Gemeinsamer Leser für die Sperrklinken“).
- S4: übernommen in `.claude/skills/pruefen/SKILL.md` („per_page=100“).
- Frage 1: nach V1 dieselbe Probe wiederholt (100 von 100 grün, siehe V1).
- Frage 2: nicht belegbar; der CHANGELOG nennt darum nur die 30 Läufe auf dem Endstand.
- Idee 1: übernommen in `BACKLOG.md` („Runner sichert die Fehlermeldung selbst“).
- Idee 2: übernommen in `.claude/agents/code-pruefer.md` („allein viermal gleichzeitig in WebKit“).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md` („rote Läufe, alle geklärt“, „allein viermal gleichzeitig in WebKit“).
