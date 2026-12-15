# Später Fund PR #160: Rückweg in der Vollprüfung rot (15.12.2026)

Helfer: `technik-pruefer` (opus, high), nur gelesen, während `pnpm run check` auf 3bb02b5e lief. Uhrzeiten in UTC. Bericht wörtlich übernommen, nur die Form der Überschriften angeglichen. Am Ende steht „Was daraus wurde“.

Anlass: Die Vollprüfung von Hand (Lauf 49582682124) auf 021fc8c2 war in allen sieben Jobs rot. `journeys` und `engine-journeys` (alle drei Engines) hielten in `returned` (`tests/browser/learning-navigation.mjs`) an, `animals` (alle drei Engines) in `pendingPhotoBackFocusFlow` (`tests/browser/world-photos.mjs`). Korrektur in 3bb02b5e.

## Ergebnis

Beide Funde gehen auf je einen eigenen Commit zurück. Bei beiden lag die alte Erwartung nur in Voll-Suiten, die nach dem verursachenden Commit lokal nicht liefen. Die Vollprüfung hat wie vorgesehen gehalten. Das wirksamste Gegenmittel ist eine kleine Suite `rueckwege` im CI-Satz. Eine Liste „Datei → Voll-Suiten“ empfehle ich nicht. Die Korrektur hat eine Lücke: Mehrere Knöpfe, die auf eine andere Seite führen, haben noch kein `data-route-focus`.

## 1. Warum erst in der Vollprüfung?

**Zwei Ursachen, zwei Commits** (mit `git log -S` belegt):
- **Fund 2 (`animals`):** Der neue Zweig in `app/hash-route.ts:71` kam mit d3e33445 (14:20). Danach fällt der Fokus auf `learning-main`, wenn ein gemerkter Knopf fehlt.
  - `animals` lief auf keinem Stand dieses Branch, der d3e33445 enthält.
  - Der lokale Volllauf von 14:37 bis 15:22 (2688 s) nahm `core`, `engine-journeys`, `components`, `kern-huelle`, `wissenskarte`, `umbruch-karten` und `journeys`, aber nicht `animals`.
  - `grep -rn world-category-title tests/browser` hätte auf dem damaligen Stand `world-photos.mjs` gezeigt. Über die Importkette geht es weiter zu `animal-learning.mjs` und von dort zu `animals`.
- **Fund 1 (`journeys`, `engine-journeys`):** `wunderLage` mit dem Ausgleich per `scrollBy` kam erst mit 021fc8c2 (15:44). Das war die Korrektur des Befunds W1 aus der Code-Prüfung, der Fehler entstand also **durch eine Korrektur**.
  - Im Volllauf von 14:37 bis 15:22 waren `journeys` und `engine-journeys` noch grün. Das war ein Build von 14:31:49, also vor dieser Änderung.
  - Nach 021fc8c2 liefen lokal nur `core` und `offline-cold-full`.
  - `grep -rln scrollY tests/browser` hätte `learning-navigation.mjs` gezeigt; über die Kette geht es zu `learning-corrections.mjs` und `journeys.mjs`.
- **Fazit:** Die Abdeckung fehlte nicht. Die Arbeitsweise hat die betroffenen Voll-Suiten nicht gefunden. Es ist der sechste Fall der Zeile „Text, Aufbau, Adresse, Ladeweg oder Auswahl geändert …“ und der zweite späte Fund dieser Art in PR #160 (der erste war `motivkachel320`).
- **Keine vermeidbare Wartezeit:** Der erste belegte Commit mit dem Hauptinhalt ist 021fc8c2 (Beleg 15:56:56), gestartet wurde 11 s später. 64f45c51 und 3c7b741b waren in der CI rot, b1d9f307 hat keinen Beleg.

**Was der späte Fund kostet:**
- Handstart 15:57, erster roter Job fertig 16:11, Lauf fertig 16:41, Korrektur 18:25. Dazu kommen eine weitere Prüfkette (etwa 12 Minuten), eine zweite Vollprüfung (45 bis 50 Minuten) und dieser Prüflauf.
- Die Fehlersuche wäre ohnehin nötig gewesen. Wirklich vermeidbar waren etwa 1 Stunde Wartezeit, die zweite Vollprüfung und die Token für die Prüfung des späten Funds.

