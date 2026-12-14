# Später Fund in der Vollprüfung von PR #148: Prüfung durch den `technik-pruefer`

Stand: 09.12.2026, Bericht des `technik-pruefer` (opus / high) zum späten Fund der Vollprüfung von Hand (CI-Lauf 48195333879 auf 5688d1c) und zur Korrektur in Commit 4082b93. Ungekürzt bis auf die Form; „Was daraus wurde“ steht am Ende.

## Was passiert war

Die Vollprüfung war rot in „chromium reisen“ (`journeys`, nativer Offline-Zweig: `offline-resilience.mjs:110`, die gehaltene Fotoantwort kam nicht), „chromium kern“, „firefox offline-tiere“ und „webkit offline-tiere“ (`animals`: `world-photos.mjs:155`, Kachel mit „Du kannst die Wissenskarte trotzdem öffnen.“ kam nicht). Ursache: Der PR gibt `WorldPhoto` in der Kachel (`app/world-view.tsx`) und im Kartenbild (`app/kern/karte/kartenbild.tsx`) die Sofortdaten `homePhoto` mit. Alle 92 Karten mit Foto haben sie (86) oder ein Foto aus `world-photo-core.json` (6); Kachel und Wissenskarte laden die späte Fotoliste darum nie mehr. Drei Tests warteten noch darauf.

## Ergebnis

Die Ursachenanalyse stimmt, und 4082b93 schwächt keine Prüfung ab. Zwei Dinge sind vor dem Merge offen: Die neuen Fälle laufen auch in Firefox und WebKit, der lokale Lauf aber nur in Chromium. Und auf der Wissenskarte prüft kein Test mehr, wohin der Fokus nach dem neuen Versuch geht; tatsächlich fällt er dort auf `body`. Gegen die Ursache hilft ein Test, der von selbst läuft (Fehlerfälle des Ladewegs im CI-Satz). Ein weiterer grep-Satz in Zeile 88 der Fehlerliste reicht nicht.

## Befunde

### Vor dem Merge beheben

1. **Firefox und WebKit nicht belegt.** `animalFlow` ruft `worldPhotoFlow` in jeder Engine auf (`tests/browser/animal-learning.mjs:214`, Suite `animals` ohne `chromiumOnly`, `tests/browser/suites.mjs:114`). Die neuen Kachel-, Karten- und Naturfälle laufen also auch in „firefox offline-tiere“ und „webkit offline-tiere“, genau den beiden roten Gruppen. Der lokale Lauf `--browser chromium … animals journeys` belegt sie nicht. Hinter den roten Stellen lief auf diesem Stand nie etwas: in `animals` `retainedAnswerWordingFlow` (alle drei Engines), in `journeys` der Rest von `offlineResilience` ab Zeile 110 und `nativeWorldSelectionReturns` (`tests/browser/journey-zoom.mjs:47`). Per grep hängt dort nichts am Fotoladeweg, gelaufen ist es aber nie. Vorschlag: Vollprüfung von Hand auf dem neuen Stand, sonst lokal `--browser all animals`. `tests/browser/` steht nicht in `uebertragbar`; der Beleg braucht ohnehin einen neuen Lauf.
2. **Fokus nach „Noch einmal versuchen“ geht verloren, und kein Test sieht es mehr.** Bisher prüfte der Fall am Kartenfoto: Enter auf „Bild erneut laden“, danach liegt der Fokus auf `.world-photo`. Auf der Karte gibt es jetzt nur noch den neuen Versuch im Block. `app/kern/karte/bildnachweise.tsx:30`: `onClick={laden}` setzt `laedt`, der Knopf verschwindet, der Fokus fällt auf `body`; eine Fokusführung wie `retryFocus` in `app/world-media.tsx` fehlt (der Block ist alter Stand von `test-live`). Der neue Test klickt nur mit der Maus (`again.click()`) und sieht das nicht; Fokus nach dem Versuch prüft er nur noch am Kratersee. Vorschlag: Fokus nach dem Laden an die Liste (`tabindex=-1`) oder `summary`, nur wenn er vorher auf dem Knopf lag; im Test `again.focus()` und Enter, auf den Fokus im Block warten; gegen den alten Stand einmal rot proben.
3. **Zeile 88 der Fehlerliste.** Es ist der dritte Fall (01.12., 02.12., 09.12.); die Zeile sagt nicht „dreimal“, und nach Zeile 7 der Liste muss das Gegenmittel stärker werden, es kam aber nur ein grep-Vorsatz dazu. Der Teilsatz „Vollprüfung, die bei solchen PRs vor dem Merge läuft“ beschreibt eine Pflicht, die es nicht gibt (`CLAUDE.md`: Vollprüfung nur nach `main` oder von Hand; BACKLOG „Vollprüfung als Pflicht vor dem Zusammenführen“ nicht gebaut). Vorschlag: „dreimal“, als Gegenmittel den Test aus Befund 5, dazu „Vollprüfung von Hand, bis der Beleg-Wächter sie verlangt (BACKLOG)“; knapp, die Datei liegt über 36 000 Byte.

