# Spieltitel nach dem Neuladen (08.12.2026)

Kleiner App-PR zum BACKLOG-Punkt „Spieltitel nach dem Neuladen über dem Bildrand“ (Stresslauf zu PR #142). Dieser Bericht hält Ursache, Korrektur, Wege und Belege fest, dazu den Verlauf, den die Verdichtung der Fehlerliste gestrichen hat.

## Ursache

Lädt man ein Spiel nach „Nächste Aufgabe“ neu, rollen zwei Wege ohne feste Reihenfolge:

- `useHashRoute` (`app/hash-route.ts`) stellt beim ersten Laden im nächsten Bild die gemerkte Rollstelle des Eintrags her (`wunderScroll`, über `scheduleRouteRestore` und `restoreRouteView`). Die Stelle stammt aber aus der Zeit, als man das Spiel zuletzt verließ, meist aus der Aufgabe davor.
- Der Spielraum (`app/game-shell.tsx`) rollt seinen Titel beim Einhängen ins Bild (`useLayoutEffect`). Das Spiel lädt nach dem Neuladen erst nach und wartet auf den Pass, darum hängt es sich irgendwann später ein.

Wer zuletzt kam, gewann. Auf schnellen Rechnern kam die Wiederherstellung meist zuerst und lief ins Leere, dann stand der Titel oben. Mit langsamen Bildern kam sie danach, und der Titel lag 179 bis 234 px über dem Bildrand.

Ein dritter Roller ist die eigene Wiederherstellung des Browsers beim Neuladen (`history.scrollRestoration` ist nirgends gesetzt). Ihre Stelle stammt aus der laufenden Aufgabe, darum ist sie harmlos; gemessen ist sie nicht (Schlussprüfung S4).

## Korrektur

- Nach dem Laden der Seite in einem Spiel (`games/…`, erster Durchlauf von `useHashRoute`) stellt `useHashRoute` nichts mehr her, auch keine gemerkte Rollstelle. Die gemerkte Stelle kommt nur noch über `scheduleRouteRestoreNachLaden`, und nur, wenn der gemerkte Knopf („Wissen vertiefen“, `game-knowledge-…`, `order-knowledge-…`, `game-route-…`) erscheint. Der erscheint erst, wenn der Spielraum schon gerollt hat. So gibt es nach dem Laden nur noch einen Weg, der nach dem Spielraum rollt.
- Kleine Folge: Nach dem Neuladen in einem Spiel mit gemerkter Rollstelle, aber ohne gemerkten Spielknopf, bleibt der Fokus auf der Seite (`body`) statt auf dem Lernbereich. Das war beim Neuladen eines frisch geöffneten Spiels schon immer so (Kommentar über `fokusImFrischenSpiel`).

## Test

`wissenVertiefenNachLaden` in `tests/browser/spiel-auswahl.mjs` hält vor dem letzten Neuladen alle Bilder der Seite an, bis der Spielraum steht (`bilderBisZumSpielraum`, höchstens 3 s). So kommt die alte Wiederherstellung sicher nach dem Rollen des Spielraums, wie auf einem langsamen Gerät, und der Fehler zeigt sich ohne Bremse.

| Lauf | Ergebnis |
|---|---|
| Neuer Test gegen den alten Stand (`a2fcb61`), ungebremst | rot in WebKit (−206 px), Chromium (−234 px), Firefox (−207 px); Werte aus der Testausgabe, nachgesehen im Protokoll des Chats |
| Alter Test gegen den alten Stand, mit `QA_FRAME_DELAY_MS=150` in WebKit | 1 von 3 rot (−206 px); im BACKLOG standen 3 von 3, der Zufall im Zeitablauf reicht also nicht als Beleg. Beim dritten Lauf ist nicht sicher, ob er schon die neue Testfassung las (sie entstand während der Läufe). |
| Neuer Test mit Korrektur, ungebremst | grün in WebKit, Chromium und Firefox (Stand `a2fcb61+geändert`, Code gleich wie in `fc9bd42`) |
| Neuer Test mit Korrektur, `QA_FRAME_DELAY_MS=150` in WebKit | 3 von 3 grün (einer auf `fc9bd42`, zwei auf `fc9bd42+geändert`, wobei nur Unterlagen offen waren) |
| Schritt „Neuladen vor Nächste Aufgabe“ (Code-Prüfung V1) gegen einen Build, der die Wiederherstellung nur beim Laden in ein Spiel auslässt (Probe in einem Nebenordner, `__imSpielGeladen` in `app/earth-explorer.tsx`) | rot an genau diesem Schritt (Chromium, Warten auf den Fokus); der Schritt W2 davor blieb grün |
| Derselbe Schritt mit Korrektur (`97eec6f`, Build von `2dc363e`, gleicher App-Code) | grün in Chromium, Firefox und WebKit, gebremst in WebKit grün; je drei gebremste Läufe in Firefox und WebKit (`QA_FRAME_DELAY_MS=150`, `QA_TASTEN_PAUSE_MS=300`, auf `97eec6f` plus Unterlagen): 6 von 6 grün, kein Hinweis auf eine Freigabe nach Frist; die Frist von `scheduleRouteRestoreNachLaden` reicht also auch unter Last (Schlussprüfung, Frage 1) |

## Alle Wege

Gemessen mit zwei Proben gegen den Build mit der Korrektur (1280 × 600 px, `reducedMotion`, alle drei Engines). Die Proben lagen nur in `.qa-output/` und sind nicht im Repository; ihre Ausgaben:

- Zurück über die Leiste nach Neuladen in der Welt-Übersicht: in allen drei Engines `y` 109, Titel 18 px unter dem oberen Rand, im Eintrag gemerkte Stelle 0, kein neues Dokument. Die „gehaltene“ Fassung hielt hier nichts an, weil das Init-Skript nur bei einem neuen Dokument wirkt (Schlussprüfung V1); sie zählt nicht.
- Neuladen vor „Nächste Aufgabe“ (gemerkter Knopf da), ungebremst und mit angehaltenen Bildern: Rollstelle nach dem Neuladen gleich der gemerkten (Chromium 334 und 307, Firefox 306,3 und 435,5, WebKit 306 und 333), Fokus auf „Wissen vertiefen“; der Spieltitel liegt dabei gewollt oberhalb des Bildes (−179 bis −309 px), weil die gemerkte Stelle die des Knopfs ist.

Nicht gemessen: normale Bewegung (`scroll-behavior: smooth` in `app/globals.css`) und 390 px (Schlussprüfung S3). Nach dem Code rollt nach dem Laden in ein Spiel ohne gemerkten Knopf nur noch der Spielraum, also erwarte ich dort überall „Titel oben“.

| Weg | Vorher | Jetzt |
|---|---|---|
| „Spielen“ auf einer Kachel | Titel oben, Fokus auf dem Lernbereich | unverändert |
| Zurück oder Vor in ein Spiel, ohne Neuladen dazwischen | gemerkte Stelle | unverändert (kein erstes Laden); fehlt dabei der gemerkte Knopf, liegt der Titel weiter über dem Rand (BACKLOG „Vor → Zurück ohne Neuladen, Knopf fehlt“, jetzt Teil von „Rollwege im Spiel aufräumen“) |
| Zurück ins Spiel nach Neuladen auf einer anderen Seite (Leiste oder „Wissen vertiefen“) | wie Zurück | unverändert: Die Probe zeigt in allen drei Engines, dass dabei kein neues Dokument lädt (eine Marke am `window` blieb erhalten). Mit „Wissen vertiefen“ kommt der Fokus auf den Knopf (W2, Test grün). Über die Leiste rollen dort weiter zwei Wege ohne feste Reihenfolge, wenn das Spiel erst nachladen muss (Code-Prüfung K2). In der Probe war die gemerkte Stelle 0 und der Titel stand oben (18 px); mit einer anderen gemerkten Stelle wäre es je nach Tempo der Titel oder diese Stelle, beides aus diesem Spiel. Punkt im BACKLOG („Rollwege im Spiel aufräumen“). |
| Neuladen eines frisch geöffneten Spiels (Eintrag ohne gemerkte Rollstelle) | nichts, Titel oben | unverändert |
| Neuladen vor „Nächste Aufgabe“, gemerkter Knopf da | beide Wege, Ende: gemerkte Stelle, Fokus auf dem Knopf | nur `scheduleRouteRestoreNachLaden`; Probe: gleiche Rollstelle wie vorher und Fokus auf dem Knopf, in allen drei Engines, ungebremst und gehalten; seit der Code-Prüfung (V1) auch ein Schritt in `wissenVertiefenNachLaden` |
| Neuladen nach „Nächste Aufgabe“ (der Fehler) | je nach Tempo Titel oder alte Stelle | Titel oben (Test) |
| Neuladen mit gemerkter Rollstelle, ohne gemerkten Spielknopf | je nach Tempo Titel oder gemerkte Stelle | Titel oben, Fokus bleibt auf der Seite (aus dem Code, nicht eigens gemessen) |
| Stufenwechsel im Spiel | niemand rollt (`title` ist der Spielname, der Spielraum hängt sich nicht neu ein) | unverändert |
| Alte und fremde Links (`#games/…` von außen) | Eintrag ohne gemerkte Stelle, nichts | unverändert |

Pass, IDs und Links ändern sich nicht.

## Verlauf, den die Fehlerliste gestrichen hat

Für die neue Zeile „Zwei Rollwege ohne feste Reihenfolge“ wurden Paare aus dem Vorrat zusammengelegt (Technik-Prüfung der gekürzten Fehlerliste, [Bericht](2026-12-07-werkzeug-e5-fehlerliste-pruefung.md), „Doppeltes als Vorrat für den Deckel“) und zwei Anlässe und ein Beispiel gekürzt. Kein Gegenmittel und kein Test fällt weg. Die alten Zeilen im Wortlaut:

- „**Spieltester traf das falsche Spiel** (25.11.2026): „Tierdetektiv“ passte auf zwei Spiele. Gegenmittel: Spieltester-Aufträge nennen das Spiel mit genauem Namen, Datei und Weg dorthin.“
- „**Spielnamen im Helfer-Auftrag aus dem Gedächtnis** (Zurück im Spiel, 02.12.2026): Der Auftrag nannte Spiele, die anders heißen; ein Helfer sucht dann das falsche oder meldet eine Sackgasse, die es nicht gibt. Gegenmittel: sichtbare Namen in Aufträgen, Plänen und PR-Texten aus der App kopieren, nie aus Komponenten- oder Dateinamen ableiten (…); Satz in der Anleitung des `karten-autor`.“
- „**Kartentext geändert, Exporte vergessen** (Schriften, 01.12.2026): Erst `pnpm run check` meldete die veralteten Exporte, die Kette lief zweimal. Gegenmittel: bei jeder Textänderung `pnpm run export:data` (`CLAUDE.md`, Arbeitsablauf Punkt 4), danach `pnpm test`, bevor die lange Kette startet.“
- „**Text oder Aufbau geändert, Tests vergessen:** Gegenmittel: alle betroffenen Tests in einem Durchgang suchen, nach dem Wortlaut und nach dem Auslöser (`CLAUDE.md`, Arbeitsablauf Punkt 4).“
- „**Modellname in nachgetragenem PR-Text** (Nachprüfung PR #132, 01.12.2026): Gegenmittel: Der Text-Wächter hält PR-Texte und Kommentare mit Modellnamen an (`.claude/hooks/text-waechter.mjs`); der `schluss-pruefer` liest den PR-Text bei jeder Nachprüfung neu (Punkt 9).“
- „**Modellname in Betreffzeilen und Messwerten** (Technik-Prüfung zu Fleisch-Paket 1, 01.12.2026): Gegenmittel: Der Push-Wächter hält Betreffzeilen mit Modellnamen an, `tests/unterlagen.test.mjs` den CHANGELOG; in Messwerten „nur der `schluss-pruefer`“ statt eines Modellnamens.“
- Aus „Pass gelesen, bevor die Seite ihn schrieb“ gestrichen: „vorher nur Kommentar in `learning-tasks`, `connected-discoveries`“.
- Aus „CI-Skript nur mit Ersatzprogrammen geprüft“ gestrichen: „(hier `--anlegen`, dann ohne Netz mit `--nur-cache`)“.
- Aus „Schließen läuft vor dem Start eines Kindes“ gestrichen: „nach Neuladen und „Spielen“ blieb das Spiel offen“ (steht im BACKLOG „Spielen gleich nach dem Neuladen“).

Für den Schreibfall in „Pass gelesen, bevor die Seite ihn schrieb“ (später Fund im Pflicht-Check, siehe [Technik-Prüfung](2026-12-08-spieltitel-technik-spaeter-fund.md)) ging eine weitere Zeile kurz in „Haken auf angenommenen Schreibweisen“ auf; ihr alter Wortlaut:

- „**Sicherheitsannahme über ein fremdes Werkzeug nicht geprobt** (Schlussprüfung Werkzeug-PR A1, 03.12.2026): apt vergleicht ein schon abgelegtes Paket nur nach der Größe, nicht nach der Prüfsumme. Gegenmittel: Eine Sicherheitsaussage über ein fremdes Werkzeug wird vor dem Bau echt geprobt oder als Annahme gekennzeichnet (Anleitung des `code-pruefer`, Punkt 4).“
