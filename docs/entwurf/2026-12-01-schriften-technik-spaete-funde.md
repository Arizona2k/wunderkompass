# Technik-Prüfung der späten Funde (Schriften-PR)

Helfer: `technik-pruefer` (opus/high), 01.12.2026, nach der Regel „Nach jedem spät gefundenen Fehler“. Geprüft: Kopf `a605855` mit den Korrekturen aus `59f7f5e`. Bericht wie geliefert, Pfade im Scratchpad gekürzt.

## Ergebnis

Die Testkorrektur in `homeTextGeometry` ist ehrlich. Sie korrigiert eine Messung und schwächt keine Prüfung ab, nachgemessen in allen drei Engines. Das neue Gegenmittel in der Fehlerliste ist aber nur ein teurer Vorsatz, auf den sich niemand verlassen kann. Dasselbe Muster läuft gerade wieder: Die Vollprüfung auf `59f7f5e` startete 22 s nach dem Commit, und kein Lauf belegt diesen Stand.

## Befunde

### Dringend

**D1 – Die Ursache ist keine zu kleine Auswahl in der Vollprüfung, sondern eine Prüfkette, die nicht lief.**
- `journey-transfer` steht im CI-Satz (`tests/browser/suites.mjs:64`). Ein `pnpm run check` nach `3084cec` hätte Fund 1 gefunden.
- Beleg aus `.qa-output/browser/zeiten-verlauf.jsonl`:
  - Der ganze CI-Satz lief zuletzt auf `56a4fde` (08:56 UTC, `journey-transfer` grün).
  - Danach lief er erst wieder auf `a605855` (10:39 UTC, `journey-transfer` rot nach 4 s).
  - Dazwischen liefen nur `pass-atlas`, `kern-huelle`, `wissenskarte`, `kontrast` und `umbruch`, auf `70a0b28+geändert` oder `3f41042(+geändert)`.
- Die Vollprüfung auf `1707777` (10:05 UTC) startete also auf einem Stand ohne grünen CI-Satz.
- Der Pflicht-Check scheiterte nach 65 s an den Exporten. Seine Browser-Tests liefen deshalb nie; den Fund hätte er ohnehin verdeckt.
- Gerade wieder: Lauf 46630779509 auf `59f7f5e` startete um 10:51:42 UTC, der Commit entstand um 10:51:23 UTC, mit dem Commit-Text „Suiten … laufen noch“.

Vorschlag: ein Haken statt eines Satzes.
- Der Haken hält `gh api … actions/workflows/quality.yml/dispatches`, `…/pulls/<n>/merge` und `…/auto_merge` an, solange `zeiten-verlauf.jsonl` für den Kopf (`git rev-parse <ref>`) keinen fertigen Chromium-CI-Satz zeigt, in dem alle Suiten bestanden haben.
- Als Beleg zählt ein Lauf mit `commit` gleich Kopf, ohne `commitAmEnde` und mit `gebaut` nach dem Commit, oder ein Lauf nach der Übertrag-Regel aus `docs/fehler-nicht-wiederholen.md` („Beleg-Lauf auf einem älteren Commit“).
- Die Logik gehört als eigenes Skript nach `scripts/beleg.mjs <sha>`. Das braucht auch der PR-Text (B4).
- Aufwand etwa 2 h, mit Fällen in `tests/haken.test.mjs`.
- Kosten: Die Vollprüfung startet etwa 10 min später. Dafür entfällt ein verlorener Umlauf von 45 min.
- Abraten würde ich von einer Sperre beim Push: Zwischenstände müssen hinaus („Laufend sichern“).

**D2 – Das Gegenmittel in `docs/fehler-nicht-wiederholen.md` (neue Zeile, Abschnitt Design) taugt so nicht.**
- „Dazu `--suite full journeys home engine-journeys`“ kostet lokal rund 60 bis 80 min: `journeys` 2082 s in der CI (lokal 44 min laut älterer Zeile), `engine-journeys` 741 bis 1177 s.
- Ein Satz, der so viel kostet, wird wieder übersprungen. „Betroffene Suiten“ bleibt die Lücke.

