# Fehler nicht wiederholen

Wunsch des Nutzers (25.11.2026): „achtet drauf, dass die Fehler nicht immer wieder passieren, wie zum Beispiel die Limits oder Design-Fehler oder Text-Themen … dass wir so effizienter arbeiten“.

So benutzen wir die Liste:
- Jede Zeile nennt, was passiert ist, und das Gegenmittel. Das Gegenmittel ist möglichst ein Test oder eine Prüfung, die von selbst läuft. Geht das nicht, steht es als Satz in jedem passenden Helfer-Auftrag.
- Neue Zeilen kommen nach jedem späten Fund und nach jedem Helfer-Fund, der wiederkommen kann, im selben PR.
- Claude liest die Liste vor jedem Schritt. `schluss-pruefer` und `technik-pruefer` prüfen jeden Diff dagegen.

## Limits

- **Nutzungslimit des Nutzers:** Claude sieht es nicht. Darum nach jedem Teilschritt committen und pushen und Helferberichte sofort als Datei sichern. Helfer bekommen nur echte Aufgaben, große Aufgaben werden in Pakete geteilt. Nennt der Nutzer einen Stand ab etwa 90 %: nichts Neues mehr starten, alles sichern, `STATUS.md` nachführen, auf sein „Go“ warten. Haken: `zeit-und-limit.mjs` erinnert an `/sichern`, sobald eine Nachricht einen Stand ab 85 % nennt; `/sichern` erledigt alles in einem Durchgang.
- **Nur lokale Zweige** (25.11.2026): Der Tier-PR lag stundenlang nur lokal neben dem offenen PR #120. Beim Ende des Chats wäre er verloren gewesen. Gegenmittel: Ein Zweig, der neben einem offenen PR entsteht, wird gleich als `claude/...` gepusht (ohne PR, Vercel baut ihn nicht). Haken: `sicherung.mjs` meldet vor jedem Antwortende Nebenordner mit ungesicherten Dateien und Branches, die nur lokal liegen.
- **Hintergrund-Läufe enden nach 30 Minuten** (25.11.2026): `journeys` braucht lokal rund 44 Minuten und brach nach 29 Minuten ab, ohne Fehler der Seite. Gegenmittel: Haken `lange-pruefung.mjs` hält lange Läufe im Vordergrund oder mit kurzer Frist an; große Suiten mit `run_in_background` und `timeout: 7200000` starten.
- **Limit-Fehlalarm bei Helferberichten** (30.11.2026): Berichte von Helfern kommen als eigene Runde an und enthalten oft Prozentzahlen („Quote 89 %“); der Haken hielt das dreimal für einen Limit-Stand des Nutzers. Gegenmittel: `zeit-und-limit.mjs` prüft nur, was nach dem Entfernen von `<agent-message>`- und `<task-notification>`-Blöcken übrig bleibt (Test `tests/haken.test.mjs`).
- **Commit und Push im selben Aufruf** (30.11.2026): Der Push-Wächter läuft vor dem Aufruf und sieht nur, was schon committet ist; ein Commit im selben Aufruf ginge ungeprüft hinaus. Gegenmittel: Der Wächter hält solche Aufrufe an. Commit und Push getrennt aufrufen (Test `tests/haken.test.mjs`).
- **Vercel-Tageslimit** (100 Builds in 24 Stunden): gebaut werden nur `test-live` und `vorschau` (`vercel.json`), die Vorschau nur einmal je Runde.

## Chat

- **Falsche Uhrzeiten** (25.11.2026): Claude nannte Uhrzeiten aus dem Container (UTC), der Nutzer liest deutsche Zeit (eine Stunde später, im Sommer zwei). Gegenmittel: Haken `zeit-und-limit.mjs` gibt jeder Nachricht des Nutzers die deutsche Uhrzeit mit; sonst `TZ=Europe/Berlin date`.
- **Spieltester traf das falsche Spiel** (25.11.2026): Der Auftrag sagte „Tierdetektiv“; es gibt aber zwei Spiele mit fast gleichem Namen. Gegenmittel: Spieltester-Aufträge nennen das Spiel mit genauem Namen, Datei und Weg dorthin.

## Design

