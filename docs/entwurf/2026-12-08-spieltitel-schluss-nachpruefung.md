# Nachprüfung später Fund PR #144 (Delta `b422daf..1331077f`), Stufe high

Bericht des `schluss-pruefer` vom 08.12.2026, gesichert von Claude. Geprüfter Kopf: `1331077f` (am Anfang und am Ende gleich, kein neuer Commit). Eigene Proben 09:15 bis 09:22 UTC, zum Teil neben Claudes WebKit- und Chromium-Läufen; alles nur im Scratchpad.

## 1. Ergebnis

**Bereit mit kleinen Punkten, aber nicht auf diesem Kopf:** Die Hilfe ist auf den umgestellten Wegen richtig. Vor dem Merge fehlen noch ein wackelnder neuer Unit-Test, der zweite späte Fund und ein paar Sätze.

## 2. Befunde

### Blockiert den Merge

Keine im Delta.

### Vor dem Merge beheben

**V1. Der neue Unit-Test wackelt unter Last.** `tests/pass-umschreiben.test.mjs:85-92`
- Sechs Läufe gleichzeitig: 2 von 30 und 1 von 48 rot. Die eine gelesene Meldung war `Vorprobe … B, ein Bild später`, `actual: true, expected: false`.
- Ursache: Der Effekt kommt über drei Takte (Zeile 86), der Test wartet danach fest 10 ms (Zeile 92). Stockt der Rechner, läuft die Pause vor dem Effekt ab, und die Vorprobe verliert die Änderung nicht.
- Der Test läuft in `pnpm test`, also im Pflicht-Check und im Push-Wächter. Die Fehlerliste verlangt für Takt-Tests, dass sie Stockung überstehen.
- Vorschlag, in einer Kopie geprobt: Der Effekt meldet sich über ein Versprechen fertig, und `fall` wartet nach `await geschrieben` (Zeile 90) darauf. Damit 0 von 84 rot unter gleicher Last. Die vier wiederholten Gegenproben (Warten, zweiter Durchgang, Fassungsvergleich, Fassung + 1) bleiben rot.

**V2. Ein zweiter später Fund fehlt in der Liste und im PR-Text.**
- Engine-Schnellprüfung (webkit) auf `a74c82b` war rot: `habitat-answer-semantics`, Job 147321391020, `habitat-answer-semantics.mjs:44:36`. Nach dem Neuladen im Spiel bei 1440 px blieb die Kachel 20 s unsichtbar.
- Auf `1331077f` sind Pflicht-Check und beide Engine-Schnellprüfungen grün.
- Claude arbeitet daran: In der Arbeitskopie liegen ungesichert ein neues `ready` in `tests/browser/harness.mjs` und `readyWartetAufSpielraum` in `tests/browser/spiel-auswahl.mjs`. Das wurde nicht geprüft.
- Vor dem Merge nötig: PR-Text und CHANGELOG nennen den roten Lauf, Messwerte „späte Funde: 2“; `technik-pruefer` zu diesem Fund; Eintrag in der Fehlerliste (noch 27 Bytes Platz, Zeile 60 steht bei 996 von 1000); ganze Prüfkette und drei Engines neu, weil `ready` 197 Aufrufe hat; eine eigene Nachprüfung dieses Deltas.

**V3. Zweimal `passUmschreiben` ohne Neuladen dazwischen scheitert immer.** `tests/browser/harness.mjs:233-243` (Kommentar), `:266` (Meldung)
- Probe an der echten Seite in Chromium, Firefox und WebKit: Der zweite Aufruf endet nach 10 s mit „Der Pass ruht nach 10 s nicht (Journal: Fassung 4, Datenbank: Fassung 3)“.
- Grund: Die ruhende Seite erfährt vom Schreiben im selben Tab nichts. Die Datenbank bleibt eine Fassung zurück, bis die Seite selbst schreibt oder neu lädt.
- Die fünf umgestellten Stellen laden alle gleich neu und sind nicht betroffen.
- Weil die Sperrklinke künftig jeden auf diese Hilfe zwingt, gehört die Grenze in den Kopfkommentar, die Meldung und den Satz in `CLAUDE.md` („danach neu laden“). Ein Fall im Unit-Test wäre gut.