Vorschlag:
- (a) Nach jeder Änderung an `app/**/*.css` oder an Schriften heißt nur der ganze CI-Satz „grün“. Eine Auswahl dient nur zum Ausprobieren.
- (b) Die Fehlerklasse in den CI-Satz holen statt in Vorsätze (B1, B2).
- (c) Danach den Satz mit `journeys home engine-journeys` streichen. Den Rest deckt die Vollprüfung am Phasenende.

### Bald

**B1 – `umbruch-karten` gehört in den CI-Satz.**
- Dauer 9 bis 17 s je Engine (`1707777`: Chromium 9,3 s, Firefox 16,2 s, WebKit 17,4 s). Zum Vergleich: `kern-huelle` 117 s, `wissenskarte` 104 s.
- Sie fängt genau die Klasse, die auf diesem Branch dreimal spät kam.
- Die Kartenregel in `CLAUDE.md` (Arbeitsablauf, Punkt 4) wird kürzer.
- Der Pflicht-Check lief am 30.11. 10 von 20 min, genug Puffer.

**B2 – Die Kapitelüberschriften der Reisen bei 320 px mit großer Schrift deckt heute nur die Vollprüfung.**
- `journeys` prüft nur Kapitel mit `index>0` (64) in 7 Breiten und klickt alle Wahlknöpfe, daher 35 min (`tests/browser/journeys.mjs:240-246` und `:165`).
- `engine-journeys` gehört ebenfalls zur Vollprüfung.
- Im CI-Satz:
  - `journey-transfer` deckt nur 15 Kapitelaufgaben.
  - `umbruch` deckt nur `#journeys/water` (`tests/browser/rundgang.mjs`, Ansicht „Reise“).
  - `reise-kapitel` deckt nur das erste Kapitel bei 390 und 1440 px.
- Die 16 Einstiegskapitel (`index 0`) prüft bei 320 px mit großer Schrift keine Suite.
- Vorschlag: ein zweiter Durchgang in `umbruch-karten` oder eine eigene Suite `umbruch-reisen`, gleich gebaut, im CI-Satz:
  - alle 96 Seiten über den Hash in einer Seite;
  - `wortbrueche('.journey-reader')` und `ueberlauf`;
  - Fälle 320 px groß, 360 px normal, 390 px groß.
- Geschätzt 10 bis 20 s je Engine.
- Heute ist „Landschaftsformer“ das einzige Titelwort ab 14 Buchstaben (gemessen über alle 80 Kapiteltitel). Der Schutz gilt also für künftige Titel.

**B3 – Der 4-px-Abstand im Pass widerspricht der neuen Regel.**
- `app/pass-atlas.css:93-95` (aus `3084cec`) setzt `padding:4px 0`.
- Der Kommentar dazu: „ohne Abstand ragten die Zahlen 2,5 px aus dem Feld“. Das war dieselbe Fehlmessung wie bei Fund 2: Die Buchstaben ragten nicht heraus.
- Die neue Zeile in der Fehlerliste sagt dagegen „nicht Abstand ins Layout setzen“ und erklärt `pass-atlas` mit dem Innenabstand seiner Knöpfe. Ein Teil davon ist genau dieser Notbehelf.
- Vorschlag:
  - eine gemeinsame Hilfe in `tests/browser/harness.mjs`, als Funktion ohne äußere Variablen, damit sie direkt als `evaluateAll`-Rückruf geht (Playwright überträgt den Quelltext);
  - einsetzen in `homeTextGeometry`, `assertTextInsideControls` (`tests/browser/text-geometry.mjs:9`, benutzt von `article-atlas` und `history-learning`) und `textFits` (`tests/browser/pass-atlas.mjs:18-22`);
  - danach den Abstand behalten oder streichen, je nach Gestaltung, aber den Kommentar berichtigen.
- Aufwand etwa 30 min.
- Empfehlung: jetzt, nicht erst „wenn sie anschlagen“. Drei Fassungen derselben Messung sind „gleiche Dinge verschieden gebaut“.

