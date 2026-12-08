# Technik-Prüfung zum dritten späten Fund in PR #144 (Klick in den Fuß, `offline-cold`, Firefox)

Helfer: `technik-pruefer`, 08.12.2026. Geprüfter Stand: `2b787ba6` (Diff `096e8571..2b787ba6`). Auftrag: Ursache und Gegenmittel des dritten späten Funds prüfen ([Bericht zum Fund](2026-12-08-spieltitel-spaeter-fund-3.md)), Sperrklinke, Suiten vor dem Merge, Fehlerliste, Unterlagen. Wortlaut des Helfers, nur die oberste Überschrift ist neu.

## Ergebnis
Die Ursache ist wahrscheinlich, aber nicht bewiesen. Die Korrektur ist richtig und reicht für die drei Stellen. Vor dem Merge fehlen noch drei Dinge: ein Lauf von `offline-cold-full`, vorsichtigere Wörter in CHANGELOG und Fehlerliste und Platz in der Fehlerliste.

## Befunde

### Vor dem Merge

**V1: `offline-cold-full` ist auf dem neuen Stand nicht gelaufen.**
- Die geänderte Zeile (`tests/browser/offline-cold.mjs:52`) läuft auch in `offlineCold(ctx, {full: true})` (`tests/browser/suites.mjs:120`, nur Chromium, nur in der Vollprüfung).
- Dort kommt der Klick erst nach `prepareOfflinePlayground` und `prepareOfflineJourneys`, also auf anderen Ansichten mit mehr Anfragen.
- `klickNachRuhe` wartet bis zu 20 s auf alle Anfragen (`scripts/seitenwechsel.mjs:59-78`) und bricht sonst ab.
- `journeys` deckt nur `audit-ui`.
- Vorschlag: `node tests/browser/run.mjs --suite full offline-cold-full` laufen lassen (zuletzt 245 s auf `fbfec14a`).

**V2: „Belegt“ und „behoben“ sind zu stark.**
- Was das CI-Profil zeigt:
  - `art-ff/x/firefox/offline-cold/offline-profile` hat überhaupt keine `serviceworker.txt`.
  - Unter `storage/default/http+++127.0.0.1+45963/` gibt es keinen Ordner `cache`, nur `idb` und `ls`.
  - Das lokale grüne Profil hat beides.
- Das beweist nur: Kein Worker hat installiert und Caches geöffnet. Derselbe Befund passt auch zu zwei anderen Abläufen in `prepare()` (`app/learning-offline.tsx`):
  - `register()` wird schnell abgelehnt; dann steht „Offline-Vorbereitung hat nicht geklappt …“ da, und der Test wartet trotzdem 58,5 s.
  - `prepare()` hängt vor `register()`.
- Dass der Fuß für den Klick erreichbar war, zeigt die gerollte Seite, aber nicht, dass der Klick verpuffte.
- Ohne künstliches Schieben ging lokal kein Klick verloren (0 von 18). Die 2 von 2 belegen nur, wie Playwright sich verhält, wenn das Ziel beim Drücken springt.
- Für einen verpufften Klick sprechen: dasselbe Muster am 24.11. (8 von 8 nachgestellt) und dass Firefox in beiden Fällen betroffen war. `bericht.json` ist leer (keine Fehler); das schließt die beiden anderen Abläufe nur schwach aus.
- Kein Fehler aus PR #144: `ready` wartet seit dem PR auf der Startseite eher länger, nicht kürzer. Der Teil von `useHashRoute`, den der PR geändert hat, kehrt bei `home` vorher zurück.
- Vorschlag:
  - CHANGELOG: „gestützt“ statt „Belegt“, „Gegenmittel“ statt „behoben“ (auch in den Messwerten), dazu „ohne künstliches Schieben 0 von 18 nachgestellt“.
  - Bei der wartenden Zeile in `offline-cold.mjs` beim Fehlschlag den Zustand mitschreiben: Text von `.offline-learning` und `navigator.serviceWorker.getRegistration()`. So verlangt es die Fehlerliste, Zeilen 58 und 65. Dann beweist das nächste Rot die Ursache oder widerlegt sie.
  - Das kostet eine Prüfkette. Mitnehmen, wenn die Kette noch nicht gestartet ist, sonst „bald“.

