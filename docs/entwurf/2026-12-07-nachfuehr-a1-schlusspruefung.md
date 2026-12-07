# Schlussprüfung des Nachführ-PR nach A1 (PR #138, 07.12.2026)

`schluss-pruefer` mit seiner Kopfzeile (Stufe `high`), Kopf `083ec99`, Basis `f8f27ff`. Der Bericht steht unten wörtlich. Was daraus wurde, steht in der Tabelle; die Berichtigungen kommen im nächsten Commit desselben PR.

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
| K2 Pfad zum Protokoll | **behoben** in `/pruefen` Schritt 7 und Punkt 5 des `technik-pruefer`; dazu der Weg, wenn `xhigh` nicht ankommt (noch einmal als `general-purpose` mit Parameter, belegt durch die Messung). |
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