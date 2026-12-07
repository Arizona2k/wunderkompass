# Schlussprüfung des Nachführ-PR nach A1 (PR #138, 07.12.2026)

`schluss-pruefer` mit seiner Kopfzeile (Stufe `high`), Kopf `083ec99`, Basis `f8f27ff`. Der Bericht steht unten wörtlich. Was daraus wurde, steht in der Tabelle; die Berichtigungen stehen in Commit `1fe359d` desselben PR. Die Nachprüfung auf `1fe359d` steht ganz unten, mit eigener Tabelle.

## Was daraus wurde

| Punkt | Entscheidung |
|---|---|
| V1 Regel „mindestens 0,5 s“ gilt für sechs Tests nicht | **behoben mit Weg (b):** Alle Tests der Datei messen über 0,5 s (50 ms × 10), „gesunder Download“ über 0,6 s (0,1 s × 6), „beide Spiegel langsam“ mit 30 Schritten. Belegt: dreimal grün (je rund 15 s), mit künstlicher Stockung von 0,45 s alle 21 grün, Gegenprobe „Einheit falsch“ macht „gesunder Download“ und „beide Spiegel langsam“ rot. Wortlaut nachgeführt in Fehlerliste, Anleitung des `code-pruefer` (Punkt 4), CHANGELOG, PR-Text und Messbericht. |
| V2 „übernommen“ ohne Satz | **behoben:** Satz in Punkt 4 der Anleitung des `code-pruefer` (Fehler der Aktion gegen Schrittgrenze, Quelle in der gepinnten Fassung lesen); Zeile im Messbericht sagt jetzt, dass er erst hier eingetragen wurde. Neue Zeile in der Fehlerliste. |
| V3 „jeder Helfer“ | **behoben** in CHANGELOG und PR-Text: „die drei Helfer, die in dieser Sitzung liefen“. |
| V4 „drei geprobte Annahmen“ | **behoben** im CHANGELOG: „drei Annahmen, die vor dem Bau geprobt werden (eine ist schon belegt)“. |
| V5 Regeln zum Anheben widersprechen sich | **behoben** in `CLAUDE.md` („Modelle und Einsätze“), Einsatzplan (Zeile „Höher stufen“) und Anleitung des `technik-pruefer` (Punkt 5): Beim zweiten Mal zuerst ein Nachlauf am bekannten Fund; angehoben wird, was dort den Fund bringt. Nachtrag in der Fehlerliste („Regel geändert, alter Wortlaut blieb stehen“). |
| V6 Kennung „A6“ doppelt | **behoben:** Bauplan, Zeile A1: „(früher A6, mit A1 erledigt)“. |
| K1 Meldung ohne Zustand | **behoben** im Test: Die Meldung von „gesunder Download“ enthält die ganze Ausgabe mit den gemessenen kB/s. |
| K2 Pfad zum Protokoll | **behoben** in `/pruefen` Schritt 7 und Punkt 5 des `technik-pruefer`; dazu der Weg, wenn `xhigh` nicht ankommt (noch einmal als `general-purpose` mit Parameter). In der Nachprüfung (N1) zeigte sich: Die Messung belegte den Weg nur mit dem Modell des `code-pruefer`. Darum mit dem Modell des `schluss-pruefer` und `xhigh` echt geprobt (Ein-Satz-Auftrag, beide Antworten laut Protokoll so) und der Satz in `/pruefen` danach gefasst. |
| K3 Auslöser nicht in den Kurzbefehlen | **behoben:** `/weiter` Schritt 7 (neuer Modell-Stand) und `/pruefen` Schritt 7 (Phasenende) stoßen die Modell-Prüfung des `technik-pruefer` an. |
| K4 Claude liest die Liste auch | **behoben** in `CLAUDE.md` („Fehler nur einmal“) und `/textrunde` Schritt 1. |
| K5 Messbericht | **behoben:** „Aufbau“ nennt den `general-purpose`-Auftrag; Modell-Bericht sagt „kommt mit PR D“. |
| K6 alte Lücke im Test | **in den Bauplan, A6:** erster Eintrag der Gegenproben-Liste, zusammen mit Idee 1. |
| Frage: Ursache des roten Laufs | **offen, wie gesagt:** klärbar erst beim nächsten Auftreten; dafür K1. |
| Frage: „Stand 03.11.2026“ | **Schreibfehler in Claudes Auftrag** an den `technik-pruefer` (eine solche Angabe gibt es in der Referenz nicht). Im Modell-Bericht berichtigt: „aus der Claude-API-Referenz, gelesen am 07.12.2026“. |
| Frage: Kostenverhältnis | **nachgesehen:** Die Listenpreise je Token in der Claude-API-Referenz bestätigen es (Fable doppelt so teuer wie Opus, Opus doppelt so teuer wie Sonnet). In Punkt 5 mit Quelle und Datum vermerkt, dazu: Wie stark das Nutzungslimit sinkt, ist damit nur angenähert. |
| Frage: `STATUS.md:71` | **stimmt jetzt** mit diesem Bericht. |
| Idee 1 Rechnung ohne Uhr testen | **in den Bauplan, A6** (Nachlese). |
| Idee 2 „übernommen“ prüfbar machen | **in den Bauplan, A5 Teil 3:** Jede Zeile „übernommen“ nennt Datei und Stichwort, der Test sucht es. |
| Für meine Anleitung 1 | **übernommen** in Punkt 9 der Anleitung des `schluss-pruefer` (Zeilen „übernommen“ mit `grep` prüfen, „jeder Helfer“ gegen die Protokolle zählen). |
| Für meine Anleitung 2 | **übernommen** in Punkt 4 der Anleitung des `schluss-pruefer` (Probe mit künstlicher Stockung bei neuer Mindest-Regel für Zeittests). |

