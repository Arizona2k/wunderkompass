<!-- Bericht des Helfers `technik-pruefer` vom 15.12.2026 zu den späten Funden der Vollprüfung von PR #159 (Lauf 49522606293), unverändert übernommen bis auf die Überschriftenebene und Pfade ab dem Repository. -->

# Technik-Prüfung: zwei späte Funde in PR #159 (Zeitreise Z2)

**Ergebnis:** Beide Ursachen stimmen. Weitere kaputte Stellen derselben Art habe ich im Z2-Einbau nicht gefunden. Die beiden Gegenmittel reichen für genau diese zwei Fälle. Der größere Hebel ist aber die Arbeitsweise: Die Vollprüfung hätte etwa 75 Minuten früher starten können und hätte dann beide Funde schon in die Korrektur-Commits gebracht.

Ich habe meine Anleitung von der Platte gelesen (gleich wie HEAD) und die Fehlerliste ganz (130 Zeilen). An den Dateien habe ich nichts geändert.

### Zu Frage 1: Ursachen und weitere Stellen

**Ursachen belegt an den Job-Logs:**
- **`core`:** rot bei `discovery-central.mjs:39:34` nach 171,1 s.
- **`animals` (alle drei Engines) und `offline-cold-full`:** rot bei `world-photos.mjs:114:13`, `waitForFunction`, Frist 20000 ms.
- **Reihenfolge:** In `Object.keys(app/world-photos.json)` steht `westerplatte-denkmal` an Stelle 109 von 116. Es ist das erste der sieben neuen Fotos, und davor gab es keine heikle Karte mit Foto. Das passt zu „hing bei der Westerplatte“.

**Gesucht und in Ordnung:**
- **Andere Ersatzlisten:**
  - `DISCOVERY_PHOTO_IDS` und `DISCOVERY_DRAWING_IDS` in `app/discovery-topic-media.tsx:14-15`: keine Karte darin hat ein Foto.
  - `diagrams` in `app/science-diagram.tsx`: 14 Einträge, keiner mit Foto.
  - `hasTopicIllustration` (`app/topic-illustration.tsx:6`): Keine der sieben neuen Karten hat eine Zeichnung. 34 ältere Karten haben Foto und Zeichnung zugleich; das ist gewollt (`bildArt`, `app/kern/karte/karten-daten.ts:340`).
- **Tests, die heikle Karten öffnen:** `world-entry.mjs:9`, `article-atlas.mjs:107`, `umbruch.mjs:164` und `wissenskarte.mjs:214-230` stimmen schon zu. `connected-discoveries` und `history-learning` öffnen feste Teilmengen ohne heikle Fotokarte.
- **Exporte:** `scripts/home-media.mjs` zählt `history-iss` über `image`, der Export bleibt also gleich. `scripts/export-content.mjs:74` bricht ab, wenn Fotodaten veraltet sind.
- **Reste der ISS-Zeichnung:** Kein Verweis auf `station-context`, `orbital-laboratory` oder `assertStationContextContrast` ist geblieben. `.discovery-concept ul` wird noch von einer anderen Zeichnung benutzt, ist also kein totes CSS.

### Befunde: vor dem Merge beheben

1. **Bericht der Suite behauptet eine Prüfung, die es nicht mehr gibt:** `tests/browser/discovery-central.mjs:228` (Offline-Weg der Startseite) schreibt weiter „cached portrait and real orbital-laboratory diagram remain complete“. Das ist ein Satz im Bericht ohne Prüfung dahinter (Regel „Ehrlichkeit“). Vorschlag: auf „cached portrait and ISS photo“ umschreiben.
2. **Was hinter dem ersten Rot nie lief:** Im Lauf 49522606293 wurden in `animals` (alle drei Engines) und in `offline-cold-full` nur die Fotos 0 bis 108 bei 320 px geprüft. Die übrigen sechs neuen Fotos und der ganze Durchgang bei 1440 px liefen nie, ebenso alles danach in `offline-cold-full` (Atlas, Hinweise, Startseite, Reisen, Spielplatz). `core` brach nach 171 s ab; sonst dauert die Suite um 718 s (`tests/browser/shards.mjs:14`), drei Viertel blieben also ungeprüft. Der lokale Lauf (`lokal-chromium.log`) deckt nur Chromium. Die neue Vollprüfung auf dem Korrektur-Commit ist ohnehin Pflicht; bitte bis dahin nichts davon als „geprüft“ zählen und im PR-Text nennen. Dazu kommt: HEAD ist schon `2e5fdb06` (App-Änderung nach dem geprüften Stand), auch das sieht erst die neue Vollprüfung.