**Was am Stand 021fc8c2 nie geprüft wurde** (eine Suite bricht beim ersten Fehler ab; Vergleich mit dem grünen Handstart 49551258510):
- `journeys`: rot nach 763 von etwa 1814 s, rund 58 % liefen nicht. Das ist alles ab `journeys.mjs:167`, darunter die Rückwege in Zeile 186 und 201 und `nativeJourneyZoom`. Dort steckt `nativeWorldSelectionReturns`, das 3bb02b5e geändert hat und das auf keinem Stand lief.
- `engine-journeys`: rund 15 % (Chromium), 5 % (Firefox) und 18 % (WebKit) liefen nicht.
- `animals`: rund 24 %, 39 % und 34 % liefen nicht. Das ist alles nach `animal-learning.mjs:238`: Suchschleife über 48 Tiere, `worldPhotoFlow`, `retainedAnswerWordingFlow`.
- Erst die neue Vollprüfung auf 3bb02b5e prüft diese Teile. Ein weiterer roter Fund dort ist möglich.

**Gegenmittel im Vergleich:**
- **(empfohlen) Suite `rueckwege` im CI-Satz.**
  - Sie ruft `worldSelectionReturnPage` (320 px mit Touch und 1440 px) und `pendingPhotoBackFocusFlow` auf. `tests/browser/foto-ladeweg.mjs` nutzt `world-photos.mjs` schon nach diesem Muster.
  - Fest eingetragen in `tests/browser-suites.test.mjs`.
  - Hätte beide Funde schon in `pnpm run check` gezeigt: Beide waren auch in Chromium rot.
  - Die Probe `probe-journeys/probe.mjs` im Scratchpad zeigt, dass `worldSelectionReturnPage` allein läuft.
  - Kosten nicht gemessen. Meine Annahme ist unter 1 Minute je Engine; vor dem Einbau messen. Der Pflicht-Check brauchte 14:18 von 30 Minuten, der Puffer reicht.
  - Muss gegen 021fc8c2 einmal rot belegt sein.
- **(davon rate ich ab, als einziges Mittel) Liste „Datei → Voll-Suiten“ in `/pruefen` Schritt 2.** Eine solche Zuordnung gibt es dort heute nicht. Es wäre wieder nur ein Satz, und die Zeile in der Fehlerliste zeigt, dass solche Sätze sechsmal übersprungen wurden. Außerdem dauern die Suiten lokal lange: `animals` etwa 10 Minuten, `engine-journeys` etwa 19 Minuten, `journeys` etwa 45 Minuten, und keine davon darf neben der Prüfkette laufen.
- **(davon rate ich ab) Automatische Ableitung aus den Importen.** Die Browser-Tests importieren `app/hash-route.ts` nicht, eine Kette von App-Datei zu Suite gibt es also nicht. Eine Suche nach Kennwörtern wie `scrollY` oder `goBack` trifft fast jede Voll-Suite und hilft daher nicht.
- **Vollprüfung bei jedem Push:** Das Repository ist öffentlich, Minuten kosten also nichts. Zwei Läufe gleichzeitig ergeben aber 20 Jobs, die Grenze steht im Kopf von `quality.yml`. Und der Beleg-Grundsatz ginge verloren.

## 2. Lücken der Korrektur

**Bald: navigierende Knöpfe ohne `data-route-focus`.** Das ist dieselbe Ursache wie bei Fund 2. Nach Zurück auf eine gemerkte Lesestelle geht der Fokus auf `learning-main`, sobald der Titel nicht im Bild steht (`hash-route.ts:71`). Vor dem PR gingen Fokus und Seite zum Titel. Ich habe dazu mit `node -e` alle `.tsx`-Dateien in `app/` durchsucht. Betroffen sind:
- `app/world-view.tsx:47`: Knöpfe in `InventionTimeline` (`onTopic`)
- `app/world-view.tsx:42` und `:44`: „Alle Welten“ (`choose(null)`)
- `app/world-progress.tsx:14`: Missionen und Routen auf `#world` (`onGame`, `onTopic`, `onRoute`)
- `app/kern/karte/wissenskarte.tsx:95`: `onTopic('history-un')`
- `app/knowledge-book.tsx:86`, `:87` und `:90`; `app/research-labs.tsx:46` und `:47`
- `app/world-games.tsx:64`, `app/knowledge-challenge-game.tsx:39`; bei diesen beiden ist das Ziel keine Seite unter `world/`, prüfen.

Für Kinder mit Tastatur heißt das: Die Seite bleibt zwar stehen, aber der nächste Tab springt an den Anfang der Seite. Vorschlag: `data-route-focus` ergänzen und dazu eine Sperrklinke als Unit-Test. Sie sucht in `app/` Knöpfe, deren `onClick` `navigateHash`, `openTopic`, `onTopic`, `onRoute`, `onGame` oder `choose(null)` aufruft, ohne `data-route-focus`, mit einer festen Liste von Ausnahmen. Die Modell-Knöpfe mit `choose(i)` sind Fehlalarme und müssen herausgefiltert werden.