**V4. Sätze gegen Diff und Protokoll.**
- PR-Text Zeile 17: „alle vier Stellen“. Es sind fünf; `retained-answer-wording.mjs` hatte zwei (auf `b422daf` Zeilen 65 und 66).
- PR-Text Zeile 17 und CHANGELOG nennen `retained-answer-wording` wie eine Suite. Die geänderte Funktion läuft in `offline-cold` und `offline-cold-full`; die Suite dieses Namens ist unverändert.
- PR-Text Zeile 54: „drei Befunde für vor dem Merge“. Der Bericht führt zwei unter „Vor dem Merge“ und einen unter „Später“.
- PR-Text Zeile 16 und CHANGELOG: „sieben Fälle, jeder … rot, wenn der Hilfe ein Teil fehlt“. Gemessen wird je fehlendem Teil mindestens ein Fall rot, nicht jeder.
- `docs/entwurf/2026-12-08-spieltitel-technik-spaeter-fund.md:56`: „CHANGELOG sagt jetzt ‚in Chromium‘“. Der Satz über `home` und `offline-cold-full` steht auf dem Kopf gar nicht mehr im CHANGELOG.
- `BACKLOG.md:540`: „39 978 Bytes, 22 unter dem Deckel“ galt für `a74c82b`. Auf dem Kopf sind es 39 973 und 27.
- Stände für die Platzhalter im PR-Text: Lokal in drei Engines liefen `offline-cold` und `spiel-auswahl` auf `a74c82b` plus Arbeitskopie; `home` und `offline-cold-full` starteten auf `a74c82b` plus Arbeitskopie mit `commitAmEnde` `1331077f`; auf dem Kopf selbst: CI auf GitHub und der gebremste WebKit-Lauf. Eine lokale Prüfkette auf `1331077f` steht nicht im Protokoll; `beleg.mjs` belegt den Kopf über den Pflicht-Check. Der gebremste Lauf auf `b422daf` (24 von 24) hat `commitAmEnde` „+geändert“.

### Später (BACKLOG oder klein gleich mit)

- **S1. Die Frist von 10 s greift nicht, wenn das Lesen der Datenbank nie antwortet.** `dbFassung` hat keine eigene Frist; mit einem `indexedDB.open`, das nie antwortet, hängt die Hilfe in allen drei Engines über 14 s. Künstlicher Fall; die App schützt sich mit 2,5 s. Abhilfe wäre ein Wettlauf mit der Restzeit (nicht geprobt).
- **S2. Ohne beschreibbare Datenbank ist die Hilfe unbrauchbar** (endet nach 10 s mit „Datenbank: Fassung fehlt“, drei Engines). Gehört als Grenze in den Kommentar.
- **S3. „Zweimal dasselbe Journal“ schützt kein Fall.** Ohne den Vergleich `roh === letzte` bleiben alle sieben Fälle grün; er wirkt nur ohne IndexedDB. Entweder ein Fall ohne Datenbank, oder CHANGELOG und PR-Text nennen nur den Fassungsvergleich.
- **S4. Grenze „Effekt zwei Bilder später“ ist weiter als der Kommentar sagt.** Gleich nach einem Hash-Wechsel auf eine Karte war die Hilfe nach 7 bis 26 ms fertig, vor der nachgeladenen Ansicht. Die heutigen Stellen warten vorher auf die Ansicht; der Kommentar sollte das verlangen.
- **S5. Lücken der Sperrklinke, alles Tricks.** Durchgelassen: Einzeiler mit `evaluateAll(` oder `$eval(` nach `addInitScript(`, `localStorage[k]=`, ein Alias, `removeItem` und `clear`, `if (!localStorage.getItem('x'))` vor fremdem Schlüssel. Fehlalarm: ein Kommentar mit `localStorage.setItem(` und ein mehrzeiliges Init-Skript ohne Bedingung. Heute kommt nichts davon vor.

## 3. Fragen

- Ist der Ruck der Kopfleiste bei 1440 px auch für Kinder mit Maus ein verlorener Klick? Dann gehört er zu „Rollwege im Spiel aufräumen“.
- Erklärt er auch den BACKLOG-Punkt „Spielen gleich nach dem Neuladen“ (gleiches Bild in Firefox)? Dann den Punkt und die Zeile „Wieder offen“ in der Fehlerliste nachziehen.
- Verträgt sich das neue `ready` mit `bilderBisZumSpielraum`? Nicht geprüft.

## 4. Geprüft und in Ordnung

