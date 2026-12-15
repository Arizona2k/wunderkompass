# Schluss-Nachprüfung PR #148, Korrektur nach dem späten Fund

Helfer: `schluss-pruefer`, Stufe `high`, 09.12.2026 (01:15 bis 01:35 UTC). Bericht wörtlich, darunter „Was daraus wurde“.

Geprüft: `git diff 9209a53..HEAD`. Der Kopf wanderte während der Prüfung von 11c9a6e auf 987ef5f (eine Zeile in `CLAUDE.md`: Build „hält an“ statt „wartet“); der Commit ist gelesen und mitgeprüft. Am Ende: `git status` sauber, Kopf 987ef5f gleich `origin`, kein eigener Server mehr offen.

## 1. Ergebnis

Bereit mit kleinen Punkten: Nichts blockiert, vier kleine Punkte vor dem Merge. Offen sind außerdem die lokale Prüfkette auf dem Endstand und die neue Vollprüfung von Hand.

## 2. Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben

**V1 – Der Zweig „Fokus an den neuen Knopf“ hat keinen Test.**
- Stelle: `app/kern/karte/bildnachweise.tsx:23` (`: nochmal.current`), `tests/browser/foto-ladeweg.mjs`.
- `nachweiseOhneListe` prüft nur den Erfolg (Fokus auf `ul`). `kachelnUndKarteOhneListe` lässt mit `danach: false` jede Anfrage scheitern, drückt den Knopf aber nie.
- Fall: Stünde in Zeile 23 `null` statt `nochmal.current`, bliebe alles grün. PR-Text Zeile 16 und der Kommentar versprechen „oder am neuen Knopf“.
- Vorschlag, am Ende von `kachelnUndKarteOhneListe` (dort scheitert auch die zweite Anfrage): Knopf mit `data-alt` markieren, `tasteAuf(nochmal)`, auf den Fokus an `.wissenskarte details.bildnachweise button:not([data-alt])` warten, zwei Anfragen verlangen.
- Geprobt (Scratchpad `sp148n/zweiter-fehler.mjs`): mit Korrektur grün in Chromium, Firefox und WebKit; gegen den alten Build rot („Fokus … auf BODY“).
- Die Marke `data-alt` ist nötig: Vor Enter liegt der Fokus schon auf dem alten Knopf.

**V2 – PR-Text, Abschnitt „Prüfung“: Zwei Häkchen passen noch nicht zum Stand.**
- Zeile 47: `pnpm run check` auf 11c9a6e ist nicht durchgelaufen. Das Log endet mit „Build angehalten … PID 14641“ und `EXIT 1`: 735 Unit-Tests grün, kein Build, keine Browser-Suite.
- Ein neuer Lauf auf 987ef5f lief seit etwa 01:31 UTC und stand um 01:34 UTC in `test:browser`. Das Häkchen gilt erst, wenn er fertig ist. Der abgebrochene Lauf gehört mit einem Halbsatz in den Text.
- `node scripts/beleg.mjs HEAD` sagt „Required quality checks auf GitHub grün für 987ef5f“, lokal gibt es keinen Beleg.
- Zeile 51: Der lokale Lauf `animals` und `journeys` ist fertig und grün (681,2 s und 2479,8 s). Das Protokoll nennt `commit` 4082b93, `commitAmEnde` 987ef5f, `gebaut` 00:12:15 UTC, also `dist/` von 5688d1c ohne Fokus-Korrektur.
- Er belegt die Testdateien von 4082b93. bcc8e2a hat danach beide geändert: `world-photos.mjs` (Fälle entfernt) und `offline-resilience.mjs` (`heldMs`, neue Zusicherung auf „Noch einmal versuchen“).
- Die Endfassung dieser beiden Dateien lief noch nirgends; das leistet erst die Vollprüfung auf dem Endstand. Der Text sollte Commit und diese Einschränkung nennen, und `journeys` fehlt dort noch.

**V3 – Messwerte im CHANGELOG zählen nicht vollständig.**
- Stelle: `CHANGELOG.md:15`.
- „Funde vor dem Merge: 43“ ist die Summe 3+4+2+3+8+7+2+14. Die sieben Befunde des `technik-pruefer` zum späten Fund fehlen (`docs/entwurf/2026-12-09-pr148-spaeter-fund-technik.md`, Befunde 1 bis 7).
- Der Fokus im Block steht unter „späte Funde“, ist aber ein Helferfund vor dem Merge. Späte Funde sind die vier roten Gruppen mit einer Ursache.
- Dazu kommen die Funde dieser Nachprüfung.
- Der Eintrag hat rund 2415 von 2500 Byte, also nur etwa 85 Byte Luft; es muss woanders gekürzt werden.