### Später

4. **Kompakter Fehlerzustand ohne Test, mit falschem Satz.** Der Zweig „Du kannst die Wissenskarte trotzdem öffnen.“ (`PhotoContent` in `app/world-media.tsx`) ist in Kacheln nicht mehr erreichbar, in Spielen schon (`app/world-games.tsx:65`, `<WorldPhoto compact id={current.image}/>` ohne `immediatePhoto`) und im Wissensbuch bei Orten ohne Naturfoto (`app/knowledge-book.tsx:98`). Im Spiel passt der Satz nicht, und kein Test deckt den Zustand noch ab. Vorschlag: Spielen `immediatePhoto` mitgeben, danach prüfen, ob der kompakte Fehlerzweig wegfallen kann.
5. **Lücke im Arbeitssystem: Fehlerfälle des Ladewegs stehen fast nur in `full`.** Abgefangene Anfrage-Muster mit Ausfall-Fall nur in Suiten aus `full`: `world-photos-*.json` (animals, home), `global-search-*.js` (animals, research), `book-measurement-content-*.json` und `journey-inquiries-*.json` (journeys), `research-labs-*.js` (components). Im CI-Satz nur `journey-content`, `globus-bedienung`, `progress-panel` und Schriften. Prüfbares Gegenmittel: (a) Die Fehlerfälle aus `worldPhotoFlow` wandern in `wissenskarte` (CI-Satz), wo schon „Ausprobieren nach Ladefehler“ steht (`tests/browser/wissenskarte.mjs:316`); die Prüfung aller Fotos und der native Haltefall bleiben in `full`. Kosten geschätzt 15 bis 30 s je Engine. Nutzen: 5688d1c wäre schon in `pnpm run check` und der Engine-Schnellprüfung rot geworden. (b) Sperrklinke als Unit-Test: Jedes Muster, das ein Browser-Test mit `route(...)` abfängt, hat mindestens einen Fall in einer Suite des CI-Satzes (Importkette bis `tests/browser/suites.mjs`); bekannte Lücken in einer Ausnahmeliste, die nur schrumpft. Aufwand 1 bis 2 Stunden. Der BACKLOG-Punkt „Vollprüfung als Pflicht“ bleibt das Netz für den Rest; dieser Fall ist ein Beleg dafür.
6. **Sofortdaten nur für nicht-sensible Karten.** `scripts/export-content.mjs:67-69` setzt `homePhoto` nur bei `!sensitive`, `tests/discovery.test.mjs:29` prüft nur diese. Heute hat keine sensible Karte ein Foto (92 mit Foto, 0 ohne Sofortdaten). Bekommt eine sensible Karte später ein Foto, lädt sie still wieder spät, und der Platz vor dem Laden fehlt. Vorschlag: Unit-Test „jede Karte mit `image` hat `homePhoto` oder ein Foto aus `world-photo-core.json`“.
7. **Eigener Fehler im Vorausdenken-Bericht** (`docs/entwurf/2026-12-09-technik-vorausdenken-pr148.md:17-24`): D1 nannte `home`, `home-visits`, `core` und `offline-cold-full`, nicht `animals` und `journeys`. Die Importkette (Punkt 10) beginnt bei Klassen und Dateien aus dem Diff; die Tests hängen hier am Muster der Anfrage (`world-photos-`) und an Lade- und Fehlertexten von `PhotoContent`, die der Diff nicht anfasste.

## Zu den drei Fragen

1. **Ursache richtig.** CI 48195333879: chromium kern ist inzwischen auch rot, an derselben Stelle (`animals` nach 525,7 s); `core` und `offline-resilience` dort grün. Firefox rest und WebKit rest grün, chromium rest lief noch. `discovery-central.mjs:430` (`home`) erwartet 0 Anfragen, passt zum neuen Verhalten (Startseite war schon vorher sofort versorgt). `world-photos.mjs:140` (genau 1 Anfrage) bleibt richtig, die Naturfotos laden die Liste noch. `offlineWorldPhotos` liest Kartenfotos jetzt sofort; daran hängt nichts. Mehr rote Stellen sind nicht zu erwarten, die Teile hinter den roten Stellen liefen aber nie (Befund 1).
2. **Keine Abschwächung**, außer den Lücken in Befund 2 und 4. Nie aus ungeprüfter Liste: Block ohne `li`, Naturort ohne `img[src]`. Sicherer neuer Versuch: `requests===2` in allen vier Fällen. Fokus nach dem Versuch: nur noch am Kratersee. Keine Bedienelemente in Kacheln: jetzt für alle Kacheln der ersten Seite, aber nur im normalen Zustand. axe läuft im Fehlerzustand. **12-s-Frist:** Nach den Zeitstempeln im Artefakt `browser-full-chromium-reisen` (2 s genau) vergehen vom Seitenstart bis Zeile 110 rund 4 s, also etwa ein Drittel von `AbortSignal.timeout(12000)`. Vorher war es genauso (das Kartenfoto fragte schon bei `goto` an); jetzt beginnt die Anfrage später, die Haltezeit wird kürzer. Klein: Läuft die Frist doch ab, meldet der Test nur einen Timeout an `li`; besser vorher prüfen, ob „Noch einmal versuchen“ sichtbar ist, mit einer Meldung, die die Frist nennt (Regel 9), und die Haltezeit in `report.deferredPhotoTransport` aufnehmen.
3. **Gegenmaßnahme:** Befund 5 (a) jetzt oder im nächsten PR, (b) mit dem nächsten Werkzeug-PR zusammen mit dem BACKLOG-Punkt zur Vollprüfung; Zeile 88 wie in Befund 3.

