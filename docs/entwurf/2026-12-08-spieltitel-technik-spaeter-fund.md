# Technik-Prüfung zum späten Fund in PR #144 (08.12.2026)

Bericht des `technik-pruefer` zum späten Fund im Pflicht-Check von PR #144 („Spieltitel bleibt nach dem Neuladen im Bild“): WebKit-Kurzprüfung, Suite `offline-cold`, Schritt `offlineRetainedAnswerWording` (`tests/browser/retained-answer-wording.mjs`), auf `b422daf`. Geprüft auf `a74c82b` (erste Korrektur mit `passUmschreiben`), Gegenproben gegen `b422daf`. Nur lesen, Unit-Tests und eine Probe mit dem echten Speicher (`createProgressStore` mit einer Fake-IndexedDB, deren `oncomplete` sich anhalten lässt; Muster aus `tests/progress.test.mjs`), keine Browser-Läufe. Gekürzt auf Befunde und Begründung; was daraus wurde, steht unten.

## Ergebnis

Die genannte Ursache passt zum Code, und die erste Fassung von `passUmschreiben` (Fassung +1) schließt dieses Fenster. Es gibt aber zwei weitere Wege mit demselben Bild, gegen die sie nicht hilft. Die Sperrklinke wird rot, wenn man die alten Stellen zurücktauscht, lässt aber eine Schreibweise durch, die im Alltag vorkommt.

## Befunde

### Vor dem Merge beheben

**1. Zwei weitere Wege, auf denen +1 nicht reicht; die Ursache ist darum nur wahrscheinlich.** Laut Job-Log (Job 147305582876, `retained-answer-wording.mjs:66:1259`) war die Anzeige-Prüfung rot („feste Mischung“), nicht die Pass-Prüfung. Angezeigt wurde die Reihe aus dem ersten Umschreiben, der zweite Schreibvorgang des Tests war also vor dem Neuladen verloren. Probe mit dem echten Speicher:

| Fall | Ergebnis |
|---|---|
| A: alte Fassung, Schreiben im Datenbank-Fenster (zwischen dem ersten und dem zweiten `writeJournal` in `flush`, `app/local-progress-store.ts`) | geht verloren (die gemeldete Ursache) |
| A mit Fassung +1 | bleibt |
| B: Fassung +1, danach der Anfangs-Effekt von `useSavedGame` (`app/saved-games.tsx`) | geht verloren |
| C: Fassung +1, Datenbank eine Fassung weiter als das Journal, Schreiben im Datenbank-Fenster | geht verloren |

- **B:** Der Anfangs-Effekt schreibt `items` bzw. `topicAnswer` aus dem React-Zustand der Karte (`worldState` in `app/use-local-progress.ts`). `update()` übernimmt zwar zuerst das Journal des Tests, überschreibt das Feld dann aber mit dem alten Wert. Das ist das Spiegelbild von B1 (dort kam derselbe Effekt auf dem Runner erst, nachdem Playwright die Seite schon gesehen hatte).
- **C:** Das Journal liegt eine Fassung hinter der Datenbank, wenn ein Neuladen zwischen dem Abschluss der Datenbank-Transaktion und dem zweiten `writeJournal` kam. `start()` nimmt dann das Journal (gleiches `updatedAt`), `mergeDatabaseSave` zählt aber ab der Fassung der Datenbank weiter.

Vorschlag: die Hilfe asynchron machen, etwa 10 Zeilen: erst ein Bild und einen Takt warten (Effekte des letzten Bildes zuerst, verkleinert B), dann die Fassung in der Datenbank lesen (`indexedDB.open('earth-explorer')`, ohne eine leere Datenbank anzulegen) und `revision = max(Journal, Datenbank) + 1` schreiben. Annahme nach der Spezifikation, nicht geprobt: Die lesende Transaktion wartet, bis die schreibende der Seite fertig ist. Wer das nicht baut, schreibt die Grenze ehrlich in Kommentar, Fehlerliste und CHANGELOG.

**2. CHANGELOG „`home` und `offline-cold-full` (Satz `full`) ebenso“ ist zu weit.** Beide liefen nur in Chromium; „ebenso“ liest sich wie drei Engines.

