# Modelle und Stufen der Helfer (technik-pruefer, 07.12.2026)

Auftrag auf Wunsch des Nutzers (07.12.2026, wörtlich: „und wenn der technik prüfer alles anschaut schau auch pb die modelle alle richtig eingestellt ist also oppus sonnet extra hoch oder nur hoch usw“). Geprüft hat der `technik-pruefer` (opus / high) auf Stand `f8f27ff`, Maßstab waren die Empfehlungen zu Modellen und Stufen (aus der Claude-API-Referenz, gelesen am 07.12.2026; „Stand 03.11.2026“ im Auftrag war ein Schreibfehler, Schlussprüfung des Nachführ-PR). Der Bericht ist wörtlich gesichert. Was daraus wurde, steht unten unter „Was daraus wurde“.

**Ergebnis:** Alle 11 Kopfzeilen stimmen mit der Tabelle in `CLAUDE.md` und mit dem Einsatzplan überein, und keine Stufe ist nachweislich falsch. Zwei Dinge fehlen: Wie die Stufe `xhigh` für den `schluss-pruefer` am Phasenende gesetzt wird, steht nirgends, und für diese Stufe gibt es bisher keinen Beleg. Der Hinweis auf `haiku` ist tot.

Gelesen habe ich alles aus `f8f27ff` (mit `git show` und `git grep`), die Fehlerliste ganz (Zeilen 1 bis 106). Geändert habe ich nichts.

## 1. Je Helfer