## Geprüft und in Ordnung

Anleitung und Fehlerliste vollständig gelesen; alle Jobs des Laufs samt Logs der roten Gruppen, Artefaktliste, Zeitstempel; Diff zu `WorldPhoto`, `TopicTile`, `Kartenbild`, Startseite; 4082b93 Zeile für Zeile; `bildnachweise.tsx`, `fetchLimitedBytes`; Herkunft der 12-s-Frist (seit 313d25a); Gruppen und Sätze; Importketten; Sperrklinke für Klicks in den Fuß (`FUSS_AUSNAHMEN` unverändert 3); Abdeckung mit Sofortdaten 92 von 92.

## Nicht geprüft

Ergebnis von chromium rest und des lokalen Laufs; ob „Bild erneut laden“ am Kratersee eindeutig ist; Laufzeit der Fehlerfälle nach Befund 5 (a); den Fokusverlust in Befund 2 nur aus dem Code gelesen.

## Ideen

- Spielbilder mit Sofortdaten (`app/world-games.tsx:65`): Das Bild steht im Spiel sofort und offline ohne Fotoliste; kein Kind sieht „Bildnachweise werden geladen …“ oder den unpassenden Satz zur Wissenskarte.

## Für meine Anleitung

- Punkt 10: Ändert ein Diff das Ladeverhalten (neue Prop wie `immediatePhoto`, `lazy` oder `Suspense` entfernt, andere Datenquelle), die Suiten zusätzlich über das Anfrage-Muster (`grep -rn '<asset>-' tests/browser`) und über die Lade- und Fehlertexte der betroffenen Komponente suchen (PR #148: `animals` und `journeys` fehlten in D1).
- Punkt 2: Die Zeitstempel im Bilder-Artefakt eines Jobs (`unzip -Z -T`, 2 s genau) zeigen den Ablauf innerhalb einer Suite, etwa wie lange eine gehaltene Anfrage offen war.

## Was daraus wurde

- Befund 1: Firefox und WebKit laufen mit der neuen Vollprüfung von Hand auf dem Endstand; der neue Test für den Ladeweg lief vorher lokal je viermal gleichzeitig in Firefox und WebKit grün.
- Befund 2: behoben in `app/kern/karte/bildnachweise.tsx` (Fokus an die Liste oder den neuen Knopf, nur wenn er vorher auf dem Knopf lag); der Test drückt Enter über `tasteAuf` und wartet auf den Fokus im Block. Gegenprobe gegen den alten Build: rot, Fokus auf BODY.
- Befund 3: Zeile in `docs/fehler-nicht-wiederholen.md` mit „dreimal“, dem neuen CI-Test und „Vollprüfung von Hand vor dem Merge, bis der Beleg-Wächter sie verlangt“.
- Befund 4 und Idee 1: übernommen in `BACKLOG.md`: „Spielbilder mit Sofortdaten“.
- Befund 5: (a) gebaut, `tests/browser/foto-ladeweg.mjs` aus der Suite `wissenskarte` (CI-Satz), rund 6 s in Chromium; (b) übernommen in `BACKLOG.md`: „abgefangene Anfragen haben einen Fall im CI-Satz“.
- Befund 6: Unit-Test in `tests/discovery.test.mjs` („jede Karte mit Foto hat ihre Fotodaten sofort“), Gegenprobe ohne ein `homePhoto` rot.
- Befund 7 und Für meine Anleitung 1 und 2: übernommen in `.claude/agents/technik-pruefer.md`: „über das Muster der Anfrage“, „unzip -Z -T“.
- Zu Frage 2 (12-s-Frist): Der native Offline-Test prüft vor dem Freigeben, dass kein „Noch einmal versuchen“ dasteht, nennt sonst die Frist und schreibt die Haltezeit nach `report.deferredPhotoTransport.heldMs`.