- Speicherlogik (`flush`, `receive`, `start`, `mergeDatabaseSave`) gegen die Hilfe gelesen: Bei gleicher Fassung in Journal und Datenbank hat die Seite nichts Ungespeichertes; Fassung + 1 kommt dann auch vor dem ersten `flush` durch.
- Gegenproben in einer Kopie: ohne Warten, ohne Bild, mit nur einem ruhigen Durchgang, ohne Fassungsvergleich, ohne Fassung + 1 wird je mindestens ein Fall rot; ohne `updatedAt` bleibt alles grün, wie im Testkopf vermerkt.
- Echte Seite, drei Engines: Gleich nach dem Laden und nach dem Neuladen wartet die Hilfe auf das erste Speichern der Seite (2 bis 11 Durchgänge); alle Marken stehen am Ende in Journal und Datenbank, ohne Seitenfehler.
- `onupgradeneeded` mit `abort()` legt in keiner Engine eine Datenbank an; keine offene Verbindung bleibt zurück; ohne Pass klare Meldung nach 10 s; `homepageOverview` nutzt `homeTime` nicht.
- Sperrklinke: alle 47 `localStorage.setItem(` in `tests/browser` zugeordnet, kein Fehlalarm, die fünf alten Stellen werden rot, Alltagsformen werden angehalten.
- Suiten: `offline-cold` und `spiel-auswahl` auf dem Kopf in drei Engines grün (CI); `home` und `offline-cold-full` laufen nur in Chromium (`chromiumOnly`). Keine Modellnamen im PR-Text; Fehlerliste unter dem Deckel.

## 5. Nicht geprüft

Die ungesicherte Arbeitskopie (`ready`, `readyWartetAufSpielraum`) und die Ursache des zweiten Funds; Umschreiben mit anderer Epoche; eigene Läufe von `home` und `offline-cold-full`; eine lokale Prüfkette auf dem Kopf.

## Ideen

1. **Rote Läufe je Commit von selbst sehen.** Ein kleines Skript (oder ein Schritt in `/pruefen`) listet für jeden Commit des Branch die roten Check-Läufe, nicht nur für den Kopf. Anlass: Der rote WebKit-Lauf auf `a74c82b` stand in keiner Liste.
2. **Neue Takt-Tests unter Last wiederholen.** Ein Befehl, der eine Testdatei 30-mal mit sechs gleichzeitig fährt und die roten zählt, als Schritt in `/pruefen` für jede neue Datei mit `setTimeout` oder Bild-Takt. Anlass: V1 zeigte sich in zwei Minuten.

## Für meine Anleitung

1. Vorgehen Schritt 1: Check-Läufe für jeden Commit des geprüften Deltas abfragen (`git rev-list <basis>..HEAD`), nicht nur für den Kopf. Ein roter Lauf auf einem Zwischenstand ist ein später Fund.
2. Prüfliste 4 und 5: Neue Unit-Tests mit Takten 30-mal unter Last wiederholen. Jede neue Testhilfe zweimal hintereinander ohne Seitenwechsel an der echten Seite aufrufen.

## Was daraus wurde

- V1: übernommen (Versprechen statt fester Pause), Lastprobe wiederholt.
- V2: behoben im selben PR (neues `ready`, Sperrklinke `readyWartetAufSpielraum`, Unterlagen, Bericht des `technik-pruefer` in `docs/entwurf/2026-12-08-spieltitel-technik-spaeter-fund-2.md`, Nachprüfung).
- V3: Grenze in Kopfkommentar, Meldung und `CLAUDE.md`.
- V4: Sätze berichtigt.
- S2 und S4: als Grenzen in den Kopfkommentar. S3: CHANGELOG und PR-Text nennen nur den Fassungsvergleich. S1 und S5: BACKLOG.
- Fragen: siehe CHANGELOG und BACKLOG dieses PR.
- Idee 1: übernommen in `.claude/skills/pruefen/SKILL.md`: „Rote Läufe auf GitHub für jeden Commit des Branch“, und in `.claude/skills/nach-merge/SKILL.md`: „Rote Läufe für jeden Commit des PR listen“.
- Idee 2: übernommen in `.claude/skills/pruefen/SKILL.md`: „30-mal unter Last“.
- Für meine Anleitung 1: übernommen in `.claude/agents/schluss-pruefer.md` („jeden Commit des geprüften Deltas“).
- Für meine Anleitung 2: übernommen in `.claude/agents/schluss-pruefer.md` („30-mal unter Last“, „zweimal hintereinander ohne Seitenwechsel“).
