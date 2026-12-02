# STATUS

Stand: 01.12.2026. Kurz halten: ein Satz je fertigem Schritt, Verlauf in [CHANGELOG.md](CHANGELOG.md), Aufgaben in [BACKLOG.md](BACKLOG.md).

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
- **Entschieden am 30.11.2026 (Tier-PR):** Der Nutzer nahm die Empfehlung an, beim Futter vorerst 30 Tiere ohne Profi zu lassen und sie im Fleisch-Paket mit genaueren richtigen Antworten zurückzuholen („freigaben hast du mit meinem ok schon“).

## Adressen

- **Testseite** (`test-live`, alle benutzen nur diese): https://wunderkompass-git-c76589-interaktive-wissens-und-lernplattform.vercel.app/
- **Vorschau** (`vorschau`, eigener Pass, nur zum Ansehen): https://wunderkompass-git-f420d3-interaktive-wissens-und-lernplattform.vercel.app/
- Älterer Stand (`main`, nicht genutzt, nicht gebaut): https://wunderkompass.vercel.app/. Vercel baut nur `test-live` und `vorschau` (Tageslimit 100, Regeln in `CLAUDE.md`).

## Nächster Schritt

**Stand 01.12.2026, 23:05 Uhr:** Fleisch-Paket 2 „Zurück auf Profi“ ist gemergt ([PR #133](https://github.com/Arizona2k/wunderkompass/pull/133), Merge `b51b3e7`, Test-Seite gebaut, Messwerte im CHANGELOG nachgetragen; Prüfberichte: [Einbau Fakten](docs/entwurf/2026-12-01-fleisch-paket-2-einbau-fakten.md), [Einbau Code](docs/entwurf/2026-12-01-fleisch-paket-2-einbau-code.md), [Technik „Vorausdenken“](docs/entwurf/2026-12-01-technik-vorausdenken-fleisch2.md), [Spieltest](docs/entwurf/2026-12-01-fleisch-paket-2-spieltest.md), [Schlussprüfung](docs/entwurf/2026-12-01-fleisch-paket-2-schlusspruefung.md)). Der nächste Chat beginnt mit Schritt 1 der Reihenfolge unten, „Zurück im Spiel und ruhige Kacheln“, auf einem eigenen Branch ab `test-live`.
- **Nie normal mergen:** `origin/claude/tender-goldberg-s4frcq` und `origin/claude/tier-aufloesung-vorbereitung` tragen zwei alte Commits mit Modellnamen in der Betreffzeile; beide werden nicht mehr benutzt.
- **Suche im Test:** Der seltene WebKit-Fehler „Getipptes war weg“ (BACKLOG) meldet jetzt den Zustand und legt ein Fehlerbild ab. Kommt er wieder, zuerst Bild und Meldung lesen.
- **Reihenfolge nach Fleisch-Paket 2** (Entscheidung vom 01.12.2026 oben, Empfehlung des `technik-pruefer`), je ein eigener PR:
  1. **„Zurück im Spiel und ruhige Kacheln“** (etwa 3 bis 4 Stunden): Spiele bekommen eine eigene Adresse (`#games/<schlüssel>` in `app/hash-route.ts`), damit die Zurück-Geste im Spiel nicht mehr zur Startseite führt; vorher alle Wege prüfen (Pass „Fortsetzen“, Neuladen, alte Links, Spielende), Fall in `spiel-auswahl` oder `spiel-fokus` in allen drei Engines. Dazu die 24 `:hover`-Regeln außerhalb des Kerns in `@media (hover: hover)` (klebende Hervorhebung am iPhone) mit Unit-Test auf das gebaute CSS. Fundstellen: BACKLOG Punkt 29 („Aus dem Seitenrundgang“, Schritte 3 und 6) und Zeile „Handy-Bilder des Nutzers“.
  2. **Werkzeug-PR „Werkbank und Prüfwahl“:** BACKLOG, Abschnitt gleichen Namens (Fallen-Werkbank, Prüfwahl nach Diff, Wächter für Modell- und Suitennamen, Messwerte, Unterlagen-Wächter).
  3. **Umbau-Schritt 3 „Hülle“** mit Bauplan: ein Stufen-Baustein für alle sechs Namensreihen im Code (mit Plan für gespeicherte Kennungen `easy/medium/hard`), Rückweg-Baustein, KI-Kennzeichnung als leise Bildzeile, Rundgang-Skripte nach `scripts/rundgang/`. Parallel die Textrunde des Lebensraum-Pakets („Arktis“ zu oft als Falle, „Antarktis“ beim Axolotl, „Korallenriff“ bei der Schleiereule; BACKLOG) mit der Werkbank und weniger Prüfrunden.

Phase 1 hat sechs Teilschritte: 1 Hülle (fertig) · 2 Wissenskarte (fertig) · **3 Kniffliger spielen** · 4 Weltenseiten und Bilder · 5 Startseite und Sammlung · 6 Feinschliff.

1. **Tier-Auflösungen:** fertig (PR #123), Fleisch-Paket 1 fertig (PR #125), Fleisch-Paket 2 fertig (PR #133); das Lebensraum-Paket folgt nach Design und Technik (BACKLOG).
2. **Design-Umbau „Kompass“:** [Entwurf in sieben Schritten](docs/entwurf/2026-11-25-design-umbau.md) (freigegeben am 25.11.2026; Gegenlesen durch `code-pruefer`, Bericht `…-design-umbau-codepruefung.md`). Schritt 1 Farben, Fokus, Knöpfe (fertig, PR #120); 2 Schriften (fertig, PR #127) ([Vorprüfung](docs/entwurf/2026-11-30-schriften-vorpruefung.md): Pakete und Größen gemessen, Bricolage mit `opsz`, Größenbudget zweiteilig, Ersatzschrift-Werte). **Entschieden (Claude, 30.11.2026), Andika:** eigener, umbenannter Zuschnitt aus der unveränderten Schrift von SIL. Ein Name ohne „Andika“ und „SIL“, z. B. „WunderKompass Text“; der Urheberhinweis bleibt. Grund: Die Lizenz schützt den Namen, und die Fontsource-Dateien sind schon zugeschnitten. Quelle: Andika 7.000, `https://software.sil.org/downloads/r/andika/Andika-7.000.zip` (am 30.11.2026 erreichbar, 10 MB, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`). Sie enthält TTF und WOFF2 in Regular, Medium, SemiBold und Bold; ob Fließtext 400 oder 500 wird, entscheidet der Bauplan mit Bild. Werkzeug: `fonttools`, nur zum Erzeugen, exakt gepinnt. Die Ersatzschrift-Werte sind für 7.000 neu gerechnet, Fließtext wird 500 ([Bauplan](docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md), mit Bild). 3 Hülle; 4 Start und Welten; 5 Karte; 6 Spielbrett mit Stempel am Spielende; 7 Rest und Aufräumen. [Bestand im Code](docs/entwurf/2026-11-25-design-umbau-bestand.md).
3. **PR 3 = Aufgaben 10 und 12** („Rekorde der Natur“, „Wetter und Klima“, „Sortiere die Zeit“, kleine Spiele zusammenlegen) mit dem [Experten-Nachtrag](docs/entwurf/2026-11-24-stimmt-das-experte-nachtrag-endfassung.md), nach Umbau-Schritt 2 und vor Schritt 6. Dann PR 4 = Länder ([Ideen](docs/entwurf/2026-11-24-laender-spiele-ideen.md)).
4. **Bilder im Hintergrund** (BACKLOG Punkt 26): Mandela einbauen (`File:Nelson Mandela 1994.jpg`, [Bericht](docs/entwurf/2026-11-24-bilder-mandela.md)), dann Zeitreise und Erfindungen ([Nachsuche](docs/entwurf/2026-11-25-bilder-zeitreise-erfindungen-nachsuche.md)), vor Umbau-Schritt 4 ein freies Foto für „Wissenschaft & Weltall“.

## Helfer beim Einstieg

Gleich nach `/weiter` starten diese Helfer im Hintergrund (Regel „Helfer starten mit jedem Chat“ in `CLAUDE.md`; wann wer wieder läuft: [Helfer-Einsatzplan](docs/helfer-einsatzplan.md)). Hier bei jedem Meilenstein nachführen.
- `karten-autor`, `kinder-redaktion`, `stufen-pruefer`, `fakten-pruefer`: Fleisch-Paket 2 ist eingebaut und geprüft; wieder mit der Textrunde des Lebensraum-Pakets (parallel zu Umbau-Schritt 3, mit der Werkbank). Vorher nichts.
- `technik-pruefer`: „Vorausdenken“ lief am 01.12.2026 zweimal (nach Fleisch-Paket 1 und während Paket 2, `docs/entwurf/2026-12-01-technik-vorausdenken-fleisch2.md`); wieder frühestens am 02.12.2026 nach dem nächsten Merge mit App-, Inhalts-, Test- oder Werkzeugänderung, dazu nach jedem späten Fund. Dabei prüfen, ob die Entscheidungen dieses Berichts im BACKLOG und Code angekommen sind (Anleitung Punkt 9).
- `schluss-pruefer`: Fleisch-Paket 2 geprüft (PR #133); wieder beim PR „Zurück im Spiel und ruhige Kacheln“.
- `spieltester`, `code-pruefer`: Fleisch-Paket 2 geprüft; wieder beim PR „Zurück im Spiel und ruhige Kacheln“ (der `spieltester` dann mit Zurück-Geste und Neuladen mitten im Spiel, Anleitung Punkt 5).
- `design-pruefer`: Schriften sind geprüft; Rundgang über alle Bereiche am Handy fertig ([Bericht](docs/entwurf/2026-12-01-design-rundgang.md), Funde in BACKLOG Punkt 29 „Aus dem Seitenrundgang“); wieder bei Umbau-Schritt 3 (Hülle), dann mit dem Rundgang als festem Auftrag.
- `bild-recherche`: Zeitreise Paket 4 und Erfindungen Paket 5 liegen vor (`docs/entwurf/2026-11-25-bilder-zeitreise-paket-4.md`, `docs/entwurf/2026-11-30-bilder-paket-5.md`); als Nächstes kommt der Einbau (BACKLOG Punkt 26), keine neue Suche.
- `ideen-scout`: gerade nichts.

## Offene Fragen an den Nutzer

- **Zwei Fragen vom 02.12.2026** (Antwort steht aus; betrifft erst den PR nach „Zurück im Spiel“). Anlass: Frage des Nutzers, ob Claude mit System, Reihenfolge und Design zufrieden ist.
  1. **Werkzeug-PR kürzen?** Empfehlung: höchstens ein Tag, nur „Prüfwahl nach Diff“ und der Wächter für Suiten- und Modellnamen, dann gleich Umbau-Schritt 3 „Hülle“. Sonst wie geplant mit allen fünf Teilen (BACKLOG, „Werkbank und Prüfwahl“).
  2. **Regel-Diät für `CLAUDE.md`?** Empfehlung: auf etwa die Hälfte kürzen, ohne eine Regel zu verlieren (Abläufe stehen in den Kurzbefehlen), neue Gegenmittel nur noch als Test oder Haken statt als Satz. Im Werkzeug-PR, vorher dem Nutzer gezeigt.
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