| Helfer | heute | Empfehlung | Grund mit Beleg | Sicherheit |
|---|---|---|---|---|
| `schluss-pruefer` | fable / high, Phasenende xhigh | **fable / high lassen.** Phasenende: `xhigh` nur als gekennzeichnete Messung, und festschreiben, wie sie gesetzt wird (Abschnitt 2, A1) | Er findet als Einziger Fehler in App und Tests, nachdem alle Fach-Helfer durch sind: #127 Silbentrennung bei rund 2000 Wörtern (`CHANGELOG.md:91`), #135 B1, B2, F1 und T1 (`:29`), #137 B1 (Trefferweg lief nie) und B2 (15 von 16 absichtlichen Fehlern blieben grün) (`:15`). Grob nach Art gezählt: in #135 sind etwa 21 von 33 Funden PR-Text oder Unterlagen, in #137 9 von 12. Mit `xhigh` lief er noch nie: `git grep xhigh` trifft nur Regeltexte, und seit es Fable gibt, ist keine Phase zu Ende gegangen (`STATUS.md`: Teilschritt 3 läuft). Nach eurem Maßstab ist `xhigh` bei Fable nur bei belegtem Gewinn gedeckt; das ist es heute nicht. | high: hoch; Phasenende: mittel |
| `code-pruefer` | opus / high | **high lassen, vor dem Anheben messen** (Idee 1). Erster Kandidat für `xhigh` sind Werkzeug-, Haken- und CI-PRs | Er findet viel: A1 14 + 10, #135 12 + 6, #130 17 + 13. Wirklich übersehen hat er: den schwachen Workflow-Test in A1 (stand schon in `60e4b59`, seinem Prüfstand), die falsche apt-Begründung im Bauplan und `curl` am Beleg-Wächter vorbei (#130). Nicht gegen ihn zählen #135 B1 (entstand erst in `e771e83`, nach seinem Stand `cc6b1b0`) und die zweite zu breite Silbentrennung in #127 (auch eine spätere Korrektur). F1 und die Testlücke B2 steckten aber schon in `cc6b1b0`. | niedrig |
| `technik-pruefer` | opus / high | **lassen.** `xhigh` über den Parameter höchstens für die Ursachensuche nach einem späten Fund | Die Paketspiegel-Prüfung war gut (111 Installationsschritte ausgewertet), aber „langsam mitten im Lauf“ blieb offen und trat am 02.12. ein (Fehlerliste:85). Die fehlenden BACKLOG-Einträge (B3) lagen an der Übernahme, nicht an der Stufe. Hier beurteile ich mich selbst. | niedrig |
| `fakten-pruefer` | opus / high | **lassen** | Am 01.12. galt die Bedingung „rutscht in Paket 2 wieder so etwas durch, auf xhigh“ (`technik-vorausdenken-fleisch1.md:112`). Sie ist nicht eingetreten: In Fleisch-Paket 2 kamen 5 der 6 blockierenden Funde aus Runde 1 von ihm (`CHANGELOG.md:41`), und kein späterer Prüfer fand einen Faktenfehler. Einziger Restfall: Waschbär P „Ameisen und Termiten“ war halb richtig, stand seit 24.11. im Entwurf (`tier-fallen-entwurf.md:176`) und wurde erst am 01.12. erkannt (`fleisch-paket-2-einbau-fakten.md:172`). | mittel |
| `karten-autor` | opus / high | **lassen.** Den größeren Hebel hat die Fallen-Werkbank (C), nicht die Stufe | Fleisch-Paket 2: drei Runden mit 33, 22 und 19 Punkten, in Runde 1 sechs blockierende, meist halbe Wahrheiten aus ungelesenen Kartenquellen. Etwa ein Viertel der Aufträge hätte ein Skript erledigen können (`technik-vorausdenken-fleisch2.md:7,26`). Probe mit `xhigh` erst, wenn es nach der Werkbank weiter 3 oder mehr blockierende Funde in Runde 1 gibt. | niedrig |
| `kinder-redaktion` | opus / high | **lassen** | Blockierende Funde (Löwe „Antilopen“, Tiger und Jaguar ohne Ort, `CHANGELOG.md:105`), dazu bei jedem „Was ist neu?“ 2 Funde (`:29`, `:41`, `:105`). Diese Kurzprüfungen auf medium zu setzen, spart fast nichts. | mittel |
| `stufen-pruefer` | opus / high | **lassen.** Reine Messaufträge gehen nicht mehr an ihn, sondern an die Werkbank | Biber „Blätter“ war blockierend (`CHANGELOG.md:41`). Nachprüfung 4 in Fleisch-Paket 2 war ein ganzer Opus-Auftrag nur zum Messen (`technik-vorausdenken-fleisch2.md:26`). Was am 30.11. durchgerutscht war (`technik-vorausdenken-haken.md:35`), ist nach der geschärften Anleitung nicht wieder passiert. | mittel |
| `design-pruefer` | opus / high | **lassen, mindestens bis Umbau-Schritt 7** | Eigene Funde: Schriften 4 (`CHANGELOG.md:91`), #119 6, #114 8. Der Design-Umbau hat noch 5 Schritte. **Lücke im Einsatz:** Zu #135 (ruhige Kacheln, ein „Fortsetzen“ weniger, also sichtbar) gibt es keinen Bericht und keinen Eintrag in den Messwerten. Der Einsatzplan:21 sagt „jede sichtbare Änderung“. | mittel |
| `ideen-scout` | opus / high | **lassen** | Er läuft selten (letzter Bericht 25.11., `design-leitidee-ideen-scout.md`). Weniger würde kaum etwas sparen, und ohne Zählung der Funde lässt sich nichts messen. | niedrig |
| `bild-recherche` | sonnet / medium | **lassen, kein haiku** | Die Berichte nennen die Prüftiefe ehrlich und begründen Ablehnungen (`bilder-paket-5.md:67,80,107`), es gibt keinen Eintrag in der Fehlerliste. Das passt zum Maßstab (Sonnet bei Werkzeugarbeit mit medium anfangen). Bildrechte sind eine feste Regel, deshalb kein haiku. | mittel bis hoch |
| `spieltester` | sonnet / high | **sonnet / high lassen** | Funde: Tier-PR 8, Fleisch-Paket 1 8, Fleisch-Paket 2 0 im PR (7 ins BACKLOG), #135 0 (2 ins BACKLOG). Der Rückgang liegt an den Aufträgen: in 17 Berichten nie die Zurück-Geste (`technik-vorausdenken-fleisch2.md:29`), nicht an der Stufe. Sein Urteil (verwirrend, zu leicht) braucht high. medium erst probieren, wenn zwei weitere Einsätze ohne eigenen Fund bleiben. Der `pkill`-Fehler (Fehlerliste:72) ist durch den Haken gelöst. | mittel |

**Kosten:** Der größte Verbrauch steckt nicht in den Stufen, sondern in den Fable-Runden je PR: #127 und #135 hatten je 1 + 4 Durchgänge. Die Mehrzahl ihrer Funde betrifft PR-Text und Unterlagen. Sie früher zu fangen (A2 „Wächter“) spart mehr als jede Änderung an einer Stufe.