- **Neue Grundfarbe macht alte Farben zu blass** (später Fund, 25.11.2026): Das dunklere Papier schob zehn alte Grautöne unter 4,5:1. Gegenmittel: Suite `kontrast` im CI-Satz. Bei jeder Farbänderung zuerst `node tests/browser/run.mjs --suite ci kontrast` laufen lassen.
- **Gleiche Dinge verschieden gebaut** (Knöpfe, Fokus, Rückmeldekästen): nur die Kern-Bausteine aus `app/kern/kern.css` benutzen. Bei jeder sichtbaren Änderung die verwandten Seiten mitprüfen (Regel „Einheitlich und stimmig“). Die Suite `kern-huelle` misst die Bausteine in mehreren Bereichen.

- **Zwei Zeichen für denselben Zustand** (Schlussprüfung PR #120, 25.11.2026): `kern.css` setzte bei falscher Antwort ein ✕, der Baustein „Stimmt das?“ zeichnete schon eins. Gegenmittel: Bei neuen Zeichen per `::before`/`::after` im Kern alle Bausteine suchen, die schon ein Symbol zeigen, und den falschen Zustand im Test mitprüfen (Test kommt mit der Korrektur).

## Texte

Die Pflichtsätze für jeden Text-Auftrag stehen an einer Stelle: `/textrunde` Schritt 2 (`.claude/skills/textrunde/SKILL.md`). Hier stehen die Anlässe.


- **Verbindungssätze mit mehr als zwei Sätzen** (25.11.2026): Umschreibungen der `kinder-redaktion` brachen die Regel, gefunden erst vom Unit-Test `karten-inhalt`. Gegenmittel: Pflichtsatz in `/textrunde` Schritt 2; der Unit-Test `karten-inhalt` fängt den Rest.
- **Neue Kartenquelle bei einem Tier** (25.11.2026): Sie muss auch in `app/animal-inquiries.json` stehen (`sourceUrls` gleich den Kartenquellen, Unit-Test `animal-learning`).
- **Hinweise zeigen auf etwas, das zur falschen Antwort passt** (Clownfisch, 25.11.2026): Der alte Hinweis schickte Kinder zur Zeile „Tiergruppe: Fische“, die zum Clownfisch gehört. Gegenmittel: jeden Hinweis vor dem Einbau gegen die ganze Karte lesen. Ein Hinweis nennt die richtige Antwort nie wörtlich und hat 20 bis 350 Zeichen (Test `challenge`).
- **Wörter, die Kinder anders kennen** („Nesseln“ klingt nach Brennnessel, 25.11.2026): Bei Fachwörtern in Kindertexten fragt Claude die `kinder-redaktion`, bevor der Text eingebaut wird.
- **Fallen, die halb stimmen:** Keine falsche Antwort darf ganz oder halb in der richtigen stecken, und keine Antwort darf in mehr als 80 % ihrer Fälle richtig sein (Unit-Test Ratemuster).

## Tests und Abläufe

- **Test misst eine andere Ansicht als gedacht** (Schlussprüfung PR #120, 25.11.2026): Die Kontrast-Suite klickte die erste Spielkachel; die führte zum Globus, ein Spielraum wurde nie geprüft, die Mindestzahl merkte es nicht. Gegenmittel: Jede Ansicht in einer Suite prüft vor dem Messen einen erwarteten Selektor.
- **„Grün“ geschrieben, bevor der Lauf fertig war** (PR-Text #120, 25.11.2026): Gegenmittel: In PR-Text und Bericht heißt eine Prüfung nur „grün“, wenn sie fertig ist (`.qa-output/browser/zeiten-*.json` oder eine Zeile in `zeiten-verlauf.jsonl` mit `bestanden: true` und `commit` gleich diesem Commit ohne „+geändert“, oder grüner CI-Lauf für genau diesen Commit); sonst „läuft“.
- **Text oder Aufbau geändert, Tests vergessen:** alle betroffenen Tests in einem Durchgang suchen, nach dem Wortlaut und nach dem Auslöser (`CLAUDE.md`, Arbeitsablauf Punkt 4).
- **Fokus nach dem Schließen eines Dialogs** kommt bei Radix erst einen Takt später: im Test `fokusZurueck` benutzen, nicht sofort `document.activeElement` (PR #119).
- **Klick auf etwas, das noch rutscht** (Fuß der Startseite): im Test `klickNachRuhe` benutzen.
- **Nur „betroffene“ Unit-Tests laufen lassen** (Code-Prüfung Tier-PR, 30.11.2026): Ein Speichertest in einer anderen Datei war rot, weil eine neue Falle zufällig sein Testwert war. Gegenmittel: Unit-Tests heißen nur grün, wenn `pnpm test` ganz lief (rund 16 s). Testwerte nicht mit `.find(...)` aus wachsenden Daten nehmen, sondern aus dem, was die Prüfung wirklich ausschließt.
- **Helfer-Skripte in `docs/entwurf/` gesichert, Lint vergessen** (Tier-PR, 30.11.2026): `eslint .` prüft auch dort; elf `.cjs`-Messskripte hätten den Pflicht-Check rot gemacht. Gegenmittel: `eslint.config.mjs` erlaubt `require()` in `.cjs`; vor jedem Commit mit Skripten `pnpm run lint` (wenige Sekunden).
- **Fremden Server beendet** (Spieltest Tier-PR, 30.11.2026): `pkill -f server.mjs` sollte nur den eigenen Treiber treffen, beendete aber auch `preview-server.mjs` der laufenden Prüfkette; 14 Suiten wurden rot, der Lauf musste neu starten. Gegenmittel: Haken `prozess-waechter.mjs` (Beenden nur mit fester PID), Satz in der Anleitung des `spieltester`.
- **Richtige Spielantwort geändert, alte Antwort vergessen** (Tier-PR, 30.11.2026): Eine gespeicherte frühere Antwort gälte sonst als falsch. Gegenmittel: Test `tests/welt-spiel-antworten.test.mjs` mit der Liste `tests/fixtures/welt-spiel-antworten.json`; er wird rot, bis die neue Antwort dort steht und die alte über `compatibleLegacy` richtig bleibt. Wer in der Liste die alte Antwort durch die neue ersetzt statt ergänzt, fällt am Test „die Liste wächst nur“ (Mindestzahlen je Spiel) auf (Schlussprüfung, K1).
- **Während eines laufenden Tests committet oder neu gebaut** (Schlussprüfung Tier-PR, 30.11.2026): Das Laufprotokoll schrieb den Commit vom Ende des Laufs; ein grüner `journeys`-Lauf stand so bei einem Commit, der 45 Minuten nach seinem Start entstand. Gegenmittel: `tests/browser/run.mjs` schreibt `commit` beim Start, `commitAmEnde`, wenn sich der Commit während des Laufs änderte, und `gebaut` (Bauzeit von `dist/`). Ein Lauf belegt einen Commit nur, wenn `commit` stimmt, kein `commitAmEnde` dasteht und `gebaut` nach dem Commit liegt. Während eines Belegs-Laufs im Arbeitsordner nichts ändern und nichts bauen.
- **„Vorher“-Zahlen aus Unterlagen statt gemessen** (Schlussprüfung Tier-PR, 30.11.2026): PR-Text und CHANGELOG nannten Werte eines Zwischenstands als Stand von `test-live` (30,9 % statt 31,4 %). Gegenmittel: „Vorher“ wird gegen die Basis gemessen (`git archive origin/test-live app | tar -x` ins Scratchpad, Messskript darauf); sagt die Zahl, über welche Menge sie geht (alle 48 Tiere oder die 18 gespielten). Satz in der Anleitung des `schluss-pruefer`.
- **Haken sperrt nur die offensichtliche Form** (Schlussprüfung Tier-PR, 30.11.2026): Der Prozess-Wächter hielt `kill $(pgrep …)` an, aber nicht die nächstliegende Umschreibung `P=$(pgrep …); kill $P` und nicht `/usr/bin/pkill`. Gegenmittel: Jeder neue Haken bekommt in `tests/haken.test.mjs` die nächstliegenden Umschreibungen, das Programm mit Pfad und die harmlosen Formen, die wir brauchen (`kill $!`); Satz in der Anleitung des `schluss-pruefer` (Punkt 10). Den Pfad schneidet seit der Nachprüfung `befehl-teile.mjs` zentral ab (`/usr/bin/git` wird `git`, auch bei Vorsätzen wie `/usr/bin/env`); vorher galt das nur im Prozess-Wächter, der Push-Wächter ließ `/usr/bin/git push origin main` durch.
- **Haken mit Fehlalarm** (Tier-PR, 30.11.2026): Der Wächter für lange Prüfungen hielt `node --check tests/browser/run.mjs` (nur Syntaxprüfung) als ganzen CI-Satz an. Gegenmittel: Fall in `tests/haken.test.mjs`, Haken lässt `--check` und `-c` durch. Ein Fehlalarm wird immer erst als Fall in den Test geschrieben, dann wird der Haken geändert.