**B4 – Commits ohne Helfer, Belege ohne Kopf: das zweite Mal auf diesem Branch.**
- Die Schlussprüfung meldete beides schon (`docs/entwurf/2026-12-01-schriften-schlusspruefung.md:17` und `:67`): `3084cec`, „den kein Helfer mehr sah“, und „Kein Lauf im Protokoll belegt formal einen Kopf“.
- Für `a605855` (Korrekturen ihrer Funde) und `59f7f5e` gibt es noch keine Nachprüfung durch den `schluss-pruefer`. Nach `CLAUDE.md` muss sie vor Auto-Merge kommen.
- `scripts/beleg.mjs` aus D1 würde die Kopfzeile im PR-Text von selbst liefern.

**B5 – WebKit trennt in Playwright unter Linux kein Deutsch. `wortbrueche` ist dort blind.**
- Probe: Chromium und Firefox trennen „Landschaftsformer“ mit `hyphens:auto`. WebKit trennt nicht (`scrollWidth` 348 bei 170 px Breite). Mit `overflow-wrap:break-word` bricht WebKit das Wort ohne Strich.
- `tests/browser/umbruch.mjs:15-18` wertet jeden Bruch bei `hyphens:auto` und mindestens 10 Buchstaben als „erlaubt“, auch für die neue Regel `app/journeys.css:53`.
- Echte Safari-Geräte trennen Deutsch, für Kinder ist das kaum ein Risiko. Die WebKit-Läufe von `umbruch` und `umbruch-karten` prüfen aber weniger, als ihr Kommentar sagt („der Browser setzt dann einen Strich“).
- Vorschlag: ein Satz im Kommentar und in der Fehlerliste: Silbentrennung prüfen Chromium und Firefox, WebKit nur den Überlauf.

### Klein

**K1 – Ganz enge Zeilenhöhen könnten durchrutschen.**
- Bei sehr kleinen Zeilenhöhen schneidet die Korrektur mehr ab, als die Buchstaben Luft haben.
- Gemessene Tinte der Textschrift: Ä oben 1,00 em, Unterlängen 0,24 em. Der Zeilenkasten bei 1,3 reicht oben 1,065 em und unten 0,235 em, das passt.
- Bei `line-height:1` an einem Inline-Element blieben bei 20 px bis zu 3 px echter Überlauf unsichtbar.
- Vorschlag: `const zeile=Math.max(lh,1.3*parseFloat(getComputedStyle(node.parentElement).fontSize))`, also nie enger als die Tinte.
- Heute nicht nötig: Die gemessenen Elemente haben 1,3 bis 1,5.

**K2 – Wenig Spielraum bei 340 px.**
- Unter 340 px gilt die neue Regel, darüber nicht. Bei 340 px mit großer Schrift bleiben rechnerisch nur etwa 3 px Luft für „Landschaftsformer“ (309 px Wortbreite, Innenabstand aus 320 − 292 hochgerechnet).
- `journeys` misst 320 und 360 px, nichts dazwischen.
- Bitte angeben, in welchen Engines und Breiten die Probe über alle 96 Seiten lief. B2 mit 340 px würde das dauerhaft abdecken.

**K3 – Wortlaut der Fehlerliste.** „reserviert über und unter jeder Zeile 1,61-mal die Schriftgröße“ liest sich wie 1,61 em je Seite. Richtig ist: 1,61 em zusammen, 1,22 über und 0,39 unter der Grundlinie.

**K4 – Abbruch beim ersten Fund kostet Umläufe.** `journeys` bricht beim ersten Fund ab (Vollprüfung „chromium reisen“ rot nach 2,4 min, lokal nach 245 s); alles danach ist ungeprüft. Siehe Ideen.

## Geprüft und in Ordnung

