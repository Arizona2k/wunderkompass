# Fleisch-Paket 1: Codeprüfung des Einbaus (code-pruefer, 30.11.2026)

Bericht des `code-pruefer` (opus / high) zum Diff `origin/test-live...f8db84d`, eingegangen gegen 19:02 Uhr, im Wortlaut.

## Codeprüfung: Einbau Fleisch-Paket 1 (Diff `origin/test-live...f8db84d`)

**Ergebnis:** Der Einbau ist bereit. Ich habe nichts Blockierendes gefunden, nur vier kleine Punkte. Sie betreffen Kommentare, Unterlagen und eine fehlende „Was ist neu?“-Zeile. Den Pass berührt keiner davon.

### Befunde

Alle nicht blockierend, alle klein:

1. **`/home/user/wunderkompass/app/world-game-habitats.mjs:30-35`: Herkunft der neuen Alias-Einträge fehlt.**
   - Der Kommentar in Zeile 15 nennt nur „Tier-Fallen Entwurf 2“.
   - Vorschlag: eine Zeile wie „Fleisch-Paket 1 (30.11.2026): ‚Fleisch‘ bleibt bei den fünf Raubtieren richtig“. Dann wird der Block später nicht für veraltet gehalten und gelöscht.

2. **Veraltete Sätze zu „Fleisch“ in Unterlagen und Helfer-Anleitungen.** Kein Test und kein Code-Kommentar setzt „Fleisch“ noch als Profi-Ausnahme voraus (zu Punkt 3). Diese Texte stimmen aber nicht mehr:
   - `/home/user/wunderkompass/.claude/agents/karten-autor.md:51` nennt „Fleisch“ als allgemeine Falle, die bei Tieren der anderen Futterart taugt. Nach Weg A (Test `tests/world-game-runde.test.mjs:197`) muss jede Falle wörtlich der `diet` eines anderen Tiers sein. Kein Tier hat noch „Fleisch“, also kann „Fleisch“ nie mehr Falle sein. Vorschlag: Beispiel streichen oder durch „Pflanzen“ ersetzen.
   - `/home/user/wunderkompass/BACKLOG.md:174` sagt noch: „Eine nur wachsende Liste … gibt es für Spielantworten nicht.“ Für richtige Antworten gibt es sie seit dem Tier-PR (`tests/fixtures/welt-spiel-antworten.json`). Nur für gestrichene Fallen gibt es sie weiterhin nicht.
   - `/home/user/wunderkompass/STATUS.md:26,39-41,56-58` und `/home/user/wunderkompass/BACKLOG.md:274` sprechen vom Fleisch-Paket als kommendem Schritt. Das gehört zum Nachführen.

3. **`/home/user/wunderkompass/content/author-world-content.py:12-28`: das alte Erzeugungs-Skript enthält noch fünfmal „Fleisch“.** Ein Lauf würde die neuen Antworten überschreiben. Es ist schon als veraltet im BACKLOG (Zeile 229). Vorschlag: dort ergänzen, dass jetzt auch die Raubtier-Antworten betroffen sind, oder das Skript gleich löschen (Kein Bestandsschutz).

4. **„Was ist neu?“ fehlt im Stand f8db84d.**
   - `app/kern/neuigkeiten.ts` ist unverändert.
   - Der Entwurf `/home/user/wunderkompass/docs/entwurf/2026-11-30-fleisch-paket-neuigkeit.md` liegt ungetrackt im Arbeitsordner.
   - Die Änderung ist für Kinder sichtbar (neue Antworten und Auflösungen), also braucht sie einen Eintrag vor dem PR, falls er nicht schon geplant ist.

### Geprüft und in Ordnung

**Zu 1: Pass und gespeicherte Antworten.** Alle Wege laufen über `worldGameAnswerCorrect(id, current, answer)`:
- Antwort prüfen, Stufen-Vorschlag und Wiederholungs-Eintrag: `app/world-games.tsx:62/64`.
- Gespeicherte `roundAnswer` „Fleisch“ beim Löwen:
  - Die alte Reihenfolge `["Fleisch", …]` ist ungültig, weil „Zebras und Gnus“ fehlt (`validWorldGameOrder`, `app/world-game-bank.ts:23-35`).
  - `restoreWorldGameOrders` ersetzt sie durch die neue Ziehung aus `rundenAntworten`.
  - Die Antwort zählt als `right` und `legacyCorrect`. Das Kind sieht den sanften Hinweis „frühere Antwort passt fachlich“, die neue richtige Antwort ist markiert, und „Nächste Aufgabe“ schreibt die Wiederholung als richtig.
