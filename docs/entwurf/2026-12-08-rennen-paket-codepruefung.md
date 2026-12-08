# Code-Prüfung Rennen-Paket

08.12.2026, Helfer `code-pruefer` (opus/high), geprüft auf `rennen-lokal` 905a85a3 und 8b9728e1 gegen 7c09854f, ohne Browser-Läufe. Wörtlich übernommen; was daraus wurde, steht am Ende.

## Ergebnis

**Nicht bereit:** `bereichOeffnen` hält an drei Stellen an, die schon auf `#games` stehen. Damit werden `offline-cold` (Satz ci, alle Engines), `habitat-answer-semantics` (ci), `playground` (full) und `offline-resilience` (full) rot. Der Rest ist sauber gebaut; die Gegenproben sind 24 von 24 erkannt.

## Befunde

### Blockierend

**B1. `bereichOeffnen` bricht ab, wenn die Seite schon auf `#games` steht**

- Die Hilfe wirft sofort, wenn die Seite schon auf der Zieladresse steht und kein `danach` angegeben ist (`tests/browser/harness.mjs:197`). Der alte Klick auf „Spielen“ tat auf `#games` einfach nichts: `navigateHash` meldet dann nur das Ereignis (`app/hash-route.ts:27`). Alle 44 Aufrufe mit der Adresse davor verglichen; drei Stellen treffen den Fall:
  - **`tests/browser/world-game-offline-semantics.mjs:22`:** Jede Runde der Schleife endet mit „Alle Spiele“, dann steht die Seite auf `#games`. Spätestens bei 1440 px bleibt sie nach `importFile` sicher dort, denn ein Import ändert die Adresse nur auf einer Spiel-Adresse. Betroffen: `offline-cold`, `offline-resilience`.
  - **`tests/browser/world-game-learning-copy.mjs` (Schleife über 9 Kohorten):** Jede Kohorte endet mit „Alle Spiele“. Die nächste lädt einen Pass, während die Seite auf `#games` steht, und ruft dann `bereichOeffnen(p,'games')` auf. Ab Kohorte 2 sicher rot (Suite `playground`).
  - **`tests/browser/habitat-answer-semantics.mjs:15` (`open`) nach `importPass(p,blueFile)`:** Der Import im offenen Spiel führt über `spielAdresseVerlassen` auf `#games` (`app/earth-explorer.tsx:181` und `:91-94`). Danach wirft `open` sehr wahrscheinlich; es hängt nur am Takt des `history.back()`.
- Vorschlag: eine Option wie `bereichOeffnen(p,'games',{wennNoetig:true})`, die auf der Zieladresse nicht klickt, für die Hilfen `open` und diese Schleifen. Oder die Schleifen klicken die Kachel direkt.
- Dem laufenden Chromium-Lauf (gestartet 17:10:41 UTC, nach 905a85a3) fehlen drei betroffene Suiten: `portable-flows` (wegen `memoryRound`), `offline-resilience` und `journeys` (wegen `audit-ui:109`). Über die Importe gerechnet sind 20 Suiten betroffen, nicht 17. Alle 20 Namen hat `run.mjs --suite full --liste` angenommen.

### Vor dem Merge beheben

**V1. Die Lese-Sperrklinke zählt die Anlage eines Lesehelfers, nicht seine Aufrufe** (`tests/browser-pass-lesen.test.mjs:7-13`). Was übrig bleibt, sind fast nur Helfer wie `state`, `gespeichert`, `sitzung`, `pass`, `browserSpeicher`, `read`; sie zählen je einmal, werden aber viel öfter aufgerufen (`state(` 24-mal in `playground`, 17-mal in `backup`, 11-mal in `habitat-answer-semantics`). Ein neues `await state(p)` direkt nach einem Klick bleibt grün, genau die Fehlerart, die die Fehlerliste schon fünfmal zählt. Die Grenzen im Kopf nennen das nicht, und Regel 6 klingt nach mehr Schutz. Vorschlag: die Grenze ehrlich nennen; besser Aufrufe von Namen mitzählen, die aus einer gezählten Lesestelle angelegt werden (wie die Namensverfolgung in `browser-tasten`).