**haiku:** Ich empfehle keinen Einsatz. Das Beispiel in `CLAUDE.md:150` („alle Karten auf kaputte Verweise“) erledigen schon `tests/linkwaechter.test.mjs` und `tests/content-integrity.test.mjs`. Abgeraten wurde schon in `technik-vorausdenken-haken.md:103` und `technik-vorausdenken-fleisch2.md:29`.

## 2. Abweichungen zwischen den Unterlagen

- **Übereinstimmend:** `model:` und `effort:` aller 11 Dateien (je Zeile 5 und 6) gleich `CLAUDE.md:136-146` und `docs/helfer-einsatzplan.md:16-26`. Der Modell-Stand `CLAUDE.md:153` passt zu deinem Maßstab, und es gibt keine laufende Ausnahme (`STATUS.md:81-83`).
- **A1 (bald):** Das `xhigh` am Phasenende steht in `CLAUDE.md:130` und `:145`, im Einsatzplan:26 und in `.claude/skills/pruefen/SKILL.md:22`. Es fehlt aber in `.claude/agents/schluss-pruefer.md` (Kopfzeile `effort: high`, kein Wort zum Phasenende). Nirgends steht, dass der Aufruf `effort: "xhigh"` mitgibt. Vorschlag: In `/pruefen` Schritt 7 den Parameter ausschreiben, ebenso in `schluss-pruefer.md`, und ins Berichtsformat die Zeile „Stufe: …“, damit sich im Bericht belegen lässt, mit welcher Stufe er lief.
- **A2 (klein):** `CLAUDE.md:131` nennt als Ersatz für Fable „`opus` / `high`“ und sagt nicht, ob das auch am Phasenende gilt (dann vielleicht opus / xhigh). `/pruefen:22` verweist nur auf das „Ersatzmodell“.
- **A3 (klein):** `CLAUDE.md:150` und der Einsatzplan:7 versprechen haiku für Massenprüfungen, im Einsatzplan steht dazu keine Zeile und kein Auftrag. Vorschlag: „zurzeit kein Einsatz; Massenprüfungen mit fester Regel werden Tests; haiku nur für Urteile ohne feste Regel, nach einer Probe.“
- **A4 (klein):** Der `spieltester` heißt seit 24.11. „Pilot“ (`STATUS.md:78`, `CLAUDE.md:146`). Die Empfehlung „er bleibt“ steht seit 30.11. da (`technik-vorausdenken-haken.md:98`), entschieden ist sie nicht. Das gehört dem Nutzer vorgelegt.
- **A5 (klein):** „design-pruefer opus bis Schritt 7, danach sonnet erwägen“ (`technik-vorausdenken-haken.md:102`) steht nicht im Einsatzplan:21 als Wiedervorlage.
- **`general-purpose`:** `CLAUDE.md:128` verlangt Modell **und** Stufe aus der Datei, das ist in Ordnung. In `/weiter` und `/pruefen` fehlt der Hinweis.
- **Kein Test:** Die Kopfzeilen gleicht kein Test mit der Tabelle ab (`git grep 'model:' -- tests` trifft nichts). Der Modellnamen-Wächter aus A2 prüft PR-Texte, nicht die Kopfzeilen.

## 3. Vorschlag für Punkt 5 meiner Anleitung

„**5. Modelle und Stufen der Helfer:**
- **Wann:** am Phasenende, bei neuem Modell-Stand in `CLAUDE.md` und wenn ein Helfer zweimal Gleichartiges übersehen hat.
- **Abgleich:** `model:` und `effort:` in `.claude/agents/*.md` gegen die Tabelle in `CLAUDE.md`, den Einsatzplan und die Ausnahmen mit Enddatum in `STATUS.md`. Für jede Stufe, die von der Kopfzeile abweicht (z. B. `xhigh` am Phasenende), muss dastehen, wo der Aufruf sie setzt.
- **Maßstab je Helfer:** Funde, die nur er fand, und Funde, die ein späterer Prüfer in **seinem** Prüfstand fand (`git merge-base --is-ancestor`: Fehler, die erst nach seiner Prüfung entstanden, zählen nicht gegen ihn), dazu Aufträge und Runden je PR (Messwerte).
- **Anheben** nur nach zweimal Gleichartigem oder einem Nachlauf an einem bekannten Fund. **Senken** nach drei Einsätzen ohne eigenen Fund.
- **Je Empfehlung:** Beleg, Kosten (Fable 2x Opus, Opus 2x Sonnet) und Sicherheit.“

