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
- Tierspiele „Darum stimmt es, und kniffligere Fallen“ (PR #123, Squash-Merge `df8fbf8`, [Entscheidungen zu Entwurf 2](docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-pruefung.md), [Schlussprüfung](docs/entwurf/2026-11-30-tier-pr-schlusspruefung.md)): Auflösungen für alle 48 Tiere in drei Spielen, sicher falsche Fallen, Profi beim Futter vorerst mit 18 Tieren, neuer Haken `prozess-waechter.mjs`. Der `schluss-pruefer` bleibt fest (Nutzer, 30.11.2026).
- Bilder-Strang, erster Teil (PR #113): alle 24 KI-Tierbilder durch Fotos ersetzt, 8 Personen, Einbau-Werkzeug `scripts/foto-einbau.mjs`.
- **Entschieden am 25.11.2026:** Der Nutzer nimmt beide Empfehlungen an: die Regel „neue oder geänderte Vollprüfungs-Suite vor dem Commit selbst laufen lassen“ (jetzt in `CLAUDE.md`, Arbeitsablauf Punkt 4) und zwei Stilproben fürs Design, mit dem Auftrag „beim Design sei kreativ“.
- **Entschieden am 25.11.2026 (Design):** Der Nutzer folgt der Empfehlung: Stilprobe C „Kompass“ wird das neue Design, der Stempel kommt am Spielende. Dazu freie Hand bei Anordnung, Reihenfolge, Überschriften, Leisten und Darstellung, auch für künftige Erweiterungen (Regel „Gestaltung frei“ in `CLAUDE.md`).
- **Entschieden am 25.11.2026 (Nachtmodus):** Den Zeitpunkt entscheidet Claude; geplant als Umbau-Schritt 8 „Nachtkarte“ nach Schritt 7 ([Entwurf](docs/entwurf/2026-11-25-design-umbau.md), Abschnitt „Später: Schritt 8“).
- **Freigabe am 25.11.2026:** Der Nutzer gibt den [Design-Umbau-Entwurf](docs/entwurf/2026-11-25-design-umbau.md) frei und sein OK zum Merge für die kommenden PRs (Personen-Rätsel, „Auflösung und Rückmeldung im Blick“, Umbau-Schritte 1 bis 8, PR 3 und 4), jeweils nach grüner CI samt Engine-Schnellprüfung („du hast meine freigaben und auch mein ok“). Vorschau und Screenshots bekommt er weiterhin vor jedem Merge einer sichtbaren Änderung; Befunde des `code-pruefer` zum Entwurf fließen noch ein.
- **Entschieden am 25.11.2026 (Regel):** Der Nutzer nimmt die Empfehlung „Engine-Sonderverhalten“ an (jetzt in `CLAUDE.md`, Arbeitsablauf Punkt 4).
- **Merge-Freigabe des Nutzers** für alle Teil-B-PRs nach grüner CI samt Engine-Schnellprüfung; Abweichungen vom Plan vorher melden (Entscheidungen 11 und 19).
- **Entschieden am 30.11.2026 (Tier-PR):** Der Nutzer nahm die Empfehlung an, beim Futter vorerst 30 Tiere ohne Profi zu lassen und sie im Fleisch-Paket mit genaueren richtigen Antworten zurückzuholen („freigaben hast du mit meinem ok schon“).

## Adressen

- **Testseite** (`test-live`, alle benutzen nur diese): https://wunderkompass-git-c76589-interaktive-wissens-und-lernplattform.vercel.app/
- **Vorschau** (`vorschau`, eigener Pass, nur zum Ansehen): https://wunderkompass-git-f420d3-interaktive-wissens-und-lernplattform.vercel.app/
- Älterer Stand (`main`, nicht genutzt, nicht gebaut): https://wunderkompass.vercel.app/. Vercel baut nur `test-live` und `vorschau` (Tageslimit 100, Regeln in `CLAUDE.md`).

## Nächster Schritt

**Stand 30.11.2026, 19:46 Uhr: Pause auf Wunsch des Nutzers** (19:17 Uhr: „nichts mehr machen … alles sichern, bis ich wieder das Go gebe“). Nichts Neues starten (kein PR, keine Vorschau, kein Merge, keine Helfer), bis der Nutzer „Go“ sagt. Tier-PR und Abschluss-PR sind gemergt ([PR #123](https://github.com/Arizona2k/wunderkompass/pull/123), [PR #124](https://github.com/Arizona2k/wunderkompass/pull/124)), die Test-Seite zeigt `ba60b17`.
- **Nie normal mergen:** `origin/claude/tender-goldberg-s4frcq` und `origin/claude/tier-aufloesung-vorbereitung` tragen zwei alte Commits mit Modellnamen in der Betreffzeile; beide werden nicht mehr benutzt.
- **Fleisch-Paket 1 „Raubtiere“: fertig gebaut, noch ohne PR.** Branch `claude/loving-euler-7r1t6p` (gepusht). Inhalt: echte Beute statt „Fleisch“ für Löwe, Gepard, Bengaltiger, Jaguar, Eisbär, neue Fallen und Auflösungen, Karte Jaguar, Tipp, „Was ist neu?“, Push-Wächter lintet (Einzelheiten im [PR-Entwurf](docs/entwurf/2026-11-30-fleisch-paket-pr-entwurf.md)). Geprüft: Textrunde in drei Runden, `code-pruefer` ([Bericht](docs/entwurf/2026-11-30-fleisch-paket-codepruefung.md)), „Was ist neu?“ ([Bericht](docs/entwurf/2026-11-30-fleisch-paket-neuigkeit.md)), `spieltester` ([Bericht mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-spieltest.md), nichts blockierend).
  - **Merge-OK des Nutzers liegt vor** (30.11.2026, 19:16 Uhr: „Mein ok hast du“): gilt nach grüner CI samt Engine-Schnellprüfung und nach der Schlussprüfung; Vorschau-Link vorher schicken.
  - **Prüfungen fertig (30.11.2026):** `pnpm run check` grün (Code-Stand `9b366b0`; der Sicherungs-Commit `41e0be9` kam während des Laufs und ändert nur Unterlagen, Übertragsregel), danach `node tests/browser/run.mjs --suite full core offline-cold-full playground` grün (Protokoll: `commit` `41e0be9`, gebaut 19:14 Uhr aus demselben Code, fertig 19:45 Uhr). [Schlussprüfung](docs/entwurf/2026-11-30-fleisch-paket-schlusspruefung.md): nichts blockierend; vor dem Merge beheben: V1 Lint-Schritt (Umbenennung, Umlaut-Namen, Merge-Änderungen, Symlink; mit Fällen in `tests/haken.test.mjs`), V2 bis V4 und V6 Sätze im PR-Text und CHANGELOG-Entwurf, V5 Beleg-Lauf im PR-Text nennen; B1 bis B7 ins BACKLOG. Entscheidungstabelle dazu nach dem Go. Nach der Korrektur von V1 läuft die Prüfkette noch einmal, der `schluss-pruefer` prüft nur die Korrektur nach.
  - **Nach dem Go, der Reihe nach:** Befunde der Schlussprüfung beheben → CHANGELOG-Eintrag mit Messwerten und „Wo wir stehen“ nachführen (Entwurf im [PR-Entwurf](docs/entwurf/2026-11-30-fleisch-paket-pr-entwurf.md); Dauer ab etwa 17:40 Uhr) → `/vorschau` → PR nach `test-live` (Titel und Text aus dem PR-Entwurf, Kästchen und Platzhalter füllen) → CI grün samt Engine-Schnellprüfung → Merge → `/nach-merge`.
  - **Neuer Chat:** Der eigene Arbeitsbranch hat dann noch keine eigenen Commits. Er wird auf den Stand des Pakets gesetzt: `git fetch origin claude/loving-euler-7r1t6p && git checkout --no-track -B "$(git branch --show-current)" FETCH_HEAD`, dann von dort weiter.
- **Fleisch-Paket 2 „Zurück auf Profi“** (nach dem Merge von Paket 1, eigener PR): bis zu 8 Pflanzen- und Allesfresser mit genaueren Antworten zurück auf Profi (Giraffe „Akazienblätter“ u. a.), „Als erwachsenes Tier vor allem Pflanzen“ in Entdecker-Listen, Bambus/Eukalyptus, Waschbär-Auflösung; Test „mindestens 16 Tiere auf Profi und mindestens zwei Futterarten“; dazu die Punkte aus dem Spieltest zu Paket 1 (Löwe und Gepard je nur eine Wissens-Falle, „kleine“ nur beim Gepard; BACKLOG, Phase 1, „Fleisch-Paket 2“). Die Ausnahme „fleisch“ im Ratemuster-Test ist schon mit Paket 1 gestrichen.
- **Design-Umbau Schritt 2 „Schriften“:** gebaut im Ordner `/home/user/wk-schriften` auf Branch `claude/schriften-schritt-2` (gepusht bis `d428b28`, noch ohne PR). [Bauplan](docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md), [Codeprüfung des Bauplans](docs/entwurf/2026-11-30-umbau-schritt-2-codepruefung.md). In einem neuen Chat gibt es den Nebenordner nicht mehr: Branch neu holen (`git fetch origin claude/schriften-schritt-2`) und dort weiterarbeiten, sobald das Fleisch-Paket 1 gemergt ist.
- **Danach:** das nächste Lebensraum-Paket („Arktis“ zu oft als Falle, „Antarktis“ beim Axolotl, „Korallenriff“ bei der Schleiereule; BACKLOG).

Phase 1 hat sechs Teilschritte: 1 Hülle (fertig) · 2 Wissenskarte (fertig) · **3 Kniffliger spielen** · 4 Weltenseiten und Bilder · 5 Startseite und Sammlung · 6 Feinschliff.

1. **Tier-Auflösungen:** fertig (PR #123); als Nächstes Fleisch-Paket, dann Lebensraum-Paket (BACKLOG).
2. **Design-Umbau „Kompass“:** [Entwurf in sieben Schritten](docs/entwurf/2026-11-25-design-umbau.md) (freigegeben am 25.11.2026; Gegenlesen durch `code-pruefer`, Bericht `…-design-umbau-codepruefung.md`). Schritt 1 Farben, Fokus, Knöpfe (fertig, PR #120); als Nächstes 2 Schriften ([Vorprüfung](docs/entwurf/2026-11-30-schriften-vorpruefung.md): Pakete und Größen gemessen, Bricolage mit `opsz`, Größenbudget zweiteilig, Ersatzschrift-Werte). **Entschieden (Claude, 30.11.2026), Andika:** eigener, umbenannter Zuschnitt aus der unveränderten Schrift von SIL. Ein Name ohne „Andika“ und „SIL“, z. B. „WunderKompass Text“; der Urheberhinweis bleibt. Grund: Die Lizenz schützt den Namen, und die Fontsource-Dateien sind schon zugeschnitten. Quelle: Andika 7.000, `https://software.sil.org/downloads/r/andika/Andika-7.000.zip` (am 30.11.2026 erreichbar, 10 MB, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`). Sie enthält TTF und WOFF2 in Regular, Medium, SemiBold und Bold; ob Fließtext 400 oder 500 wird, entscheidet der Bauplan mit Bild. Werkzeug: `fonttools`, nur zum Erzeugen, exakt gepinnt. Die Ersatzschrift-Werte sind für 7.000 neu gerechnet, Fließtext wird 500 ([Bauplan](docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md), mit Bild). 3 Hülle; 4 Start und Welten; 5 Karte; 6 Spielbrett mit Stempel am Spielende; 7 Rest und Aufräumen. [Bestand im Code](docs/entwurf/2026-11-25-design-umbau-bestand.md).
3. **PR 3 = Aufgaben 10 und 12** („Rekorde der Natur“, „Wetter und Klima“, „Sortiere die Zeit“, kleine Spiele zusammenlegen) mit dem [Experten-Nachtrag](docs/entwurf/2026-11-24-stimmt-das-experte-nachtrag-endfassung.md), nach Umbau-Schritt 2 und vor Schritt 6. Dann PR 4 = Länder ([Ideen](docs/entwurf/2026-11-24-laender-spiele-ideen.md)).
4. **Bilder im Hintergrund** (BACKLOG Punkt 26): Mandela einbauen (`File:Nelson Mandela 1994.jpg`, [Bericht](docs/entwurf/2026-11-24-bilder-mandela.md)), dann Zeitreise und Erfindungen ([Nachsuche](docs/entwurf/2026-11-25-bilder-zeitreise-erfindungen-nachsuche.md)), vor Umbau-Schritt 4 ein freies Foto für „Wissenschaft & Weltall“.

## Helfer beim Einstieg

Gleich nach `/weiter` starten diese Helfer im Hintergrund (Regel „Helfer starten mit jedem Chat“ in `CLAUDE.md`; wann wer wieder läuft: [Helfer-Einsatzplan](docs/helfer-einsatzplan.md)). Hier bei jedem Meilenstein nachführen.
- **Pause bis zum Go des Nutzers** (30.11.2026, 19:17 Uhr): Danach erst gilt diese Liste.
- `schluss-pruefer`: Fleisch-Paket 1 ist geprüft ([Bericht](docs/entwurf/2026-11-30-fleisch-paket-schlusspruefung.md)); nach dem Go nur die Korrekturen nachprüfen lassen.
- `karten-autor`, danach `fakten-pruefer`, `kinder-redaktion`, `stufen-pruefer`: Fleisch-Paket 2, erst nach dem Merge von Paket 1 (Ablauf `/textrunde`). Paket 1 ist fertig, nicht neu schreiben lassen.
- `spieltester`: Paket 1 ist gespielt ([Bericht](docs/entwurf/2026-11-30-fleisch-paket-spieltest.md)); wieder bei Paket 2 nach dem Einbau.
- `code-pruefer`: Bauplan Schritt 2 und Einbau des Fleisch-Pakets 1 sind geprüft; wieder beim Einbau der Schriften und von Paket 2.
- `design-pruefer`: Umbau-Schritt 2 (Schriften), sobald es Bilder gibt.
- `bild-recherche`: Zeitreise Paket 4 und Erfindungen Paket 5 liegen vor (`docs/entwurf/2026-11-25-bilder-zeitreise-paket-4.md`, `docs/entwurf/2026-11-30-bilder-paket-5.md`); als Nächstes kommt der Einbau (BACKLOG Punkt 26), keine neue Suche.
- `technik-pruefer`: Am 30.11.2026 lief er zweimal (Vorausdenken nach PR #121, [Bericht](docs/entwurf/2026-11-30-technik-vorausdenken-haken.md); Prüfung der Haken und Helfer im Tier-PR, [Bericht mit Entscheidungen](docs/entwurf/2026-11-30-tier-pr-technik-pruefung.md)). Darum nach dem Merge von #123 kein weiteres Vorausdenken am selben Tag. Offen ist das Arbeitssystem-Paket im BACKLOG. Wieder nach dem nächsten Merge mit App-, Inhalts-, Test- oder Werkzeugänderung (höchstens einmal am Tag, `CLAUDE.md`, „Vorausdenken“) und nach jedem späten Fund.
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