- **Rechnung der Testkorrektur** (`tests/browser/discovery-central.mjs:250-257`), gemessen in Chromium, Firefox und WebKit:
  - Das Rechteck ist je Zeile der Inhaltsbereich (32 px bei 20 px Schrift).
  - `lineHeight` kommt in allen drei Engines in px.
  - `normal` ergibt NaN, damit gilt der alte, strengere Weg.
  - Mehrzeiliger Text liefert ein Rechteck je Zeile.
  - Bei Inline-Elementen zählt ihre eigene Zeilenhöhe richtig, denn der halbe Zeilenabstand ist je Inline-Kasten symmetrisch.
  - Eine geerbte feste Zeilenhöhe bei kleinerer Schrift ergibt keinen Abzug, die Prüfung ist dann strenger.
  - Waagerecht unverändert, kein Unterschied zwischen den Engines.
- **Zahlen:** 1,61 em als Summe von 1,22 und 0,39 stimmt.
- **Kein verdeckter Überlauf:** `minmax(0,1fr)` in `.reader-layout` versteckt keinen Überlauf vor `scrollWidth`. Kein `overflow-x:hidden/clip` auf html, body, `.earth-app`, `.chapter-card` oder dem Leser.
- **Präfix:** Das gebaute CSS hat `-webkit-hyphens`.
- **Übertrag:** Die Commits während der Läufe (`3f41042` und `1707777` als `commitAmEnde`) berühren untereinander nur `.claude/`, `docs/`, BACKLOG und STATUS. Das ist nach der Übertrag-Regel in Ordnung.
- **Zeitgrenzen:**
  - Vollprüfung am 30.11. höchstens 43,6 min von 75, Puffer 42 %.
  - „chromium kern“ auf `1707777` 35,5 min.
  - Engine-Schnellprüfung 7 min von 35.
  - Pflicht-Check 10 min von 20.
- **Kosten:** Das Repository ist öffentlich, Actions-Minuten kosten nichts.
- **Messwerte:** Der CHANGELOG-Eintrag in `59f7f5e` nennt alle drei späten Funde.

## Nicht geprüft

- Keine Suiten gelaufen, wie gewünscht. Die Proben waren eigene kleine Playwright-Skripte ohne Server der App.
- `home` steht im Protokoll auf `a605855+geändert` mit 0 s und rot, der Bericht ist leer. Ein echtes Ergebnis ist das nicht, vermutlich wurde der Lauf abgebrochen.
- Ergebnis des laufenden Laufs 46630779509.
- Haken, `launcher-settings.json` und die übrige Prüfliste: Der Auftrag war auf die späten Funde begrenzt.

## Ideen

1. **`scripts/beleg.mjs <sha>`** sagt, welche Suiten für genau diesen Commit grün sind, nach den Regeln der Fehlerliste. Ein Haken vor Handstart, Merge und Auto-Merge nutzt es, der PR-Text auch (D1, B4). So wird die meistgebrochene Vorsatz-Zeile („Beleg-Lauf“) zu einer Prüfung, die von selbst läuft.
2. **Lange Suiten sammeln Funde statt abzubrechen**, wie `umbruch` schon: In `journeys` kommt die Geometrie aller 64 Kapitel mal 7 Breiten in eine Liste, geprüft wird am Ende. Ein roter Lauf zeigt dann alle Funde auf einmal statt einen je 35-Minuten-Umlauf.

## Für meine Anleitung

1. Punkt 1 soll ausdrücklich verlangen, die Laufzeiten der Vollprüfungs-Suiten aus `zeiten-verlauf.jsonl` gegen den CI-Satz zu stellen. Kurze Suiten in `full` wie `umbruch-karten` mit 17 s fielen nur nebenbei auf.
2. Neu bei einem späten Fund: zuerst nachsehen, ob die Suite schon im CI-Satz steht. Steht sie dort, liegt die Ursache in der Arbeitsweise (Prüfkette nicht gelaufen), nicht in der Abdeckung. Das Gegenmittel ist dann ein Haken oder eine Beleg-Prüfung, keine neue Suite.

## Entscheidung (Claude, 01.12.2026)

