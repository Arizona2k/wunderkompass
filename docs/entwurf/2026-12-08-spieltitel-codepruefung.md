# Code-Prüfung „Spieltitel nach dem Neuladen“ (08.12.2026)

Bericht des `code-pruefer` zum PR „Spieltitel bleibt nach dem Neuladen im Bild“, geprüfter Stand `2dc363e` (nur lesen, keine Browser-Läufe, weil parallel die Prüfkette lief). Gekürzt auf Befunde und Begründung; was daraus wurde, steht unten.

## Ergebnis

Mit Änderungen bereit. Die Korrektur in `app/hash-route.ts` stimmt, kein Weg geht dadurch kaputt. Vor dem Merge fehlt ein Testschritt für den Weg, der jetzt nur noch über einen Mechanismus läuft, dazu drei kleine Ungenauigkeiten.

## Befunde

**V1 (vor dem Merge beheben): „Neuladen im Spiel, gemerkter Knopf ist da“ hat keinen Test mehr, nur Proben in `.qa-output/`.** Bisher stellten dort zwei Wege her (`useHashRoute` und `scheduleRouteRestoreNachLaden`), jetzt nur noch `scheduleRouteRestoreNachLaden` (`app/earth-explorer.tsx`, Effekt mit dem Regex auf `game-knowledge-|order-knowledge-|game-route-`). Keine Suite lädt im Spiel neu, während der Eintrag einen gemerkten Spielknopf hat: `playground` lädt bei frisch geöffnetem Spiel neu (keine Rollstelle), `playground` und `spiel-auswahl` laden auf der Karte neu und gehen dann zurück (kein neues Dokument). Bricht später jemand den Effekt, landet der Fokus nach dem Neuladen auf `body`, und keine Suite wird rot. Vorschlag: in `wissenVertiefenNachLaden` vor „Nächste Aufgabe“ neu laden und den Fokus auf „Wissen vertiefen“ und die Lage des Knopfs prüfen, vor dem Init-Skript mit den angehaltenen Bildern; einmal gegen einen Build ohne den Effekt proben.

**K1 (klein): Die Wege-Tabelle beschreibt den Stufenwechsel falsch.** `title` hängt nicht an der Stufe (`learning-games.tsx`, `world-games.tsx`, `advanced-games.tsx` geben den Spielnamen), und `GameShell` hängt sich beim Stufenwechsel nicht neu ein. Beim Stufenwechsel rollt also niemand; „unverändert“ stimmt, die Spalte „Vorher“ nicht.

**K2 (klein, nicht durch diesen PR): „Zurück ins Spiel nach Neuladen woanders, über die Leiste“ hat weiter zwei Rollwege ohne feste Reihenfolge.** Nach dem Neuladen auf einer Karte und Zurück ist `initial` falsch; `useHashRoute` stellt im nächsten Bild `wunderScroll` her, das Spiel lädt erst danach nach und `game-shell` rollt zum Titel. Der gemerkte Fokus ist dort ein Knopf der Leiste, darum greift `scheduleRouteRestoreNachLaden` nicht. Je nach Tempo: Titel oben oder die eigene gemerkte Stelle; beides vertretbar (keine fremde Stelle), aber dieselbe Fehlerart. Aus dem Code, nicht gemessen.

**K3 (klein): PR-Text.** Der Eintrag in „Was ist neu?“ heißt „Zurück aus dem Spiel“ (`app/kern/neuigkeiten.ts`), nicht „Zurück im Spiel“. Die grünen Engine-Läufe mit der Korrektur liefen auf `a2fcb61+geändert` (vor dem Commit `fc9bd42`), zwei der drei gebremsten WebKit-Läufe ebenso; der Unterschied zum Kopf betrifft nur Unterlagen. Der PR-Text soll den Stand der Läufe nennen; als Beleg für den Kopf zählen die Prüfkette und die Engine-Schnellprüfung.

## Geprüft und in Ordnung (Auszug)