**V4 – Sichtbare Änderung ohne `design-pruefer`: Fokusring um die ganze Liste.**
- Stelle: `bildnachweise.tsx:45` (`tabIndex={-1}` an `ul`), `app/kern/kern.css:171` und `:181`.
- Gemessen nach Enter auf „Noch einmal versuchen“:

  | Engine | Ring um die Liste | Ring am neuen Knopf (zweiter Fehler) |
  |---|---|---|
  | Chromium | ja, 3 px Petrol | ja |
  | WebKit | ja | ja |
  | Firefox | nein (`:focus-visible` falsch) | nein |

- Der Ring ist bei 390 und 1280 px nicht abgeschnitten (14 px Rand, kein `overflow` darüber).
- `kern.css:181` sagt „Ziele, die nur das Programm fokussiert, bleiben ruhig“, nennt aber `ul` nicht (und `figure` nicht, darum hat auch `.world-photo` nach dem neuen Versuch einen Ring).
- Zu entscheiden ist eine Zeile: Ring wie beim Foto lassen und das im Kommentar sagen, oder `ul` in die Regel aufnehmen. Nach Maus und Touch zeigt keine Engine einen Ring.
- Ein kurzer Blick des `design-pruefer` oder eine eigene Entscheidung mit Bild genügt.

### Später (BACKLOG)

**B1 – Meldung von `fokusWarten` sagt das Gegenteil** (`foto-ladeweg.mjs:61`). Gegenprobe gegen den alten Build: „… liegt der Fokus auf .wissenskarte details.bildnachweise ul, nicht auf BODY“. Tatsächlich liegt er auf BODY. Vorschlag: „… liegt der Fokus nicht auf ${selektor}, sondern auf ${…}“; eine Zeile, geht mit V1 gleich mit.

**B2 – Schwesterfall auf derselben Karte verliert den Fokus weiter** (alter Stand).
- Stelle: `app/kern/karte/ausprobieren.tsx:40`, gleicher Knopfname „Noch einmal versuchen“.
- Gemessen in Chromium: Nach Enter liegt der Fokus auf BODY, das nächste Tab landet auf „Mehr erfahren“ und überspringt die eben geladenen Bausteine.
- Weitere Knöpfe derselben Art, ungemessen: `learning-journeys.tsx:64`, `earth-explorer.tsx:370`, `global-search.tsx:22`. Die `book-*-study.tsx` führen den Fokus schon zur `summary`.
- Nach „Einheitlich und stimmig“ gehört das in diesen PR oder mit Grund ins BACKLOG.

**B3 – Firefox zeigt nach dem zweiten Fehler keinen sichtbaren Fokus am neuen Knopf** (Tabelle in V4). Besser als vorher (Fokus auf BODY), aber ein Tastaturkind sieht nicht, wo es steht. Möglicher Weg: `focus({preventScroll: true, focusVisible: true})` nur bei Tastaturauslösung (`event.detail === 0`). Gemessen im Playwright-Firefox; ein echter Firefox ist nicht geprüft.

**B4 – Zwei Ungenauigkeiten im Text.** PR-Text Zeile 29 liest sich, als liefen Kacheln mit beiden Ausfallarten; `kachelnUndKarteOhneListe` fährt nur den Netzfehler (die Kachel fragt ohnehin nichts an). Der CHANGELOG nennt die Fokus-Änderung an der App nur in den Messwerten, nicht im Eintrag selbst.

**B5 – Fehlerliste über der Hinweis-Schwelle.** `docs/fehler-nicht-wiederholen.md` hat 36 489 Byte (Hinweis ab 36 000, Deckel 40 000). Vor der nächsten neuen Zeile ist Verdichten fällig.

## 3. Antworten auf die vier Fragen des Auftrags

