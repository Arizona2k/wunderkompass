# Vorausdenken zu PR #153 „Hülle 3a: Kompass-Marke, Kopf, Leiste und Fuß“ (14.12.2026)

`technik-pruefer`, Lauf „Vorausdenken“ (Punkte 9 und 10). Geprüfter Stand: `fd98e2e6`, Branch `claude/friendly-brahmagupta-p379d4`. Gleichzeitig lief eine Prüfkette (Laufsperre `.qa-output/laeufe/17420.json`, Start 09:12:48 UTC), und der CI-Lauf 49251746510 auf `51113c8e` war noch offen. Selbst gestartet habe ich nur Leseabfragen und einmal `node scripts/css-reihenfolge.mjs --sieger origin/test-live --neu HEAD` (4,4 s, schreibt nichts).

## Ergebnis

3a steht 3b1 und 3b2 nicht im Weg. Vor dem Memory-Fix fehlt aber eine Prüfung, und die Lücke ist größer als im BACKLOG beschrieben: Es gibt zwei Memorys mit demselben Fehler (das Flaggen-Memory hat gar keinen Browser-Test), und von 31 Spielen prüft `umbruch` nur eines auf Wortbrüche. Außerdem ist für 3a die Vollprüfung von Hand noch nicht gelaufen, obwohl der Bauplan sie verlangt.

## Befunde

### Dringend (vor dem Merge von 3a)