### Später (klein, gern noch im PR)

**3. Lücke der Sperrklinke bei Einzeilern.** Gegenproben in einer Kopie: alle fünf alten Stellen aus `b422daf` zurück, mehrzeiliges `page.evaluate` mit Schlüssel aus einer Variablen, Altpass-Schlüssel, Unterordner, `window.localStorage.setItem` und Schlüssel in Backticks: alle rot. Grün (Lücke): `addInitScript(…)` und danach auf derselben Zeile `await p.evaluate(s=>localStorage.setItem('erde-entdecken:save:v3',…))`, im Einzeiler-Stil von `retained-answer-wording.mjs`, `journey-*.mjs` und `no-news.mjs` naheliegend. Gegenmittel: Der letzte Treffer von `addInitScript(`, `evaluate(`, `waitForFunction(` oder `evaluateHandle(` vor der Stelle muss `addInitScript` sein; dazu der Fall im Regel-Test.

**4. Andere Wege, den Pass zur Laufzeit zu ändern, haben kein gleiches Rennen.** IndexedDB wird in Tests nur gelesen (`tests/browser/pass-spielstaende.mjs`); `sessionStorage` trägt keinen Pass; der Import über `setInputFiles` läuft durch `replace()` mit neuer Epoche, das gewinnt immer; `storage-feedback.mjs` ersetzt `Storage.prototype.setItem` gewollt im Init-Skript. Einmal vor dem Laden schreiben (Muster `discovery-central.mjs`, Init-Skript mit Markierung) reicht wegen C allein nicht.

**5. Warum keine Prüfung vor GitHub es fand: Das Rennen ist selten.** In den letzten 100 Workflow-Läufen war `offline-cold` nur dieses eine Mal rot; auf demselben Stand waren die Engine-Schnellprüfung WebKit, die lokale Prüfkette und 24 von 24 gebremsten Suiten grün. Der Stresslauf bremst nur Bilder, nicht den 200-ms-Takt, nicht IndexedDB und nicht React. Ein schneller Weg wäre eine IndexedDB-Bremse in `tests/browser/stresslauf.mjs` (`QA_IDB_PAUSE_MS`, etwa 25 Zeilen: Handler über den Setter `IDBTransaction.prototype.oncomplete` mit `setTimeout` verzögern, die App setzt nur so). Ob sie es gefunden hätte, ist eine Hypothese: erst proben (`offline-cold` mit Bremse auf den Tests von `b422daf` rot, neuer Stand grün). Von einer Bremse für den `MessageChannel` von React rät er ab (Fehlalarme).

**6. Wo die Lehre steht.** Fehlerliste, Anleitungen von `code-pruefer` und `schluss-pruefer` und BACKLOG passen zueinander. Klein: Der Schreibfall steckt unter dem Titel „Pass **gelesen** …“; „Pass gelesen oder umgeschrieben, während die Seite speichert“ wäre auffindbarer. In `CLAUDE.md` nennt der Absatz „Seitenwechsel im Test“ alle Testhilfen außer `passUmschreiben`.

## Geprüft und in Ordnung

Fall A und die Wirkung von +1 im echten Speicher nachgestellt; `updatedAt` mit `max(jetzt, alt + 1)` hält auch bei der festen Uhr von `discovery-central`; alle umgestellten Stellen laden gleich danach neu; `SAVE_KEY`-Import in `harness.mjs` und die Ausnahme für die Hilfe passen; `offline-cold` und `spiel-auswahl` laut Laufverlauf grün in drei Engines; Job-Log gelesen. Nicht geprüft: Browser-Läufe (Auftrag); ob die lesende Transaktion im Browser wirklich wartet (Annahme nach der Spezifikation).

## Ideen

