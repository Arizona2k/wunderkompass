# Vorausdenken zu PR #144 „Spieltitel nach dem Neuladen“ (08.12.2026)

Bericht des `technik-pruefer` (opus/high, Lauf „Vorausdenken“, gestartet 10:28 UTC, geprüfter Stand `fbfec14a`), ungekürzt. Was daraus wurde, steht am Ende.

**Ergebnis:** Die Zusagen aus beiden Technik-Berichten von heute stehen alle im Kopf. Vor dem Merge fehlt aber noch der Beleg für die 13 Suiten der Vollprüfung, die das neue `ready` nie gesehen haben. Das Muster des PR sieht so aus: 11 Minuten App-Korrektur, danach gut 2 Stunden mit späten Funden in Test-Rennen. Rund 90-mal so viele Bytes Papier wie App-Code. 6 der 8 Funde in Test-Code entstanden erst durch die Korrekturen.

### Befunde

**Dringend (vor dem Merge)**

**D1. Die 13 Suiten der Vollprüfung haben das neue `ready` nie gesehen. Punkt B2 aus Bericht 2 ist noch offen.**
- Der Runner gibt `ready` an jede Suite weiter (`tests/browser/run.mjs:26`, `:147`). 13 der 39 Suiten stehen nur im Satz `full`.
- Laut Verlauf `.qa-output/browser/zeiten-verlauf.jsonl`:
  - `playground` lief zuletzt auf `0fce045e`, also vor dem neuen `ready`.
  - `challenge` lief gar nicht.
  - `offline-cold-full` lief auf `a74c82b6+geändert`.
- Auf dem Branch gibt es keinen Handstart der Vollprüfung (`actions/runs?event=workflow_dispatch`: der letzte ist 47969746470 auf `great-lamport`).
- Vorschlag: Sobald der Pflicht-Check auf `fbfec14a` grün ist, die Vollprüfung von Hand starten. Sie braucht rund 42 Minuten (letzter Lauf: „chromium rest“ 42 min, Grenze 75), prüft alle Engines und alle 13 Suiten und kostet lokal keine Zeit.
- Die drei lokalen Läufe aus B2 (`playground`, `challenge`, `offline-cold-full`, nur Chromium, zusammen rund 8 min) fallen dann weg, weil die Vollprüfung sie mit abdeckt.

**Bald**

**B1. Die CI bricht Läufe ab, deren Ergebnis noch gebraucht wird.**
- `quality.yml:11-13` steht auf `cancel-in-progress: true`.
- In den letzten 100 Workflow-Läufen wurden 31 von 82 PR-Läufen abgebrochen. 10 davon liefen schon 8 Minuten oder länger, also fast fertig. Zusammen gingen 192 Minuten verloren.
- In diesem PR:
  - `336e4f28`, die Hauptkorrektur (sechs Bilder, `learning-tasks`), wurde nach 11 Minuten durch die Meldungs-Korrektur `fbfec14a` abgebrochen. Die Engine-Schnellprüfung für diesen Stand gibt es darum nicht.
  - `26be4c32`, `0fce045e` und `04e4b5e6` hatten denselben App- und Test-Code wie `b422dafb`, auf dem der erste späte Fund kam. Das waren drei Proben auf dem Runner, die weggeworfen wurden.
- Vorschlag: `cancel-in-progress: false`, dazu ein Fall im Workflow-Leser von `tests/ci-systempakete.test.mjs`.
  - Der Beleg-Wächter wertet ohnehin je SHA. Actions-Minuten sind beim öffentlichen Repository frei.
  - Grenze: Ein Handstart (10 Jobs) neben mehreren Pushes kann die 20 gleichzeitigen Jobs erreichen. Dann wartet ein Job in der Schlange, verloren geht nichts.
- Abraten: `paths-ignore` für Unterlagen. Der Pflicht-Check fehlte dann, und der Merge hinge.

