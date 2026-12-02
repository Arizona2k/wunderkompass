# Fleisch-Paket 2: Schlussprüfung (01.12.2026)

Helfer: `schluss-pruefer` auf dem fertigen Diff von [PR #133](https://github.com/Arizona2k/wunderkompass/pull/133), Kopf `cc50a71`. Ergebnis: **bereit mit kleinen Punkten, nichts blockiert.** Der Bericht steht unten unverändert, davor die Entscheidungen.

## Entscheidungen

| Nr. | Befund | Entscheidung | Wo |
|---|---|---|---|
| V-A | PR-Text: Waschbär-Satz falsch („Bambus“ stand schon auf `test-live`) | Behoben: „Eukalyptusblätter“ statt „Ameisen und Termiten“, „Fast nur Krill“ statt „Krill“ | PR-Text |
| V-B | PR-Text: Papageitaucher-Ausnahme steht in `tests/world-game-runde.test.mjs` | Behoben | PR-Text |
| V-C | Sperrklinke zählt nur, ein Tausch fällt nicht auf | Behoben: `SPIELT_PROFI` mit 21 Kennungen; Gegenprobe Tausch (Löwe pausiert, Elefant zurück) rot | `tests/tier-futter-profi.test.mjs` |
| V-D | „Nie als Falle … wächst nur“ nicht erzwungen | Behoben: Untergrenze 15 Tiere und 94 Einträge; Gegenprobe Löschen rot | `tests/tier-futter-profi.test.mjs` |
| V-E | Paarliste kennt nur Texte von Pflanzenfressern | Behoben: auch Texte von Mischfressern und Tieren mit Futterwechsel (`plant`, `mixed`, `stages`); heute null neue Paare; Gegenprobe „Mäuse, Würmer und Beeren“ beim Panda rot | `tests/tier-futter-profi.test.mjs` |
| V-F | Beleg ehrlich benennen; `playground` und `animals` auf dem Kopf nachlaufen lassen | Behoben: PR-Text nennt Lauf-Commit und Übertrag; `--suite full playground animals` auf dem neuen Kopf | PR-Text, Lauf |
| klein | BACKLOG:294 doppelte Wendung | Behoben | `BACKLOG.md` |
| klein | Fehlerliste „in drei CHANGELOG-Messwerten“ | Behoben: „in mehreren“ | `docs/fehler-nicht-wiederholen.md` |
| klein | Giraffe in `content/research/animals.json` noch „Blätter und Triebe“, „dornigen Zweigen“ | BACKLOG: Die App liest die Datei nicht; angleichen mit dem nächsten Futter-Paket | `BACKLOG.md` |
| klein | Tipp-Echo sieht zusammengesetzte Wörter nicht | BACKLOG, vor dem Lebensraum-Paket (Idee 2) | `BACKLOG.md` |
| klein | CHANGELOG-Messwerte „offen“ | Trägt `/nach-merge` nach | `CHANGELOG.md` |
| Idee 1 | Listen-Tests mit Kennungen statt Zahlen | BACKLOG (Werkzeug-PR), dazu Fehlerliste „Sperrklinke, die nur zählt“ | `BACKLOG.md`, Fehlerliste |
| Idee 2 | Paarliste und Tipp-Echo vor dem Lebensraum-Paket erweitern | Paarliste mit V-E erledigt; Tipp-Echo BACKLOG | `BACKLOG.md` |
| Anleitung 1 | Bei Sperrklinken immer Tausch und Löschen proben | Übernommen | `.claude/agents/schluss-pruefer.md`, `.claude/agents/code-pruefer.md` |
| Anleitung 2 | Alten Wortlaut auch in `content/research/` und Vergleichsdaten großer Suiten suchen | Übernommen | `.claude/agents/schluss-pruefer.md` |

## Bericht

## Schlussprüfung Fleisch-Paket 2 („Pflanzenfresser zurück auf Profi“)

Geprüfter Kopf: `cc50a71` (Diff `origin/test-live...f5d2d66`, 37 Dateien, plus `cc50a71`, nur `CHANGELOG.md`). Basis `test-live` = `b9859db`. Am Ende: `git log cc50a71..HEAD` leer, Arbeitsordner sauber, `origin/claude/sleepy-ritchie-amr4s8` = `cc50a71`. Stand 22:45 Uhr deutscher Zeit.

### 1. Ergebnis

**Bereit mit kleinen Punkten.** Nichts blockiert. Vor dem Merge sind zwei Sätze im PR-Text falsch, drei Tests halten ihre eigene Zusage nicht ganz, und zwei große Suiten liefen nicht auf dem Kopf.

### 2. Befunde

**Blockiert den Merge:** keine.

**Vor dem Merge beheben (klein):**

- **V-A, PR-Text Zeile 15** (`/tmp/claude-0/-home-user-wunderkompass/29c901d1-367d-57e5-bb1b-831023e5629d/scratchpad/pr-text.md`): „„Ameisen und Termiten“ ist ersetzt durch „Bambus““ stimmt nicht.
  - „Bambus“ stand beim Waschbären schon auf `test-live`.
  - Ersetzt wurde durch „Eukalyptusblätter“, dazu „Krill“ durch „Fast nur Krill“. Der CHANGELOG sagt es richtig.

- **V-B, PR-Text Zeile 14:** Die Ausnahme für den Papageitaucher steht nicht bei der Liste „Nie als Falle“.
  - Sie steht in `/home/user/wunderkompass/tests/world-game-runde.test.mjs:199` (`PROFI_MIT_DREI`).
  - Der Satz liest sich, als gehöre sie zu `tests/tier-futter-profi.test.mjs` oder zur Fixture.

- **V-C, Sperrklinke hält keinen Tausch** (`/home/user/wunderkompass/tests/tier-futter-profi.test.mjs:20-27`): Der Test zählt nur (`VORERST_NICHT_GRENZE = 26`).
  - Probe in einer Kopie: Giraffe aus `profiVorerstNicht.nahrung` heraus, Löwe (oder Eisbär) hinein. Die Zahl bleibt 26, der Test ist grün, und ein Tierfresser fällt still zurück.
  - Damit ist „kein Tier fällt still zurück“ nicht geschützt.
  - Vorschlag, in der Kopie erprobt (grün auf heutigen Daten, rot beim Tausch), direkt nach Zeile 20:
    ```js
    const SPIELT_PROFI = ['animal-lion', 'animal-cheetah', 'animal-bengal-tiger', 'animal-giraffe', 'animal-giant-panda', 'animal-polar-bear', 'animal-blue-whale', 'animal-koala', 'animal-jaguar', 'animal-honey-bee', 'animal-whale-shark', 'animal-white-tailed-eagle', 'animal-short-beaked-echidna', 'animal-north-american-beaver', 'animal-walrus', 'animal-barn-owl', 'animal-kingfisher', 'animal-atlantic-puffin', 'animal-common-chameleon', 'animal-fire-salamander', 'animal-european-lobster'];
    assert.deepEqual(SPIELT_PROFI.filter(id => vorerstNicht.has(id) && !PAUSE_MIT_GRUND[id]), [], 'fällt still von Profi zurück');
    assert.deepEqual(gespieltAufProfi.map(t => t.id).filter(id => !SPIELT_PROFI.includes(id)), [], 'neu auf Profi: in SPIELT_PROFI eintragen');
    ```
    Die Namen `vorerstNicht` und `gespieltAufProfi` bitte an die Variablen im Test angleichen; in meiner Kopie hießen sie so.

- **V-D, „Nie als Falle … wächst nur“ wird nicht erzwungen** (`/home/user/wunderkompass/tests/fixtures/nie-als-falle.json`, gelesen in `tests/tier-futter-profi.test.mjs:138-146`).
  - Probe: Den ganzen Eisbär-Eintrag aus der Fixture gelöscht, alle Tests bleiben grün.
  - Vorschlag (erprobt): `assert.ok(Object.keys(NIE_ALS_FALLE.food).length >= 15 && Object.values(NIE_ALS_FALLE.food).flat().length >= 94, 'die Liste wächst nur');`
  - Oder im PR-Text und CHANGELOG „wächst nur“ streichen.

- **V-E, Paarliste kennt nur Texte von Pflanzenfressern** (`tests/tier-futter-profi.test.mjs:112`).
  - Probe: „Früchte, Blätter und auch Insekten“ als Profi-Falle beim Panda eingetragen, Test grün.
  - Vorschlag (erprobt, heute null neue Paare): `['plant', 'mixed', 'stages'].includes(futterart.get(t.id))` statt `=== 'plant'`.
  - Das darf auch ins BACKLOG für Paket 3, wenn der PR-Text die Grenze nennt.

- **V-F, Beleg im PR-Text ehrlich benennen** (für den Platzhalter PRUEFLISTE):
  - **Prüfkette:** grün, Start auf `f5d2d66+geändert`, `commitAmEnde cc50a71`.
    - Chromium: 26 Suiten, 425,7 s, `dist` gebaut 21:28:44 UTC.
    - WebKit: `backup` und `offline-cold` grün auf `cc50a71`.
    - `node scripts/beleg.mjs HEAD`: „Prüfkette grün auf f5d2d66 (lokal), danach bis cc50a71 nur Übertrags-Pfade (1 Dateien)“. Das ist in Ordnung, wenn der Text Lauf-Commit und CHANGELOG-Commit nennt.
  - **Firefox:** `umbruch`, `umbruch-karten`, `umbruch-reisen` grün auf `cc50a71` (207,5 s, fertig 21:40:36 UTC).
  - **`core` + `offline-cold-full`:** grün, Start `ca8a9c8`, `commitAmEnde ba583e7+geändert`, `dist` von 20:56:06 UTC. Nach den Regeln von `beleg.mjs` ist das nicht auf den Kopf übertragbar.
    - Seit diesem Build änderten sich in der App: `app/kern/neuigkeiten.ts`, eine Waschbär-Profi-Falle, der Giraffen-Hinweis im Tier-Detektiv und `exports/content/index.json`.
    - In der Sache trifft das weder Karten (`world-catalog.json`, `app/kern/karte/`, `kern.css`) noch die Offline-Inhalte von Karten und Reisen.
    - „Was ist neu?“ deckt die Prüfkette (`kern-huelle`, `umbruch`).
    - Empfehlung: nicht nachlaufen lassen, aber im PR-Text „grün auf `ca8a9c8`“ schreiben und nennen, was danach kam. Nicht „grün auf dem Kopf“.
  - **`playground`** (full, 136 s): lief auf `93ffb19+geändert`, also vor dem neuen Giraffen-Hinweis. Die Suite enthält `world-game-learning-copy` mit der geänderten Kohorte (48 auf 50) und der Giraffe im Detektiv. Bitte einmal auf dem Kopf nachlaufen lassen: `node tests/browser/run.mjs --suite full playground`.

**BACKLOG oder nebenbei:**

- `/home/user/wunderkompass/STATUS.md:42,52,62` und `/home/user/wunderkompass/BACKLOG.md:294` nennen „PR #133“ vor dem Anlegen. Kein PR ist offen und #132 ist der letzte, die Nummer passt also voraussichtlich; nach dem Anlegen prüfen. STATUS Zeile 42 „gebaut und geprüft, als PR #133“ greift vor.
- `/home/user/wunderkompass/BACKLOG.md:294`: doppelte Wendung „**Noch offen aus der alten Planung:** aus der alten Planung: …“.
- `/home/user/wunderkompass/docs/fehler-nicht-wiederholen.md:91` sagt „in drei CHANGELOG-Messwerten als „(Fable)““. Der Diff entfernt den Namen in acht CHANGELOG-Zeilen (Messwerte von #132, #131, #125, #123, #120, dazu #121 und zwei Überschriften). Besser „in mehreren“.
- `/home/user/wunderkompass/content/research/animals.json:565,578` (Giraffe): noch „Blätter und Triebe“ und „dornigen Zweigen“; Karte und Spiel sagen jetzt „Blätter und junge Zweige“ und „spitzen Dornen“. Kein Widerspruch, und die App liest die Datei nicht. In Paket 1 wurde der Jaguar dort aber angeglichen.
- Tipp-Echo (`tests/tier-futter-profi.test.mjs`): sieht zusammengesetzte Wörter nicht. „Blätter“ im Tipp gegen „Akazienblätter“ ergibt keinen Treffer, weil nur der Wortanfang zählt. Der heutige `FUTTER_TIPP` ist unbedenklich; für Paket 3 vormerken.
- `/home/user/wunderkompass/CHANGELOG.md:15`: Messwerte „offen“. `STATUS.md` nennt `/nach-merge`, aber keinen ausdrücklichen Satz, wer sie nachträgt.

### 3. Fragen

- **`animals` (full)** lief in diesem PR nicht. Die Suite vergleicht die Quellen-Links der Karte genau mit `sourceUrls` aus `app/animal-inquiries.json` (`tests/browser/animal-learning.mjs:143`) und zeigt die geänderten Giraffen-Texte (Frage und Rückmeldung „Dornen“).
  - Statisch nachgerechnet: Bei allen 48 Forscheraufträgen stimmen `sourceUrls` und Karten-Quellen überein, auch beim Biber mit der neuen ADW-Quelle.
  - Den Lauf selbst habe ich nicht gestartet (große Suite). Empfehlung: zusammen mit `playground` nachlaufen lassen (`--suite full playground animals`), sonst im PR-Text als „nicht gelaufen, statisch geprüft“ nennen.
- **Fremder `preview-server`:** PID 14850 lief um 22:40 Uhr seit rund 11 Minuten, vermutlich vom `spieltester`. Falls er nach dessen Bericht noch läuft, mit fester PID beenden.

### 4. Geprüft und in Ordnung

- **Zahlen, selbst gegen `origin/test-live` gemessen:**
  - Profi 17 auf 21 Tiere (16 Tierfresser, 5 Pflanzenfresser).
  - 55 geänderte Fallenlisten bei 35 Tieren, keine nur umsortiert.
  - 15 Tiere und 94 Einträge in „Nie als Falle“.
  - 15 Paare, davon 3 Ausnahmen mit Nr. 32.
  - `profiVorerstNicht.nahrung` 31 auf 27: Giraffe, Panda, Honigbiene, Koala und Biber heraus, Schnabeltier mit Grund hinein.
- **Kinder verlieren nichts:**
  - 435 alte Reihenfolgen des Basis-Stands durchgerechnet: 212 bleiben, 223 werden sauber ersetzt, 0 Fehler.
  - Alte richtige Antworten („Pflanzen“, „Pflanzen und Rinde“, „Krill“, „Fleisch“) zählen weiter als richtig (`compatibleLegacy.food` in `/home/user/wunderkompass/app/world-game-habitats.mjs`).
  - Keine alte Falle zählt heute als richtig, keine heutige Falle ist zugleich Altantwort.
  - `habitat-answer-semantics` (Pass-Import mit Löwe „Fleisch“ und Giraffe „Pflanzen“, 320 px, große Schrift) ist in der Prüfkette grün. Keine IDs geändert.
- **Wege:** Experte spielt Profi. `worldGameHint` liefert auf jeder Stufe einen Tipp; `FUTTER_TIPP` greift nur bei Profi und Experte und nur für Pflanzen- und Mischfresser.
- **Mutationsproben, rot wie erwartet:** Giraffe zurück auf „vorerst nicht“; Bambus als Biber-Falle; „Hirsche und Wildschweine“ beim Eisbär; Papageitaucher mit zwei Fallen; Altantwort „Pflanzen“ entfernt; „Pflanzen“ als Giraffen-Falle.
- **Stimmigkeit Giraffe und Biber:** Karte, Spielantwort, Auflösung, Tier-Detektiv, Forscherauftrag und „Was ist neu?“ passen zusammen. Der siebte Neuigkeiten-Eintrag rutscht richtig unter „Früher“.
- **Regeln:**
  - Keine Modellnamen in Betreffzeilen und PR-Text; im CHANGELOG nur in zwei Dateinamen von Berichten.
  - Autor und Committer überall `Claude <noreply@anthropic.com>`; `git diff --check` leer.
  - Keine neuen Pakete oder Bilder, keine gelöschten Prüfungen.
  - Squash-Voreinstellung ist `COMMIT_MESSAGES`; das zählt nur bei einem Squash, vorgesehen ist ein normaler Merge.
- **Protokoll:** `zeiten-verlauf.jsonl` hat keine roten Zeilen. Die Läufe mit `commitAmEnde` sind oben eingeordnet.

### 5. Nicht geprüft

- Engine-Schnellprüfung und Pflicht-Check auf GitHub: Für `cc50a71` gibt es noch keine Check-Runs, weil der PR noch nicht angelegt ist.
- Bericht des `spieltester`, Vorschau und Screenshots (Platzhalter VORSCHAU_UND_BILDER).
- Die Fakten gegen die Web-Quellen (Animal Diversity Web und andere); nur die Stimmigkeit im Repository.
- `playground` und `animals` auf dem Kopf (siehe V-F und Fragen).
- Stand der Test-Seite auf Vercel.

### Ideen

1. **Listen-Tests mit Kennungen statt Zahlen:** Sperrklinken und „wächst nur“-Fixtures halten bei Tausch und Löschen nur, wenn sie Kennungen festhalten (V-C, V-D). Vor Paket 3 als Muster für alle Zähl-Tests festlegen, zum Beispiel für die Grenzen 19 und food:60 in `tests/welt-spiel-antworten.test.mjs`.
2. **Paarliste und Tipp-Echo erweitern:** Vor dem Lebensraum-Paket auf Mischfresser-Texte und zusammengesetzte Wörter ausdehnen (V-E, Tipp-Echo). Sonst prüft Paket 3 genau die Tiere nicht, die dann dazukommen.

### Für meine Anleitung

1. Bei Tests, die „Sperrklinke“, „wächst nur“ oder „fällt nicht still zurück“ versprechen, immer zwei Mutationen proben: Tausch (einer heraus, einer hinein, Zahl gleich) und Löschen eines ganzen Eintrags.
2. Bei Text-PRs den alten Wortlaut auch in `content/research/` und in den Vergleichsdaten der großen Suiten suchen (hier: `animals` vergleicht `sourceUrls` genau mit den Karten-Quellen). Danach sagen, welche full-Suite an der geänderten Datei hängt, auch wenn sie nicht `core` heißt.

Eigene Proben liegen nur im Scratchpad: `/tmp/claude-0/-home-user-wunderkompass/29c901d1-367d-57e5-bb1b-831023e5629d/scratchpad/schluss/` (Skripte `messen.mjs`, `mutation.mjs`, `mutation2.mjs`, `alt-runden.mjs`, `vorschlag-anwenden.mjs`). Im Repository ist nichts geändert.
