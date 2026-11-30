# STATUS

Stand: 30.11.2026. Kurz halten: ein Satz je fertigem Schritt, Verlauf in [CHANGELOG.md](CHANGELOG.md), Aufgaben in [BACKLOG.md](BACKLOG.md).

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
- Bilder-Strang, erster Teil (PR #113): alle 24 KI-Tierbilder durch Fotos ersetzt, 8 Personen, Einbau-Werkzeug `scripts/foto-einbau.mjs`.
- **Entschieden am 25.11.2026:** Der Nutzer nimmt beide Empfehlungen an: die Regel „neue oder geänderte Vollprüfungs-Suite vor dem Commit selbst laufen lassen“ (jetzt in `CLAUDE.md`, Arbeitsablauf Punkt 4) und zwei Stilproben fürs Design, mit dem Auftrag „beim Design sei kreativ“.
- **Entschieden am 25.11.2026 (Design):** Der Nutzer folgt der Empfehlung: Stilprobe C „Kompass“ wird das neue Design, der Stempel kommt am Spielende. Dazu freie Hand bei Anordnung, Reihenfolge, Überschriften, Leisten und Darstellung, auch für künftige Erweiterungen (Regel „Gestaltung frei“ in `CLAUDE.md`).
- **Entschieden am 25.11.2026 (Nachtmodus):** Den Zeitpunkt entscheidet Claude; geplant als Umbau-Schritt 8 „Nachtkarte“ nach Schritt 7 ([Entwurf](docs/entwurf/2026-11-25-design-umbau.md), Abschnitt „Später: Schritt 8“).
- **Freigabe am 25.11.2026:** Der Nutzer gibt den [Design-Umbau-Entwurf](docs/entwurf/2026-11-25-design-umbau.md) frei und sein OK zum Merge für die kommenden PRs (Personen-Rätsel, „Auflösung und Rückmeldung im Blick“, Umbau-Schritte 1 bis 8, PR 3 und 4), jeweils nach grüner CI samt Engine-Schnellprüfung („du hast meine freigaben und auch mein ok“). Vorschau und Screenshots bekommt er weiterhin vor jedem Merge einer sichtbaren Änderung; Befunde des `code-pruefer` zum Entwurf fließen noch ein.
- **Entschieden am 25.11.2026 (Regel):** Der Nutzer nimmt die Empfehlung „Engine-Sonderverhalten“ an (jetzt in `CLAUDE.md`, Arbeitsablauf Punkt 4).
- **Merge-Freigabe des Nutzers** für alle Teil-B-PRs nach grüner CI samt Engine-Schnellprüfung; Abweichungen vom Plan vorher melden (Entscheidungen 11 und 19).
- **Entschieden am 30.11.2026 (Tier-PR):** Claude meldete die Abweichung „28 von 48 Tieren beim Futter vorerst nicht auf Profi“ mit der Empfehlung, den Tier-PR so abzuschließen und die Tiere im nächsten Schritt mit genaueren richtigen Antworten zurückzuholen. Der Nutzer: „freigaben hast du mit meinem ok schon“. Also: Tier-PR nach der Empfehlung fertig machen und nach grüner CI samt Engine-Schnellprüfung mergen; Vorschau und Bilder vorher wie immer.

## Adressen

- **Testseite** (`test-live`, alle benutzen nur diese): https://wunderkompass-git-c76589-interaktive-wissens-und-lernplattform.vercel.app/
- **Vorschau** (`vorschau`, eigener Pass, nur zum Ansehen): https://wunderkompass-git-f420d3-interaktive-wissens-und-lernplattform.vercel.app/
- Älterer Stand (`main`, nicht genutzt, nicht gebaut): https://wunderkompass.vercel.app/. Vercel baut nur `test-live` und `vorschau` (Tageslimit 100, Regeln in `CLAUDE.md`).

## Nächster Schritt

**Tier-PR (Stand 30.11.2026, nachmittags):** Er liegt jetzt auf `claude/tender-goldberg-s4frcq` (gepusht, mit `test-live` bis PR #122). `claude/tier-aufloesung-vorbereitung` ist darin aufgegangen und wird nicht mehr gebraucht. Entwurf 2 kommt in drei Paketen: A und B (Futter-Fallen, je 24 Tiere), C (Lebensraum und Texte). C liegt vor (`docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-c.md`), die drei Prüfer lesen es; ihre Berichte kommen nach `…-entwurf-2-pruefung.md`. Fehlen dort Berichte oder die Dateien zu A und B, neu beauftragen.
- **Erledigt dort:**
  - Entscheidungen nach allen drei Prüfberichten: `docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-pruefung.md`, Abschnitt „Entscheidung“ (Regeln R1 bis R8, Tabelle je Fund, Abschnitt „Code im Tier-PR“).
  - „Ganz schön knifflig“ erscheint nur, wenn es zur gezeigten Antwort passt; Spiele zählen je Runde (`vorschlagPasst`, `folgeFuerRunde` in `app/kern/stufe.ts`). `wissenskarte` und `spiel-fokus` sind in Chromium, Firefox und WebKit grün.
  - Ausschluss „Profi vorerst nicht“ im Code vorbereitet (`profiVorerstNicht` in `app/world-game-runde.ts`, Test in `tests/world-game-runde.test.mjs`); die Liste selbst ist noch leer.
  - Neuer Unit-Test `tests/tier-fallen-muster.test.mjs` (Länge, „ohne Fachwissen lösbar“ höchstens 21,8 %, Futterart nach R3). Er ist bis zum Einbau absichtlich rot (Futter Profi: 30,9 % einzige längste; Elefant). Nach dem Einbau kommt die Prüfung des Vorrats dazu (R6, Nutzung je Fallentext; heute steht „Ameisen und Termiten“ in 26 Profi-Listen).
- **Als Nächstes:**
  1. `karten-autor` schreibt Entwurf 2 nach R1 bis R8 in Paketen (`…-entwurf-2-a.md`, `-b.md`, `-c.md`). Gesamtwerte nach R8 rechnet Claude nach dem Zusammenführen.
  2. `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer` lesen je Paket nur die geänderten Stellen.
  3. Einbau:
     - Fallen und `profiVorerstNicht` ins JSON.
     - Weg C: Altantworten je Spiel in `compatibleLegacy` (`app/world-game-habitats.mjs`; heute nur für `habitats`). Futter: Rotfuchs und Waschbär mit „Verschiedene tierische und pflanzliche Nahrung“. Lebensraum: Biene „Wiesen & Gärten“, Axolotl „Flüsse & Seen“.
     - `habitatFilterLabel` (`app/world-selection-state.mjs`) und `equivalentAnimalHabitatsPage` (`tests/browser/learning-navigation.mjs:150`) anpassen. Der Axolotl kommt unter „Seen und Kanäle“, das Schnabeltier bleibt bei „Flüsse und Seen“.
     - Auflösungstexte, Denkfrage, Tipp, DWDS-Quelle.
     - `AUSNAHMEN['welt:food:profi']` in `tests/ratemuster.test.mjs` streichen.
     - `export:data`.
  4. Spieltest „Tierdetektiv – neue Spuren“, `check`, große Suiten `core`, `offline-cold-full`, `playground`, `animals`, `challenge` ([Vorausdenken](docs/entwurf/2026-11-30-technik-vorausdenken-haken.md), D2), `code-pruefer`, `schluss-pruefer`, Vorschau, PR.

Phase 1 hat sechs Teilschritte: 1 Hülle (fertig) · 2 Wissenskarte (fertig) · **3 Kniffliger spielen** · 4 Weltenseiten und Bilder · 5 Startseite und Sammlung · 6 Feinschliff.

1. **Tier-Auflösungen** (eigener PR) (Tierdetektiv, Tierzuhause, Futter), Kartenkorrekturen (Benz, Aufzug, Licht, Kühlschrank), Sätze nach falscher Antwort, Fallen bereinigen. Die [Endfassung](docs/entwurf/2026-11-25-tier-aufloesung-endfassung.md) liegt vor ([Texte mit Quellen](docs/entwurf/2026-11-25-tier-aufloesung-endfassung-texte.md), [Einbau-Datei](docs/entwurf/2026-11-25-tier-aufloesung-endfassung.json)); `fakten-pruefer` (zwei Pakete), `kinder-redaktion` und `stufen-pruefer` lesen seit 25.11.2026 nur die geänderten Stellen (Berichte als `…-tier-aufloesung-nachpruefung-*.md` sichern; fehlen sie, neu beauftragen). Offene Punkte für Claude stehen in der Endfassung, Abschnitt 5 (wirbellos-Formel 4-mal, „Deine Wahl“/„Deine Antwort“, Licht-Fixture `tests/fixtures/retained-optical-game-banks.json`, gestrichene Fallen in gespeicherten Runden). Einbau: `AUFLOESUNG` in `app/world-game-support.mjs`, `app/world-game-tier-fallen.json`, Kartenfelder, Rückmeldesätze; Tests `tests/world-game-learning-copy.test.mjs` und `tests/world-game-runde.test.mjs` anpassen.
2. **Design-Umbau „Kompass“:** [Entwurf in sieben Schritten](docs/entwurf/2026-11-25-design-umbau.md) (freigegeben am 25.11.2026; Gegenlesen durch `code-pruefer`, Bericht `…-design-umbau-codepruefung.md`). Schritt 1 Farben, Fokus, Knöpfe (fertig, PR #120); als Nächstes 2 Schriften ([Vorprüfung](docs/entwurf/2026-11-30-schriften-vorpruefung.md): Pakete und Größen gemessen, Bricolage mit `opsz`, Größenbudget zweiteilig, Ersatzschrift-Werte). **Entschieden (Claude, 30.11.2026), Andika:** eigener, umbenannter Zuschnitt aus der unveränderten Schrift von SIL. Ein Name ohne „Andika“ und „SIL“, z. B. „WunderKompass Text“; der Urheberhinweis bleibt. Grund: Die Lizenz schützt den Namen, und die Fontsource-Dateien sind schon zugeschnitten. Quelle: Andika 7.000, `https://software.sil.org/downloads/r/andika/Andika-7.000.zip` (am 30.11.2026 erreichbar, 10 MB, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`). Sie enthält TTF und WOFF2 in Regular, Medium, SemiBold und Bold; ob Fließtext 400 oder 500 wird, entscheidet der Bauplan mit Bild. Werkzeug: `fonttools`, nur zum Erzeugen, exakt gepinnt. Die Ersatzschrift-Werte neu rechnen: Die Vorprüfung rechnete mit 6.101. Der Bauplan für Schritt 2 steht noch aus. 3 Hülle; 4 Start und Welten; 5 Karte; 6 Spielbrett mit Stempel am Spielende; 7 Rest und Aufräumen. [Bestand im Code](docs/entwurf/2026-11-25-design-umbau-bestand.md).
3. **PR 3 = Aufgaben 10 und 12** („Rekorde der Natur“, „Wetter und Klima“, „Sortiere die Zeit“, kleine Spiele zusammenlegen) mit dem [Experten-Nachtrag](docs/entwurf/2026-11-24-stimmt-das-experte-nachtrag-endfassung.md), nach Umbau-Schritt 2 und vor Schritt 6. Dann PR 4 = Länder ([Ideen](docs/entwurf/2026-11-24-laender-spiele-ideen.md)).
4. **Bilder im Hintergrund** (BACKLOG Punkt 26): Mandela einbauen (`File:Nelson Mandela 1994.jpg`, [Bericht](docs/entwurf/2026-11-24-bilder-mandela.md)), dann Zeitreise und Erfindungen ([Nachsuche](docs/entwurf/2026-11-25-bilder-zeitreise-erfindungen-nachsuche.md)), vor Umbau-Schritt 4 ein freies Foto für „Wissenschaft & Weltall“.

## Helfer beim Einstieg

Gleich nach `/weiter` starten diese Helfer im Hintergrund (Regel „Helfer starten mit jedem Chat“ in `CLAUDE.md`; wann wer wieder läuft: [Helfer-Einsatzplan](docs/helfer-einsatzplan.md)). Hier bei jedem Meilenstein nachführen.
- `karten-autor`: Entwurf 2 der Tier-Fallen nach R1 bis R8, Pakete A und B (Futter, je 24 Tiere; seit 30.11.2026 in Arbeit, nur neu beauftragen, wenn `…-entwurf-2-a.md` oder `-b.md` fehlt). Der Auftrag ist der Abschnitt „Entscheidung“ in `docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-pruefung.md`, die Messskripte liegen in `docs/entwurf/2026-11-30-tier-fallen-skripte/stufen-messung/`.
- `fakten-pruefer`, `kinder-redaktion`, `stufen-pruefer`: Paket C seit 30.11.2026 in Prüfung; A und B, sobald sie vorliegen. Berichte in `docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-pruefung.md`.
- `spieltester`: beim Tier-PR „Tierdetektiv – neue Spuren“ am Handy, nach dem Einbau der Fallen.
- `code-pruefer`, `schluss-pruefer`: Tier-PR vor dem PR-Link; dann Umbau-Schritt 2.
- `design-pruefer`: Umbau-Schritt 2 (Schriften).
- `bild-recherche`: Zeitreise Paket 4 liegt vor (`docs/entwurf/2026-11-25-bilder-zeitreise-paket-4.md`). Paket 5 seit 30.11.2026 in Arbeit: sieben Erfindungen mit nur grobem Vorschlag (Licht, Eisenbahn, Telefon, Internet, Smartphone, Kamera, Mikroskop) und die Kachel „Wissenschaft & Weltall“ (Bericht `docs/entwurf/2026-11-30-bilder-paket-5.md`; fehlt er, neu beauftragen).
- `technik-pruefer`: Vorausdenken liegt vor ([Bericht](docs/entwurf/2026-11-30-technik-vorausdenken-haken.md)); wieder nach einem späten Fund, einer Werkzeugänderung oder etwa alle drei Merges.
- `karten-autor`: genauere richtige Antworten beim Futter für Pflanzenfresser mit allgemeiner Antwort (Vorschlag des `stufen-pruefer`), wenn die Entscheidungstabelle es so festlegt.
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
