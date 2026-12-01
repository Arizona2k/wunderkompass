# Fleisch-Paket 2: Code-Prüfung beim Einbau, 01.12.2026

Bericht des `code-pruefer`, unverändert übernommen. Darunter die Entscheidung.

## Code-Prüfung „Fleisch-Paket 2: Pflanzenfresser zurück auf Profi“ (`claude/sleepy-ritchie-amr4s8`)

**Kopf-SHA:** Zu Beginn `a11ce72`, gleich danach `101bbcd`. Zwischen den beiden kamen nur Unterlagen dazu, geprüft habe ich auf `101bbcd`. Am Ende stand der Branch auf `ba583e7`. Dazu kamen drei Commits, einer davon ändert die App: Eintrag `pflanzenfresser-profi` in `app/kern/neuigkeiten.ts`. Diese drei Commits habe ich nicht geprüft.

### 1. Ergebnis
Mit kleinen Änderungen bereit. Nichts blockiert. Zwei Zahlen im CHANGELOG sollten vor dem Merge stimmen.

### 2. Befunde

**Vor dem Merge beheben (nur Unterlagen)**

- **V1: Zahlen im CHANGELOG stimmen nicht.**
  - `/home/user/wunderkompass/CHANGELOG.md:8` sagt „21 Tiere statt 16“. Gemessen gegen `origin/test-live`: Dort spielten 48 − 31 = **17** Tiere Profi. Das Schnabeltier stand vorher nicht auf „Profi vorerst nicht“.
  - `/home/user/wunderkompass/CHANGELOG.md:10` sagt „35 Fallenlisten neu“. Tatsächlich geändert sind **55 Listen bei 35 Tieren**; Lebensraum ist unverändert.
  - Bitte auch im PR-Text nachzählen (Regel „Sätze mit Zahlen nicht nachgezählt“).

**Klein**

- **K1: Der neue Futter-Fall im Browser lädt keine echte alte Reihenfolge.**
  - Stelle: `/home/user/wunderkompass/tests/browser/habitat-answer-semantics.mjs:58`, gespeichert ist `orders:{}`.
  - Folge: Der Weg „alte Reihenfolge `['Fleisch','Pflanzen','Bambus']` wird ersetzt“ läuft im Browser nie. Der Lebensraum-Fall daneben nimmt echte Altreihenfolgen aus einem Fixture.
  - Es fehlen außerdem gegenüber dem Lebensraum-Fall:
    - der Export (Download und frischer Import),
    - die Prüfung, dass „Nächste Aufgabe“ nach der alten Antwort genau einen Wiederholungs-Eintrag schreibt (`review['world-game:food:animal-lion']`).
  - Der Unit-Test und meine Probe (unten) decken die Logik. Vorschlag: die alten Reihenfolgen für Löwe und Giraffe in `orders` eintragen und den Wiederholungs-Eintrag prüfen.
- **K2: Die Aussage zu G10 hat keinen eigenen Test.**
  - Stelle: `/home/user/wunderkompass/tests/world-game-runde.test.mjs:196-199`. Der Kommentar sagt, gespeicherte Runden mit der gestrichenen Falle würden neu gezogen. Kein Test belegt das für den Papageitaucher.
  - Gestrichen wurde dort übrigens „Vor allem Robben“. „Fast nur Krill“ war nie live; das steht so in G10 der Entscheidungen.
  - Meine Probe: Die Profi-Reihenfolge `[…,'Vor allem Robben']` wird ersetzt, die neue hat 4 Antworten mit der richtigen. Die gespeicherte Wahl „Vor allem Robben“ zeigt den Hinweis „gehört nicht mehr …“.
  - Vorschlag: ein Fall mit drei Zeilen über `restoreWorldGameOrders` mit dieser Reihenfolge.
- **K3: Die Ausnahme im Tipp-Echo ist zu großzügig.**
  - Stelle: `/home/user/wunderkompass/tests/tier-futter-profi.test.mjs:41`. Ein Wortstamm in der richtigen Antwort gilt als erlaubt, sobald er in irgendeiner Falle der Liste steht.
  - Eine Runde zieht aber nur 2 von 3 bis 5 (Entdecker) oder 3 von 4 (Profi) Fallen. Fehlt die eine Falle mit dem Stamm, zeigt der Tipp in dieser Runde doch allein auf die Lösung.
  - Heute greift die Ausnahme nirgends; gemessen: kein Tipp-Stamm steht in einer richtigen Antwort. Vorschlag: die Ausnahme streichen oder den Stamm in mindestens (Listenlänge − gezogene Fallen + 1) Fallen verlangen.