**(1) Abschwächung: keine.** Die alten Fälle in `worldPhotoFlow` (5688d1c) sind Zeile für Zeile mit `foto-ladeweg.mjs` verglichen: nichts aus ungeprüfter Liste, axe im Fehlerzustand, neuer Versuch mit genau zwei Anfragen, Fokus nach dem Versuch – alles da, dazu der Block. Engines: vorher `animals` (nur Satz `full`, drei Engines), jetzt `wissenskarte` im CI-Satz (Pflicht-Check in Chromium, Engine-Schnellprüfung in Firefox und WebKit) und weiter in der Vollprüfung. Weggefallen ist nur der kompakte Fehlerzustand in Kacheln, der nicht mehr erreichbar ist; in Spielen ist er es noch (BACKLOG „Spielbilder mit Sofortdaten“). Der native Haltefall ist nicht schwächer: gleiche 12-s-Frist, die Haltezeit beginnt später, und die neue Zusicherung nennt die Frist.

**(2) Fokusführung: auf allen gemessenen Wegen richtig** (Chromium, Firefox und WebKit bei 390 px, WebKit bei 1280 px, `scrollY` überall unverändert):

| Weg | Fokus danach |
|---|---|
| Tastatur, Erfolg | `ul`; Tab geht zum ersten Link |
| Tastatur, zweiter Fehler, dann Erfolg | neuer Knopf, dann `ul` (3 Anfragen) |
| Maus oder Touch | `ul` bzw. neuer Knopf, ohne Ring |
| Klick ohne Fokus auf dem Knopf (wie Safari) | bleibt BODY, kein Fokusraub |
| beim Laden mit Tab weiter | bleibt auf dem gewählten Ziel |
| beim Laden mit der Maus zugeklappt | bleibt auf `summary` |
| beim Laden ohne Fokus zugeklappt | bleibt BODY, auch nach dem Aufklappen |
| beim Laden zu und wieder auf | `ul`, keine dritte Anfrage |

Neuladen: frischer Zustand. Die Karte hat `key={topic.id}`, der Zustand wandert nicht zur nächsten Karte.

**(3) Rennen in `foto-ladeweg.mjs`: keines gefunden.** `page.route` hält nichts fest (sofort `abort` oder `fulfill`). Die Zeile „Bildnachweise auf dieser Seite“ steht nach dem Kachelklick still (je Engine drei Läufe über 3 s, dazu Firefox und WebKit mit 400 ms gebremsten Dateien). Wie im Runner mit `installiereSeitenwechsel`: je Engine zweimal grün (8 bis 10,5 s), mit `QA_FRAME_DELAY_MS=150` und `QA_TASTEN_PAUSE_MS=300` je Engine grün (13 bis 15 s). Gegenproben: gegen den alten Build sind beide `nachweise`-Fälle rot; gegen den Build vor dem PR sind Kacheln und `nachweise` rot, der Naturort grün (dort unverändert).

**(4) PR-Text, CHANGELOG, Fehlerliste: stimmen bis auf V2, V3 und B4.** Vier rote Gruppen und eine Ursache stimmen mit den Check-Läufen von 5688d1c und den vier Logs überein. Alle Suitennamen bestehen `--liste`. Im PR-Text steht kein Modellname. Die Zeile der Fehlerliste passt zum Code.

## 4. Geprüft und in Ordnung

- CI für jeden Commit des Deltas (4082b93, c4be5b5, a50910d, bcc8e2a, 11c9a6e, 987ef5f): Pflicht-Check und Engine-Schnellprüfung grün; Job-Logs von 987ef5f: `wissenskarte` grün in Chromium (104,6 s), Firefox (128,8 s) und WebKit (140,4 s).
- Unit-Test in `tests/discovery.test.mjs` liest dieselbe Datei wie die App (`world-index.json`).
- `git diff --check` leer, Autor und Committer richtig, `fokus-und-taste.json` sinkt nur.
- Fehlerliste bis zur letzten Zeile gelesen; der Diff wiederholt keinen Eintrag.

## 5. Nicht geprüft

Ergebnis der Prüfkette auf dem Endstand und der neuen Vollprüfung; die neue Zusicherung und `heldMs` in `offline-resilience.mjs` (nur gelesen); `retainedAnswerWordingFlow` in Firefox und WebKit; echter Firefox und echtes Safari; die weiteren Knöpfe aus B2; 30-fache Wiederholung unter Last.

## Fragen