1. Ein Unit-Test, der die echte `passUmschreiben` gegen den echten Speicher fährt (Fake-`page.evaluate` führt die Funktion direkt aus, Fake-IndexedDB mit angehaltenem `oncomplete`, Fälle A und C): deterministisch, unter 1 s, rot, wenn +1 oder die Datenbank-Lesung wegfällt.
2. Pass-Fehlerbild: Bei einem roten Pass-Vergleich schreibt der Test Fassung und `updatedAt` von Journal und IndexedDB mit, und `passUmschreiben` gibt die geschriebene Fassung zurück. Dann unterscheidet die Fassung A von B, und der nächste späte Fund muss nicht aus dem Code erschlossen werden.

## Für meine Anleitung

1. Punkt 8: Bei einem späten Fund zuerst die rote Prüfung im Job-Log mit Datei:Zeile:Spalte nachsehen und gegen die gemeldete Ursache halten (hier war die Anzeige rot, nicht der Pass). Dazu nach dem Spiegelbild der jüngsten Lehre suchen: Lesen vor dem Effekt ist bekannt, also kann auch Schreiben vor dem Effekt vorkommen.
2. Punkt 8: Rennen im Pass-Speicher lassen sich ohne Browser in unter 1 s nachstellen: echter `createProgressStore` mit der Fake-IndexedDB aus `tests/progress.test.mjs` und einem anhaltbaren `oncomplete`. Dieses Rezept nennen, damit jede Aussage „+1 reicht“ geprobt statt angenommen wird.

## Was daraus wurde

- Befund 1: `passUmschreiben` wartet jetzt, bis die Seite ruht (zweimal hintereinander nach einem Bild und einem Takt dasselbe Journal, Journal und Datenbank mit derselben Fassung), und schreibt dann in einem Schritt mit der nächsten Fassung. Die Annahme, dass eine lesende Transaktion auf die schreibende der Seite wartet, ist geprobt: in Chromium, Firefox und WebKit las sie erst nach dem Abschluss den neuen Wert. Damit ist „max(Journal, Datenbank) + 1“ überflüssig, denn bei Ruhe tragen beide dieselbe Fassung. Der Vergleich der Fassungen bleibt für den seltenen Weg, auf dem die Seite ihre Verbindung neu öffnet und erst nach dem Lesen der Hilfe schreibt. Grenze im Kommentar: Ein Effekt, der erst zwei Bilder später schreibt, kann noch darüberschreiben.
- Befund 2: Der zu weite Satz über `home` und `offline-cold-full` ist aus dem CHANGELOG gestrichen; beide laufen nur in Chromium (`chromiumOnly`), dort war die Aussage richtig (berichtigt nach der Nachprüfung, V4).
- Befund 3: Die Sperrklinke lässt ein Init-Skript nur gelten, wenn `addInitScript(` der letzte Aufruf in die Seite vor der Stelle ist; der Einzeiler mit `evaluate` danach steht als Fall im Regel-Test.
- Befund 4: nichts zu tun.
- Befund 5: BACKLOG „Stresslauf auch für die Datenbank“ (erst proben).
- Befund 6: Der Titel der Fehlerlisten-Zeile bleibt (Deckel der Datei, Verweise aus Anleitungen und BACKLOG); die Zeile nennt das Schreiben und das Warten. `CLAUDE.md` nennt `passUmschreiben` jetzt im Absatz „Seitenwechsel im Test“.
- Idee 1: übernommen in `tests/pass-umschreiben.test.mjs` („wer sofort schreibt“), mit den Fällen A, B (sofort und ein Bild später), C (eine und zwei Fassungen), D (wie C ohne wartendes Lesen) und E (gleiche Fassung ohne wartendes Lesen). Die Vorprobe zeigt jeden Fall rot, wenn ein Test sofort schreibt. Gegenproben: Fehlt der Hilfe das Warten, das Bild vor dem Lesen, der zweite ruhige Durchgang, der Vergleich der Fassungen oder die Fassung + 1, wird ein Fall rot; ohne die neuere Zeit bleibt er grün (im Testkopf vermerkt). Unter 1 s.
- Idee 2: BACKLOG „Pass-Fehlerbild“; die Meldung nach 10 s ohne Ruhe nennt schon beide Fassungen.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/technik-pruefer.md`, Punkt 8 („Spiegelbild der jüngsten Lehre“, „so geprobt, nicht angenommen“).