**V3: Fehlerliste 3 Bytes unter dem Deckel; Zeile 58 hat 987 von 1000 Bytes.**
- Jede weitere Lehre in diesem PR macht `pnpm test` rot, und der Push-Wächter hält den Push an. Das gilt schon für die Korrektur aus V2: „im Fuß mit langsamem Netz“ nachstellen stimmt so nicht (0 von 6 verloren); richtig wäre „Verschieben beim Drücken erzwingen“.
- `docs/` ist in `uebertragbar` (`scripts/beleg.mjs`). Kürzen kostet also keine Prüfkette.
- Vorschlag: jetzt in diesem PR um mindestens 1,5 kB verdichten, nicht erst als ersten Commit von D. Kandidaten sind die Zeilen 58 und 60; ihre Regeln ziehen in den Kopf von `harness.mjs` (BACKLOG:551). Der gestrichene Verlauf kommt vorher ins Archiv.

### Bald

**B1: Lücken der Sperrklinke** (`tests/browser-tasten.test.mjs`, Regex `FUSS`).
- Mit `node -e` geprobt, nicht erkannt werden:
  - `.kern-fuss`, `locator('footer')`
  - Link „Was ist neu?“ ohne `contentinfo` (als Link gibt es ihn nur im Fuß, `app/kern/fusszeile.tsx:11`)
  - „Neue Version laden“, „Auf dem Gerät installieren“, `complementary` „Offline lernen“ (alle in `app/learning-offline.tsx`)
  - Namen als Regex (`/offline vorbereiten/`)
- Ebenfalls nicht erkannt:
  - Hilfsfunktionen: `const tippe = …ziel.click()` in `kern-huelle.mjs:22`, `wissenskarte.mjs:136` und `karte-hilfen.mjs:249`.
  - Ziele aus einer Liste: `dialogUeberLeiste` (`kern-huelle.mjs:534-537`) klickt „Für Eltern“ im Fuß direkt über `knopf.click()`. Heute harmlos, weil `fuss()` vorher auf derselben Seite mit `klickNachRuhe` gewartet hat.
- Fehlalarme gibt es heute keine: „Für Eltern“ steht genau so nur in `fusszeile.tsx:18`, `contentinfo` ist nur der Fuß.
- Vorschlag: `FUSS` um `\.kern-fuss|['"]footer['"]|['"]Was ist neu\?['"]|Neue Version laden|Auf dem Gerät installieren|Offline lernen` erweitern. Nicht `\bfooter\b`: Das träfe auch die Variable `footer` und `.pass-footer` im Pass. Dazu je einen Fall in den Test der Schreibweisen.
- Die Ausnahme zählt nur. Ein Tausch in `offline-resilience.mjs` bliebe grün (Fehlerliste, Zeile 99). Das ist tragbar, solange die Ausnahme nur übergangsweise gilt.

**B2: Ausnahme für `offline-resilience` enger fassen.**
- Festgehalten wird nur im nativen Lauf und auf dem Server: `photoAsset` mit Referer `base+'/'` (`offline-resilience.mjs:68`). `gehalten` (`seitenwechsel.mjs:28` und `181`) sieht das darum nicht.
- In den anderen Läufen (Chromium `offline-resilience`, Firefox und WebKit über `journey-engine`) ginge `klickNachRuhe`.
- Die Seite ist dort eine Karte (`#world/topic/animal-polar-bear`), nicht die Startseite. Der Fuß wandert auf jeder Seite. Die Sperrklinke nach Ziel ist darum richtig; „Fuß der Startseite“ in `CLAUDE.md` und in den Kommentaren sagt zu wenig.

**B3: Die nächsten bekannten Rennen ohne Sperrklinke.**
- 13 direkte Klicks auf „Entdeckerpass schließen“ ohne `passSchliessen` (BACKLOG:556; Fehlerliste, Zeile 57: „Offen“).
- Pass-Warten (BACKLOG:569: „geplant“).
- Das sind die wahrscheinlichsten nächsten späten Funde. Vorschlag: vor neuen Inhalten erledigen, im Werkzeug-Schritt D zuerst.