- **In diesem PR:**
  - B1: `umbruch-karten` in den CI-Satz.
  - B2: Reisen als zweiter Durchgang, alle 96 Seiten, auch 340 px groß (K2).
  - B3: eine gemeinsame Messhilfe für alle drei Tests, mit K1. Der 4-px-Notbehelf im Pass entfällt, wenn die Messung grün ist.
  - B5: Satz in Kommentar und Fehlerliste.
  - K3: Wortlaut.
  - D2: Gegenmittel neu, der teure Satz entfällt.
  - B4: Die Schlussprüfung prüft die Korrekturen nach.
  - Diesmal startet die Vollprüfung erst nach grünem `pnpm run check` auf dem Kopf.
- **D1 (Beleg-Haken) als eigener kleiner Werkzeug-PR** gleich nach dem Merge, vor Fleisch-Paket 2. Grund: Er ändert das Arbeitssystem für alle späteren PRs, braucht eigene Haken-Tests und eine eigene Prüfung. Im Schriften-PR würde er die Prüfung des Schrift-Diffs verwässern.
- **Ideen 2 (Funde sammeln in `journeys`)** ins BACKLOG.
- „Für meine Anleitung“ 1 und 2 in die Anleitung des `technik-pruefer`.

## Umsetzung (01.12.2026)

- B1, B2: `umbruch-karten` und neu `umbruch-reisen` im CI-Satz, Wächter in `tests/browser-suites.test.mjs`. Reisen: 80 Kapitel statt 96 Seiten, denn die 16 Übersichten `#journeys/<id>` zeigen bei einem neuen Pass Kapitel 1. Fälle 320, 340 und 390 px groß, 360 px normal, höchstens 60 getrennte Wörter außer bei 320 px (gemessen 0 bis 27). Gegenprobe auf dem Build vor der Korrektur: Fund „landscapes/5 (320 px mit großer Schrift): Seite lässt sich 3 px waagerecht verschieben“. Laufzeit: Chromium 39 und 9 s, Firefox 65 und 16 s, WebKit 73 und 16 s. Karten prüfen jetzt auch den Seiten- und Knopfüberlauf (gemeinsamer Ablauf `alleSeiten`).
  - **Nachtrag (Schluss-Nachprüfung, 01.12.2026):** Die Begründung „80 Kapitel statt 96 Seiten, weil die Übersichten Kapitel 1 zeigen“ war falsch gezählt. Die 16 fehlenden Seiten sind die Abschlussseiten (`#journeys/<id>/6`, „Jetzt bist du der Forscher“), und gemessen wurde nur Stufe 1. Seit `181bbb3` misst die Suite alle 96 Reiseseiten und die Kapitel mit allen drei Stufen, seit `8608632` auch mit aufgeklapptem Tipp; Grenzen und Zeiten stehen im Kommentar der Suite. Lehre „„Alle X“ aus der Datenliste gezählt, nicht aus der App“ in `docs/fehler-nicht-wiederholen.md`. Die Zahlen oben nicht weiter abschreiben.
- B3, K1: `textAusserhalb` in `tests/browser/text-geometry.mjs`, genutzt von `homeTextGeometry`, `pass-atlas` und `assertTextInsideControls`. Gegenprobe in drei Engines: zu schmaler Knopf, zu flacher Kasten und Zeilenhöhe 0,8 werden gemeldet, passender Text und geschlossene Aufklapper nicht. Pass-Luft entfernt (Regel wieder wie auf `test-live`), `pass-atlas` grün in drei Engines.
- B5: Satz bei `wortbrueche` in `tests/browser/umbruch.mjs` und in der Fehlerliste.
- K3, D2: Zeile in `docs/fehler-nicht-wiederholen.md` neu gefasst; Kartenregel in `CLAUDE.md` und `/textrunde` gekürzt, CSS-Satz in `CLAUDE.md`.
- „Für meine Anleitung“ 1 und 2 in `.claude/agents/technik-pruefer.md` (Punkte 1 und 8). Idee 2 und D1 im BACKLOG (Abschnitt Vollprüfung).