## Bericht (wörtlich)

## Schlussprüfung PR #138 (Kopf `083ec99`, Basis `f8f27ff`, Stufe `high`)

**1. Ergebnis:** Bereit mit kleinen Punkten. Nichts blockiert, aber sechs Stellen sollten vor dem Merge berichtigt werden (fast alles einzelne Sätze).

Der Test schützt weiter, was er soll. Die Prüfkette ist seit 08:16:22 UTC auf `083ec99` belegt grün (`node scripts/beleg.mjs HEAD`), auf GitHub sind Pflicht-Check und beide Engine-Schnellprüfungen grün.

---

**2. Befunde**

**Blockiert den Merge:** nichts.

**Vor dem Merge beheben**

- **V1 – Regel „mindestens 0,5 s“ gilt in derselben Datei für sechs Tests nicht.**
  - Fundstellen: `docs/fehler-nicht-wiederholen.md:93`, `.claude/agents/code-pruefer.md:35`, `tests/ci-systempakete.test.mjs:285`, `CHANGELOG.md:15` und PR-Text Zeile 20 („im Test ohne erwarteten Abbruch“, Einzahl), Messbericht Zeilen 159 und 161.
  - Was passiert: Auch jeder „schnell“-Schritt erwartet keinen Abbruch, misst aber nur über 0,3 s (`WK_FENSTER_TAKTE: '6'`, Zeile 156).
  - Konkreter Fall (Probe in einer Kopie, 0,45 s Pause vor dem ersten Schritt des Ersatz-`apt-get`): „gesunder Download“ bleibt grün, sechs andere werden rot:
    - „ohne Paketcache: Rennen …“
    - „Paketcache geholt, aber unvollständig“
    - „Spiegel wird beim Herunterladen langsam“ (zweiter Versuch)
    - „beide Spiegel langsam“ (Listen-Schritt)
    - „Paketcache anlegen“
    - „ci-browser.sh: Systempakete, dann nur die Browser“
  - Zum Vergleich: Die Basis verträgt 0,1 s und fällt bei 0,25 s mit sieben Tests; der Kopf verträgt 0,25 s. Die Verdopplung hilft also, die Regel verspricht aber mehr.
  - Vorschlag, eines von beiden:
    - (a) Wortlaut an allen genannten Stellen einengen: Die 0,5 s gelten für Tests, in denen ein Ersatz-Download über mehrere Fenster läuft; die schnellen Schritte der übrigen Tests messen über 0,3 s.
    - (b) Fenster für alle auf 0,5 s: `WK_FENSTER_TAKTE: '10'`, Regex `0\.5 s`, `WK_TEST_TAKTE: '30'` in „beide Spiegel langsam“. In „gesunder Download“ dann zusätzlich `WK_FENSTER_TAKTE: '6'`, sonst stimmt „mehr als zwei Fenster“ nicht mehr (dieses eine Detail habe ich nicht mitgeprobt). Geprobt: dreimal grün, mit 0,45 s Pause grün, die Datei braucht 15 bis 18 s statt 13 s (gemessen neben der laufenden Prüfkette).

- **V2 – „übernommen“ stimmt nicht.**
  - Fundstelle: `docs/entwurf/2026-12-07-messung-code-pruefer-xhigh-a1.md:162`.
  - Dort steht zu „Anleitung 2“ (Fehler einer Aktion gegen Schrittgrenze unterscheiden, Quelle der Aktion in der gepinnten Fassung lesen): „übernommen (Punkt 4 der Anleitung, Satz zu Caches in GitHub Actions)“.
  - In `.claude/agents/code-pruefer.md` steht davon nichts: `grep -i 'Schrittgrenze|timeout-minutes|gepinnt|Aktion'` hat 0 Treffer, und der Diff ergänzt in Punkt 4 nur den 0,5-s-Satz.
  - Vorschlag: den Satz in Punkt 4 ergänzen oder die Zeile auf „nicht übernommen“ mit Grund ändern.