**Klein:**
- `tests/browser/world-photos.mjs:44` prüft gegen `history.state.wunderLage.oben`, also gegen den Wert, den die App selbst gespeichert hat. Speichert die App einen falschen Wert, bleibt der Test trotzdem grün. Besser misst der Test die Lage des Knopfs selbst vor dem Klick, so wie `activateWithReadingPosition` es macht (Zeile „Test bleibt grün, ohne seinen Fall zu erreichen“).
- Die Gegenproben in `probe-journeys/` rufen `installiereSeitenwechsel(browser)` nicht auf und stehen nicht in `zeiten-verlauf.jsonl`. Der Lauf `returned` gegen test-live ist nur in Chromium belegt. Weil die Abweichung (139 bzw. 85 px) gleichbleibend auftritt, ist das Ergebnis trotzdem glaubhaft.
- Die Korrektur 3bb02b5e ändert wieder App-Code (`world-view.tsx`, `hash-route.ts`, `sichtbar.ts`). Der `schluss-pruefer` muss den Diff ab seinem Prüfstand noch einmal ansehen.
- Messwerte: Die Funde zählen als zwei späte Funde, Fund 1 als „durch Korrektur entstanden“, Fund 2 als „im PR entstanden“. Mit `motivkachel320` hat PR #160 damit drei späte Funde.
- `BACKLOG.md:58` ist veraltet. Dort steht, Firefox und WebKit prüften `zurueckNachLeiste` erst in der Vollprüfung. `kern-huelle` steht aber im CI-Satz; die Engine-Schnellprüfung in Firefox (Job 152678144929) zeigt `PASS kern-huelle 194.7 s`.

**Wege, die in Ordnung sind:**
- Alte Links `#world/<welt>/page/<n>` haben keinen gespeicherten Zustand. Der Fokus geht wie bisher auf `world-results`.
- Vor (`goForward`) auf eine Seite: Der Eintrag hat keinen gemerkten Fokus, das Ergebnis ist dasselbe. `connected-discoveries.mjs:57-59` deckt das ab, die Suite war in `core` grün.
- Neuladen: `history.state` und `wunderLage` bleiben erhalten. Der gefilterte Weg mit Neuladen in `worldSelectionReturnPage` deckt das ab.
- Klebende oder innen rollende Behälter mit Öffnern gibt es nur in Dialogen.
- Der Ausgleich für die Leiste wird über `inFestemBehaelter` ausgelassen, der Unit-Fall V1 ist belegt (`gegenprobe-v1.log`).
- Ein abgeschalteter Knopf als Öffner ist nur nach einem Filterwechsel denkbar, das Risiko ist gering.

**Weitere Tests mit `scrollY` oder dem Titel:**
- `kern-huelle` (`zurueckNachLeiste`, Fokus auf den Titel nach der Leiste): im CI-Satz grün.
- `route-focus.mjs:17` (in `components`), `book-commands.mjs` und `book-context.mjs:33`: grün auf 021fc8c2, weil sie in der Hilfe-Ansicht vor `learningCorrectionsView` laufen.
- `discovery-central.mjs:278` (in `home`): grün.
- `book-navigation.mjs` prüft nur, dass die Leiste der Buchbereiche seitlich rollt.
- Noch nie mit dem Ausgleich gelaufen: `journeys.mjs:186` und `:201` (Zurück aus einem Kapitel bzw. Fokus auf `topic-journey-…`) und `native-world-selection-return.mjs`.

## 3. Zeile für die Fehlerliste

Die bestehende Zeile hat 914 von 1000 Bytes und ist damit voll. Darum eine neue Zeile unter „Tests bauen und belegen“ (776 Bytes):