**B4: Ursache in der App.**
- Der Platzhalter mit Mindesthöhe für `DiscoveryActivities` (`fallback={null}`, `app/earth-explorer.tsx:393`) steht seit 24.11. im BACKLOG. Jetzt ist es der dritte Fall, und Kinder trifft es auch.
- Als eigener kleiner PR, bald. Danach `FUSS_AUSNAHMEN` auf 0 setzen.
- `klickNachRuhe` bleibt trotzdem: Die Höhe hängt von Breite und Schrift ab, ganz ruhig wird der Fuß auch mit Platzhalter nicht.

### Zu Frage 5: Was hätte den Fund vor dem PR gebracht?
- Das Rennen ist selten. Seit 21.11. gab es 25 rote CI-Läufe; mit dem Rezept aus Punkt 8 ausgewertet, war `offline-cold` in Firefox nur dieses eine Mal rot. Die übrigen roten `offline-cold` waren WebKit mit anderen Ursachen. Ein zusätzlicher Lauf hätte es nur mit Glück gefunden.
- Gefunden hätte es eine Lehre vom 24.11.: alle Klicks auf dasselbe Ziel suchen und sofort eine Sperrklinke bauen. Damals bekamen nur die gemeldeten Tests die Korrektur. Seit PR #135 arbeitet Claude so, aber ältere Rennen sind nie nachgezogen worden; das ist B3.
- Dazu: Jeder Push ist eine neue Stichprobe in Firefox und WebKit. PR #144 hatte 15 Commits, darum zeigten sich seltene Rennen häufiger. Alle drei späten Funde sind alte Rennen im Test, keiner kommt aus der App-Änderung.

## Geprüft und in Ordnung
- Diff `096e8571..2b787ba6`.
- `klickNachRuhe` → `ladeanfragen` → `warteAufRuhe`: Ruhezeit 500 ms und zwei Bilder.
- Bilder mit `loading=lazy` in den Vorschauen der Startseite haben `width` und `height`. Sie verschieben den Fuß nach dem Rollen also nicht.
- Inhalt des Fußes: „Was ist neu?“, „Für Eltern“, Offline-Box mit drei möglichen Knöpfen.
- Keine Tests klicken die nachgeladenen Ziele der Startseite (Spielplatz, Labor, Lernreisen, Tagesentdeckung) direkt.
- `tests/browser-tasten.test.mjs` einzeln: 7 von 7 grün.
- `audit-ui` läuft nur über `journeys` (nur Chromium). Ein Lauf in Firefox ist darum weder möglich noch nötig.
- `offline-cold` läuft in der Prüfkette in Chromium und WebKit und in der Engine-Schnellprüfung in Firefox.
- Job-Log 147421177623: rote Stelle `offline-cold.mjs:49:86`, wie gemeldet.
- Die alte Fassung der Fehlerliste-Zeile steht im Bericht.
- Meine Anleitung auf der Platte entspricht der geladenen.

## Nicht geprüft
- Proben im Browser (nicht erlaubt): ob Firefox ohne künstliches Schieben einen Klick verliert und welche Rolle die Scroll-Verankerung bei `scrollY` 0 spielt (Annahme). Ebenso, ob Firefox `serviceworker.txt` erst nach der Installation schreibt (Annahme).
- `sessionstore.jsonlz4` habe ich nicht selbst entpackt: Python hat kein `lz4`.
- Das Ergebnis von `journeys` stand noch aus.

## Ideen
1. **Klick-Wächter im Runner**, gebaut wie `scripts/seitenwechsel.mjs`.
   - `Locator.click` und `tap` legen vorher einen `click`-Lauscher (capture) auf das Ziel und prüfen danach, ob der Klick ankam. Hängt das Ziel noch im Dokument und kam nichts an, kommt sofort „Klick verpufft“ mit der Stelle, statt 58 s später an anderer Stelle.
   - Das deckt alle Suiten und Engines, ohne Regex.
   - Kosten: eine Auswertung im Browser je Klick.
   - Annahme: Vorher gegen die Probe mit 2 von 2 und gegen Klicks prüfen, die das Ziel entfernen oder die Seite wechseln.