## Nicht geprüft

- Ob der Parameter `effort` eines Aufrufs die Kopfzeile schlägt, ob `effort:` in der Kopfzeile überhaupt wirkt und ob `general-purpose` `fable` annimmt: Dafür habe ich kein Werkzeug, eine kleine Probe durch Claude wäre nötig.
- Die Fakten zu Preisen und Stufen aus deinem Auftrag habe ich nicht nachgeprüft.

## Ideen

1. **Nachlauf an bekannten Funden, bevor eine Stufe steigt:** den `code-pruefer` mit `xhigh` und demselben Auftrag wie in `zurueck-im-spiel-code-pruefung-2.md` auf `618f017...cc6b1b0` laufen lassen (dort steckten F1 und die Testlücke B2 schon) und auf A1 `566ba78...60e4b59` (schwacher Workflow-Test). Findet er sie, wird er für Werkzeug- und App-PRs hochgestuft, sonst nicht. Kosten: zwei Opus-Aufträge, einmalig. Davon rate ich ab: hochstufen ohne Messung.
2. **Unit-Test für die Kopfzeilen** in A2 „Wächter“: `.claude/agents/*.md` gegen eine Soll-Tabelle (oder die Tabelle aus `CLAUDE.md`) prüfen. Mit Gegenprobe: eine geänderte Stufe und ein fehlender `effort:` müssen beide rot werden. Dazu `BACKLOG.md:544` („Helferaufträge nach Modell“ in den Messwerten) für alle PRs vorziehen, denn das ist die Messgrundlage für Punkt 5.

## Für meine Anleitung

1. Punkt 5 wie oben ersetzen (wann, woran gemessen, nur Fehler im eigenen Prüfstand zählen).
2. Punkt 11 ergänzen: Bevor ein Fund „gegen“ einen Helfer zählt, mit `git merge-base --is-ancestor <sein Stand> <Fund-Stand>` und dem Commit dazwischen prüfen, ob der Fehler erst nach seiner Prüfung entstand. Hier betraf das #135 B1 und die zweite Silbentrennung in #127.

## Was daraus wurde

Entschieden von Claude (`CLAUDE.md`: „Modelle und Einsätze entscheidet Claude“), am 07.12.2026.

**Probe zu „Nicht geprüft“ (Claude, 07.12.2026):** Die Protokolle der Helferläufe dieser Sitzung vermerken je Antwort Modell und Stufe. `schluss-pruefer` lief mit Fable und `high`, `code-pruefer` und `technik-pruefer` liefen mit Opus und `high`, also genau nach ihrer Kopfzeile. Ein `general-purpose`-Auftrag mit dem Parameter `effort: "xhigh"` lief mit `xhigh`. Die Kopfzeile wirkt also, und der Parameter setzt die Stufe. Noch nicht belegt ist, ob der Parameter die Kopfzeile eines eigenen Helfers schlägt (`schluss-pruefer` am Phasenende). Darum sieht Claude nach dem Aufruf im Protokoll nach (`/pruefen`, Schritt 7).

