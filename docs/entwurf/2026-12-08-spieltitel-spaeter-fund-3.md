# Dritter später Fund in PR #144: Klick in den Fuß der Startseite verpufft (`offline-cold`, Firefox)

Stand 08.12.2026. Geschrieben von Claude; geprüft vom `technik-pruefer` (Bericht unten, sobald er da ist).

## Was rot war

- Engine-Schnellprüfung Firefox auf dem Kopf `096e8571` (CI-Lauf 48050055674, Job 147421177623, gebaut auf dem Merge-Stand `2efb42c`).
- `FAIL offline-cold 60.6 s [firefox]`: `locator.waitFor: Timeout 58500ms exceeded`, gewartet auf „Deine Lernwelt ist offline vorbereitet.“ (`tests/browser/offline-cold.mjs`, Zeile 49 im alten Stand).
- Pflicht-Check und WebKit waren grün. Der Fehler kommt nicht aus diesem PR: Die Stelle hat PR #144 nicht geändert, und der Test klickte schon vorher so.

## Ursache, mit Belegen

Der Klick auf „Für offline vorbereiten“ kam gleich nach `ready`. Dieser Knopf steht im Fuß der Startseite. Unter dem Knopf laden noch Teile der Startseite nach, und die schieben den Fuß nach unten. Kam das zwischen Drücken und Loslassen, landete das Loslassen woanders. Der Klick verpuffte, aber Playwright meldete trotzdem Erfolg. So lief erst das Warten in der nächsten Zeile nach 58,5 s ab.

Belege:

1. **Profil des CI-Laufs** (Artefakt, Firefox-Profil `offline-profile`):
   - In `serviceworker.txt` steht keine Anmeldung eines Workers, im Cache-Ordner der Seite liegt nichts. `prepare()` lief also nie, der Klick kam nicht an.
   - In `sessionstore.jsonlz4` (entpackt) ist die Seite bis zum Fuß gerollt. Playwright rollt vor dem Klick zum Knopf. Danach wuchs die Seite noch.
2. **Mechanik nachgestellt:** Schiebt ein Skript beim Drücken 300 px Inhalt über den Fuß, landen Loslassen und Klick auf einem `DIV`, nicht auf dem Knopf. Playwright meldet Erfolg, das Vorbereiten startet nicht. Das geschah 2 von 2 Mal.
3. **Mit langsamem Netz nachgestellt:** Nachgeladene Teile und Bilder kamen dabei bis zu einigen hundert ms verzögert.
   - Der einfache Klick traf die Seite, als sie noch rund 1100 px kürzer war als am Ende. Verloren ging er dabei lokal nicht: 0 von 6, ohne Bremse 0 von 12. Den Verlust selbst zeigte nur die Probe in Punkt 2.
   - Mit `klickNachRuhe` kam der Klick immer erst nach dem letzten Wachsen: 0 von 6 und 0 von 8 verloren.
4. **Dasselbe Muster gab es schon:** am 24.11.2026 im Fuß der Startseite (CI-Lauf 45397127026, Firefox). Die App-Ursache steht seitdem im BACKLOG unter „Fuß der Startseite springt nach dem Laden um über 1000 px“. Damals bekamen nur die gemeldeten Tests `klickNachRuhe`. `offline-cold` und zwei Stellen in `audit-ui` klickten weiter direkt.

## Gegenmittel (in diesem PR)

- `tests/browser/offline-cold.mjs`: Der Klick geht über `klickNachRuhe`. Ein Kommentar nennt Grund und Lauf.
- `tests/browser/audit-ui.mjs`: Beide Klicks auf „Für Eltern“ im Fuß gehen über `klickNachRuhe`.
- **Sperrklinke** in `tests/browser-tasten.test.mjs`: Ein direkter `.click()` oder `.tap()` auf ein Ziel im Fuß hält den Unit-Test an. Erkannt werden `contentinfo`, `.offline-learning`, „Für offline vorbereiten“ und „Für Eltern“, auch über eine Variable. Dazu kommt ein Test mit 5 erkannten und 5 nicht erkannten Schreibweisen.
  - Gegen den alten Stand meldet die Sperrklinke genau die drei Stellen von oben.
  - Ausnahme mit Grund: `offline-resilience.mjs` mit 3 Stellen. Dort hält der Test im nativen Lauf selbst eine Anfrage der Seite fest, und `klickNachRuhe` würde 20 s warten und scheitern. Die Lösung steht im BACKLOG unter „Klick in den Fuß bei festgehaltener Anfrage“.
- **Fehlerliste:** Der Eintrag „Eingabe, während die Seite noch rollt oder den Fokus setzt“ hat jetzt den sechsten Fall, die Sperrklinke im Fuß und den Hinweis, mit langsamem Netz nachzustellen. Damit die Zeile unter 1000 Bytes bleibt, ist ihr Anlass gekürzt. Die alte Fassung steht unten.
- **BACKLOG:** Der Eintrag zum springenden Fuß hat den dritten Fall und eine Empfehlung. Neu ist der Eintrag „Klick in den Fuß bei festgehaltener Anfrage“.

Gelaufen vor dem Commit (lokal, am Stand mit den Änderungen):
- `offline-cold` in Firefox und in Chromium: grün.
- `journeys` (Vollprüfung): Der Lauf stand beim Schreiben noch aus. Das Ergebnis steht im CHANGELOG und im PR-Text.
- Unit-Tests in `tests/browser-tasten.test.mjs`: 7 von 7 grün.

## Für Kinder

Ein Kind kann genauso danebentippen. Auf einem langsamen Handy rutscht der Fuß spät an seinen Platz, und ein Tipp genau dazwischen geht ins Leere. Behoben ist das nur in den Tests, die Ursache in der App bleibt.

**Empfehlung:** Die nachgeladenen Teile der Startseite bekommen Platzhalter mit fester Mindesthöhe. Das kommt als eigener kleiner PR mit dem `design-pruefer`, bald (BACKLOG, Eintrag zum springenden Fuß).

## Alte Fassung des Fehlerlisten-Eintrags (vor dem Kürzen)

- **Eingabe, während die Seite noch rollt oder den Fokus setzt** (Startseite, PR #135, B1, PR #144; fünfmal): Ein Klick verpuffte zwischen Drücken und Loslassen (auch beim Einhängen eines Spiels), ein Enter traf „Nächste Aufgabe“, eine Kopie ließ die Warte-Zeile des Vorbilds weg. Der Rest der Zeile (Gegenmittel, Stellen, Lesen gegen das Vorbild, Zustand beim Fehlschlag) steht unverändert in der neuen Fassung.