- Gespeichert wird in der Wiederholung nur richtig/falsch unter `world-game:food:<id>`, nie der Antworttext. Die Schlüssel sind unverändert. `games`, `geschafft` und der Stempel sind nicht betroffen.
- **Alias nur im Futter-Spiel:** `compatibleLegacy` ist je Spiel getrennt. Unter `habitats` gibt es keinen Eintrag zu den fünf Tieren, unter `animal-detective` gar keinen. „Kreuz und quer“ nutzt die Spielbank nicht. „Fleisch“ zählt auch nur beim eigenen Tier, beim Elefanten also nicht.
- Kein Tier hat „Fleisch“ als Falle. Der Test `world-game-runde.test.mjs:241` stellt sicher, dass keine Falle als richtig gewertet wird.

**Zu 2: Antwortliste.** Food hat jetzt 57 Antworten bei 48 Tieren, vorher 52. Alle fünf Einträge „Fleisch“ bleiben, je eine neue Antwort kommt dazu. Die übrigen Spiele sind unverändert. Die Mindestzahl ist auf 57 gesetzt.

**Zu 3: Ratemuster.** Die Ausnahme `'welt:food:profi'` ist samt Kommentar gestrichen. Der Test ist grün, „Fleisch“ ist also kein Muster mehr. Im Code ist keine weitere Stelle betroffen, offen sind nur die Unterlagen aus Befund 2.

**Zu 4: Fallen.** Eigenes Skript über alle 48 Tiere:
- Jede Falle ist wörtlich ein `diet` eines anderen Tiers.
- Keine Falle gleicht der eigenen richtigen Antwort, keine steht doppelt.
- Mindestlängen sind eingehalten: Entdecker mindestens 3 (Elefant genau 3), Profi mindestens 4.
- Teilwort-Überschneidungen gibt es nur bei schon bestehenden Einträgen (Seeadler, Feuersalamander, Wort „Tiere“).
- „Profi vorerst nicht“: Die Spinne ist neu dabei, laut Entscheidung Nr. 20 in `docs/entwurf/2026-11-30-fleisch-paket-pruefung-1.md`. Ihre Profi-Liste bleibt für gespeicherte Runden. Auf Profi bleiben 17 Tiere bei 8 je Runde.
- Der Einbau stimmt Feld für Feld mit `entwurf.json` überein (`anwenden.cjs` gelesen). Die Änderungen beim Papageitaucher (`zuhause`) und beim Chamäleon (`futter`) stehen im Entwurf und in der Nachprüfung.

**Zu 5: Texte und Exporte.**
- Die Auflösungen passen zu den neuen Antworten und zur Kartenzeile „Was frisst es?“ von Löwe, Gepard, Tiger, Eisbär und Jaguar.
- Der Tipp `food` ist allgemein und nennt keine Lösung.
- Jaguar: `food_de` in `content/research/animals.json` ist gleich der Kartenzeile. Die App liest diese Datei nicht, nur das alte Python-Skript.
- „Tapir“ kommt nirgends mehr vor. `diet` erscheint auf keiner Karte, nur in den Spielen und in der Tierdetektiv-Rückmeldung („Futter: Zebras und Gnus“, das passt).
- `exports/content/world-topics.json` ist byte-gleich mit `app/world-catalog.json`. Die Prüfsumme und die Größe in `index.json` habe ich nachgerechnet, sie stimmen.

**Sonst:** Keine ID, kein Link und keine neue Datei fürs Offline-Paket betroffen.

**Gelaufen auf f8db84d:**
- `pnpm test`: 581 von 581 grün, 15,6 s.
- `pnpm run typecheck` und `pnpm run lint`: grün.

### Zu 6: Browser-Suiten