### Befunde: später

3. **Meldung ohne Fall (Regel 9):** Bei `tests/browser/world-photos.mjs:116` meldet ein Hänger nur „Timeout 20000ms“, ohne Foto-ID. Vorschlag: `.catch(e=>{throw new Error(id+': '+e.message)})`.
4. **Doppelte Listenauswahl:** Der neue Unit-Test (`tests/discovery.test.mjs:81-85`) zählt die Listen ein zweites Mal auf, neben `scripts/home-media.mjs:8-13`. Kommt eine vierte Ersatzliste hinzu, kennen sie beide nicht. Vorschlag: `home-media.mjs` exportiert die Ersatzlisten, der Test liest sie dort. `diagrams` gehört bewusst nicht dazu, denn die Zeichnung erscheint auch auf der Karte selbst; ein Satz dazu im Kommentar des Tests würde helfen.
5. **Fehlerliste fast am Deckel:** 39 936 von 40 000 Bytes. Die nächste Zeile reißt den Deckel; das steht schon im BACKLOG. Das heißt aber auch: Bringt dieser PR noch einen Fund, muss im selben PR gekürzt werden.

### Zu Frage 2: Reichen die Gegenmittel, braucht `/pruefen` einen Zusatzlauf?

**Für diese beiden Fälle reichen sie.** Die ISS-Art fängt der Unit-Test in Sekunden. Die heikle Karte war schon gut bedacht: `HEIKLE_KARTEN_MIT_FOTO` in `tests/discovery.test.mjs:53` und `HEIKEL_FOTO` in `wissenskarte.mjs:23`. Es fehlte nur, dass die Fotohilfe der Vollprüfung den neuen Fall kennt.

**Einen Zusatzlauf für Fotos nicht zurückholen.** Er wurde heute bewusst gestrichen (`b56bed93`: `home home-visits animals`). Lokal kostet er rund 12 min: `animals` 584 s, `home-visits` 156 s. Fund 2 hätte er gefunden, Fund 1 nicht, denn `core` war nicht dabei. Mit `core` (994 s lokal) wäre er etwa 30 min lang.

**Besser zwei billige Schritte:**
- **a) Vollprüfung früh starten.** Der Einbau-Commit `26aa4286` war am 15.12. um 09:33:50 UTC belegt (`$(git rev-parse --git-common-dir)/wk-beleg/pruefkette-verlauf.jsonl`), `2a632ba7` um 10:22. Gestartet wurde erst um 10:49 auf `93e4b0c6`. Mit einem Start um 09:34 wäre der Job mit `core` gegen 09:55 fertig gewesen, die Fotojobs gegen 10:10. Beide Korrekturen wären dann in `2a632ba7` gelandet, und eine Runde aus Prüfkette und Vollprüfung (etwa 60 min) wäre weggefallen. Kosten: ein Vollprüfungslauf mehr auf GitHub (öffentliches Repository, Laufzeit kostenlos) und keine lokale Wartezeit.
  - Vorschlag für `/pruefen` Schritt 2 (`SKILL.md:19`): Bei Inhalts- und Foto-PRs startet die Vollprüfung zusätzlich auf dem ersten belegten Commit mit dem Einbau, parallel zu den Helfern.
  - Bedenken: Nach Schritt 2 (Zeile 18) zählt ein rotes Ergebnis auf einem Zwischenstand als „später Fund“. Das bestraft den frühen Start. Ob eine Ausnahme wie beim angekündigten roten Zwischenstand passt, entscheidet der Nutzer.
- **b) Die heikle Karte im CI-Satz prüfen.** In `wissenskarte` (oder in `fotoLadeweg`) einmal `inspectCatalogPhoto(page, HEIKEL_FOTO.image)` aufrufen, besser über alle `catalog.filter(t=>t.history?.sensitive&&t.image)`. Kosten: wenige Sekunden je Engine. Damit läuft die gemeinsame Fotohilfe in jedem PR auch über den Zweig für heikle Karten. Als Sperrklinke gilt das nur, wenn Claude es einmal gegen das alte `world-photos.mjs` rot belegt.

### Zu Frage 3: Warnung in `scripts/foto-einbau.mjs`?

**Lohnt nicht.** Beide Fälle fängt jetzt `pnpm test`, das gleich nach dem Einbau läuft (Ersatzliste: neuer Test; heikle Karte: `HEIKLE_KARTEN_MIT_FOTO`). Eine Warnung im Skript wäre dieselbe Regel an einem zweiten Ort. Einziger Mehrwert wäre ein Hinweis bei `--vorschau` vor der Entscheidung, etwa „ersetzt auf der Startseite die ISS-Zeichnung“. Das ist zu klein für eigenen Code.