- **V3 – „jeder Helfer“ ist nicht belegt.**
  - Fundstellen: `CHANGELOG.md:10` („dass jeder Helfer mit dem Modell und der Stufe aus seiner Datei lief“), PR-Text Zeile 5 („dass jeder …“).
  - Nachgezählt in den acht Protokollen der Sitzung: `schluss-pruefer` (2 Läufe, `high`), `technik-pruefer` (3, `high`), `code-pruefer` (2, `high`), dazu ein `general-purpose`-Lauf mit 67-mal `xhigh`. Das sind 3 von 11 Helfern.
  - Der Modell-Bericht sagt es richtig („der Helferläufe dieser Sitzung“).
  - Vorschlag: „die drei Helfer, die in dieser Sitzung liefen“.

- **V4 – „drei geprobte Annahmen“ stimmt nicht.**
  - Fundstelle: `CHANGELOG.md:13`.
  - Im Bauplan ist nur 2a belegt (PR #135, 60 Dateien, `patch` fehlt). 2b steht ausdrücklich als „ungeprobt … Annahme; vor dem Bau einmal echt proben“, 2c als „vor dem Bau dreimal unter Last messen“.
  - Vorschlag: „drei Annahmen, die vor dem Bau geprobt werden (eine ist schon belegt)“.

- **V5 – Regeln zum Anheben widersprechen sich.**
  - Fundstellen: `CLAUDE.md:149` („stuft ihn beim zweiten Mal höher“), `docs/helfer-einsatzplan.md:8` (ebenso), `.claude/agents/technik-pruefer.md:29` („zweimal Gleichartiges **oder** Nachlauf“) gegen die neue Zeile `docs/helfer-einsatzplan.md:9` („`xhigh` **nur**, wo ein Nachlauf einen Gewinn belegt, oder als Messung“).
  - Konkreter Fall: Der `code-pruefer` übersieht in A2 wieder einen Test, der nur Namen zählt. Drei Stellen sagen „anheben“. Die vierte verbietet `xhigh` ohne Nachlauf-Gewinn, und der Nachlauf an A1 brachte gerade keinen.
  - Gemeint ist laut Messbericht „erst nachmessen“.
  - Vorschlag: ein Satz in Einsatzplan Zeile 8 und in Punkt 5: Beim zweiten Mal zuerst ein Nachlauf; angehoben wird, was im Nachlauf den Fund bringt (Stufe oder Modell).

- **V6 – Kennung „A6“ doppelt vergeben.**
  - Fundstelle: `docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md:16` nennt „Messwerte des Nachtrags zu PR #135 (A6)“; so auch in den älteren Berichten `…werkzeug-bauplan-technik.md:150` und `…-codepruefung.md:118`.
  - Neu heißt in Zeile 107 „A6“ aber „Gegenproben im Repository und Weg im Job sichtbar“.
  - Konkreter Fall: Wer in der A1-Zeile „(A6)“ liest, landet bei den Gegenproben.
  - Vorschlag: Zeile 16 auf „(früher A6, mit A1 erledigt)“ ändern; das ist billiger als ein Umbenennen an rund 14 Stellen.

**BACKLOG (klein; die ersten beiden am besten gleich mit)**

- **K1 – Fehlermeldung ohne Zustand.** `tests/ci-systempakete.test.mjs:291` meldet bei Rot nur „kein zweiter Versuch, 3 !== 1“. Der Fehler war nicht nachstellbar; kommt er wieder, fehlen wieder die Messwerte (Fehlerliste Zeile 98). Vorschlag, geprobt: `` `kein zweiter Versuch:\n${r.text}` ``. Dann stehen beide Warnungen mit kB/s in der Meldung.
- **K2 – Pfad zum Protokoll fehlt.** `/pruefen` Schritt 7 und `technik-pruefer` Punkt 5 nennen `<protokoll>` ohne Ort. Das Rezept selbst geht (ausprobiert). Die Dateien liegen unter `~/.claude/projects/-home-user-wunderkompass/<sitzung>/subagents/agent-*.jsonl`, die Helferart steht daneben in `.meta.json`. Es fehlt auch, was geschieht, wenn `xhigh` nicht ankommt; belegt ist bisher nur der Weg über `general-purpose` mit Parameter.
- **K3 – Auslöser stehen nicht in den Kurzbefehlen.** „Bei neuem Modell-Stand“ und „am Phasenende“ stehen nur in `CLAUDE.md:152` und Punkt 5. `/weiter` Schritt 7 (dort wird der Modell-Stand eingetragen) und `/pruefen` Schritt 7 beauftragen den `technik-pruefer` nicht damit.
- **K4 – Claude selbst liest die Liste auch.** Das Gegenmittel „Lange Liste nur halb gelesen“ steht in allen 11 Helfer-Dateien, aber nicht bei `CLAUDE.md:24` („Claude liest die Liste vor jedem Schritt“) und nicht in `/textrunde` Schritt 1. Die Liste wuchs in diesem PR von 52 520 auf 55 103 Bytes.
- **K5 – Messbericht, zwei Ungenauigkeiten.**
  - Der `xhigh`-Lauf war ein `general-purpose`-Auftrag mit der alten Anleitung, kein `code-pruefer`-Lauf. Das gehört in „Aufbau“, weil es den Vergleich mit `high` mitbestimmt.
  - `docs/entwurf/2026-12-07-modell-pruefung-helfer.md:80` sagt „gilt jetzt für alle PRs“; BACKLOG und Bauplan sagen „kommt mit PR D“.
- **K6 – alte Lücke im Test (schon in der Basis).** Mit `stand[n - 2]` statt `stand[n - 1 - FENSTER]` (Wächter misst einen Takt, teilt aber durch das ganze Fenster, also sechsmal zu streng) bleibt die ganze Datei grün. Eintrag für die Gegenproben-Liste in A6.

---

**3. Fragen**

- **Ursache des roten Laufs:** Belegt ist nur „drei Downloads statt einem“, also zwei Abbrüche hintereinander, während alle „schnell“-Schritte der Datei grün blieben. Das spricht eher für eine Stockung beim Schreiben mitten im Download als beim Start. Ab 0,6 s Stockung würde der Test auch jetzt rot. Klären lässt es sich nur beim nächsten Auftreten, darum K1.
- **„Stand 03.11.2026“** in `docs/entwurf/2026-12-07-modell-pruefung-helfer.md:3`: Das liegt vor dem Projektbeginn mit Claude (21.11.). Ist 03.12. gemeint?
- **Kostenverhältnis** in `.claude/agents/technik-pruefer.md` Punkt 5 („Fable etwa doppelt so teuer wie Opus …“): Der Bericht nennt es „nicht nachgeprüft“. Als Annahme mit Stand kennzeichnen oder die Quelle nennen?
- **`STATUS.md:71`** nennt den Nachführ-PR beim `schluss-pruefer` schon als geprüft. Das stimmt erst mit diesem Bericht.

---

**4. Geprüft und in Ordnung**

- **Fehlerliste** ganz gelesen (108 Zeilen). Drei neue Zeilen und ein Nachtrag, wie CHANGELOG und PR-Text sagen.
- **Test, Schutz:** Gegenproben in einer Kopie am Kopf:

  | Absichtlicher Fehler | Rot wird |
  |---|---|
  | Einheit falsch | „gesunder Download“ und „beide Spiegel langsam“ |
  | immer langsam | „gesunder Download“ |
  | nie messen | die drei Abbruch-Tests |
  | Vergleich umgedreht | „beide Spiegel langsam“ |

- **Test, Werte:** Regex `0\.3 s` passt zu 0,05 × 6. Die Kommentare stimmen mit den Werten überein. Im Test „gesunder Download“ misst der Wächter wirklich, 11 bis 12 Mal je Lauf.
- **Test, Dauer:** dreimal grün am Kopf mit rund 13 s, die Basis braucht rund 10 s. „beide Spiegel langsam“ dauert 4,1 s statt 2,5 s. Das ist nicht deutlich länger.
- **Belege:**
  - `pnpm test` 648 von 648 im Log des Auftraggebers und im Pflicht-Check der CI.
  - Laufprotokoll: `commit` ist `083ec99`, kein `commitAmEnde`, gebaut nach dem Commit.
  - Alle drei Browser-Jobs der CI trafen den Paketcache (Image `20261129.29.1`), also 3 von 3 für die Zählung in `STATUS.md`.
- **Zahlen:**
  - 183 372 261 Bytes steht im Log des Laufs 47772616411.
  - 67-mal `xhigh` im Protokoll.
  - 34 Fehler, davon 33 erkannt, in `ergebnis.txt`; das Skript ist gleich der Vorlage `mutation3.py`.
  - Merge von #137 um 08:32 Uhr.
  - Zeilenangaben der Nachlese (`ci-systempakete.sh:44` und `:289`, `browser-suites.test.mjs:397`) stimmen am Stand `f8f27ff`.
  - Job 143903333612 ist der wiederholte Firefox-Job mit Cache-Treffer.
- **Nutzerzitat** in `CLAUDE.md` und Punkt 5 stimmt wörtlich mit der Nachricht im Chat überein.
- **„Was daraus wurde“:** Im Vorausdenken-Bericht stimmen alle 13 Zeilen mit dem Diff. Im Modell-Bericht alle bis auf K5, im Messbericht alle bis auf V2. Die Nachlese in A6 deckt alle sechs noch gültigen Punkte.
- **Regeln sonst:**
  - Alle 11 Kopfzeilen stimmen mit der Tabelle in `CLAUDE.md` und dem Einsatzplan überein.
  - Der Ersatz `opus` / `xhigh` steht gleich in `CLAUDE.md` und `/pruefen`.
  - Der alte `haiku`-Wortlaut steht nirgends mehr.
  - Alle 11 Anleitungen haben den neuen Lesesatz.
- **Modellnamen und Daten:** Keine Modellnamen in Betreffzeilen, PR-Titel, PR-Text und im neuen CHANGELOG-Eintrag. Keine exakten Modell-IDs im Diff, keine persönlichen Daten. Autor und Committer stimmen, `git diff --check` ist leer.
- **PR-Text gegen Diff:** Stimmt bis auf V3 und die Einzahl aus V1. Der Abschnitt „Prüfung“ kann jetzt neu geschrieben werden: Prüfkette lokal grün auf `083ec99`, CI grün.
- **Arbeitsstand:** Kopf unverändert `083ec99`, `git status` leer, kein weiterer offener PR (darum keine Merge-Probe). Meine Proben liefen von 08:09 bis 08:19 UTC teils neben dem Beleg-Lauf: nur Unit-Tests, kein Build, alles unter `/tmp/claude-0/-home-user-wunderkompass/15a934e9-4286-55c7-a2e0-327289bffe2c/scratchpad/schluss138/`. Eigene Server gab es nicht.

**5. Nicht geprüft**

- „Test-Seite gebaut“ (Vercel) und die Dauer-Angaben zu #137.
- Die Zahl „13 Läufe“: Gesehen habe ich acht Probe-Logs und drei Unit-Logs.
- Die Formel `ceil(MB/128) · 2 + 1` an der Quelle von `actions/cache`.
- Ob die Helferberichte wörtlich gesichert sind, und die Zeilenverweise im Modell-Bericht (`CHANGELOG.md:91` und ähnliche).
- Ob `effort` die Kopfzeile eines eigenen Helfers schlägt. Der Bericht sagt das selbst offen.
- Die Teständerung hat kein `code-pruefer` am Kopf gesehen; ich habe sie mit den Gegenproben oben abgedeckt.
- Nach Korrekturen: `pnpm test` ganz und die Datei dreimal neu laufen lassen. Der Browser-Beleg überträgt sich, solange nur `tests/*.test.mjs`, `.claude/`, `docs/` und Markdown geändert werden.

---

**Ideen**

1. **Rechnung des Wächters ohne Uhr prüfen:** Die Tempo-Rechnung (`d / s / 1000` gegen die Grenze, Fenster-Versatz) als kleine Funktion mit festen Zählerständen testen. Das schließt K6 und kann nicht wackeln; die Zeittests müssen dann nur noch den Ablauf zeigen.
2. **„übernommen“ prüfbar machen (zu A5 Teil 3):** Jede Zeile „übernommen“ nennt Datei und ein suchbares Stichwort, und der Unterlagen-Wächter sucht es dort. Eine Zeile allein hätte V2 nicht verhindert.

**Für meine Anleitung**

1. Punkt 9 ergänzen: Jede Zeile „übernommen (Punkt X der Anleitung)“ in „Was daraus wurde“ mit `grep` nach dem Kern des Vorschlags in der genannten Datei gegenprüfen. Sätze wie „jeder Helfer lief mit …“ gegen die Protokolle zählen (`~/.claude/projects/<projekt>/<sitzung>/subagents/agent-*.jsonl`, Helferart in `.meta.json`).
2. Punkt 4 ergänzen: Bei Zeittests mit neuer Mindest-Regel eine Probe mit künstlicher Stockung (Pause vor dem ersten Schritt des Ersatzprogramms) in einer Kopie fahren, gegen Basis und Kopf, und zählen, welche Tests rot werden. So zeigt sich, ob die Regel für alle Tests der Datei gilt.

## Nachprüfung auf `1fe359d`

`schluss-pruefer` mit seiner Kopfzeile (Stufe `high`), geprüft wurde `git diff 083ec99 1fe359d`. Ergebnis: bereit mit kleinen Punkten, nichts blockiert. Die Berichtigungen stehen im nächsten Commit desselben PR. Eine weitere Nachprüfung braucht es laut Bericht nicht, weil sich danach nur Übertrags-Pfade ändern.

### Was daraus wurde (Nachprüfung)

| Punkt | Entscheidung |
|---|---|
| N1 „belegt“ nur zur Hälfte | **behoben**: Den Ausweg (`general-purpose` mit dem Modell des `schluss-pruefer` und `effort: "xhigh"`) mit einem Ein-Satz-Auftrag echt geprobt; laut Protokoll kamen in beiden Antworten dieses Modell und `xhigh` an. Der Satz in `/pruefen` Schritt 7 nennt jetzt genau diesen Beleg und verlangt danach wieder den Blick ins Protokoll, sonst Ersatz wie bei einer Modell-Ausnahme. Die zwei Bezüge im Absatz sind mit geradegerückt: „sie gilt als Messung“ hängt an der Schlussprüfung mit `xhigh`, das Lesen der Modell-Ausnahmen steht davor. Zeile K2 oben sagt dasselbe. |
| N2 Zählungen in den Messwerten | **behoben** in `CHANGELOG.md`: „6 noch gültige kleine Punkte (fünf Einträge im Bauplan, A6; die zwei Kommentare sind einer)“, „vier Abweichungen …, A1, A2, A3 und A5; A4 ist eine Frage an den Nutzer“, dazu N1 und N2 als zwei weitere Funde nur des `schluss-pruefer`. |
| „Messwerte offen“ | **behoben** in `STATUS.md` und im PR-Text: offen sind nur noch späte Funde und Dauer. |
| Kopf dieses Berichts | **behoben** (Zeile 3). |
| `CLAUDE.md:3` alt | **behoben**: „Stand: 07.12.2026.“ |
| Frage 1 (nimmt `general-purpose` das Modell mit `xhigh` an?) | **geklärt** durch die Probe aus N1. |
| Frage 2 (Listenpreise) | **geprüft** von Claude in der Preisliste der API-Unterlagen (Kurzbefehl `claude-api`, Stand 07.12.2026): Das Verhältnis in Punkt 5 des `technik-pruefer` stimmt. |
| „eine ist schon belegt“ (Nicht geprüft, Punkt 3) | **nachgeführt**: Die Fristen-Probe (2b) ist im Bauplan A2 gesichert und im BACKLOG beim Push-Wächter eingetragen; der CHANGELOG sagt jetzt „zwei sind schon belegt“. |
| Idee 1 (Ausweg jetzt proben) | **umgesetzt**, siehe N1. |
| Für meine Anleitung 1 und 2 | **übernommen** in Punkt 9 des `schluss-pruefer` („Teilbeleg“; Messwerte gegen die Aufzählungspunkte der Berichte zählen). |

### Bericht der Nachprüfung (wörtlich)

### Nachprüfung PR #138 (Kopf `1fe359d`, geprüft: `git diff 083ec99 1fe359d`, Stufe `high`)

**1. Ergebnis:** Bereit mit kleinen Punkten. V1 bis V6 und K1 bis K5 sind an allen genannten Stellen behoben. Neu sind zwei kleine Sätze, die vor dem Merge berichtigt werden sollten (eine Klammer, eine Zahl).

CI auf `1fe359d` ist fertig und grün: Pflicht-Check sowie Engine-Schnellprüfung in Firefox und WebKit. Im Log des Pflicht-Checks stehen 648 von 648 Unit-Tests, die geänderte Datei lief mit.

---

**2. Befunde**

**Blockiert den Merge:** nichts.

**Vor dem Merge beheben**

- **N1 – „dieser Weg ist belegt“ stimmt nur zur Hälfte.**
  - Fundstellen: `/home/user/wunderkompass/.claude/skills/pruefen/SKILL.md:22`, ebenso Zeile K2 in `/home/user/wunderkompass/docs/entwurf/2026-12-07-nachfuehr-a1-schlusspruefung.md:16` („belegt durch die Messung“).
  - Der Satz verlangt `general-purpose` mit „Modell aus seiner Kopfzeile“, also dem Modell des `schluss-pruefer`.
  - Belegt ist nur `general-purpose` mit `effort: "xhigh"` und dem Modell des `code-pruefer` (Protokoll `agent-adc69a455fa60747b`: 67-mal `xhigh`).
  - Unter den neun Protokollen der Sitzung gibt es keinen `general-purpose`-Lauf mit dem Modell des `schluss-pruefer`.
  - Der Modell-Bericht nennt genau das als offen (`docs/entwurf/2026-12-07-modell-pruefung-helfer.md:51`), und die Probe in Zeile 68 schließt es nicht.
  - Konkreter Fall: Am Phasenende kommt `xhigh` nicht an, und Claude nimmt den „belegten“ Ausweg. Nimmt `general-purpose` das Modell nicht an oder ersetzt es still, läuft die Schlussprüfung mit einem anderen Modell, und der Satz fordert kein Nachsehen.
  - Vorschlag: „(belegt mit dem Modell des `code-pruefer`, Messung vom 07.12.2026; danach wieder im Protokoll Modell und Stufe nachsehen, sonst Ersatz wie bei einer Modell-Ausnahme)“.
  - Dabei gleich zwei Bezüge im selben Absatz geraderücken:
    - „sie gilt als Messung“ hängt jetzt am Ersatzlauf statt an der Schlussprüfung mit `xhigh`.
    - „Vorher … Modell-Ausnahmen lesen“ steht jetzt hinter dem Satz zum `technik-pruefer`.

- **N2 – Zählungen in der neuen Messwerte-Zeile (`/home/user/wunderkompass/CHANGELOG.md:19`).**
  - „5 noch gültige kleine Punkte … (alle in den Bauplan, A6)“: Der Messbericht zählt sechs (`docs/entwurf/2026-12-07-messung-code-pruefer-xhigh-a1.md:36-41`). Der Bauplan fasst die zwei Kommentare zu einem Eintrag zusammen, daher fünf Einträge. Vorschlag: „6 (fünf Einträge in A6)“.
  - „vier Abweichungen zwischen den Unterlagen“: Abschnitt 2 des Modell-Berichts führt fünf (A1 bis A5), dazu „Kein Test“. Vermutlich zählt A4 nicht mit (`spieltester`-Pilot, liegt beim Nutzer). Dann bitte dazuschreiben, etwa „vier (A1, A2, A3, A5)“, sonst lässt sich die 6 nicht nachzählen.
  - „`schluss-pruefer` 12“ stimmt (V1 bis V6, K1 bis K6); mit dieser Nachprüfung kommen N1 und N2 dazu.

**BACKLOG (klein, am besten gleich mit)**

- **Messwerte „offen“:** PR-Text („Nachgeführt“) und `STATUS.md:49` sagen, die Messwerte dieses PR seien offen. Offen sind nur noch späte Funde und Dauer.
- **Kopf des gesicherten Berichts:** `docs/entwurf/2026-12-07-nachfuehr-a1-schlusspruefung.md:3` sagt „die Berichtigungen kommen im nächsten Commit“. Sie stehen im selben Commit `1fe359d`.
- **Alt, in der Nähe:** `CLAUDE.md:3` sagt „Stand: 01.12.2026“; seit dem 02.12. haben sechs Commits die Datei geändert, zwei davon in diesem PR.

---

**3. Fragen**

- **Nimmt `general-purpose` das Modell des `schluss-pruefer` mit `xhigh` an?** Klären ließe es sich mit einem Ein-Satz-Auftrag und einem Blick ins Protokoll (`"model"`, `"effort"`). Ohne diese Probe reicht der ehrliche Wortlaut aus N1.
- **Kostenverhältnis** in `technik-pruefer` Punkt 5: Quelle und Datum stehen jetzt da. Die Listenpreise selbst konnte ich von hier nicht nachsehen.

---

**4. Geprüft und in Ordnung**

- **Zeilen „behoben“ und „übernommen“ der Tabelle**, je mit `grep` in der genannten Datei:

  | Punkt | Wo es jetzt steht |
  |---|---|
  | V1 | Fehlerliste Z. 93, `code-pruefer` Punkt 4, Kommentare im Test, CHANGELOG Z. 15, Messbericht Z. 159, PR-Text |
  | V2 | letzter Satz von `code-pruefer.md:35`, deckt den Vorschlag aus dem Messbericht; Zeile 162 sagt ehrlich „erst jetzt eingetragen“ |
  | V3 | CHANGELOG Z. 10 und PR-Text; nachgezählt: `schluss-pruefer`, `technik-pruefer`, `code-pruefer`, alle mit `high` |
  | V4 | CHANGELOG Z. 13 |
  | V6 | Bauplan Z. 16 |
  | K1 | Meldung mit Ausgabe, siehe Gegenprobe unten |
  | K2 | Pfad in `/pruefen` Schritt 7 und `technik-pruefer` Punkt 5 (bis auf N1) |
  | K3 | `/weiter` Schritt 7 und `/pruefen` Schritt 7 |
  | K4 | `CLAUDE.md:24` und `/textrunde` Schritt 1 |
  | K5 | Messbericht „Aufbau“, Modell-Bericht Z. 80 |
  | K6, Idee 1 | Bauplan A6 |
  | Idee 2 | Bauplan A5 Teil 3 |
  | Für meine Anleitung 1 und 2 | `schluss-pruefer.md` Punkte 9 und 4 |

- **V5, Regel zum Anheben:** `CLAUDE.md:149`, Einsatzplan Z. 8 und 9 und `technik-pruefer` Punkt 5 („Wann“, „Anheben“) sagen jetzt dasselbe und passen zu `CLAUDE.md:152`.
  - Der Fall aus V5 (wieder ein Test, der nur Namen zählt) führt an allen Stellen zu „erst Nachlauf am bekannten Fund“.
  - Den alten Wortlaut („stuft … höher“, „stärkeres Modell oder höhere Stufe“) gibt es außerhalb der Entwürfe nirgends mehr. Gesucht habe ich auch in `.github/`, Haken, Kurzbefehlen, STATUS und BACKLOG.
  - „drei Stellen“ im Nachtrag der Fehlerliste stimmt.

- **Test `tests/ci-systempakete.test.mjs`**, eigene Proben in einer Kopie:

  | Probe | Ergebnis |
  |---|---|
  | unverändert, zweimal | 21 von 21 grün, je 15,3 s |
  | Stockung 0,45 s vor jedem schnellen und gesunden Aufruf, zweimal | 21 von 21 grün |
  | Stockung 0,55 s | sechs Tests rot (Fenster 0,5 s) |
  | Stockung 0,7 s | zusätzlich „gesunder Download“ rot (Fenster 0,6 s) |
  | „Einheit falsch“ | „gesunder Download“ und „beide Spiegel langsam“ rot |
  | „immer langsam“ | „gesunder Download“ rot |
  | „nie messen“ | die drei Abbruch-Tests rot |
  | „Vergleich umgedreht“ | „beide Spiegel langsam“ rot |
  | K6 (`stand[n - 2]`) | alles grün, wie im Bauplan A6 vermerkt |

  - „knapp 0,5 s“ und „übersteht 0,45 s“ stimmen damit.
  - Die rote Meldung von „gesunder Download“ zeigt beide Warnungen mit „nur 3 kB/s in den letzten 0.6 s“.
  - Kommentare und Werte passen: 50 ms × 10, Regex `0\.5 s`, „gesund“ mit 0,1 s × 6 und 30 Schritten (1,5 s, mehr als zwei Fenster).
  - Die Abbruch-Tests behalten Abstand: Der Download dauert 1,5 bis 2 s gegen ein Fenster von 0,5 s.
  - Deine drei Läufe (`pt1` bis `pt3.log`) zeigen je 21 grün in 14,7 bis 14,9 s.

- **Belege:**
  - `node scripts/beleg.mjs HEAD` meldet grün auf `083ec99` und danach 16 Übertrags-Pfade; alle 16 Dateien des Diffs fallen unter die Regel.
  - Im Laufprotokoll gibt es keine rote Zeile und kein `commitAmEnde`.
  - Der gesicherte Bericht ist ab Zeile 32 wörtlich gleich meinem ersten Bericht.

- **Regeln:**
  - Keine Modellnamen in Betreffzeile, PR-Titel, PR-Text und CHANGELOG-Eintrag.
  - Keine exakten Modell-IDs und keine Adressen im Diff.
  - Autor und Committer stimmen, `git diff --check` ist leer.
  - `STATUS.md:49` sagt, wer „folgt“ nachträgt.

- **PR-Text gegen Diff:** Er stimmt, auch der Abschnitt „Prüfung“. Der CI-Haken kann jetzt gesetzt werden; einzige Ungenauigkeit ist der kleine Punkt zu „Messwerte offen“.

- **Arbeitsstand:** Kopf unverändert `1fe359d`, `git status` leer, kein weiterer offener PR.
  - Meine Proben liefen von 08:35 bis 08:40 UTC, nur Unit-Tests in `/tmp/claude-0/-home-user-wunderkompass/15a934e9-4286-55c7-a2e0-327289bffe2c/scratchpad/schluss138/nach/`.
  - Lokal lief in dieser Zeit kein Beleg-Lauf, eigene Server gab es nicht.

**5. Nicht geprüft**

- Die Listenpreise (siehe Fragen).
- `pnpm test` ganz habe ich nicht selbst laufen lassen; Beleg sind dein `unit.log` (648 von 648) und der Pflicht-Check.
- `frist-probe` und `probe-2b.md` in deinem Scratchpad gehören zu A2 und nicht zu diesem Diff. Ist 2b damit belegt, stimmt „eine ist schon belegt“ in CHANGELOG Z. 13 nur noch für den Stand dieses Commits.
- Nach der Korrektur von N1 und N2 ändern sich nur Übertrags-Pfade. Dann genügen ein Blick auf den Diff und die CI; eine weitere Nachprüfung durch mich braucht es dafür nicht.

---

**Ideen**

1. **Den Ausweg jetzt einmal proben statt am Phasenende:** ein Ein-Satz-Auftrag als `general-purpose` mit dem Modell des `schluss-pruefer` und `effort: "xhigh"`, danach ins Protokoll sehen. Das kostet fast nichts und macht aus dem „belegt“ in `/pruefen` einen echten Beleg, bevor die Phase daran hängt.

**Für meine Anleitung**

1. Punkt 9: Bei jedem Satz „belegt“ in Kurzbefehlen oder Anleitungen halte ich die Parameter des Belegs (Helferart, Modell, Stufe laut `.meta.json` und Protokoll) gegen die Parameter, die der Satz verlangt. Ein Beleg mit anderem Modell oder anderer Helferart ist nur ein Teilbeleg.
2. Punkt 9: Die Zeile „Messwerte“ zähle ich gegen die Aufzählungspunkte der Berichte selbst, nicht gegen zusammengefasste Einträge im Bauplan. Fehlt ein Punkt in der Zählung, muss dastehen, welcher und warum.