- **K4: Der Giraffen-Hinweis im Tierdetektiv weicht von der Karte ab.**
  - `/home/user/wunderkompass/app/animal-detective-clues.json:26-27` sagt noch „zwischen dornigen Zweigen“, Karte und Forscherfrage sagen jetzt „spitzen Dornen“.
  - Fachlich nicht falsch und kein Risiko für den Pass: Gespeichert wird beim Detektiv der Titel, nicht der Hinweis. Die Anleitung der `kinder-redaktion` verlangt aber, diese Datei bei geänderten Kartenabsätzen mitzulesen. Dasselbe Wort steht im alten Fixture `tests/fixtures/retained-animal-game-before-expansion.json`; das soll so bleiben.
- **K5: Eine Aussage zum Mischfresser-Tipp stimmt nicht ganz.**
  - `/home/user/wunderkompass/CHANGELOG.md:11` sagt, der Mischfresser-Tipp sei „noch nirgends zu sehen“.
  - Gespeicherte Profi-Runden aus der Zeit vor R7 (vor dem 30.11.) können Waschbär, Rotfuchs und andere Mischfresser enthalten. Dort erscheint er schon.
  - Für neue Runden stimmt der Satz.

### 3. Geprüft und in Ordnung

**Unit-Satz, Typen, Lint:** In einer eigenen Kopie von `101bbcd` (Scratchpad, also nicht auf gemischtem Stand) lief der ganze Unit-Satz: 621/621 grün. `tsc --noEmit` und `eslint . --max-warnings 0` sind grün, `git diff --check` ist sauber.

**Browser-Suiten:** In der Kopie gebaut, dann Chromium-Suiten `habitat-answer-semantics` (mit dem neuen Futter-Fall), `animal-game-saves` und `pass-spielstaende`: alle bestanden.
- Die vorhandenen Läufe in `.qa-output/browser/zeiten-verlauf.jsonl` belegen den Kopf nicht: Sie haben `93ffb19+geändert` und `commitAmEnde`.
- `pnpm run check` auf dem Kopf steht noch aus.

**Probe mit alten gespeicherten Runden** (`/tmp/claude-0/-home-user-wunderkompass/29c901d1-367d-57e5-bb1b-831023e5629d/scratchpad/probe/runden-probe.mjs`):
- Was sie tut: Sie lädt Runden aus dem alten Stand so, wie `Rounds()` es tut (`rundenAntworten` als Ersatz, dann `restoreWorldGameOrders`, dann `validWorldGameOrder`, `worldGameAnswerCorrect`, `worldGameWrongFeedback`).
- Umfang: alle 48 Tiere × beide Stufen × alle Fallen-Kombinationen der alten Listen × jede mögliche gespeicherte Wahl, zusammen 1932 Fälle.
- Ergebnis: **0 Fehler.**
  - Immer stehen 3 bzw. 4 Antworten ohne Doppel da, die heutige richtige ist dabei.
  - Jede alte richtige Antwort bleibt richtig: 27 Fälle mit „Deine frühere Antwort … passt fachlich“.
  - Entfernte Fallen führen zum Hinweis „gehört nicht mehr …“ (359 Fälle).
  - Jede falsche Wahl nennt ein anderes Tier.
- Einzelfälle:
  - Giraffe auf Profi mit `['Pflanzen',…,'Algen und Zooplankton']`: ersetzt, „Pflanzen“ bleibt richtig, der Pflanzen-Tipp erscheint.
  - Biber „Pflanzen und Rinde“ und Blauwal „Krill“: bleiben richtig.
  - Schnabeltier in einer alten Profi-Runde: läuft weiter, weil seine Profi-Liste mit 4 Einträgen bleibt. Die gespeicherte Wahl „Krill“ zeigt den Hinweis „gehört nicht mehr …“.
  - Löwe mit gespeicherter Wahl „Pflanzen“: zeigt den Hinweis „gehört nicht mehr …“.

**Mutationsproben** in der Kopie: Alle acht absichtlichen Fehler machten die Tests rot.
- Alias der Giraffe entfernt
- „Pflanzen“ im Tipp
- Profi-Weiche des Tipps abgeschaltet
- Biber mit Profi-Falle „Bambus“
- Papageitaucher mit „Fast nur Krill“ (G9 rot, Mindestzahl rot)
- Eisvogel mit nur drei Profi-Fallen
- „Pflanzen“ als Falle bei der Giraffe (der Test „keine Falle zählt als richtig“ wird rot)
- Giraffe und Koala zurück auf „Profi vorerst nicht“ (E7 und E10 rot)

