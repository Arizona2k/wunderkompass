# STATUS

Stand: 03.12.2026. Kurz halten: ein Satz je fertigem Schritt, Verlauf in [CHANGELOG.md](CHANGELOG.md), Aufgaben in [BACKLOG.md](BACKLOG.md).

## Wo wir stehen

Fertig und in `test-live` (Einzelheiten im CHANGELOG; alter Stand mit allen Berichten in Commit `b53f75f`):
- Schritt 0 „Großputz“ (PR #96), Einordnung Katalog 2027 (PR #97, [Einordnung](docs/entwurf/2026-11-21-katalog-2027-einordnung.md)).
- Phase 1, Teilschritt 1 „Aussehen und Hülle“ (PR #99) und Teilschritt 2 „Wissenskarte“ (PR #102 bis #104), dazu die abgesicherte Arbeitsweise (PR #105).
- Teilschritt 3 „Kniffliger spielen“ ([Entwurf und Plan](docs/entwurf/2026-11-23-phase-1-teilschritt-3.md)): Arbeitssystem (PR #106), Teil A „Eine Stufe für alles“ (PR #107, [Entscheidungen](docs/entwurf/2026-11-23-teilschritt-3-teil-a-entscheidungen.md)), Folge-PR (PR #108), Stufen-Feinschliff (PR #109, [Entscheidungen](docs/entwurf/2026-11-24-stufen-feinschliff-entscheidungen.md)), Teil B Vorarbeiten (PR #110), Teil B PR 1 = Welt-Spiele mit Stufen (PR #111, [Entscheidungen 1 bis 18](docs/entwurf/2026-11-24-teil-b-entscheidungen.md)).
- Teil B PR 2 = Kreuz und quer und die Klassik-Spiele mit Stufen (PR #114, [Entscheidungen 19 bis 35](docs/entwurf/2026-11-24-teil-b-entscheidungen.md), [Design-Prüfung](docs/entwurf/2026-11-24-teil-b-pr2-design-pruefung.md)).
- Technik-PR nach den Analysen (PR #116): Speichern nach Fehlern mit wachsender Pause, eine Größengrenze für Sicherungen, feste Paketversionen.
- Personen-Rätsel „Wer war das?“ (PR #117, [Endfassung](docs/entwurf/2026-11-25-personen-raetsel-endfassung.md)): eigenes Rätsel für alle 36 Menschen, Entdecker liest Satz 1, Fallen nach Gebiet.
- „Auflösung und Rückmeldung im Blick“ (PR #118, [Endfassung](docs/entwurf/2026-11-25-spiel-aufloesung-endfassung.md)): kurze Auflösung je Person nach „Richtig!“, Tipps in Kinderton, Rückmeldung nach jeder Antwort ganz über der Leiste.
- Technik-Detektiv „So funktioniert die Erfindung“ (PR #119, [Endfassung](docs/entwurf/2026-11-25-technik-aufloesung-endfassung.md), [Nachtrag mit Entscheidungen](docs/entwurf/2026-11-25-technik-aufloesung-nachtrag-entwurf.md#7-entscheidungen)): kurze Auflösung für alle 24 Erfindungen (Smartphone erklärt Telefonieren und Rechnen), neuer Tipp, eigener Satz nach falscher Antwort, neue Frage nicht hinter der Leiste.
- Design-Umbau Schritt 1 „Farben, Fokus, Knöpfe“ (PR #120, [Bauplan](docs/entwurf/2026-11-25-umbau-schritt-1-bauplan.md), [Nachprüfung](docs/entwurf/2026-11-30-design-schritt1-nachpruefung-fable.md)): Kompass-Farben und Fokusrahmen, gleiche Knöpfe, neutrale Rückmeldekästen, Kreuz bei falschen Antworten; neue Prüfung `kontrast` im CI-Satz (Schrift auf ganzen Seiten in 16 Hauptansichten).
- Arbeitssystem „Haken und Kurzbefehle“ (PR #121, [Code-Prüfung](docs/entwurf/2026-11-30-haken-codepruefung.md), [Schlussprüfung](docs/entwurf/2026-11-30-haken-schlusspruefung-fable.md)): Push-Wächter, Wächter für lange Prüfungen, Start-, Zeit- und Sicherungs-Haken (`.claude/hooks/`), Kurzbefehle `/textrunde`, `/vorschau`, `/nach-merge`, `/sichern`, neuer Helfer `schluss-pruefer` (Pilot), [Helfer-Einsatzplan](docs/helfer-einsatzplan.md). Die Haken wirken in Chats, die nach dem Merge starten.
- Tierspiele „Darum stimmt es, und kniffligere Fallen“ (PR #123, Squash-Merge `df8fbf8`, [Entscheidungen zu Entwurf 2](docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-pruefung.md), [Schlussprüfung](docs/entwurf/2026-11-30-tier-pr-schlusspruefung.md)): Auflösungen für alle 48 Tiere in drei Spielen, sicher falsche Fallen, Profi beim Futter vorerst mit 18 Tieren, neuer Haken `prozess-waechter.mjs`. Der `schluss-pruefer` bleibt fest (Nutzer, 30.11.2026).
- Fleisch-Paket 1 „Raubtiere“ (PR #125, Merge `ba2d2c4e`, [Schlussprüfung mit Nachprüfung und Entscheidungen](docs/entwurf/2026-11-30-fleisch-paket-schlusspruefung.md)): echte Beute statt „Fleisch“ für Löwe, Gepard, Bengaltiger, Jaguar und Eisbär in „Wer frisst was?“, neue Fallen und Auflösungen, Karte Jaguar, Futter-Tipp; der Push-Wächter lintet vor jedem Push.
- Fleisch-Paket 2 „Zurück auf Profi“ (PR #133, Merge `b51b3e7`, [Schlussprüfung](docs/entwurf/2026-12-01-fleisch-paket-2-schlusspruefung.md), [Spieltest](docs/entwurf/2026-12-01-fleisch-paket-2-spieltest.md)): Giraffe, Panda, Koala, Honigbiene und Biber spielen auf Profi wieder mit (21 Tiere statt 17), mit genaueren Antworten, eigenem Tipp für Pflanzenfresser und Tests, die schlechte Fallen von selbst finden.
- Design-Umbau Schritt 2 „Schriften“ (PR #127, [Bauplan](docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md), [Schlussprüfungen](docs/entwurf/2026-12-01-schriften-schlusspruefung.md)): Textschrift „WunderKompass Text“ (Andika) und Bricolage Grotesque für Überschriften, Nunito entfernt; neue CI-Suiten `umbruch`, `umbruch-karten`, `umbruch-reisen` (Wortbrüche und Überlauf auf allen Karten und Reiseseiten); CI fragt den Ubuntu-Spiegel erst an (später Fund, [Technik-Prüfung](docs/entwurf/2026-12-01-paketspiegel-technik-pruefung.md)). Nachträge PR #128 und #130 (Messwerte), dazu #129 (`autoCompactWindow: 300000`).
- Werkzeug-PR „Beleg-Wächter und schnellerer Paketspiegel“ (PR #131, Merge `f44b7b2`, [Schlussprüfung](docs/entwurf/2026-12-01-beleg-waechter-schlusspruefung.md), [Technik-Prüfung zum späten Fund](docs/entwurf/2026-12-01-technik-pruefung-fokus-spaeter-fund.md)): Spiegel-Rennen vor jeder Browser-Installation; `pnpm run check` hält den grünen Commit fest; der Haken `beleg-waechter.mjs` hält Handstart der Vollprüfung, Merge und Auto-Merge an, solange nichts Grünes belegt ist; drei Suiten warten nach dem Schließen eines Dialogs auf den Fokus (`dialogSchliessen`).
- „Zurück im Spiel und ruhige Kacheln“ (PR #135, [Bauplan](docs/entwurf/2026-12-02-zurueck-im-spiel-bauplan.md), [Schlussprüfung](docs/entwurf/2026-12-02-zurueck-im-spiel-schlusspruefung.md), [Nachprüfung](docs/entwurf/2026-12-02-zurueck-im-spiel-nachpruefung.md), [Nachprüfung 2](docs/entwurf/2026-12-02-zurueck-im-spiel-nachpruefung-2.md), [Nachprüfung 3](docs/entwurf/2026-12-02-zurueck-im-spiel-nachpruefung-3.md), [Nachprüfung 4](docs/entwurf/2026-12-02-zurueck-im-spiel-nachpruefung-4.md), [Technik-Prüfung zum späten Fund](docs/entwurf/2026-12-02-zurueck-im-spiel-spaeter-fund-technik.md), [Spieltest](docs/entwurf/2026-12-02-zurueck-im-spiel-spieltest.md), [Vorausdenken](docs/entwurf/2026-12-02-technik-vorausdenken-zurueck.md)): Jedes offene Spiel hat eine eigene Adresse (`#games/<familie>/<id>`), Zurück führt dorthin, wo man herkam, Neuladen bleibt im Spiel; Stufenwechsel nach fertiger Runde startet eine neue Runde; nur noch ein „Fortsetzen“; keine klebenden Hover-Stile am Handy (Prüfung des gebauten CSS in `pnpm run build`); `--liste` beim Browser-Runner; gemergt wird erst bei 10 von 10.
- Bilder-Strang, erster Teil (PR #113): alle 24 KI-Tierbilder durch Fotos ersetzt, 8 Personen, Einbau-Werkzeug `scripts/foto-einbau.mjs`.
- **Entschieden am 25.11.2026:** Der Nutzer nimmt beide Empfehlungen an: die Regel „neue oder geänderte Vollprüfungs-Suite vor dem Commit selbst laufen lassen“ (jetzt in `CLAUDE.md`, Arbeitsablauf Punkt 4) und zwei Stilproben fürs Design, mit dem Auftrag „beim Design sei kreativ“.
- **Entschieden am 25.11.2026 (Design):** Der Nutzer folgt der Empfehlung: Stilprobe C „Kompass“ wird das neue Design, der Stempel kommt am Spielende. Dazu freie Hand bei Anordnung, Reihenfolge, Überschriften, Leisten und Darstellung, auch für künftige Erweiterungen (Regel „Gestaltung frei“ in `CLAUDE.md`).
- **Entschieden am 25.11.2026 (Nachtmodus):** Den Zeitpunkt entscheidet Claude; geplant als Umbau-Schritt 8 „Nachtkarte“ nach Schritt 7 ([Entwurf](docs/entwurf/2026-11-25-design-umbau.md), Abschnitt „Später: Schritt 8“).
- **Freigabe am 25.11.2026:** Der Nutzer gibt den [Design-Umbau-Entwurf](docs/entwurf/2026-11-25-design-umbau.md) frei und sein OK zum Merge für die kommenden PRs (Personen-Rätsel, „Auflösung und Rückmeldung im Blick“, Umbau-Schritte 1 bis 8, PR 3 und 4), jeweils nach grüner CI samt Engine-Schnellprüfung („du hast meine freigaben und auch mein ok“). Vorschau und Screenshots bekommt er weiterhin vor jedem Merge einer sichtbaren Änderung; Befunde des `code-pruefer` zum Entwurf fließen noch ein.
- **Entschieden am 25.11.2026 (Regel):** Der Nutzer nimmt die Empfehlung „Engine-Sonderverhalten“ an (jetzt in `CLAUDE.md`, Arbeitsablauf Punkt 4).
- **Merge-Freigabe des Nutzers** für alle Teil-B-PRs nach grüner CI samt Engine-Schnellprüfung; Abweichungen vom Plan vorher melden (Entscheidungen 11 und 19).
- **Entschieden am 01.12.2026 (stehendes „ok“):** Der Nutzer gibt sein „ok“ zum Merge dauerhaft, außer Claude hat Fragen oder der Nutzer muss etwas entscheiden (Regel und Ausnahmen in `CLAUDE.md`, „Git“).
- **Entschieden am 01.12.2026 (neuer Chat):** Ist alles fertig, was im Chat anstand (gemergt, `/nach-merge` durch, alles gesichert, nichts läuft mehr), kommt immer ein neuer Chat; vorher nicht, auch nicht nach einer automatischen Zusammenfassung (`CLAUDE.md`, „Neuer Chat“). Das „vorher nicht“ ist Claudes Lesart des Wortlauts; der Nutzer kann widersprechen.
- **Entschieden am 01.12.2026 (Reihenfolge nach Fleisch-Paket 2):** Der Nutzer folgt der Empfehlung („bin einverstanden … sei clever und gut und bau alles auf“): Nach Paket 2 kommen zuerst Verbesserungen an Design und Technik, die Kinder merken (Zurück-Geste im Spiel führt heute zur Startseite, vier Namensreihen für die Stufen, Design-Schritt 3 „Hülle“, leisere KI-Kennzeichnung), dazu schnellere Prüfungen und schlankere Helferrunden. Das nächste Lebensraum-Paket folgt später mit weniger Prüfrunden. Die genaue Reihenfolge steht unter „Nächster Schritt“ (nach dem Bericht „Vorausdenken“ des `technik-pruefer`).
- **Entschieden am 02.12.2026 (Werkzeug-PR):** nicht kürzen (Nutzer: „Wenn der Werkzeug-PR mehr Sachen hat, dann ist das so; ich will, dass es clean läuft.“). Alle Teile aus dem BACKLOG („Werkbank und Prüfwahl“) kommen hinein. Um 23:42 Uhr: in mehrere PRs nacheinander geteilt (Nutzer: „wenn du willst können wir auch teilen“); nach den Prüfungen des Bauplans acht: A1, A2, E, B1, B2, C, D, Pakete ([Bauplan](docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md)).
- **Entschieden am 02.12.2026, 12:04 Uhr (Weniger Papier, gleiche Strenge):** „ich finde deine Vorschläge gut, mach was du für richtig hältst, damit deine Arbeit und die darauffolgenden Arbeiten alle eine 10/10 werden.“ Umsetzung im Werkzeug-PR (BACKLOG, „Werkbank und Prüfwahl“). Die gekürzte `CLAUDE.md` sieht der Nutzer vor dem Merge neben der alten Fassung, mit einer Liste „alte Regel → wo sie jetzt steht“. Dazu gilt seit 12:01 Uhr: gemergt wird erst, wenn Claude von der eigenen Arbeit und den Befunden der Helfer überzeugt ist, 10 von 10 (`CLAUDE.md`, Arbeitsablauf Punkt 6 und „Stehendes ok“).
- **Entschieden am 30.11.2026 (Tier-PR):** Der Nutzer nahm die Empfehlung an, beim Futter vorerst 30 Tiere ohne Profi zu lassen und sie im Fleisch-Paket mit genaueren richtigen Antworten zurückzuholen („freigaben hast du mit meinem ok schon“).

## Adressen

- **Testseite** (`test-live`, alle benutzen nur diese): https://wunderkompass-git-c76589-interaktive-wissens-und-lernplattform.vercel.app/
- **Vorschau** (`vorschau`, eigener Pass, nur zum Ansehen): https://wunderkompass-git-f420d3-interaktive-wissens-und-lernplattform.vercel.app/
- Älterer Stand (`main`, nicht genutzt, nicht gebaut): https://wunderkompass.vercel.app/. Vercel baut nur `test-live` und `vorschau` (Tageslimit 100, Regeln in `CLAUDE.md`).

## Nächster Schritt

**Stand 03.12.2026, 00:40 Uhr:** Schritt 2, der Werkzeug-PR „Werkbank und Prüfwahl“, ist in Arbeit, geteilt in acht PRs nacheinander ([Bauplan](docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md), geprüft von `technik-pruefer` und `code-pruefer`; Entscheidungen dort unter „Prüfungen des Bauplans“). Es kommt alles, nichts wird gekürzt.
- **PR A1 „Browser-Pakete aus dem eigenen Cache“** (Branch `claude/zealous-bell-6g9150`): gebaut und gesichert. `scripts/ci-systempakete.sh` (Paketcache, Tempo-Wächter mit Spiegeltausch, Probe), `.github/workflows/paketcache.yml`, drei Browser-Jobs in `quality.yml`, Tests in `tests/ci-systempakete.test.mjs`; echt geprobt im Container. `code-pruefer` am Code ([Bericht](docs/entwurf/2026-12-03-werkzeug-a1-codepruefung.md)): Funde eingebaut (Schlüssel auch über `paketcache.yml`, Phased Updates, Auslöser `package.json`), Gegenprobe wiederholt (18 von 18 vom erwarteten Test erkannt). Offen: `pnpm run check` auf dem neuen Stand, `schluss-pruefer`, PR nach `test-live`, CI samt `paketcache.yml` im PR und Trefferweg ab dem zweiten Push, Merge mit dem stehenden „ok“, `/nach-merge`.
- **Danach:** A2 „Wächter“ (Unit-Tests vor dem Push, Modell- und Suitennamen, `#NNN`, Unterlagen-Wächter), E „Arbeitssystem-Paket“, B1 „Testhilfen“, B2 „Prüfwahl“, C „Fallen-Werkbank“, D „Weniger Papier, gleiche Strenge“ (wartet vor dem Merge auf den Blick des Nutzers), Pakete (Playwright 1.65.2 ab etwa 08.12.2026); dann Umbau-Schritt 3 „Hülle“.
- **Messwerte:** PR #136 („Nachtrag zu PR #135“) ist im CHANGELOG nachgetragen (Eintrag von PR A1).
- **Nie normal mergen:** `origin/claude/tender-goldberg-s4frcq` und `origin/claude/tier-aufloesung-vorbereitung` tragen zwei alte Commits mit Modellnamen in der Betreffzeile; beide werden nicht mehr benutzt.
- **Suche im Test:** Der seltene WebKit-Fehler „Getipptes war weg“ (BACKLOG) meldet jetzt den Zustand und legt ein Fehlerbild ab. Kommt er wieder, zuerst Bild und Meldung lesen.
- **Reihenfolge nach Fleisch-Paket 2** (Entscheidung vom 01.12.2026 oben, Empfehlung des `technik-pruefer`), je ein eigener PR:
  1. ~~„Zurück im Spiel und ruhige Kacheln“~~ fertig (PR #135).
  2. **Werkzeug-PR „Werkbank und Prüfwahl“ (in Arbeit, acht PRs nach dem [Bauplan](docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md)):** BACKLOG, Abschnitt gleichen Namens, ganz und nicht gekürzt (Entscheidung vom 02.12.2026 oben): Fallen-Werkbank, Prüfwahl nach Diff mit „Wer prüft das?“, `auditUiView` als eigene Suite im CI-Satz, Wächter für Modell- und Suitennamen, Unit-Tests vor dem Push, `passSchliessen` in allen Suiten, `tasteAuf` mit Sperrklinke und Tastenpause im Stresslauf (dazu das Rennen in `learning-tasks`), Installation in der CI bei langsamem Spiegel (als Erstes: am 02.12. zweimal rot, mit je einem anderen Spiegel; BACKLOG, „Paketspiegel: hängende Einzelpakete“), Zweck und Build-Kennung im Laufprotokoll, `--jobs 2` für große Läufe, Messwerte, Unterlagen-Wächter, „Weniger Papier, gleiche Strenge“ (gekürzte `CLAUDE.md` mit Liste „alte Regel → wo sie jetzt steht“, vor dem Merge dem Nutzer zeigen).
  3. **Umbau-Schritt 3 „Hülle“** mit Bauplan: ein Stufen-Baustein für alle sechs Namensreihen im Code (mit Plan für gespeicherte Kennungen `easy/medium/hard`), Rückweg-Baustein, KI-Kennzeichnung als leise Bildzeile, Rundgang-Skripte nach `scripts/rundgang/`. Parallel die Textrunde des Lebensraum-Pakets („Arktis“ zu oft als Falle, „Antarktis“ beim Axolotl, „Korallenriff“ bei der Schleiereule; BACKLOG) mit der Werkbank und weniger Prüfrunden.

Phase 1 hat sechs Teilschritte: 1 Hülle (fertig) · 2 Wissenskarte (fertig) · **3 Kniffliger spielen** · 4 Weltenseiten und Bilder · 5 Startseite und Sammlung · 6 Feinschliff.

1. **Tier-Auflösungen:** fertig (PR #123), Fleisch-Paket 1 fertig (PR #125), Fleisch-Paket 2 fertig (PR #133); das Lebensraum-Paket folgt nach Design und Technik (BACKLOG).
2. **Design-Umbau „Kompass“:** [Entwurf in sieben Schritten](docs/entwurf/2026-11-25-design-umbau.md) (freigegeben am 25.11.2026; Gegenlesen durch `code-pruefer`, Bericht `…-design-umbau-codepruefung.md`). Schritt 1 Farben, Fokus, Knöpfe (fertig, PR #120); 2 Schriften (fertig, PR #127) ([Vorprüfung](docs/entwurf/2026-11-30-schriften-vorpruefung.md): Pakete und Größen gemessen, Bricolage mit `opsz`, Größenbudget zweiteilig, Ersatzschrift-Werte). **Entschieden (Claude, 30.11.2026), Andika:** eigener, umbenannter Zuschnitt aus der unveränderten Schrift von SIL. Ein Name ohne „Andika“ und „SIL“, z. B. „WunderKompass Text“; der Urheberhinweis bleibt. Grund: Die Lizenz schützt den Namen, und die Fontsource-Dateien sind schon zugeschnitten. Quelle: Andika 7.000, `https://software.sil.org/downloads/r/andika/Andika-7.000.zip` (am 30.11.2026 erreichbar, 10 MB, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`). Sie enthält TTF und WOFF2 in Regular, Medium, SemiBold und Bold; ob Fließtext 400 oder 500 wird, entscheidet der Bauplan mit Bild. Werkzeug: `fonttools`, nur zum Erzeugen, exakt gepinnt. Die Ersatzschrift-Werte sind für 7.000 neu gerechnet, Fließtext wird 500 ([Bauplan](docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md), mit Bild). 3 Hülle; 4 Start und Welten; 5 Karte; 6 Spielbrett mit Stempel am Spielende; 7 Rest und Aufräumen. [Bestand im Code](docs/entwurf/2026-11-25-design-umbau-bestand.md).
3. **PR 3 = Aufgaben 10 und 12** („Rekorde der Natur“, „Wetter und Klima“, „Sortiere die Zeit“, kleine Spiele zusammenlegen) mit dem [Experten-Nachtrag](docs/entwurf/2026-11-24-stimmt-das-experte-nachtrag-endfassung.md), nach Umbau-Schritt 2 und vor Schritt 6. Dann PR 4 = Länder ([Ideen](docs/entwurf/2026-11-24-laender-spiele-ideen.md)).
4. **Bilder im Hintergrund** (BACKLOG Punkt 26): Mandela einbauen (`File:Nelson Mandela 1994.jpg`, [Bericht](docs/entwurf/2026-11-24-bilder-mandela.md)), dann Zeitreise und Erfindungen ([Nachsuche](docs/entwurf/2026-11-25-bilder-zeitreise-erfindungen-nachsuche.md)), vor Umbau-Schritt 4 ein freies Foto für „Wissenschaft & Weltall“.

## Helfer beim Einstieg

Gleich nach `/weiter` starten diese Helfer im Hintergrund (Regel „Helfer starten mit jedem Chat“ in `CLAUDE.md`; wann wer wieder läuft: [Helfer-Einsatzplan](docs/helfer-einsatzplan.md)). Hier bei jedem Meilenstein nachführen.
- `karten-autor`, `kinder-redaktion`, `stufen-pruefer`, `fakten-pruefer`: Fleisch-Paket 2 ist eingebaut und geprüft; wieder mit der Textrunde des Lebensraum-Pakets (parallel zu Umbau-Schritt 3, mit der Werkbank). Vorher nichts.
- `technik-pruefer`: „Vorausdenken“ lief am 02.12.2026 während „Zurück im Spiel“ (`docs/entwurf/2026-12-02-technik-vorausdenken-zurueck.md`), dazu nach dem späten Fund in PR #135 (`docs/entwurf/2026-12-02-zurueck-im-spiel-spaeter-fund-technik.md`; `tasteAuf` mit Sperrklinke und die Installationsdauer in der CI stehen für den Werkzeug-PR im BACKLOG); wieder frühestens am 03.12.2026 nach dem nächsten Merge mit App-, Inhalts-, Test- oder Werkzeugänderung, dazu nach jedem späten Fund. Beim Werkzeug-PR schon am Entwurf: Er kennt die Vorschläge V1 bis V3 und Ideen 1 und 2 und prüft, ob sie im Werkzeug-PR ankommen (Anleitung Punkt 9).
- `schluss-pruefer`: „Zurück im Spiel“ fünfmal geprüft (Schlussprüfung, Nachprüfungen 1 bis 4, die vierte zum späten Fund; PR #135); wieder beim Werkzeug-PR.
- `code-pruefer`: „Zurück im Spiel“ zweimal geprüft; wieder beim Werkzeug-PR (Haken, Skripte, Prüfwahl), am Entwurf und am fertigen Stand.
- `spieltester`: „Zurück im Spiel“ am Handy geprüft; wieder bei Umbau-Schritt 3 (Hülle).
- `design-pruefer`: Schriften sind geprüft; Rundgang über alle Bereiche am Handy fertig ([Bericht](docs/entwurf/2026-12-01-design-rundgang.md), Funde in BACKLOG Punkt 29 „Aus dem Seitenrundgang“); wieder bei Umbau-Schritt 3 (Hülle), dann mit dem Rundgang als festem Auftrag.
- `bild-recherche`: Zeitreise Paket 4 und Erfindungen Paket 5 liegen vor (`docs/entwurf/2026-11-25-bilder-zeitreise-paket-4.md`, `docs/entwurf/2026-11-30-bilder-paket-5.md`); als Nächstes kommt der Einbau (BACKLOG Punkt 26), keine neue Suche.
- `ideen-scout`: gerade nichts.

## Offene Fragen an den Nutzer

- **`spieltester`** ist Pilot (seit 24.11.2026); nach einigen Einsätzen gemeinsam entscheiden, ob er bleibt.
- **`main` schützen** macht der Nutzer selbst; Claude prüft es nur vor einer Veröffentlichung nach `main`. **Engine-Schnellprüfung als Pflicht-Check?** Erst nach einigen ruhigen Wochen (BACKLOG).

## Vorübergehende Modell-Ausnahmen

Keine.

## Archivierte Browser-Tests

Nur im alten Stand (`git show b53f75f:tests/browser/<name>.mjs`): `audio`, `globe`, `legacy-games`, `responsive`, `usability`, `world-games`, `critical` (Fall „beschädigter Speicherstand“ im BACKLOG).

## Neuer Chat: Startnachricht

Neue Chats in der Cloud-Umgebung **„wunderkompass“** starten. Diesen Text in den neuen Chat kopieren:

```text
Wir arbeiten weiter an WunderKompass (Repository Arizona2k/wunderkompass).
Der aktuelle Stand liegt auf test-live (Standardbranch), main ist ein älterer Stand und wird zurzeit nicht genutzt.
Prüfe zuerst, ob dein Arbeitsbranch (claude/...) den test-live-Stand hat, mit genau diesen Zeilen:

git fetch origin main test-live
B=$(git branch --show-current)
if git merge-base --is-ancestor origin/test-live HEAD; then echo "Branch hat schon den test-live-Stand."
elif [ "$B" != main ] && { [ -z "$(git log --oneline origin/main..HEAD)" ] || [ -z "$(git log --oneline origin/test-live..HEAD)" ]; }; then git checkout --no-track -B "$B" origin/test-live
else echo "STOPP: Branch nicht automatisch umstellbar. Erst nachfragen."; fi

Dann CLAUDE.md und STATUS.md lesen und /weiter ausführen.
Fehlt /weiter (Kurzbefehle laden beim Sitzungsstart vom alten Stand), lies .claude/skills/weiter/SKILL.md und führe die Schritte von Hand aus.
```
