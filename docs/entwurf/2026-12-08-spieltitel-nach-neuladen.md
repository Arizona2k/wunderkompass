# Spieltitel nach dem Neuladen (08.12.2026)

Kleiner App-PR zum BACKLOG-Punkt „Spieltitel nach dem Neuladen über dem Bildrand“ (Stresslauf zu PR #142). Dieser Bericht hält Ursache, Korrektur, Wege und Belege fest, dazu den Verlauf, den die Verdichtung der Fehlerliste gestrichen hat.

## Ursache

Lädt man ein Spiel nach „Nächste Aufgabe“ neu, rollen zwei Wege ohne feste Reihenfolge:

- `useHashRoute` (`app/hash-route.ts`) stellt beim ersten Laden im nächsten Bild die gemerkte Rollstelle des Eintrags her (`wunderScroll`, über `scheduleRouteRestore` und `restoreRouteView`). Die Stelle stammt aber aus der Zeit, als man das Spiel zuletzt verließ, meist aus der Aufgabe davor.
- Der Spielraum (`app/game-shell.tsx`) rollt seinen Titel beim Einhängen ins Bild (`useLayoutEffect`). Das Spiel lädt nach dem Neuladen erst nach und wartet auf den Pass, darum hängt es sich irgendwann später ein.

Wer zuletzt kam, gewann. Auf schnellen Rechnern kam die Wiederherstellung meist zuerst und lief ins Leere, dann stand der Titel oben. Mit langsamen Bildern kam sie danach, und der Titel lag 179 bis 234 px über dem Bildrand.

## Korrektur

- Nach dem Laden der Seite in einem Spiel (`games/…`, erster Durchlauf von `useHashRoute`) stellt `useHashRoute` nichts mehr her, auch keine gemerkte Rollstelle. Die gemerkte Stelle kommt nur noch über `scheduleRouteRestoreNachLaden`, und nur, wenn der gemerkte Knopf („Wissen vertiefen“, `game-knowledge-…`, `order-knowledge-…`, `game-route-…`) erscheint. Der erscheint erst, wenn der Spielraum schon gerollt hat. So gibt es nach dem Laden nur noch einen Weg, der nach dem Spielraum rollt.
- Kleine Folge: Nach dem Neuladen in einem Spiel mit gemerkter Rollstelle, aber ohne gemerkten Spielknopf, bleibt der Fokus auf der Seite (`body`) statt auf dem Lernbereich. Das war beim Neuladen eines frisch geöffneten Spiels schon immer so (Kommentar über `fokusImFrischenSpiel`).

## Test

`wissenVertiefenNachLaden` in `tests/browser/spiel-auswahl.mjs` hält vor dem letzten Neuladen alle Bilder der Seite an, bis der Spielraum steht (`bilderBisZumSpielraum`, höchstens 3 s). So kommt die alte Wiederherstellung sicher nach dem Rollen des Spielraums, wie auf einem langsamen Gerät, und der Fehler zeigt sich ohne Bremse.

| Lauf | Ergebnis |
|---|---|
| Neuer Test gegen den alten Stand (`a2fcb61`), ungebremst | rot in WebKit (−206 px), Chromium (−234 px), Firefox (−207 px) |
| Alter Test gegen den alten Stand, mit `QA_FRAME_DELAY_MS=150` in WebKit | 1 von 3 rot (−206 px); im BACKLOG standen 3 von 3, der Zufall im Zeitablauf reicht also nicht als Beleg. Beim dritten Lauf ist nicht sicher, ob er schon die neue Testfassung las (sie entstand während der Läufe). |
| Neuer Test mit Korrektur, ungebremst | grün in WebKit, Chromium und Firefox (Stand `a2fcb61+geändert`, Code gleich wie in `fc9bd42`) |
| Neuer Test mit Korrektur, `QA_FRAME_DELAY_MS=150` in WebKit | 3 von 3 grün (einer auf `fc9bd42`, zwei auf `fc9bd42+geändert`, wobei nur Unterlagen offen waren) |

## Alle Wege

Gemessen mit zwei Proben gegen den Build mit der Korrektur (1280 × 600 px, alle drei Engines, jeweils ungebremst und mit angehaltenen Bildern bis zum Spielraum). Die Proben lagen nur in `.qa-output/` und sind nicht im Repository.

| Weg | Vorher | Jetzt |
|---|---|---|
| „Spielen“ auf einer Kachel | Titel oben, Fokus auf dem Lernbereich | unverändert |
| Zurück oder Vor in ein Spiel, ohne Neuladen dazwischen | gemerkte Stelle | unverändert (kein erstes Laden) |
| Zurück ins Spiel nach Neuladen auf einer anderen Seite (Leiste oder „Wissen vertiefen“) | wie Zurück | unverändert: Die Probe zeigt in allen drei Engines, dass dabei kein neues Dokument lädt (eine Marke am `window` blieb erhalten). Mit „Wissen vertiefen“ kommt der Fokus auf den Knopf (W2, Test grün). Über die Leiste rollen dort weiter zwei Wege ohne feste Reihenfolge, wenn das Spiel erst nachladen muss: Titel oben oder die eigene gemerkte Stelle, je nach Tempo (Code-Prüfung K2, nicht gemessen; die gehaltene Probe hielt hier nichts an, weil kein neues Dokument lädt). Beides ist eine Stelle aus diesem Spiel; Punkt im BACKLOG. |
| Neuladen eines frisch geöffneten Spiels (Eintrag ohne gemerkte Rollstelle) | nichts, Titel oben | unverändert |
| Neuladen vor „Nächste Aufgabe“, gemerkter Knopf da | beide Wege, Ende: gemerkte Stelle, Fokus auf dem Knopf | nur `scheduleRouteRestoreNachLaden`; Probe: gleiche Rollstelle wie vorher und Fokus auf dem Knopf, in allen drei Engines, ungebremst und gehalten; seit der Code-Prüfung (V1) auch ein Schritt in `wissenVertiefenNachLaden` |
| Neuladen nach „Nächste Aufgabe“ (der Fehler) | je nach Tempo Titel oder alte Stelle | Titel oben (Test) |
| Neuladen mit gemerkter Rollstelle, ohne gemerkten Spielknopf | je nach Tempo Titel oder gemerkte Stelle | Titel oben, Fokus bleibt auf der Seite |
| Stufenwechsel im Spiel | niemand rollt (`title` ist der Spielname, der Spielraum hängt sich nicht neu ein) | unverändert |
| Alte und fremde Links (`#games/…` von außen) | Eintrag ohne gemerkte Stelle, nichts | unverändert |

Pass, IDs und Links ändern sich nicht.

## Verlauf, den die Fehlerliste gestrichen hat

Für die neue Zeile „Zwei Rollwege ohne feste Reihenfolge“ wurden Paare aus dem Vorrat zusammengelegt (Technik-Prüfung der gekürzten Fehlerliste, [Bericht](2026-12-07-werkzeug-e5-fehlerliste-pruefung.md), „Doppeltes als Vorrat für den Deckel“) und zwei Anlässe gekürzt. Kein Gegenmittel und kein Test fällt weg. Die alten Zeilen im Wortlaut:

- „**Spieltester traf das falsche Spiel** (25.11.2026): „Tierdetektiv“ passte auf zwei Spiele. Gegenmittel: Spieltester-Aufträge nennen das Spiel mit genauem Namen, Datei und Weg dorthin.“
- „**Spielnamen im Helfer-Auftrag aus dem Gedächtnis** (Zurück im Spiel, 02.12.2026): Der Auftrag nannte Spiele, die anders heißen; ein Helfer sucht dann das falsche oder meldet eine Sackgasse, die es nicht gibt. Gegenmittel: sichtbare Namen in Aufträgen, Plänen und PR-Texten aus der App kopieren, nie aus Komponenten- oder Dateinamen ableiten (…); Satz in der Anleitung des `karten-autor`.“
- „**Kartentext geändert, Exporte vergessen** (Schriften, 01.12.2026): Erst `pnpm run check` meldete die veralteten Exporte, die Kette lief zweimal. Gegenmittel: bei jeder Textänderung `pnpm run export:data` (`CLAUDE.md`, Arbeitsablauf Punkt 4), danach `pnpm test`, bevor die lange Kette startet.“
- „**Text oder Aufbau geändert, Tests vergessen:** Gegenmittel: alle betroffenen Tests in einem Durchgang suchen, nach dem Wortlaut und nach dem Auslöser (`CLAUDE.md`, Arbeitsablauf Punkt 4).“
- „**Modellname in nachgetragenem PR-Text** (Nachprüfung PR #132, 01.12.2026): Gegenmittel: Der Text-Wächter hält PR-Texte und Kommentare mit Modellnamen an (`.claude/hooks/text-waechter.mjs`); der `schluss-pruefer` liest den PR-Text bei jeder Nachprüfung neu (Punkt 9).“
- „**Modellname in Betreffzeilen und Messwerten** (Technik-Prüfung zu Fleisch-Paket 1, 01.12.2026): Gegenmittel: Der Push-Wächter hält Betreffzeilen mit Modellnamen an, `tests/unterlagen.test.mjs` den CHANGELOG; in Messwerten „nur der `schluss-pruefer`“ statt eines Modellnamens.“
- Aus „Pass gelesen, bevor die Seite ihn schrieb“ gestrichen: „vorher nur Kommentar in `learning-tasks`, `connected-discoveries`“.
- Aus „CI-Skript nur mit Ersatzprogrammen geprüft“ gestrichen: „(hier `--anlegen`, dann ohne Netz mit `--nur-cache`)“.
- Aus „Schließen läuft vor dem Start eines Kindes“ gestrichen: „nach Neuladen und „Spielen“ blieb das Spiel offen“ (steht im BACKLOG „Spielen gleich nach dem Neuladen“).
