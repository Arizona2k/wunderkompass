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

**Tier-PR (Stand 30.11.2026, 15:30 Uhr):** Fertig gebaut auf `claude/tender-goldberg-s4frcq`. Alle Prüfungen vor dem PR sind gelaufen und ihre Funde behandelt: drei Text-Prüfer je Paket ([Entscheidungen](docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-pruefung.md)), `code-pruefer` ([Bericht](docs/entwurf/2026-11-30-tier-pr-code-pruefung.md)), `spieltester` am Handy ([Bericht](docs/entwurf/2026-11-30-tier-pr-spieltest-handy.md)) und am Rechner ([Bericht](docs/entwurf/2026-11-30-tier-pr-spieltest-rechner.md)), `schluss-pruefer` ([Bericht mit Entscheidungen](docs/entwurf/2026-11-30-tier-pr-schlusspruefung.md); nichts blockiert).
- **Als Nächstes:**
  1. Schlusslauf auf dem fertigen Commit: `pnpm run check`, dann `--suite full core offline-cold-full playground animals challenge journeys` (im Protokoll `.qa-output/browser/zeiten-verlauf.jsonl` mit `commit` gleich dem Kopf, ohne `commitAmEnde`). Ändern sich danach nur Unterlagen, `.claude/` oder Unit-Tests, gilt der Lauf weiter (Übertrag, Regel in `docs/fehler-nicht-wiederholen.md`); der PR-Text nennt dann den Commit des Laufs.
  2. Vorschau neu (die Froschkarte änderte sich), Smoke mit `--base`, PR-Text fertig (Entwurf im Scratchpad des Chats; fehlt er, aus CHANGELOG und den Berichten neu schreiben), PR nach `test-live`, `subscribe_pr_activity`.
  3. **Merge-Art entschieden (Nutzer, 30.11.2026: „hast mein go“):** Dieser PR wird als Squash gemergt (`merge_method=squash`), weil zwei alte Commit-Betreffzeilen auf dem Branch ein Modell nennen. Dabei `commit_title` und `commit_message` selbst mitgeben (`-F` mit Dateien): Die Voreinstellung des Repositorys (`COMMIT_MESSAGES`) würde sonst alle Betreffzeilen in den Text übernehmen. Der alte Branch `origin/claude/tier-aufloesung-vorbereitung` enthält dieselben zwei Commits: nie mergen. Ausnahme nur für diesen PR; sonst gilt `merge_method=merge` aus `CLAUDE.md`. **Nie normal mergen:** `claude/tender-goldberg-s4frcq` trägt die zwei Commits auch nach dem Squash weiter; ein weiterer PR von diesem Branch (z. B. der Nachführ-Commit) geht wieder als Squash (`/nach-merge`, Schritt 4, Squash-Fall). Der nächste Chat beginnt auf seinem eigenen Branch. Nachprüfung des `schluss-pruefer`: nichts blockiert ([Bericht](docs/entwurf/2026-11-30-tier-pr-schlusspruefung.md), Abschnitt „Nachprüfung“).
  4. Merge nach grüner CI samt Engine-Schnellprüfung (Freigabe des Nutzers liegt vor), dann `/nach-merge`.
- **Danach:** Fleisch-Paket (BACKLOG, Phase 1, mit den Funden aus beiden Spieltests), dann das nächste Lebensraum-Paket.

Phase 1 hat sechs Teilschritte: 1 Hülle (fertig) · 2 Wissenskarte (fertig) · **3 Kniffliger spielen** · 4 Weltenseiten und Bilder · 5 Startseite und Sammlung · 6 Feinschliff.