2. **Rennen-Liste aus dem CI-Verlauf.** Ein kleines Skript zählt die `FAIL`-Zeilen je Suite und Engine über die letzten 100 Läufe. In den Messwerten stehen späte Funde dann getrennt nach „aus dem PR“ und „altes Rennen“. So sieht man, welche Rennen-Art als Nächstes eine Sperrklinke braucht.

## Für meine Anleitung
1. Bei einer Ursache aus CI-Artefakten das Profil gegen ein grünes lokales Profil halten (`serviceworker.txt`, `storage/default/<herkunft>/cache`). Dann auflisten, welche anderen Abläufe denselben Befund erklären, und prüfen, ob der Test beim Fehlschlag den Zustand aufzeichnet.
2. Eine Sperrklinke für eine Zielgruppe gegen alle Namen dieser Zielgruppe in `app/` proben (`node -e` mit der Regex). Dazu Hilfsfunktionen (`const tippe =`) und Ziele aus Listen suchen.

## Was daraus wurde

- V1: folgt nach der Prüfkette: `offline-cold-full` (Satz `full`, Chromium) auf dem neuen Kopf; Ergebnis im PR-Text.
- V2: übernommen in `CHANGELOG.md`: „gestützt“, „ohne künstliches Schieben 0 von 18“; in `tests/browser/offline-cold.mjs`: „Zustand beim Fehlschlag“ (Text der Box, Anmeldung des Workers, Caches; der Fehlerweg einmal mit einer absichtlich falschen Erwartung geprobt, Ergebnis im PR-Text). Im [Bericht zum Fund](2026-12-08-spieltitel-spaeter-fund-3.md) und im PR-Text ebenso abgeschwächt.
- V3: übernommen in `docs/fehler-nicht-wiederholen.md`: „Text, Aufbau oder Adresse geändert“, „Verschieben beim Drücken erzwingen“; die beiden Fokus-Zeilen und das letzte Paar aus dem Vorrat sind zusammengelegt, alte Fassung im Archiv („Nachtrag 08.12.2026: verdichtet beim dritten späten Fund“). Gespart sind rund 350 Bytes, nicht 1,5 kB: Das große Verdichten der beiden Rennen-Zeilen zieht Regeln in den Kopf von `tests/browser/harness.mjs` und braucht eine eigene Prüfung, dass kein Gegenmittel verloren geht. Es bleibt der erste Commit von D (BACKLOG).
- B1: übernommen in `tests/browser-tasten.test.mjs`: „kern-fuss“, „Neue Version laden“, „Auf dem Gerät installieren“, „Offline lernen“ (dazu „footer“ nur in Anführungszeichen und der Link „Was ist neu?“); Fälle in der Prüfung der Schreibweisen, auch zwei Fehlalarme, die nicht anschlagen dürfen (`.pass-footer`, Überschrift mit „Was ist neu?“). Gegenprobe: Mit der alten Regel ist der Test der Schreibweisen rot. Namen als Regex, Hilfsfunktionen (`const tippe =`) und Ziele aus Listen bleiben Lücken; übernommen in `BACKLOG.md`: „Ziele aus einer Liste“ (Eintrag „Klick-Sperrklinke für weitere Schreibweisen“). Ganz schließen würde sie erst Idee 1.
- B2: übernommen in `BACKLOG.md`: „nur im nativen Lauf“; in `CLAUDE.md`: „vor allem den Fuß, auf jeder Seite“.
- B3: übernommen in `STATUS.md` und `BACKLOG.md`: „wahrscheinlichsten nächsten späten Funde“ (`passSchliessen` kommt ins Rennen-Paket).
- B4: übernommen in `BACKLOG.md`: „`FUSS_AUSNAHMEN` auf 0“.
- Idee 1: übernommen in `BACKLOG.md`: „Klick-Wächter im Runner“.
- Idee 2: übernommen in `BACKLOG.md`: „altes Rennen“ (ergänzt den Eintrag „Wackel-Liste in `/weiter`“, der die Zählung schon vorsah).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/technik-pruefer.md`: „grünes lokales Profil“, „Hilfsfunktionen und Ziele aus Listen“.