**B2. Die Fehlerliste liegt bei 39 999 von 40 000 Bytes.**
- Auf `test-live` waren es schon 39 991. In diesem PR wurde die Liste in 7 von 13 Commits angefasst und dabei 9,8 kB neu gefasst, netto plus 8 Bytes.
- Jede neue Lehre zwingt also erst zum Verdichten (Schlussprüfung V4: „netto nur 55 Bytes gewonnen“).
- Vorschlag: In D zuerst die Liste auf 34 000 Bytes kürzen, als erster Commit und vor dem Playwright-Update, damit dessen mögliche Lehre Platz hat.
- Größte Kandidaten sind die Rennen-Zeilen 58 (977 Bytes) und 60. Die Regeln zu Testhilfen kommen in den Kopf von `tests/browser/harness.mjs`, die Zeile behält Titel, Sperrklinke und Verweis.

**B3. Der Einsatzplan wurde bei den Korrekturen nicht befolgt.**
- `docs/helfer-einsatzplan.md` sagt beim `code-pruefer`: „Nach Korrekturen an Code, nur der Diff seit seinem Bericht.“
- Er lief nur einmal, um 07:31 UTC, vor beiden späten Funden. Danach kamen rund 520 Zeilen Test-Code dazu (`harness.mjs` +97, `pass-umschreiben.test.mjs` +125, `browser-warten.test.mjs` +113, `spiel-auswahl.mjs` +129), ohne dass er sie sah.
- Die Folgefunde kamen aus genau diesen Korrekturen:
  - die Fassung +1 reichte nicht;
  - die Sperrklinke hatte eine Lücke;
  - V1 (Unit-Test wackelt) und V3 (zweiter Aufruf) aus der Nachprüfung;
  - D1 (zwei Abfragen reichen in Firefox nicht);
  - die Meldung „nach 26 s“ kam mit `1e100a8c`, auf `test-live` und `1331077f` steht sie nicht.
- Siehe Punkt 11 unten.

**B4. Neue Anleitungssätze erreichen Helfer im selben Chat erst mit Verzögerung.**
- Ich wurde um 10:28 UTC gestartet. Meiner geladenen Anleitung fehlt der Nachtrag zu Punkt 8 aus `336e4f28` von 10:16 UTC („Kopien und Nachbauten“, „Sanftes Rollen …“, `installiereSeitenwechsel(browser)`).
- Der Nachtrag aus `1331077f` von 09:01 UTC war dagegen da.
- Der gleichzeitig gestartete `schluss-pruefer` hat vermutlich ebenfalls den alten Stand. Seine Anleitung wurde in `336e4f28` geändert. Belegen kann ich das nicht, weil sein Systemtext nicht im Protokoll steht.
- Vorschlag: Neue Sätze aus demselben PR gehören bis zum nächsten Chat ausdrücklich in den Auftrag. Dazu ein Halbsatz in `CLAUDE.md`, Abschnitt „Helfer lernen mit“.

**Klein**

- **K1.** `STATUS.md` führt #144 unter „Fertig und in `test-live`“, obwohl er noch offen ist. Bricht der Chat jetzt ab, liest der nächste das falsch. Besser „(PR offen)“, bis zum Merge.
- **K2.** `tests/browser/shards.mjs` nennt für „chromium rest“ rund 1876 s, also 31 min. Echt waren es 42 min (Lauf 47969746470). Der Puffer liegt bei 44 % und ist noch kein Befund. Den Kommentar beim nächsten Anfassen nachziehen.

### Punkt 9 – Vorausdenken (drei Vorschläge)

**9.1 Mehr Proben auf dem Runner ohne Mehrarbeit: B1 umsetzen und den PR gleich nach dem ersten Commit mit App- oder Teständerung öffnen**
- Anlass:
  - Die CI läuft nur bei `pull_request` (`quality.yml:3-6`).
  - Die App-Korrektur kam um 08:18 Uhr. Die erste CI startete erst um 08:58 Uhr, nach Bericht und Prüfungen. Die späten Funde kamen um 09:15 und 09:42 Uhr.
  - Mit früherem PR hätte der Runner parallel zu Code- und Schlussprüfung gesucht. Der Commit „PR-Nummer #144 eingetragen“ (`0fce045e`) wäre entfallen.
- Kosten: keine Rechenzeit. Den Link an den Nutzer weiter erst nach 10 von 10 schicken.
- Abraten: einen Entwurfs-PR. Ihn auf „bereit“ zu stellen geht nach meinem Wissen nur über GraphQL, und das ist hier gesperrt. Das ist eine Annahme, nicht geprobt.