**V2. Frist von 5 s gleich nach dem Kachelklick** (`tests/browser/spiel-auswahl.mjs:509`, `wissenVertiefenNachLaden`): `passWarten` startet direkt nach dem Klick auf `classic:habitats`; die 5 s enthalten das Nachladen des Spiels im frischen Kontext, vorher galt die Standardfrist von 30 s. Vorschlag: zuerst auf die Oberfläche warten, dann `passWarten`. Die übrigen Stellen warten schon vorher auf die Oberfläche oder folgen einem Setter, der im selben Klick schreibt (`app/local-progress-store.ts:85-91`). Nicht gemessen: das Zurücksetzen in `backup` (`replace` asynchron mit IndexedDB); in Firefox und WebKit im Stresslauf beobachten.

**V3. Alter Wortlaut in den Unterlagen:** `docs/fehler-nicht-wiederholen.md:53` („Offen: übrige Suiten auf `passSchliessen`, dann ein Unit-Test“), `:56` („Lese-Sperrklinke geplant“); `BACKLOG.md:493`, `:498`, `:499` noch offen; der Kopf von `tests/browser-pass-lesen.test.mjs` sagt „dreimal“, die Fehlerliste „fünfmal“.

### Später / klein

**K1. Lücken der Sperren bei Formen mit Harness-Hilfen:** nicht erkannt `klickNachRuhe(bereich(p,'games'))`, `klickNachBild(bereich(…))`, `tasteAuf(bereich(…))`, `klickNachRuhe(page.getByRole('button',{name:'Entdeckerpass schließen'}))` und der Name in Backticks. Die Pass-Regel kennt `tasteAuf(`, die Leisten-Regel nicht. Heute kommt keine Form vor; `klickNachRuhe` ist aber Alltag (Regel 3): Fall und Regex ergänzen.

**K2. Kommentar und Meldung von `passWarten`** (`harness.mjs:406-413`): „Neu geladen“ führt nicht zu „Warten brach ab“, Playwright 1.65.1 wiederholt `waitForFunction` nach einem Seitenwechsel im neuen Dokument (in der Quelle gelesen, nicht gemessen). `__passWartenFehler` bleibt stehen, wenn eine spätere Abfrage ohne Fehler `false` liefert; `fehlerDerPruefung` kann dann ein alter Fehler sein. Vorschlag: bei jeder Abfrage ohne Fehler löschen. Das zurückgegebene Handle wird nicht freigegeben (winzig).

**K3. `research`, „Modell zurücksetzen“: nach Lesart des Codes kein Rennen** (nicht gemessen): Der Klick schreibt im selben Durchgang (`clearGame`, dann `onSave` je Notizfeld, `app/research-labs.tsx:47`). Ein Fehler, der das Forscherheft löscht, endet in der Zeitgrenze, also rot. Klarer wäre trotzdem, die Fassung vor dem Klick zu merken und `save.revision > vorher` zu verlangen.

**K4. `bereichOeffnen`, Kleinigkeiten:** Im Fehlerfall wartet `lage()` ohne eigene Frist, falls der Link fehlt (theoretisch). `danach` als Locator beweist nichts, wenn er schon vor dem Klick sichtbar ist (heute nicht so genutzt). Offen: ob `spiel-auswahl.mjs:313` („gleich nach dem Neuladen ohne Warten“) mit drei zusätzlichen Aufrufen in die Seite das Lade-Fenster noch trifft.

## Geprüft und in Ordnung

Bauen aus `toString()` (Pfeilfunktion mit Block, Zerlegung, `${}` in `meldung`), keine Variablen aus dem Test in Prüfungen und `zeige`; Bedeutung der umgestellten Stellen (Paare eher strenger); `wunder-home` in `discovery-central`; `polling: 50`; `passSchliessen` an allen 14 Stellen; Unit-Tests (alle grün außer einem Haken-Test, der nur im Nebenordner an `git --list-cmds` scheitert, im Hauptordner grün); Gegenproben 24 von 24; Pass, IDs, Links, Offline unberührt.