**D1. Die Vollprüfung von Hand fehlt auf diesem Branch.**
- Bauplan 3a, Punkt 9, verlangt sie. Sie enthält `home`, `home-visits` und `components`.
- Dazu gehört auch `offline-resilience`: Sie nutzt `.offline-learning`, und diese Regeln sind aus `app/globals.css` nach `app/kern/kern.css` umgezogen. Die Suite läuft nur in der Vollprüfung.
- Beleg: Der letzte Handstart war am 09.12. (`48253926880`, PR #150). Alle 5 Läufe dieses Branch sind `pull_request`, die Vollprüfung ist dort jedes Mal „skipped“.
- Vorschlag: Handstart auf dem Kopf des Branch. Letzter Stand mit App-Code ist `2fa20675`; danach kamen nur Übertrags-Pfade (`51113c8e`: docs, `.claude`, BACKLOG; `fd98e2e6`: STATUS, CHANGELOG). Dauer zuletzt rund 42 von 75 min.

### Bald (Memory-Fix und 3b1)

**B1. Zwei Memorys, derselbe Fehler, nur eines im Plan.**

Fundstellen:
- `app/learning-games.tsx:51-56`: Länder-Memory, Text in `.memory-card-back strong`. Regel `overflow-wrap:anywhere` in `app/globals.css:29`.
- `app/advanced-games.tsx:93-95`: Flaggen-Memory, Text in `.memory-card>strong`. Regel `.game-room .memory-card>strong{overflow-wrap:anywhere}` in `app/playground.css:41`.
- Dieselben 12 Länder stehen doppelt: `COUNTRIES` in `app/advanced-games.tsx:34` und `MEMORY_PAIRS` in `app/memory-pairs.ts`.

Abdeckung heute:
- Das Flaggen-Memory hat in `tests/browser` keine einzige Stelle (`grep flag-memory`).
- `playground` (nur Vollprüfung, nur Chromium) öffnet es bei 1440 px zugedeckt.

Das ist die Fehlerlisten-Zeile „Dieselbe Änderung in Schwesterdateien“. Vorschlag: Der Fix-PR behandelt beide Memorys, mit je einem Testfall. Die Länderliste gibt es dann nur noch einmal (Aufräumen; Pass und IDs bleiben, die Labels liegen ohnehin im Pass).

**B2. Welche Prüfung Wortbrüche im Memory heute nicht sieht: keine sieht sie.**
- `umbruch` misst nur `ANSICHTEN` aus `tests/browser/rundgang.mjs:24-46`. Darin steht genau ein Spielraum (`world:people`), kein Memory.
- `memoryRound` (`tests/browser/portable-flows.mjs:116-170`) läuft nur bei 1440 px. Das gilt im CI-Satz (`suites.mjs:72-75`) und in `core` (`core.mjs:57-71`). Gemessen wird dort nichts zum Umbruch.
- Die Karten sind zugedeckt und zeigen zufällig 6 von 12 Paaren. Darum fand der Spieltest den Fehler nur in manchen Läufen.

Vorschlag für den Testfall:
- Zwei Pass-Stände je Memory per `addInitScript` (Regel 7): Paare 1 bis 6 und 7 bis 12, alle gefunden.
- Mehr geht nicht: `sanitizeMemorySession` (`app/game-state.ts:38-41`) verlangt genau 12 Karten und 6 Paare, sonst gilt die Runde als verloren.
- Die Labels kommen aus `MEMORY_PAIRS` (Regel 8: „alle X aus der App gezählt“), nicht aus der festen Liste in `portable-flows.mjs:143-148`.
- Messen mit `wortbrueche(page, '.memory-grid')` und `ueberlauf` bei 320 px normal und groß, 360 px und 390 px normal und groß, in allen drei Engines.
- Achtung beim Überlauf:
  - `ueberlauf` misst gegen den Innenrand des Knopfs.
  - Der Text liegt aber in `.memory-card-back` (absolut, eigener Innenabstand 8 bzw. 12 px).
  - `.memory-card` hat `overflow:hidden`.
  - Wird aus `anywhere` ein `break-word`, ist das zu lange Wort still abgeschnitten. Die Grenze darum gegen den Innenraum von `.memory-card-back` messen (aus dem Code gelesen, nicht geprobt).
- Gegen `origin/test-live` muss der Fall rot werden („Frankreich“ bei 360 px, „Canberra“ und „Australien“ bei 320 px). Erst dann gilt er als Sperrklinke.

**B3. Der Memory-Fix ist eine Entscheidung über das Raster, nicht nur über die Schrift (Rechnung, nicht gemessen).**
- Bei 320 px ist eine Karte 91 px breit (Spieltest). Innen bleiben 91 − 4 (Rand) − 16 (Innenabstand) = 71 px.
- Schon „Canberra“ (8 Buchstaben) brach dort. „Deutschland“ (11) braucht grob 100 px. Passen würde es erst mit rund 11 bis 12 px Schrift, und das ist zu klein für 5-Jährige.
- Realistisch sind 2 Spalten bis etwa 430 px. Dann rutscht „Abenteuer geschafft!“ noch weiter nach unten (F9 wird dringender).
- Vorschlag: vor dem Bau die Breite aller 12 Namen in drei Engines messen und die Rasterwahl mit Bild an den `design-pruefer` geben.
- Keine weichen Trennstriche in die Daten: `memoryRound` sucht über den genauen `aria-label`, und gespeicherte Runden behalten ihr altes Label.

**B4. Rollen zu „Abenteuer geschafft!“ trifft drei bekannte Fallen.**
- **Zwei Rollwege:** `app/game-shell.tsx:11` rollt schon per `useLayoutEffect` zum Spielraum. Ein zweiter Rollweg beim Gewinn braucht eine feste Reihenfolge (Fehlerliste „zwei Rollwege ohne feste Reihenfolge“). Beim Neuladen am Ende darf er nicht laufen, nur beim Wechsel zu „gewonnen“. Der Spieltest belegt diesen Weg (Neuladen am Ende behält „6 von 6“).
- **Eingabe während des Rollens:** Das ist die Zeile mit „sechsmal“. Jeder Test, der nach dem letzten Paar klickt, braucht `klickNachRuhe`. Bewegung nur ohne `reducedMotion`; sanftes Rollen gibt in Firefox doppelte Bilder.
- **Fokus geht verloren:** Die zuletzt angetippte Karte wird beim Paar `disabled`, der Tastaturfokus fällt auf `body`. Wird der Fokus auf die Überschrift der Endkarte gesetzt (`tabIndex=-1`), rollt sie von selbst ins Bild, und Tastaturnutzer sind am richtigen Ort. Nur ein Rollweg.
- **Ein Baustein:** Die Endkarte gibt es doppelt, `GameWin` (`app/learning-games.tsx:102`) und `Finish` (`app/advanced-games.tsx:38`). Wer rollt, sollte beide zu einem Kern-Baustein zusammenlegen. Dann gilt der Fix für alle klassischen und Extra-Spiele, und Schritt 6 („Stempel am Spielende“) ändert nur eine Stelle.

**B5. 3b1 trifft fast die ganze Vollprüfung (über die Importkette).**
- Stufenknöpfe oder `StufenWahl` stehen in:
  - `karte-stufen` → `wissenskarte` (CI);
  - `spiel-auswahl` (CI);
  - `pass-spielstaende` (CI);
  - `habitat-answer-semantics` (CI, auch `playground`);
  - `discovery-central` → `home`, `offline-cold`, `kern-huelle`, `engine-journeys`, `core`, `journey-zoom`;
  - `connected-discoveries` → `core`.
- Klicks auf Stufenknöpfe mit `nth()`:
  - `journeys` und `journey-zoom` → `journeys`;
  - `research`;
  - `science-originals` und `history-learning` → `article-atlas` → `offline-cold` (CI) und `core`, außerdem → `offline-resilience`;
  - `people-learning`;
  - `umbruch-reisen`;
  - `backup` und `engine-journeys`.
- Betroffen sind also 8 Suiten aus `full`: `journeys`, `research`, `core`, `offline-resilience`, `engine-journeys`, `home`, `playground`, `offline-cold-full`.
- Vorschlag: Vollprüfung von Hand auf dem letzten App-Stand. Den lokalen Lauf `full core offline-cold-full` (Bauplan 3b1, Punkt 6; rund 18 min) streichen; die Vollprüfung deckt ihn mit.

**B6. Gespeicherte Stufenwerte: alle Übersetzer und Prüfer, die es heute gibt** (für den Bestandstest in 3b1, Punkt 3; mit `git grep` gesucht):
- `klassikStufe` und `rundenStufe` (`app/classic-learning.ts:21,28`), `emptyReasonRound` (`:18`), der Prüfer in `:53-58`;
- `stufeDerFrage` (`app/knowledge-challenge.ts:43`), `passt` (`:62`);
- `stufeAusAltwert`, `tricky`→Profi und `quizStufe` (`app/kern/stufe.ts:13,27,37`);
- der Speicherschlüssel, der vom Stufennamen abhängt: `'answer'` gegen `'researchAnswer-'+level` (`app/research-guide.tsx:30`). Werden die Labor-Kennungen umbenannt, muss der alte Schlüssel weiter gelesen werden;
- `difficulty` geprüft gegen `easy/normal/tricky` (`app/progress-storage.ts:99`), `makeQuiz` (`app/earth-data.ts:148`);
- `restoreModelValue` (`app/game-state.ts:14`) für `useSavedModel`.

Vorschlag: Der Bestandstest kommt als erster Commit von 3b1. Dann führt er durch den Bau statt ihn nachträglich zu prüfen.

### Klein

**K1. `--sieger` meldet 6 neue Gleichstände.** Alle sind ohne Wirkung, für 3b1 aber gut zu kennen:
- `.kern-knoepfe .kern-knopf` (`app/kern/kern.css:382`) gegen `.stufen-vorschlag .kern-knopf` (`:799`): `padding` und `border`;
- gegen `.stufen-vorschlag .stufen-vorschlag-ja` (`:800`): `border-color`;
- `.kern-knoepfe .kern-pass` (`:487`, ab 900 px) gegen `:799`: `padding`;
- `.kern-leiste a[aria-current="page"] svg` bei erzwungenen Farben (`:859`) gegen die Handy-Regel (`:450`): `background` und `color`. Der Sieger dort ist gewollt.

Nach dem Merge liegen sie in `test-live` und verschwinden aus dem Vergleich. Ändert 3b1 die Knöpfe im Stufenvorschlag („Ändern und die Nachbarn bekommen eine Knopfart“), kommen sie als „verändert“ wieder. Wer das Rauschen vermeiden will, gibt den runden Kopfknöpfen eine eigene Klasse statt `.kern-knoepfe .kern-knopf` (0,2,0); jede künftige Regel `.<ort> .kern-knopf` gleich stark wäre sonst wieder ein Paar.

**K2. Die Prüfkette auf `f4d1ba80` ergab keinen Beleg.**
- Beleg aus `.qa-output/browser/zeiten-verlauf.jsonl` und `git reflog --date=iso`:
  - Build 08:52:40 UTC;
  - um 08:56:51 der Commit `01ebddbb` und dazu Änderungen an App-Dateien;
  - Chromium fertig um 09:02:29 (586 s), WebKit fertig um 09:03:50 mit `commitAmEnde: 01ebddbb…+geändert`;
  - um 09:11:28 `reset`, dann `2fa20675` und `51113c8e`, ab 09:12:48 eine neue Kette.
- `scripts/beleg.mjs` hat korrekt keinen Beleg geschrieben. Gekostet hat es eine Prüfkette (rund 11 min) neben drei Helfern mit eigenen Browsern.
- Fehlerliste „Während eines Beleg-Laufs nichts ändern“: Diesmal ohne Schaden, nur Zeit. Vorschlag: Funde der Helfer während einer laufenden Kette nur als Dateien unter `docs/` sichern (übertragbar) und erst danach in den App-Code.

**K3. `kern-huelle` ist in jeder Engine die längste Suite des CI-Satzes:** 136 s in Chromium, 177 s in Firefox, 192 s in WebKit (Jobs 151512209385, …830, …328; vor 3a 135 s in Chromium). Neue Prüfungen von 3b besser in eine eigene Suite als weiter in `kern-huelle`. So bleibt `--jobs 2` ausgelastet.

**K4. Die Fehlerliste hat 37 819 Bytes:** Der Hinweis des Tests ab 36 000 ist an, bis zum Deckel von 40 000 bleiben 2 181 Bytes. Seit dem Verdichten am 09.12. (33 936 Bytes) kamen in 9 Commits 3 883 Bytes dazu. Siehe Vorschlag 9.3.

## Punkt 9 – Vorausdenken

**Zusagen des letzten Berichts** (`2026-12-09-technik-vorausdenken-pr148.md`, „Was daraus wurde“):
- **Angekommen:**
  - D1 (Vollprüfung lief, `48195333879`) und D2 (Nachprüfung);
  - B1 (Datum und „dreimal“; die Liste wurde in PR #150 auf 33 936 verdichtet);
  - 9.1/10.1 (statische CSS-Prüfung, erledigt in PR #150 und #151);
  - 10.2 bis 10.4 (im Bauplan);
  - beide Vorschläge „Für meine Anleitung“ (in der Anleitung belegt).
- **Nicht angekommen, obwohl „mit dem nächsten Werkzeug-PR“ zugesagt:**
  - „Vollprüfung als Pflicht vor dem Zusammenführen“ (`BACKLOG.md:495`);
  - „Stand der Korrekturen in der PR-Vorlage“ (`BACKLOG.md:498`; `.github/pull_request_template.md` hat den Punkt nicht);
  - „Sperrklinke: abgefangene Anfragen“ (`:496`);
  - „Prüfkette fragt die Build-Sperre zuerst“ (`:497`).
  - Danach kamen drei Werkzeug-PRs (#150, #151, #152), keiner nahm sie mit.

**Muster in #150 bis #153:**
- **Langlebige Fehler findet ein Mensch oder Helfer, keine Suite:** Das gilt für Kinder sichtbare Fehler, die nur in Spielen oder nach einer Eingabe erscheinen. Heute sind es der Memory-Bruch (Spieltest W2) und WebKit `opsz` (Design 1). Die Zeile „Wortbruch oder Überlauf, den keine Suite sah“ (01.12.) hat damit ihren nächsten Fall. Ihr Gegenmittel deckt nur Rundgang, Karten und Reisen.
- **Zugesagte Werkzeugpunkte rutschen nach hinten,** während die Arbeit sie braucht: 3a und 3b1 brauchen genau die Vollprüfung als Pflicht.
- **Die Fehlerliste wächst schneller als gedacht:** etwa 430 Bytes je Commit seit dem Verdichten.

**9.1 „Umbruch in allen Spielräumen“ als Fall in `umbruch` (CI-Satz, alle Engines), gebaut im Memory-Fix-PR.**
- Anlass: B1 bis B2.
  - `umbruch` sieht 1 von 31 Spielen aus `app/game-index.json`.
  - `playground` öffnet alle 31, aber nur bei 1440 px und nur in Chromium (`tests/browser/playground.mjs:43`).
  - Schritt 6 (Spielbrett) wird alle Spiel-CSS anfassen. Ohne diesen Fall fände ihn wieder ein Helfer.
- Was sich ändert:
  - `umbruchSpiele` öffnet jedes Spiel aus `game-index.json` im Anfangszustand bei 320 px groß und 360 px normal.
  - Dazu die zwei Memorys mit den Pass-Ständen aus B2, gemessen mit `wortbrueche` und `ueberlauf`.
  - Bekannte Funde in eine Liste, die nur schrumpft.
- Kosten (geschätzt, nicht gemessen):
  - etwa 31 × 2 + 2 × 2 × 5 = 82 Seiten, rund 1 bis 2 min je Engine;
  - im Pflicht-Check heute 7:04 min Browser-Schritt bei 30 min Grenze, in der Engine-Schnellprüfung rund 10 von 35 min;
  - Bau 1 bis 2 Stunden.
- Abraten:
  - Spiele in `ANSICHTEN` aufnehmen: Dann wachsen auch `kontrast` und der Stilvergleich mit.
  - Das Memory nur per Skript zu Ende spielen: Das zeigt zufällig 6 von 12 Namen.

**9.2 Vollprüfung als Pflicht im Beleg-Wächter, jetzt vor 3b1.**
- Anlass: D1 und B5. Dazu die drei Fälle aus dem letzten Bericht.
- Neu belegt:
  - `pruefeLaeufe` → `laeufe()` (`.claude/hooks/beleg-waechter.mjs:220-231`) lädt schon alle Check-Runs der SHA.
  - Ein Handstart legt seine 7 Jobs als Check-Runs auf dieselbe SHA, mit den Namen „Vollprüfung (chromium kern|reisen|rest)“, „(firefox offline-tiere|rest)“ und „(webkit offline-tiere|rest)“. Geprobt an `0c05dd35`: 14 Check-Runs, die Vorlage „Vollprüfung (${{ matrix.browser }} …)“ steht dabei auf `skipped`.
  - Der Fall braucht für den Kopf also keinen zusätzlichen Aufruf (Anleitung, „Gegenmittel verhältnismäßig“).
  - Erwartete Namen aus `SHARDS` (`tests/browser/shards.mjs`) plus „rest“. Für Vorgänger mit nur Übertrags-Pfaden dieselbe Regel wie beim Pflicht-Check.
- Der Haken liegt unter `.claude/` und ist damit übertragbar. Er geht in jeden PR, ohne eine Prüfkette neu auszulösen.
- Kosten: 1 bis 2 Stunden mit Fällen in `tests/haken.test.mjs`. Je PR mit App- oder Test-Code rund 42 min auf GitHub, parallel zur Schlussprüfung. Ausnahme: reine Unterlagen-PRs.
- Abraten: weiter von der Tabelle „Pfad → Suite“ (B2 „Prüfwahl“).

**9.3 Die Fehlerliste nach dem Muster der Browser-Tests entlasten: Haken und CI nur noch als Titel und Verweis.**
- Anlass: K4.
  - Für Browser-Tests gilt schon „hier nur Titel, Anlass und Verweis“ (Kopf der Liste, Zeile 8).
  - Die Abschnitte „Haken“ (6 Zeilen) und „CI und Pakete“ (9 Zeilen) haben dagegen die längsten Zeilen: 802, 729 und 692 Bytes in Haken, 879 und 731 in CI.
  - Ihr Gegenmittel ist fast immer ein Test oder Haken, der von selbst läuft. Laut `CLAUDE.md` stehen „Einzelheiten der Haken in ihren Dateien“.
- Was sich ändert:
  - Die Einzelheiten ziehen in den Kopf von `tests/haken.test.mjs` bzw. der CI-Skripte.
  - In der Liste bleiben Titel, Anlass und Verweis.
  - Geschätzt spart das 3 bis 4 kB.
  - Die Anleitungen von `schluss-pruefer` (Punkt 10) und `code-pruefer` (Punkt 4) verweisen schon dorthin.
- Kosten: ein Unterlagen-PR, rund 1 Stunde, dazu meine Prüfung alt gegen neu mit `comm -23`.
- Abraten:
  - den Deckel anzuheben: Ob das Lese-Werkzeug 45 kB sicher ganz liefert, ist nicht geprobt; 37,8 kB kamen heute in einem Stück.
  - mit jeder neuen Lehre von Hand zu verdichten: Das kostete in PR #150 sechs Prüfbefunde.

## Punkt 10 – Vorausplanen

**Stand gegen Plan:** `STATUS.md` (seit `fd98e2e6`) nennt dieselbe Reihenfolge wie der Auftrag: Memory-Fix, dann 3b1, dann 3b2. Der Branch ist genau bei 3a. Die offene Frage (Wort am Pass ab 768 px) steht dort.

**Memory-Fix:**
- Suiten über die Importkette:
  - `portable-flows` (CI; `memoryRound` auch in `core`, Vollprüfung);
  - `backup` (CI, „Fortsetzen: Länder-Memory“, `backup.mjs:69`);
  - `playground` (Vollprüfung, öffnet beide Memorys);
  - jede Suite mit einem Spielende, falls `GameWin` und `Finish` zusammengelegt werden (B4).
- Weil CSS sich ändert, heißt nur die ganze Kette „grün“, dazu die Vollprüfung.
- Ändert der PR `memoryRound`: Lesestellen am Pass laufen über `passWarten` (`portable-flows.mjs:124` liest heute direkt aus `localStorage`; die Sperrklinke `browser-pass-lesen` sinkt nur).
- Bündeln: Sagt der Nutzer vorher „ja“ zum Wort am Pass ab 768 px, passt das in denselben PR. Beides sind kleine sichtbare CSS-Änderungen, und es spart eine ganze Prüfkette, eine Vorschau und eine Schlussprüfung.
  - Dann ändern sich: `PASS_WORT_AB = 900` (`tests/browser/kern-huelle.mjs:719`), die Fälle 899 und 900 (`:729-730`), die Kopfzeile von `KOPF_FAELLE` (`:4`, `:53`, `:710-711`) und `@media (min-width: 900px)` (`app/kern/kern.css`, um Zeile 487).
  - Nicht in 3b1 mischen: Dort soll jeder späte Fund dem Pass-Beleg zuzuordnen sein.

**Budgets** (`.qa-output/performance-build.json`, 09:12 UTC):

| Kennzahl | Stand / Grenze | Anteil | Luft | 3a gegen Bauplan |
|---|---|---|---|---|
| `fontBytesStart` | 115 852 / 125 000 | 93 % | 9 148 B | gleich (erwartet gleich) |
| `fontBytes` | 197 540 / 210 000 | 94 % | 12 460 B | gleich |
| `entryJsGzipBytes` | 255 341 / 293 000 | 87 % | 37 659 B | +424 B (erwartet +1 kB) |
| `entryCssGzipBytes` | 46 923 / 60 000 | 78 % | 13 077 B | +232 B (erwartet ±0,5 kB) |
| `largestJsBytes` | 1 644 220 / 1 750 000 | 94 % | – | – |
| `worldGeometryBytes` | 1 713 251 / 1 800 000 | 95 % | – | – |

Memory-Fix und 3b1 bringen keine Schrift und kaum JS (Tabelle Familie → Altwert, unter 1 kB geschätzt). Knapp sind Schriften, Geometrie und das größte Paket, und die berührt 3b nicht. Wandert in 3b1 Stufen-CSS aus nachgeladenen Dateien (`.journey-levels`, `.research-levels`) nach `kern.css`: zusätzlich `--nachgeladen` und `tests/fixtures/nachgeladen-paare.json` prüfen.

**3b2:** 3a ändert nichts, was dort im Weg steht. `rueckweg.css` lädt nur mit den Welten, also `--nachgeladen` und `--sieger` wie geplant. „Was ist neu?“ hat keinen Rückweg (Spieltest F3); das wäre ein Fall für die Wege-Tabelle von 3b2.

**Bitte an den Nutzer bündeln:** Die freiwillige Bitte (iPhone als Startbildschirm-App, `viewport-fit=cover`) kann gleich mitfragen, ob die Marke dort schmaler wirkt als auf dem Rechner. Ob echtes Safari `font-optical-sizing: auto` anwendet, ist offen (Design 1, „Vorbehalt“). Ein Blick beantwortet beides, und das BACKLOG-Vorhaben „optische Größe aller Bricolage-Überschriften“ (Schritt 4) hängt daran.

**Frage 3 (steht im Diff von 3a etwas im Weg?):** Nein. Nur K1 (Gleichstände mit `.kern-knoepfe .kern-knopf`) und K3 (`kern-huelle` wird lang) sind beim Bau von 3b1 zu beachten.

## Geprüft und in Ordnung

- Meine Anleitung auf der Platte ist gleich der geladenen. `docs/fehler-nicht-wiederholen.md` ganz gelesen (121 Zeilen, in einem Stück). `git status` war bei jedem Blick sauber.
- CI auf allen 4 fertigen Ständen grün (`7066a177`, `07570da2`, `9e49df00`, `f4d1ba80`). `2fa20675` hatte keinen eigenen Lauf, er wurde mit `51113c8e` gepusht.
- Zeitgrenzen auf `f4d1ba80`:
  - Pflicht-Check 10:47 von 30 min;
  - Browser-Schritt 7:04 min;
  - Engine-Schnellprüfung Firefox 9:43 und WebKit 10:36 von 35 min;
  - Vollprüfung zuletzt 42 von 75 min.
  - Überall mehr als ein Viertel Puffer.
- Budgets wie in der Tabelle. Die Zuwächse von 3a liegen im erwarteten Rahmen des Bauplans.
- Die Berichte von heute (Code, Design, Spieltest) haben je „Was daraus wurde“. Alle Vorschläge „Für meine Anleitung“ sind laut Bericht übernommen und stehen im Diff von `.claude/agents/`.
- `STATUS.md` und der CHANGELOG-Eintrag (`fd98e2e6`) nennen den Memory-Fix vor 3b1, die offene Frage und die nachgetragenen Messwerte von PR #152.

## Nicht geprüft

- Ergebnis der laufenden Prüfkette (ab 09:12:48 UTC) und des CI-Laufs `49251746510`.
- Schlussprüfung von 3a: Es gibt noch keinen Bericht.
- Keine Browser-Proben: Die Breiten im Memory sind gerechnet aus der Kartenbreite des Spieltests, nicht gemessen. Ebenso ist nicht geprobt, ob `ueberlauf` bei `overflow:hidden` den abgeschnittenen Text sieht.
- Echte Geräte (Safari und `opsz`), `pnpm outdated` und `pnpm audit` (diesmal nicht gelaufen), Caches (Proxy, 403), Vercel.
- Laufzeit des vorgeschlagenen Falls 9.1: nur geschätzt.

## Ideen

keine (laut Auftrag nicht nötig; die Vorschläge stehen in 9.1 bis 9.3)

## Für meine Anleitung

1. Punkt 10, Fix in einem Spiel: Schwesterspiele über die gemeinsame Klasse suchen (`grep -rn '<klasse>' app --include=*.tsx`; hier `.memory-card` in `learning-games.tsx` und `advanced-games.tsx`). Inhalte, die erst nach einer Eingabe oder zufällig erscheinen (Memory zugedeckt, 6 von 12), sieht `umbruch` nie. Für einen festen Zustand den Prüfer der gespeicherten Runde lesen (hier `sanitizeMemorySession`).
2. Punkt 9, Kosten belegen: Ein Eintrag in `zeiten-verlauf.jsonl` mit `commitAmEnde` ist eine Prüfkette ohne Beleg. Wann und wodurch, zeigt `git reflog --date=iso` gegen `gebaut` und `fertig`. So ist eine verlorene Kette mit Uhrzeit belegt statt vermutet.

## Was daraus wurde (Claude, 14.12.2026)

- D1: übernommen. Nach dem Beleg der Prüfkette startet die Vollprüfung von Hand auf dem Kopf des Branch, vor dem Merge. Der geplante lokale Lauf der großen Suiten entfällt; die Vollprüfung deckt sie in drei Engines.
- B1 bis B4 und 9.1: übernommen in `BACKLOG.md` beim Punkt „Kleiner Fix-PR gleich nach 3a, Memory“: beide Memorys, der Fall „Umbruch in allen Spielräumen“ mit festen Pass-Ständen, Rasterwahl vorher mit Bild, Rollen über den Fokus auf die Endkarte, `GameWin` und `Finish` als ein Baustein.
- B5, B6, K1 und K3: übernommen in `BACKLOG.md` als Hinweise für 3b1 (Vollprüfung statt lokalem Lauf, Bestandstest als erster Commit mit der Liste aus B6, eigene Klasse für die runden Kopfknöpfe, neue Prüfungen in eigener Suite).
- 9.2 und 9.3: übernommen als nächster Werkzeug-PR zwischen Memory-Fix und 3b1 (`STATUS.md`, „Als Nächstes“; `BACKLOG.md`, Punkt „Vollprüfung als Pflicht vor dem Zusammenführen“). Die drei anderen verschobenen Werkzeugpunkte aus dem letzten Bericht kommen mit, wenn sie klein bleiben.
- K2: keine neue Regel. Die Lehre steht schon in der Fehlerliste („Während eines Beleg-Laufs nichts ändern“); heute liegen Helferfunde während der Kette nur als Berichte unter `docs/entwurf/`.
- K4: über 9.3.
- Bündeln: die Frage zum Wort am Pass ab 768 px mit dem Memory-Fix, die iPhone-Bitte mit der Frage zur Marke in Safari (`STATUS.md`).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/technik-pruefer.md`: „Schwesterspiele über die gemeinsame Klasse“, „Eine Prüfkette ohne Beleg erkennst du“.