**9.2 „Weniger Papier“ mit Maß, gemessen an diesem PR**
- Was dieser PR gekostet hat:

  | Was | Umfang |
  |---|---|
  | App-Code | 1,4 kB (+8/−2 Zeilen) |
  | Berichte | 55,9 kB |
  | BACKLOG | +14,6 kB |
  | CHANGELOG | +10,7 kB, der Eintrag ist so groß wie der von B1 |
  | Archiv | +7,6 kB |
  | PR-Text | 6,7 kB |
  | Fehlerliste | 9,8 kB neu gefasst |

- 13 der 21 Funde vor dem Merge waren Fehler im Papier, etwa Sätze gegen Diff, Zahlen oder Messwerte ohne Träger. Alle 5 Funde, die nur der `schluss-pruefer` im ersten Lauf hatte, gehören dazu.
- Dieselbe Tatsache steht vielfach: `passUmschreiben` in 7 Regelwerken (`CLAUDE.md`, Fehlerliste, zwei Anleitungen, BACKLOG dreimal, CHANGELOG, STATUS). Jede Änderung ist darum ein Abgleich an 5 bis 7 Stellen.
- Konkret für D:
  - (a) CHANGELOG je PR mit Deckel, etwa 2500 Bytes, Unit-Test in `tests/unterlagen.test.mjs`. Hinein kommt, was sich ändert, plus Messwerte; Einzelheiten nur im Bericht.
  - (b) Jede Regel an einem Ort. Die Testhilfe-Regeln (Absatz „Seitenwechsel im Test“, 2,9 kB) gehören in den Kopf von `harness.mjs`; `CLAUDE.md`, Anleitungen und Fehlerliste verweisen nur dorthin. `CLAUDE.md` (53 kB) bekam heute jeder der 7 Helferläufe mit.
  - (c) Belegsätze aus dem Verlauf erzeugen statt schreiben (Idee 1).
- Kosten: eine Runde Arbeit in D, ohne neue Haken.
- Abraten: ein Berichts-Archiv oder neue Messwerte. Das wäre mehr Papier, so steht es auch schon im Bauplan.

**9.3 Kein Stresslauf in zwei Engines vor dem PR; stattdessen Häufigkeiten aus der CI**
- Beleg, dass er nichts gefunden hätte:
  - Der gebremste WebKit-CI-Satz auf `b422dafb` war in allen 24 Suiten grün, auch `offline-cold` und `habitat-answer-semantics`, also genau auf dem Stand des ersten Funds.
  - `habitat-answer-semantics` lief auf `1331077f`, vor der `ready`-Korrektur, sechsmal grün in WebKit, davon dreimal gebremst.
- Auf GitHub sieht es anders aus: In 87 Quality-Läufen waren 6 Browser-Jobs rot, alle mit Rennen im Test, alle in WebKit oder Firefox auf dem Runner. Die Suiten: `spiel-auswahl`@webkit zweimal, `offline-cold`@webkit, `habitat-answer-semantics`@webkit, `animal-game-saves`@firefox, `kern-huelle`@webkit.
- Vorschlag: eine Liste dieser Wackler in `/weiter` (Idee 2), damit klar ist, wo sich Arbeit lohnt.
- Abraten: von weiteren Bremsen ohne Probe (React, siehe früherer Bericht).

### Punkt 10 – Vorausplanen (drei Vorschläge)

**10.1 Bei Änderungen an der Testhilfe des Runners die Vollprüfung von Hand starten**
- Gilt für `tests/browser/harness.mjs`, `tests/browser/run.mjs` und `scripts/seitenwechsel.mjs`: Diese Dateien wirken auf alle 39 Suiten.
- Vorläufer: „Alte Adresse in einem Test der Vollprüfung“ vom 02.12. und D2 hier (`learning-tasks` läuft nur in `journeys` und `engine-journeys`).
- Umsetzung: eine Zeile in `/pruefen`. Kein neuer Haken, B2 „Prüfwahl“ bleibt zurückgestellt.
- Kosten: rund 42 Minuten auf GitHub, parallel zum `schluss-pruefer`.