- `initial` greift nur beim ersten Effektlauf der Instanz in `earth-explorer.tsx`; kein StrictMode, also kein doppelter erster Lauf. Die übrigen Instanzen von `useHashRoute` sind nicht betroffen (`world-view.tsx` nur in der Welt-Ansicht, sonst `restore=false`).
- Wege: Kachel „Spielen“, Zurück/Vor ohne Neuladen, Neuladen frisch geöffnet, Neuladen vor und nach „Nächste Aufgabe“, unbekannte Spiel-Adresse, alte Links, Lernrouten, Wissensbuch und Karten (über `navigateHash`, nie mit `initial`): wie in der Wege-Tabelle. Alle drei Spielfamilien rendern `GameShell`; `spiel-fokus.ts` rollt nur nach Eingaben. Beim Neuladen vor „Nächste Aufgabe“ läuft der `useLayoutEffect` von `GameShell` im selben Commit, also vor dem Bild von `scheduleRouteRestoreNachLaden`: Die Reihenfolge ist fest.
- Kein Test erwartet nach dem Neuladen im Spiel die alte Rollstelle oder den Fokus auf dem Lernbereich; kein Unit-Test prüft `useHashRoute`.
- `bilderBisZumSpielraum`: Reihenfolge, `cancelAnimationFrame` für gehaltene, freigegebene und gelaufene Nummern richtig; kann nicht hängen (spätestens nach 3 s frei); verfälscht keine anderen Schritte, weil das Init-Skript erst vor dem letzten Neuladen hinzukommt. Playwright übernimmt in der Hauptwelt (`waitForFunction`, `evaluate`) das überschriebene `requestAnimationFrame`, Locator-Wartezeiten nicht; hier harmlos.
- Pass, IDs, Hash-Links unverändert. Unit-Tests in einer Kopie von `2dc363e`: 708 von 708; `--liste spiel-auswahl` Exit 0.
- Fehlerliste: Die Verdichtung streicht kein Gegenmittel.

## Ideen

1. Veraltete Merker im Eintrag beim Aufgabenwechsel löschen (`history.replaceState` ohne `wunderScroll` und `wunderFocus`), statt sie beim Laden zu umgehen: Kommt dieselbe Frage in einer späteren Runde wieder oder die Wissensroute auf dem Abschlussbild (`game-route-…`), findet `scheduleRouteRestoreNachLaden` den Knopf wieder und rollt nach dem Neuladen zur Stelle einer früheren Runde.
2. „Erstes Laden der Seite“ als Merker auf Modulebene statt `useRef` je Instanz: `WorldView` hängt sich nach einem Pass-Import mit neuem `key` neu ein und hält das für ein Laden der Seite.

## Für meine Anleitung

1. Entfernt ein PR einen von zwei Wegen, die dasselbe herstellen: prüfen, ob der verbleibende Weg einen eigenen Testschritt hat. Proben in `.qa-output/` gehen mit dem Chat verloren.
2. Playwright übernimmt in der Hauptwelt überschriebene Zeitgeber aus Init-Skripten, Locator-Wartezeiten nicht.

## Was daraus wurde

- V1: Testschritt in `wissenVertiefenNachLaden` eingebaut (Neuladen vor „Nächste Aufgabe“, Fokus auf „Wissen vertiefen“, Knopf im Bild), vor dem Init-Skript mit den angehaltenen Bildern. Gegen einen Build, der die Wiederherstellung nur beim Laden in ein Spiel auslässt, rot an genau diesem Schritt (Chromium); mit der Korrektur grün in drei Engines, dazu gebremst ([Bericht](2026-12-08-spieltitel-nach-neuladen.md), Abschnitt „Test“).
- K1, K2: Wege-Tabelle im Bericht berichtigt (Stufenwechsel: niemand rollt; Leiste: zwei Roller, in der Probe Titel oben).
- K3: PR-Text berichtigt (Name des Eintrags, Stände der Läufe).
- Idee 1 und 2: zusammen mit K2 und dem älteren Punkt „Vor → Zurück ohne Neuladen, Knopf fehlt“ ein Punkt im BACKLOG („Rollwege im Spiel aufräumen“).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md` („Entfernt ein PR einen von zwei Wegen, die dasselbe herstellen“, „Locator-Wartezeiten nicht“).