> - **Gemeinsamer Rückweg geändert, die alte Erwartung stand nur in Voll-Suiten** (PR #160, 15.12.2026; zwei späte Funde der Vollprüfung): `restoreRouteView` gleicht seit 021fc8c2 die Lage des Öffners aus (`wunderLage`), und seit d3e33445 fällt der Fokus ohne gemerkten Knopf auf den Lernbereich; `returned` (`engine-journeys`, `journeys`) erwartete noch die alte Rollhöhe, `pendingPhotoBackFocusFlow` (`animals`) den Titel. Gegenmittel: Suite `rueckwege` im CI-Satz mit `worldSelectionReturnPage` und `pendingPhotoBackFocusFlow`, gegen 021fc8c2 rot belegt, festgehalten in `tests/browser-suites.test.mjs`. Jeder navigierende Knopf trägt `data-route-focus` (Sperrklinke). Nicht abgedeckt: übrige Rückwege der Voll-Suiten; dafür bleibt die Vollprüfung vor dem Merge.

Achtung: `tests/unterlagen.test.mjs:105` wird rot, solange es die Suite `rueckwege` nicht gibt. Die Zeile also erst zusammen mit der Suite eintragen. Kommen Suite oder Sperrklinke nicht, die entsprechenden Halbsätze streichen und bei der Zeile „Text, Aufbau …“ nur den Zähler erhöhen.

## Ideen

1. **Meldungen von `returned` mit Messwerten:** `returned` (`tests/browser/learning-navigation.mjs:64`) soll die wichtigsten Werte (`expectedTop`, die gemessene Lage, `scrollY`, das aktive Element) direkt in die Fehlermeldung schreiben, nicht nur in die JSON-Datei. Im Job-Log stand nur „Timeout 20000ms exceeded“. Das spart bei späten Funden das Herunterladen der Artefakte und damit Zeit bei der Fehlersuche.
2. **Sperrklinke `data-route-focus`** wie unter 2 beschrieben. Kinder mit Tastatur kommen nach Zurück an ihre Stelle, und der Fehler aus Fund 2 kann nicht wiederkommen.

## Für meine Anleitung

1. Punkt 8: Bei einem späten Fund für jede Ursache den verursachenden Commit mit `git log -S` suchen. Dann in `zeiten-verlauf.jsonl` nachsehen, ob die rote Suite lokal auf einem Build lief, der nach diesem Commit gebaut wurde (`gebaut`), sonst gilt der Lauf nicht. Hier war `journeys` lokal grün, aber nur auf einem älteren Build.
2. Gegenproben aus dem Auftrag, die nicht in `zeiten-verlauf.jsonl` stehen, liegen als Proben im gemeinsamen Scratchpad (`ls -lt /tmp/claude-0/s/*/scratchpad`). Prüfen, ob sie wie der Runner laufen: `installiereSeitenwechsel`, gleiche Engines und Breiten.

## Nicht geprüft

- Keine Browserläufe und kein `pnpm test` (Auftrag; die Prüfkette lief gerade).
- Laufzeit einer Suite `rueckwege` nicht gemessen.
- Die Vollprüfung auf 3bb02b5e lief noch nicht. Die Teile, die hinter dem ersten roten Test nie liefen (siehe 1), sind weiter ungeprüft.
- Caches nicht angesehen (Proxy).

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| Ursache beider Funde, Gegenmittel Suite `rueckwege` | Gebaut: `tests/browser/rueckwege.mjs` im CI-Satz mit `worldSelectionReturnPage` (320 px Touch, 1440 px Tastatur) und `pendingPhotoBackFocusFlow`, festgehalten in `tests/browser-suites.test.mjs`. Grün in Chromium (13 s), Firefox (17 s) und WebKit (17 s) und im Stresslauf; rot gegen test-live auf edd83410 (`returned`, Karte 163 px tiefer) und gegen 021fc8c2 (Fokus nicht auf „Nächste Seite“). Zeile in `docs/fehler-nicht-wiederholen.md`. |
| Lücke: navigierende Knöpfe ohne `data-route-focus` | BACKLOG (Phase 1, Punkt 26, Prüfungen von PR #160, (r)): nächster kleiner PR mit Sperrklinke. Für Touch ändert sich nichts; mit der Tastatur landet der Fokus auf dem Lernbereich statt wie vorher auf dem Titel. |
| Klein: `world-photos.mjs` prüft gegen `wunderLage.oben` | Behoben: Der Test misst die Lage des Knopfs selbst beim echten Klick und sucht ihn über seinen Namen; mit 40 px künstlichem Versatz rot. |
| Klein: BACKLOG zu `kern-huelle` veraltet | Behoben: Eintrag berichtigt. |
| Klein: Nachprüfung von 3bb02b5e durch den `schluss-pruefer` | Läuft vor dem Merge auf dem neuen Kopf. |
| Idee 1 Messwerte in der Meldung von `returned` | übernommen in `tests/browser/learning-navigation.mjs`: „Rückweg nicht an der Lesestelle“ (gegen test-live geprobt: Meldung nennt erwartete und gemessene Lage, Rollhöhe und Fokus) |
| Idee 2 Sperrklinke `data-route-focus` | BACKLOG (ebenda, (r)). |
| Anleitung 1 Bauzeit gegen verursachenden Commit | übernommen in `.claude/agents/technik-pruefer.md`: „Ein Lauf auf einem älteren Build belegt nichts“ |
| Anleitung 2 Proben wie der Runner | übernommen in `.claude/agents/technik-pruefer.md`: „installiereSeitenwechsel“ |