**Weitere Punkte:**
- **Rückmeldung bei falscher Antwort:** Jeder Fallentext in allen 96 Listen ist der Futtertext eines anderen Tiers, die Rückmeldung findet also immer ein Tier („Fast nur Krill“ → Blauwal, „Akazienblätter“ → Giraffe, „Pflanzen“ → Elefant). Im Tierdetektiv steht jetzt „Futter: Akazienblätter“; das passt.
- **Aliase:** In `compatibleLegacy.food` je Spiel getrennt und nur beim eigenen Tier. Keiner der drei Alias-Texte steht als Falle beim eigenen Tier.
- **Zähler:** Liste `welt-spiel-antworten.json` von 57 auf 60 erweitert, geprüfte alte Antworten mindestens 19.
- **Forscherfrage:** `app/animal-inquiries.json` speichert Belege nach Index und Antworten als Text; die Antworttexte sind unverändert, im Pass geht nichts verloren.
- **Tipp-Logik:** `worldGameHint` bekommt die gespielte Stufe der Runde. Alte Runden ohne Stufe zeigen den Entdecker-Tipp, Experte zeigt den Profi-Tipp.
- **Kommentare und Typen:** Die Kommentare neben `FUTTER_TIPP` passen zum Code. Der JSDoc-Typ von `FUTTER_TIPP` ist sauber.
- **IDs und Offline:** Keine ID umbenannt, `stable-ids.json` unverändert, keine neuen Dateien im Offline-Paket.
- **Daten:** Keine echten Pass-Daten. Die synthetischen Testpässe landen nur in `.qa-output`.

### 4. Nicht geprüft
- `pnpm run check` auf dem Kopf.
- Der Satz `full playground` (darin `world-game-learning-copy` mit dem neuen Löwen-Fall), `offline-cold`, `spiel-fokus`, `spiel-auswahl`.
- Firefox und WebKit.
- Die Commits `804d00d..ba583e7`: neuer Eintrag in „Was ist neu?“. Weil sich die App ändert, gehören `umbruch` und `kontrast` auf dem neuen Kopf dazu.
- Fachliche Richtigkeit der Gründe in der Paarliste und der Belege in „Nie als Falle“ (Aufgabe des `fakten-pruefer`).

### Ideen
1. **Profi-Tipp im Browser zeigen:** Keine Browser-Suite spielt „Wer frisst was?“ auf Profi; `world-game-learning-copy` prüft Tipps nur auf Entdecker. Eine Gruppe dort mit `stufe:'profi'` (Giraffe, Biber) prüfte Tipp, Rückmeldung „Wie kommt dieses Tier an sein Futter?“ und vier Antworten im echten Raum, mit 320 px und großer Schrift.
2. **Alte Futterstände als Fixture:** Meine Probe zeigt, dass sich der Altstand komplett durchrechnen lässt. Die Fallenlisten jedes Merge-Stands könnten als datiertes Fixture abgelegt werden (wie `welt-spiel-antworten.json`, die Liste wächst nur). Ein Unit-Test lädt dann alle alten Kombinationen. Das deckt in einem Test „alte Reihenfolge, alte Wahl, neue Daten“ für jedes künftige Futter- oder Lebensraum-Paket ab, statt jedes Mal einzelne Fälle zu schreiben.

### Für meine Anleitung
1. Punkt 1 (Welt-Spiele) um diesen Satz ergänzen: „Prüfe gespeicherte Runden gegen die Fallenlisten des Basis-Stands (`git show origin/test-live:app/world-game-tier-fallen.json`), alle Kombinationen, nicht nur die Fälle aus den Tests; dazu die gespeicherte *falsche* Wahl (Hinweis ‚gehört nicht mehr …‘ statt Absturz oder falscher Rückmeldung).“
2. Im Vorgehen ergänzen: Der Branch läuft während der Prüfung oft weiter, auch mit App-Änderungen. Die Kopie gleich zu Beginn mit `git archive <sha> | tar -x` anlegen, darin bauen (`node_modules/.bin/vite build`) und Browser-Suiten laufen lassen. So gilt das Ergebnis für genau eine SHA, und die Bausperre im Hauptordner bleibt unberührt.

## Entscheidung (Claude)

| Punkt | Entscheidung |
|---|---|
| V1 | CHANGELOG und PR-Text: 21 statt 17 Tiere, 55 Listen bei 35 Tieren (selbst nachgemessen gegen `origin/test-live`) |
| K1 | `habitat-answer-semantics`: alte Reihenfolgen für Löwe und Giraffe in `orders`, drei Antworten im Raum, genau ein Wiederholungs-Eintrag nach „Nächste Aufgabe“; Export bleibt beim Lebensraum-Fall (gleicher Code-Weg) |
| K2 | Unit-Fall G10 in `tests/world-game-runde.test.mjs` mit `restoreWorldGameOrders` und „Vor allem Robben“ |
| K3 | Tipp-Echo verlangt den Stamm in mindestens (Listenlänge − gezogene + 1) Fallen, mit Gegenprobe |
| K4 | Detektiv-Hinweis „zwischen spitzen Dornen“; Fixture bleibt alt |
| K5 | CHANGELOG und PR-Text: Mischfresser-Tipp nur in gespeicherten Profi-Runden von vor dem 30.11. |
| Idee 1 (Profi-Tipp im Browser) | BACKLOG |
| Idee 2 (alte Futterstände als Fixture) | BACKLOG |
| Für die Anleitung 1 und 2 | in `.claude/agents/code-pruefer.md` übernommen |