Schon in `check` (Satz ci):
- `habitat-answer-semantics`: deckt den allgemeinen Weg für alte richtige Antworten ganz durch, mit Import, Neuladen, Export und erneutem Import. Der Weg in `world-games.tsx` ist für alle Spiele derselbe. Das Futter-Spiel selbst prüft dort aber kein Test.
- `animal-game-saves`, `pass-spielstaende`, `spiel-fokus`, `spiel-auswahl`.
- `offline-cold` mit `world-game-offline-semantics` (Futter nur mit dem Monarchfalter).

**Zusätzlich nötig:** `node tests/browser/run.mjs --suite full playground`. Darin läuft `world-game-learning-copy` mit einer echten Futter-Runde: Tipp öffnen und vorlesen (der Tipp-Text ist geändert), falsche Rückmeldung, Auflösung, 320 und 1440 px. Diese Suite steht nur im Satz full (nur Chromium), also weder in `check` noch in `core offline-cold-full`.

**Optional:** `--suite full animals` für die Jaguar-Karte bei 320 px, weil die Zeile „Was frisst es?“ jetzt zwei Sätze lang ist.

### Nicht geprüft

- Browser-Suiten habe ich nicht selbst laufen lassen. Du startest `check` und `core offline-cold-full`.
- Die Fachrichtigkeit der Auflösungen nur als Stichprobe, das ist Sache des `fakten-pruefer`. Zwei Beispiele:
  - „etwa 20 Sekunden“ beim Gepard.
  - Tiger-Falle „Vor allem kleine Antilopen“: Bengaltiger jagen gelegentlich Nilgau. „Vor allem“ hält die Falle aber falsch.
- Die Darstellung bei 320 px nicht angesehen.

### Ideen

1. **Ein Test für alle alten Antworten über den Wiederherstellungsweg.**
   - Anlass: `tests/world-game-habitat-semantics.test.mjs:40` prüft die alte Reihenfolge plus alte Antwort nur beim Walross.
   - Vorschlag: Für jeden Eintrag in `tests/fixtures/welt-spiel-antworten.json`, der heute nur über einen Alias richtig ist, eine alte Sitzung bauen (`items: [id]`, `roundAnswer: alt`, `orders: {id: [alt, …alte Fallen]}`). Dann prüfen: `restoreWorldGameOrders` liefert eine gültige Reihenfolge mit der heutigen richtigen Antwort, und `worldGameAnswerCorrect` ist wahr.
   - Das fängt die ganze Fehlerart „Alias da, aber die Runde zeigt die neue richtige Antwort nicht“ für alle künftigen Pakete ab (Paket 2, Lebensraum-Paket), ohne Browser.

2. **Ratemuster auch für „nie richtig“.**
   - Anlass: Auf Profi gibt es Fallen, die dort nie richtig sind, weil ihr eigenes Tier auf „Profi vorerst nicht“ steht. Gemessen auf f8db84d:
     - „Insekten“ beim Löwen (neu in diesem Diff), Blauwal und Walhai.
     - „Als erwachsenes Tier vor allem Pflanzen“ bei vier Tieren.
     - „Pflanzen und Rinde“ bei zwei Tieren und weitere.
   - Der Ratemuster-Test sucht nur Antworten, die in über 80 % der Fälle richtig sind. Ein Kind kann aber genauso lernen, welche Antworten auf Profi immer falsch sind.
   - Vorschlag: eine Kennzahl oder Grenze im Test, wenigstens als Ausgabe, damit Paket 2 sie gezielt senkt.

### Für meine Anleitung

1. **Liste der Browser-Suiten, die Welt-Spiele decken.**
   - Satz ci: `habitat-answer-semantics` (allgemeiner Weg für alte Antworten), `animal-game-saves`, `pass-spielstaende`, `spiel-fokus`, `spiel-auswahl`, `offline-cold`.
   - Nur im Satz full: `playground` (darin `world-game-learning-copy` mit Tipp und Rückmeldung je Spiel) und `offline-resilience`.
   - Das Zusammensuchen kostete die meiste Zeit dieser Prüfung.

2. **Hinweis, welche Daten die App gar nicht liest.** `content/research/animals.json` liest nur das alte Python-Skript `content/author-world-content.py`, nicht die App. Abweichungen dort sind nur Stimmigkeit, kein Fehler für Kinder.