### Nicht geprüft
- Keinen Browser- oder Unit-Lauf gestartet (Auftrag); die Gegenprobe des neuen Tests habe ich nicht nachgefahren.
- Ob Hinweise und Fehler aus einem Job (Annotations) schon vor dem Ende des Jobs über die API lesbar sind, ist eine Annahme und nicht geprüft (siehe Ideen).

### Ideen
1. **Rote Suite sofort sichtbar:** `tests/browser/run.mjs` schreibt in der CI bei einer roten Suite `::error title=FAIL <suite>::<erste Zeile>`. Das Log eines Jobs gibt es erst, wenn der Job fertig ist. In diesem Lauf stand `core` bei 10:52 UTC rot im Log, sichtbar wurde es erst um 11:10; `animals` um 10:58, sichtbar um 11:12 bzw. 11:14. Annahme vor dem Bau einmal prüfen: ob `check-runs/<job-id>/annotations` die Meldung schon während des Jobs liefert.
2. **Heikle Fotokarten im CI-Satz** durch `inspectCatalogPhoto` (Befund zu Frage 2, Punkt b): fängt die Art von Fund 2 in jedem PR, für Sekunden.

### Für meine Anleitung
1. **Punkt 8:** Bei einem späten Fund in der Vollprüfung zählen, was hinter dem ersten Rot jeder Suite nie lief (Stelle in der Datenliste, Abbruchzeit gegen die übliche Dauer aus `shards.mjs`), und es als „nicht geprüft“ melden.
2. **Punkt 9 und 10:** Den Beleg-Verlauf `$(git rev-parse --git-common-dir)/wk-beleg/pruefkette-verlauf.jsonl` nennen und die Startzeit der Vollprüfung gegen den ersten belegten Commit mit dem Hauptinhalt halten. Der Abstand ist die vermeidbare Wartezeit; hier waren es 75 Minuten.

Dateien: `tests/browser/discovery-central.mjs`, `tests/browser/world-photos.mjs`, `tests/discovery.test.mjs`, `scripts/home-media.mjs`, `.claude/skills/pruefen/SKILL.md`, `tests/browser/wissenskarte.mjs`

## Was daraus wurde

Entschieden von Claude am 15.12.2026, im selben PR #159.

| Vorschlag | Entscheidung |
|---|---|
| Befund 1, Berichtssatz | behoben in `tests/browser/discovery-central.mjs`: „cached portrait and ISS photo“ |
| Befund 2, was nie lief | im PR-Text als nicht geprüft genannt; die neue Vollprüfung läuft auf dem neuen Kopf, dazu lokal `core`, `animals` und `offline-cold-full` in Chromium und `animals` in Firefox auf einem Build mit beiden Korrekturen |
| Befund 3, Meldung ohne Foto-ID | behoben in `tests/browser/world-photos.mjs`: „erscheint nicht auf“ |
| Befund 4, doppelte Listenauswahl | behoben: `scripts/home-media.mjs` liefert die Ersatzlisten mit `startseitenErsatzIds`, `tests/discovery.test.mjs` liest sie dort; der Kommentar sagt, warum die Wissenschafts-Zeichnungen nicht dazugehören |
| Befund 5, Deckel der Fehlerliste | in diesem PR vier Zeilen verdichtet, alter Wortlaut im [Bericht](2026-12-15-fehlerliste-verdichtet.md); jetzt 39 935 Bytes, das Kürzen bleibt im BACKLOG |
| Frage 2a, Vollprüfung früh starten | ins BACKLOG übernommen in `BACKLOG.md`: „Vollprüfung früh starten“, mit Empfehlung an den Nutzer (die Zählung später Funde entscheidet er) |
| Frage 2b und Idee 2, heikle Fotokarten im CI-Satz | übernommen in `tests/browser/wissenskarte.mjs`: „Fotohilfe der Vollprüfung auf heiklen Karten“; gegen den alten Stand von `tests/browser/world-photos.mjs` rot zu belegen (PR-Text) |
| Frage 3, Warnung im Einbau-Skript | nicht übernommen, wie empfohlen |
| Idee 1, rote Suite als Annotation | ins BACKLOG übernommen in `BACKLOG.md`: „Rote Suite als Annotation“ |
| Für meine Anleitung 1 | übernommen in `.claude/agents/technik-pruefer.md`: „was hinter dem ersten Rot jeder Suite nie lief“ |
| Für meine Anleitung 2 | übernommen in `.claude/agents/technik-pruefer.md`: „vermeidbare Wartezeit“ |