1. **Tier-Auflösungen:** der Tier-PR oben (Auflösungen, Kartenkorrekturen, Fallen); danach Fleisch-Paket und Lebensraum-Paket (BACKLOG).
2. **Design-Umbau „Kompass“:** [Entwurf in sieben Schritten](docs/entwurf/2026-11-25-design-umbau.md) (freigegeben am 25.11.2026; Gegenlesen durch `code-pruefer`, Bericht `…-design-umbau-codepruefung.md`). Schritt 1 Farben, Fokus, Knöpfe (fertig, PR #120); als Nächstes 2 Schriften ([Vorprüfung](docs/entwurf/2026-11-30-schriften-vorpruefung.md): Pakete und Größen gemessen, Bricolage mit `opsz`, Größenbudget zweiteilig, Ersatzschrift-Werte). **Entschieden (Claude, 30.11.2026), Andika:** eigener, umbenannter Zuschnitt aus der unveränderten Schrift von SIL. Ein Name ohne „Andika“ und „SIL“, z. B. „WunderKompass Text“; der Urheberhinweis bleibt. Grund: Die Lizenz schützt den Namen, und die Fontsource-Dateien sind schon zugeschnitten. Quelle: Andika 7.000, `https://software.sil.org/downloads/r/andika/Andika-7.000.zip` (am 30.11.2026 erreichbar, 10 MB, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`). Sie enthält TTF und WOFF2 in Regular, Medium, SemiBold und Bold; ob Fließtext 400 oder 500 wird, entscheidet der Bauplan mit Bild. Werkzeug: `fonttools`, nur zum Erzeugen, exakt gepinnt. Die Ersatzschrift-Werte neu rechnen: Die Vorprüfung rechnete mit 6.101. Der Bauplan für Schritt 2 steht noch aus. 3 Hülle; 4 Start und Welten; 5 Karte; 6 Spielbrett mit Stempel am Spielende; 7 Rest und Aufräumen. [Bestand im Code](docs/entwurf/2026-11-25-design-umbau-bestand.md).
3. **PR 3 = Aufgaben 10 und 12** („Rekorde der Natur“, „Wetter und Klima“, „Sortiere die Zeit“, kleine Spiele zusammenlegen) mit dem [Experten-Nachtrag](docs/entwurf/2026-11-24-stimmt-das-experte-nachtrag-endfassung.md), nach Umbau-Schritt 2 und vor Schritt 6. Dann PR 4 = Länder ([Ideen](docs/entwurf/2026-11-24-laender-spiele-ideen.md)).
4. **Bilder im Hintergrund** (BACKLOG Punkt 26): Mandela einbauen (`File:Nelson Mandela 1994.jpg`, [Bericht](docs/entwurf/2026-11-24-bilder-mandela.md)), dann Zeitreise und Erfindungen ([Nachsuche](docs/entwurf/2026-11-25-bilder-zeitreise-erfindungen-nachsuche.md)), vor Umbau-Schritt 4 ein freies Foto für „Wissenschaft & Weltall“.

## Helfer beim Einstieg

Gleich nach `/weiter` starten diese Helfer im Hintergrund (Regel „Helfer starten mit jedem Chat“ in `CLAUDE.md`; wann wer wieder läuft: [Helfer-Einsatzplan](docs/helfer-einsatzplan.md)). Hier bei jedem Meilenstein nachführen.
- `karten-autor`, `fakten-pruefer`, `kinder-redaktion`, `stufen-pruefer`: Fleisch-Paket nach dem Merge des Tier-PR (Auftrag im BACKLOG, Phase 1, „Fleisch-Paket“).
- `spieltester`: Fleisch-Paket am Rechner (Profi), mit dem genauen Spielnamen im Auftrag.
- `code-pruefer`, `schluss-pruefer`: Tier-PR fertig geprüft; der `schluss-pruefer` prüft vor dem Merge nur noch die Korrekturen nach; dann Umbau-Schritt 2.
- `design-pruefer`: Umbau-Schritt 2 (Schriften).
- `bild-recherche`: Zeitreise Paket 4 liegt vor (`docs/entwurf/2026-11-25-bilder-zeitreise-paket-4.md`). Paket 5 seit 30.11.2026 in Arbeit: sieben Erfindungen mit nur grobem Vorschlag (Licht, Eisenbahn, Telefon, Internet, Smartphone, Kamera, Mikroskop) und die Kachel „Wissenschaft & Weltall“ (Bericht `docs/entwurf/2026-11-30-bilder-paket-5.md`; fehlt er, neu beauftragen).
- `technik-pruefer`: Vorausdenken liegt vor ([Bericht](docs/entwurf/2026-11-30-technik-vorausdenken-haken.md)), dazu die Prüfung der Haken und Helfer nach dem Tier-PR ([Bericht mit Entscheidungen](docs/entwurf/2026-11-30-tier-pr-technik-pruefung.md); offen das Arbeitssystem-Paket im BACKLOG). Wieder nach jedem Merge mit App-, Inhalts-, Test- oder Werkzeugänderung (höchstens einmal am Tag, `CLAUDE.md`, „Vorausdenken“) und nach jedem späten Fund.
- `ideen-scout`: gerade nichts.

## Offene Fragen an den Nutzer

- **`spieltester`** ist Pilot (seit 24.11.2026); nach einigen Einsätzen gemeinsam entscheiden, ob er bleibt.
- **`schluss-pruefer`:** Sein Pilot (drei PRs ab #120: #120, #121, #123) endet mit dem Tier-PR. Empfehlung von Claude und `technik-pruefer`: behalten, wie bisher bei jedem PR mit App-, Inhalts-, Test- oder Werkzeugänderung. Grund: in #121 14 eigene Funde, im Tier-PR die Funde der Schlussprüfung und D1 bis D4 der Nachprüfung (Zahlen in den Messwerten im `CHANGELOG.md`).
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