## Ideen

1. Gemessene Wartezeiten von `passWarten` und `bereichOeffnen` je Suite ins Log oder in `zeiten-verlauf.jsonl`, damit Fristen auf Messwerten stehen.
2. Gewolltes Einmal-Lesen als eigene Hilfe (`passJetzt(page, grund)`), die eigenen Helfer `state(p)` usw. ersetzen; dann zählt die Sperrklinke jeden Aufruf mit Grund.

## Für meine Anleitung

1. Prüfliste 5: Bekommt eine Testhilfe eine neue Vorbedingung, jede Aufrufstelle mit der Adresse davor durchgehen, auch die zweite Runde einer Schleife und Wege nach einem umleitenden Pass-Import.
2. Vorgehen 3: In einem `git worktree` scheitert der Haken-Test „Commits der Quelle im Wegwerf-Repository“; rote Haken-Tests aus Nebenordnern im Hauptordner gegenprüfen.

## Was daraus wurde

Claude, 08.12.2026. Der Chromium-Lauf nach 905a85a3 bestätigte B1: `habitat-answer-semantics` rot („Die Seite steht schon auf #games“), `playground` über dieselbe Hilfe ebenso.

| Befund | Entscheidung |
|---|---|
| B1 | Behoben: Option `wennNoetig` (klickt auf der Zieladresse nicht und kehrt zurück) an den drei Stellen; Kommentar nennt die Fälle. Die übrigen 41 Aufrufe nachgesehen: `animal-game-saves` (`open` nach dem Neuladen auf einer Spiel-Adresse), `memoryRound` (vorher `book` oder Welt-/Karten-Adresse) und die Pass-Importe in `habitat-answer-semantics` nach `goto(base)` sind nicht betroffen. |
| V1 | Behoben: Die Sperrklinke zählt jetzt jeden Aufruf `name(` und jede Übergabe `evaluate(name` einer eigenen Lesehilfe bis zur nächsten Anlage desselben Namens. Liste neu: 445 Stellen in 64 Dateien. Grenze im Kopf: Hilfen über mehrere Zeilen, exportierte Hilfen und `.then(state)` zählen nur mit ihrer Lesestelle. 3 neue Gegenproben, 6 neue Regelfälle. |
| V2 | Behoben: `spiel-auswahl` wartet nach dem Kachelklick zuerst auf die erste Antwort, dann `passWarten`. `backup` (Zurücksetzen) beobachten im Stresslauf Firefox und WebKit. |
| V3 | Behoben: Fehlerliste (drei Zeilen), Kopf der Sperrklinke („fünfmal“), BACKLOG (drei Punkte erledigt). |
| K1 | Behoben: Leisten- und Pass-Sperre kennen `klickNachRuhe(`, `klickNachBild(`, `tasteAuf(` mit `bereich(…)` oder einem Namen, die Pass-Sperre auch Backticks. 7 Regelfälle, 3 Gegenproben. |
| K2 | Behoben: Fehler der Prüfung wird bei jeder Abfrage ohne Fehler gelöscht; Handle wird freigegeben; Kommentar sagt, dass Playwright nach einem Neuladen weiterfragt. |
| K3 | Ins BACKLOG („Rest aus dem Rennen-Paket“). |
| K4 | Behoben: `lage()` mit Frist 1 s; ein `danach`-Locator, der schon vor dem Klick sichtbar ist, hält an. `spiel-auswahl:313` lief im Chromium-Lauf grün. |
| Idee 1 | Ins BACKLOG (Ideen-Sammlung, „Gegen späte Funde“). |
| Idee 2 | Nicht jetzt: Seit V1 zählt die Sperrklinke die Aufrufe eigener Hilfen schon; eine Hilfe `passJetzt` brächte vor allem Umbau ohne neuen Schutz. |
| Für meine Anleitung 1, 2 | In `.claude/agents/code-pruefer.md` übernommen: „neue Vorbedingung“ (Prüfliste 5) und „im Hauptordner gegen“ (Vorgehen 3). |