**10.2 Reihenfolge: Playwright 1.65.2, dann D mit der gekürzten Fehlerliste als erstem Commit, dann ein schlankes „Rennen-Paket“ vor der „Hülle“**
- Das Rennen-Paket umfasst „Pass-Warten mit Sperrklinke“ und `bereichOeffnen` aus dem BACKLOG.
- Anlass: Die letzten vier späten Funde (B1 zweimal, #144 zweimal) waren alle Rennen im Test. Ab dem ersten späten Fund kosteten sie in #144 2 Stunden 17 Minuten.
- Die Hülle (`docs/entwurf/2026-11-25-design-umbau.md`, Schritt 3) baut Kopf, Leiste und Fuß um. Genau dort liegen die Klickziele aus dem zweiten Fund und aus `klickNachRuhe`.
- `bereichOeffnen` meldet einen verpufften Klick sofort statt eines Timeouts an der nächsten Zeile. Das spart Zeit beim Klären.
- Kosten: ein kleiner PR von etwa 2 bis 3 Stunden.
- Abraten: das Paket in die Hülle zu mischen. Späte Funde wären dann nicht mehr zuzuordnen.

**10.3 Beim Playwright-Update einplanen**
- Der erste Lauf verfehlt den Paketcache sicher; bekannt, die Zeitgrenzen reichen (CI-Satz-Schritt höchstens 8:50 von 20 Minuten).
- `readyRuhigBeiSanftemRollen` in `spiel-auswahl` hängt am Rollverhalten der Engines und läuft über die Engine-Schnellprüfung von selbst in allen drei mit. Mehr ist nicht nötig.
- Der Stand passt: `pnpm outdated` nennt Playwright noch nicht, 1.65.2 ist also noch keine 7 Tage alt. Das stimmt mit `STATUS.md` überein (ab etwa 18:53 Uhr).

### Punkt 11 – Modelle, Stufen und Funde je Helfer

Laut Protokoll liefen alle 7 Helferläufe wie in der Tabelle: `code-pruefer` opus/high (1 Lauf), `schluss-pruefer` fable/high (3, einer läuft noch), `technik-pruefer` opus/high (3, mit mir).

Funde aus den Messwerten, nach Art und Herkunft:

| Helfer | Test-Code | Papier, PR-Text, Beleg | Herkunft der Test-Funde |
|---|---|---|---|
| `code-pruefer` | 1 (fehlender Testschritt) | 3 | im PR |
| `schluss-pruefer`, Lauf 1 | 0 gezählt (S1/S2 als Verbesserung übernommen) | 5 | – |
| `technik-pruefer`, später Fund 1 | 2 | 1 | Korrektur |
| `schluss-pruefer`, Nachprüfung | 2 (V1, V3) | 1 | Korrektur |
| `technik-pruefer`, später Fund 2 | 2 (D1, D2) | 3 | D1 Korrektur, D2 alter Stand auf `test-live` |
| selbst bemerkt | 1 („nach 26 s“) | – | Korrektur |

Zusammen: 0 App, 8 Test, 13 Papier. 6 der 8 Test-Funde stammen aus Korrekturen. Bei A2 waren es 4 von 7: Das Muster wiederholt sich.

- **`schluss-pruefer`:** Er bleibt bei fable/high. Seine Funde, die nur er hatte, waren in den ersten Läufen von B1 und #144 nur Papier und Belege. Echte Test-Fehler fand er aber in der Nachprüfung (V1, V3). Die Regel „drei Einsätze ohne eigenen Fund“ greift also nicht. Nach D neu zählen: Mit weniger Papier sinkt seine Prüffläche.
- **`technik-pruefer`:** opus/high passt. In beiden späten Funden fand er echte Lücken.
- **`code-pruefer`:** opus/high passt (V1 war ein echter Fund). Er hätte aber nach dem Einsatzplan auch die Korrekturen sehen müssen (B3).
  - Vorschlag: Bei Korrekturen an Testhilfen, die Pass oder IndexedDB berühren, den Plan befolgen. Die Kosten liegen bei etwa der Hälfte einer Nachprüfung mit fable.
  - Ob er V1 oder V3 gefunden hätte, ist eine Annahme. Klären ließe es sich mit einem Nachlauf auf `1331077f` mit alter Anleitung, ein Lauf mit opus.
- **`design-pruefer`, `spieltester`:** Dass beide nicht liefen, ist begründet. Der PR-Text sagt: „Keine neue Gestaltung, darum kein Design-Prüfer und keine Vorschau.“

### Geprüft und in Ordnung

- **„Was daraus wurde“ in beiden Berichten von heute:** Alle 22 Stichwörter stehen am genannten Ort im Kopf `fbfec14a` (per `git show` und `grep` gezählt), auch die Zahl 34 in 33 Dateien in `tests/fixtures/warten-auf-pass-knopf.json`. Ausnahme ist B2, als „offen bis zum Merge“ vermerkt, siehe D1.
- **Entscheidungstabelle des B1-Berichts:** angekommen (34 000 Bytes als Ziel in STATUS, BACKLOG-Einträge vorhanden).
- **Genannte Testhilfen und Dateien:** existieren alle (`readyWartetAufSpielraum`, `bedienbar`, `passUmschreiben` und weitere). Die Suitennamen aus dem Hülle-Entwurf bestehen `--liste` mit Exit 0.
- **CI-Dauer gegen Zeitgrenzen:** Pflicht-Check 10,5 bis 11 von 30 Minuten; Engine-Schnellprüfung 8 bis 9,5 von 35; Schritt „Browser tests“ höchstens 7:06 von 15; „CI-Satz“ höchstens 8:50 von 20; Vollprüfung höchstens 42 von 75.
- **Pakete:** `pnpm audit --prod` ohne Befund. `pnpm outdated` zeigt 14 andere Pakete; die Routine-Updates sind seit dem 07.12. zurückgestellt.
- **Modelle:** Kopfzeilen aller 11 Helfer gegen `CLAUDE.md` und den Einsatzplan gleich.

### Nicht geprüft

- Ergebnis der laufenden Prüfkette und der CI auf `fbfec14a`, Ergebnis des dritten `schluss-pruefer`-Laufs.
- Belegung der Caches (Proxy sperrt mit 403), Vercel.
- Genaue Token-Kosten der Helfer. Die Protokollgröße ist nur eine grobe Näherung: zusammen rund 6 MB, die drei Läufe mit fable 2,7 MB.
- Ob ein Entwurfs-PR per REST auf „bereit“ gestellt werden kann (Annahme: nein).

### Ideen

1. **Belegtabelle aus dem Verlauf.** Ein Skript von etwa 40 Zeilen mit Unit-Test liest `zeiten-verlauf.jsonl` und gibt je sauberem Commit Suite, Engine, „gebremst“ und Ergebnis aus. Stände mit `+geändert` oder `commitAmEnde` lässt es weg. Die Tabelle kommt fertig in PR-Text und CHANGELOG. Sie ersetzt Commits wie „gebremste Läufe eingetragen“ und „Ergebnis von playground eingetragen“ und die Fundklasse „Grün ohne Stand“ (Schlussprüfung V2, Technik-Befund 2, Nachprüfung V4).
2. **Wackel-Liste in `/weiter`.** Rote Browser-Suiten je Engine über die letzten 100 Läufe, in rund 30 s über `gh api`: rote Läufe, darin Jobs mit `failure`, im Log die Zeilen ` FAIL <suite> … [engine]`. So ist die Häufigkeit eines Wacklers bekannt, bevor ein PR darüber stolpert.

### Für meine Anleitung

1. Zu Beginn die eigene Anleitung von der Platte lesen (`/home/user/wunderkompass/.claude/agents/technik-pruefer.md`) und mit der geladenen vergleichen. Der Chat lädt Änderungen nur verzögert: Am 08.12.2026 fehlte mir der Nachtrag von 10:16 UTC.
2. Punkt 8, „Häufigkeit schätzen“, braucht ein Rezept: `gh api "repos/Arizona2k/wunderkompass/actions/runs?per_page=100"`, die roten Läufe filtern, je Lauf `…/runs/<id>/jobs` mit `conclusion=="failure"`, dann `…/actions/jobs/<id>/logs | grep " FAIL "`. Der Satz „aus dem CI-Verlauf“ allein sagt nicht, wie.

## Was daraus wurde

Stand 08.12.2026, vor dem Merge von PR #144.

| Vorschlag | Entscheidung |
|---|---|
| D1 Vollprüfung | Von Hand gestartet, sobald der Beleg für `fbfec14a` stand (Lauf 48041975046, alle drei Engines); die drei lokalen Läufe liefen schon und blieben als Zusatz. Ergebnis im PR-Text. |
| B1 CI-Abbruch | Ins BACKLOG als „Laufende CI nicht mehr abbrechen“, als erster Commit des nächsten Werkzeug- oder Update-PR; nicht in diesen PR, weil eine Änderung am Workflow den Beleg kostet und alles neu laufen ließe. |
| B2 Fehlerliste | Im D-Eintrag des BACKLOG als erster Commit von D, mit den Zeilen 58 und 60 als Kandidaten („Eingabe, während die Seite noch rollt oder den Fokus setzt“ und „Pass gelesen, bevor die Seite ihn schrieb“). |
| B3 Einsatzplan | `code-pruefer` lief nachträglich auf dem Test-Code von `2dc363e2` bis `fbfec14a`; dazu ein Satz in `/pruefen`, Schritt 5. |
| B4 Anleitungen laden verzögert | Halbsatz in `CLAUDE.md`, „Helfer lernen mit“; der Auftrag an den `code-pruefer` nannte die neuen Sätze dieses PR ausdrücklich. |
| K1 STATUS | Nicht geändert: `STATUS.md` wird erst mit dem Merge wahr, und `/weiter` sieht offene PRs (Schritt 3); ein Chat, der jetzt abbricht, findet den offenen PR dort. |
| K2 Kommentar in `tests/browser/shards.mjs` | Beim nächsten Anfassen der Datei nachziehen (42 statt 31 Minuten); kein Befund. |
| 9.1 PR früh öffnen | Ideen-Sammlung; Entscheidung beim Umschreiben von `CLAUDE.md` in D. |
| 9.2 Weniger Papier mit Maß | Im D-Eintrag des BACKLOG (Deckel für den CHANGELOG, jede Regel an einem Ort, Belegtabelle). |
| 9.3 Kein Stresslauf in zwei Engines | Kein neuer Stresslauf; die Wackel-Liste steht in der Ideen-Sammlung. |
| 10.1 Vollprüfung bei Testhilfen | Satz in `/pruefen`, Schritt 2. |
| 10.2 Reihenfolge | In `STATUS.md` unter „Danach“; das Rennen-Paket steht im BACKLOG beim Eintrag „Pass-Warten mit Sperrklinke“. |
| 10.3 Playwright-Update | Kein Handlungsbedarf, Stand passt. |
| 11 Modelle und Stufen | Bleiben; `code-pruefer` nach dem Einsatzplan (B3). |

- B1: übernommen in `BACKLOG.md`: „Laufende CI nicht mehr abbrechen“
- B2: übernommen in `BACKLOG.md`: „Das Kürzen ist darum der erste Commit von D“
- B3: übernommen in `.claude/skills/pruefen/SKILL.md`: „noch einmal auf den Diff seit seinem Bericht“
- B4: übernommen in `CLAUDE.md`: „weil der Chat geänderte Anleitungen nur verzögert lädt“
- 9.1: übernommen in `BACKLOG.md`: „PR gleich nach dem ersten Commit mit App- oder Teständerung öffnen“
- 9.2: übernommen in `BACKLOG.md`: „CHANGELOG je PR mit Deckel von etwa 2500 Bytes“
- 10.1: übernommen in `.claude/skills/pruefen/SKILL.md`: „startet Claude die Vollprüfung von Hand, sobald der Beleg steht“
- 10.2: übernommen in `STATUS.md`: „Rennen-Paket“
- Idee 1: übernommen in `BACKLOG.md`: „Belegtabelle aus dem Verlauf“
- Idee 2: übernommen in `BACKLOG.md`: „rote Browser-Suiten je Engine über die letzten 100 Läufe“
- Für meine Anleitung 1: übernommen in `.claude/agents/technik-pruefer.md`: „Lies zu Beginn auch diese Anleitung von der Platte“
- Für meine Anleitung 2: übernommen in `.claude/agents/technik-pruefer.md`: „Rezept für den CI-Verlauf“