| Vorschlag | Entscheidung |
|---|---|
| Alle 11 Helfer | **bleiben**, wie sie sind. Keine Änderung an Modell oder Stufe, weil keine Stufe nachweislich zu niedrig oder zu hoch ist. |
| `schluss-pruefer` mit `xhigh` am Phasenende (A1) | **bleibt.** Er prüft dann den ganzen Branch, und das kommt selten vor. Es zählt als Messung: Die Stufe steht im Kopf des gesicherten Berichts, und die Funde werden mit den PR-Runden verglichen. Der Aufruf mit `effort: "xhigh"` steht jetzt in `/pruefen` Schritt 7 und in seiner Anleitung, dazu der Blick ins Protokoll. Die Zeile „Stufe“ schreibt Claude selbst in den Bericht. Der Helfer kann seine Stufe nicht sehen. |
| Ersatz für Fable am Phasenende (A2) | **`opus` / `xhigh`**, in `CLAUDE.md` („Schlussprüfung mit Fable“). |
| `haiku` (A3) | **zurzeit kein Einsatz.** Massenprüfungen mit fester Regel werden Tests. `haiku` kommt nur nach einer Probe und nur für Urteile ohne feste Regel. Steht in `CLAUDE.md` und im Einsatzplan. |
| `spieltester` „Pilot“ (A4) | **dem Nutzer vorgelegt** (Bericht vom 07.12.2026, Empfehlung: fest übernehmen). Am 07.12.2026 entschieden: fest (Nutzer: „Ja, fest“), in `CLAUDE.md` nachgetragen. |
| `design-pruefer` nach Umbau-Schritt 7 (A5) | **Wiedervorlage** im Einsatzplan („Läuft wieder“). |
| `design-pruefer` fehlte bei #135 | **Eintrag in der Fehlerliste.** Der `schluss-pruefer` meldet künftig, wenn bei einer sichtbaren Änderung der `design-pruefer` in der Liste der Prüfungen fehlt (seine Anleitung, Punkt 1). |
| `general-purpose`-Hinweis | **übernommen** in `/pruefen` Schritt 5: Parameter `model` und `effort` aus der Datei des Helfers. `/weiter` startet Helfer über „Helfer beim Einstieg“ und verweist auf `CLAUDE.md`; dort steht es schon. |
| Kein Test für die Kopfzeilen; Idee 2 | **übernommen** in den Bauplan, A3: Unit-Test der Kopfzeilen gegen die Tabelle in `CLAUDE.md`, mit Gegenprobe (gebaut in `tests/unterlagen.test.mjs`, Test „Modell und Stufe in jeder Anleitung gleich der Tabelle“). *Helferaufträge nach Modell* in den Messwerten kommt mit PR D (`BACKLOG.md`: „gelten für alle PRs, weil der `technik-pruefer` daran misst“, und Bauplan D). Nachtrag 08.12.2026: Dieser Messwert entfiel mit der schlanken Fassung von D (Bauplan, Zeile D „schlank“; [Liste alt → neu](2026-12-08-werkzeug-d-claude-md-liste.md), Arbeitsablauf 5 bis 8). |
| Idee 1: Nachlauf an bekannten Funden | **zur Hälfte gemacht:** der Fall A1, sauber in einem Nebenordner auf `60e4b59`, mit der alten Anleitung, der alten Fehlerliste und dem damaligen Auftrag. Ergebnis unten unter „Messung“: `xhigh` fand den gesuchten Befund nicht, der `code-pruefer` bleibt bei `high`. Den Fall #135 lasse ich weg: Sein Auftrag stammt aus einem früheren Chat und ist nicht mehr da, der Vergleich wäre also nicht fair. |
| Für meine Anleitung 1 (Punkt 5) | **übernommen** in `.claude/agents/technik-pruefer.md`, Punkt 5 „Modelle und Stufen der Helfer“, mit dem Wunsch des Nutzers vom 07.12.2026. |
| Für meine Anleitung 2 (Punkt 11) | **übernommen** in `.claude/agents/technik-pruefer.md`, Punkt 11: „git merge-base --is-ancestor“. |

## Messung: `code-pruefer` mit `xhigh` am Fall A1

Lief am 07.12.2026 mit Opus und `xhigh` (im Protokoll jede der 67 Antworten mit `"effort":"xhigh"`). Bericht, Vergleich und Folgen: [Messung](2026-12-07-messung-code-pruefer-xhigh-a1.md). Das ist eine Teilmessung mit einer einzigen Probe.

- **Gesucht:** der schwache Workflow-Test, den `high` übersehen hatte und erst der `schluss-pruefer` fand (#137 B2). **`xhigh` fand ihn auch nicht** und hielt den Test sogar für gut.
- **Gleich gefunden:** die drei wichtigen Punkte von `high` (wackeliger Zeittest, Schlüssel ohne Workflow, Zeitgrenze des Cache-Schritts). Dazu mehr Abweichungen zwischen Bauplan und Code und sieben kleine Punkte. Drei kleine Funde von `high` fehlten.
- **Entscheidung:** Der `code-pruefer` bleibt bei Opus und `high`. Bei A1 half die Anleitung (Satz „Workflow-Tests prüfen Wirkung“ und die Gegenprobe), nicht die Stufe. Neu gemessen wird, wenn er wieder etwas übersieht, das schon in seinem Prüfstand steckte.
- **Nebenbei:** Das Archiv des Paketcaches ist 183 MB groß. Die Zeitgrenze des Cache-Schritts (5 Minuten) reicht bis 256 MB. Was daraus folgt, steht im Bauplan unter A6.