- Wie lange hält der native Offline-Test die Liste auf dem CI-Rechner wirklich? `heldMs` steht nach der Vollprüfung in `bericht.json` der Suite `journeys`. Liegt der Wert über etwa 8 s, ist die 12-s-Frist zu knapp.

## Ideen

1. **Ein gemeinsamer Baustein für „neuer Versuch mit Fokus“.** Ein kleiner Hook (Fokus lag auf dem Knopf, liegt danach auf BODY, dann Ziel fokussieren) für alle Knöpfe aus B2, dazu ein Testfall je Knopf. Anlass: Derselbe Fehler steckt mindestens noch in „Ausprobieren“, und es gibt schon drei Varianten der Lösung (`summary`, `figure`, `ul`).
2. **Die Prüfkette prüft die Build-Sperre gleich am Anfang.** `scripts/beleg.mjs --start` könnte `lauf-sperre.mjs` zuerst fragen. Heute liefen Typen, Lint und 735 Unit-Tests, bevor der Build anhielt; der Lauf auf 11c9a6e war danach wertlos.

## Für meine Anleitung

1. Sagt der Auftrag „Prüfkette läuft gerade“, lies ihr Log am Anfang und am Ende bis zur Zeile `EXIT`. Hier endete sie während der Prüfung mit „Build angehalten“ und Exit 1, und der Kopf wanderte.
2. Bei Fokus-Korrekturen in der App: `:focus-visible` und die Kontur je Engine messen (Firefox zeigt nach Skript-Fokus oft keinen Ring), gegen die Regel „bleiben ruhig“ in `app/kern/kern.css` halten und alle gleichnamigen Knöpfe suchen.

## Was daraus wurde

- V1 und B1: gebaut in `tests/browser/foto-ladeweg.mjs` (zweiter Fehler: Fokus am neuen Knopf, zwei Anfragen; Meldung „liegt der Fokus nicht auf …, sondern auf …“). Im Probe-Runner grün in Chromium (7,3 s), Firefox (8,8 s) und WebKit (8,4 s); gegen den alten Build rot mit „sondern auf BODY“.
- V2 und B4 (PR-Text): Prüfliste nennt den abgebrochenen Lauf auf 11c9a6e, die neue Prüfkette auf dem Endstand, den lokalen Lauf `animals` und `journeys` mit Commit und Einschränkung; der Satz zu den Kacheln nennt nur den Netzfehler.
- V3 und B4 (CHANGELOG): Messwerte neu gezählt (58, `technik-pruefer` 10 samt Fokus im Block, `schluss-pruefer` 22 in zwei Runden; späte Funde nur die vier roten Gruppen); die Fokus-Änderung steht im Eintrag selbst.
- V4: entschieden, der Rahmen bleibt wie beim Foto (er zeigt einem Tastaturkind, wo das Geladene steht; nach Maus und Touch zeigt keine Engine einen). Kommentar in `app/kern/kern.css` unter „bleiben ruhig“. Bild angesehen (Chromium, 390 px): Rahmen ganz sichtbar, nichts abgeschnitten.
- B2, B3 und Idee 1: übernommen in `BACKLOG.md`: „neuer Versuch mit Fokus“. Grund für später: ein eigener kleiner Schritt mit fünf Knöpfen und je einem Test.
- B5: nächster Schritt nach dem Merge laut `STATUS.md` (Fehlerliste verdichten).
- Idee 2: übernommen in `BACKLOG.md`: „Prüfkette fragt die Build-Sperre zuerst“.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md`: „bis zur Zeile „Exit: <Code>““ (bis zur zweiten Nachprüfung PR #160 hieß es dort `EXIT`), „gleichnamige Knöpfe“.
- Frage (`heldMs`): Ablesen ging nicht, denn die CI lädt `.qa-output/browser` (mit `bericht.json`) nur bei roten Jobs hoch (`if: failure()`); nach der grünen Vollprüfung `48208583264` gibt es nur die `zeiten-*`. Ein lokaler Lauf von `offline-resilience` deckt den nativen Fall nicht ab, er läuft nur über `journey-zoom.mjs` in der Suite `journeys`. Belegt ist daher: Der Fall ist in der Vollprüfung auf dem Endstand grün, also unter 12 s; die Zeitstempel der Bilder des roten Laufs auf `5688d1c` zeigen rund 4 s. So steht es im PR-Text (nachgetragen nach dem Merge, 09.12.2026).
