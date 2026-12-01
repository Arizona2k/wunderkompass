# Fleisch-Paket 1: PR-Text und CHANGELOG (Entwurf, Stand 01.12.2026)

Quelle für den PR nach `test-live`. Der CHANGELOG-Eintrag steht schon in `CHANGELOG.md`. Platzhalter in Großbuchstaben (VORSCHAU, NACHPRUEFUNG) füllt Claude vor dem Anlegen des PR. Nach dem Merge wird diese Datei gelöscht (`/nach-merge`).

## PR-Titel

Fleisch-Paket 1: echte Beute für fünf Raubtiere in „Wer frisst was?“

## PR-Text

````markdown
## Was ist fertig?

In „Wer frisst was?“ suchen Kinder bei fünf Raubtieren jetzt ihre echte Beute statt „Fleisch“:

| Tier | richtige Antwort vorher | richtige Antwort jetzt |
|---|---|---|
| Löwe | Fleisch | Zebras und Gnus |
| Gepard | Fleisch | Vor allem kleine Antilopen |
| Bengaltiger | Fleisch | Hirsche und Wildschweine |
| Jaguar | Fleisch | Kaimane und Gürteltiere |
| Eisbär | Fleisch | Vor allem Robben |

- **Neue Auflösungen** nach „Richtig!“ für die fünf Raubtiere. Sie erzählen, wie das Tier jagt, zum Beispiel: „Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen.“ Dazu neue Auflösungen für Chamäleon (Futter), dessen alte nur die Antwort wiederholte, und Papageitaucher (Lebensraum), dessen alte den Lebensraum nicht erklärte (Spieltest am Handy, Tier-PR).
- **Fallen:** Auf Profi kommen die Fallen der Raubtiere zum Teil aus der Beute der anderen Raubtiere (Bengaltiger alle vier, Jaguar drei, Gepard und Eisbär je zwei, Löwe eine). Wie bisher ist jede Falle wörtlich die richtige Antwort eines anderen Tieres (Weg A). „Fleisch“ ist nirgends mehr eine Falle: Von den 12 Listen, in denen es stand, haben 10 einen Ersatz bekommen; bei Honigbiene (Profi) und Monarchfalter (Entdecker) fiel es ersatzlos weg.
- **Gartenkreuzspinne** steht auf Profi vorerst nicht mehr (`profiVorerstNicht`), weil sich ihre Profi-Fallen ohne Wissen ausschließen ließen (Spieltest am Rechner, Tier-PR). Profi spielt beim Futter jetzt 17 Tiere.
- **Karte Jaguar:** „Was frisst es?“ nennt Kaimane, Gürteltiere und Wasserschweine statt Hirsche und Tapire (Tapire meidet der Jaguar; Hayward 2016) und erklärt Kaimane und Wasserschweine in einem zweiten Satz. `content/research/animals.json` ist angeglichen.
- **Tipp beim Futter** in Kinderworten: „Wie groß ist das Futter? Größer als du, so groß wie deine Hand oder wie ein Krümel? …“
- **„Was ist neu?“:** „Raubtiere und ihre Beute“.
- **Ratemuster-Test:** Die befristete Ausnahme `'welt:food:profi': ['fleisch']` aus dem Tier-PR ist gestrichen. Der Test hält ohne sie.

**Gespeicherte Antworten bleiben gültig:**
- „Fleisch“ bleibt bei den fünf Tieren richtig, nur im Futter-Spiel und nur beim eigenen Tier (`compatibleLegacy.food` in `app/world-game-habitats.mjs`).
- Die Schutzliste `tests/fixtures/welt-spiel-antworten.json` hat die fünf neuen Antworten dazu; „Fleisch“ bleibt darin.
- Neuer Unit-Test in `tests/welt-spiel-antworten.test.mjs`: Für jede alte Antwort aus `compatibleLegacy` (heute 16) ist eine gespeicherte Runde mit der alten Antwort nach dem Laden ungültig und wird neu gezogen, die neue Runde enthält die heutige richtige Antwort, und die alte Wahl zählt weiter als richtig.
- Pass-Schema, Speicherschlüssel, IDs und Hash-Links sind unverändert.

**Geprüft in drei Runden** (`/textrunde`; `karten-autor` schrieb, `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer` prüften unabhängig): [Entwurf](docs/entwurf/2026-11-30-fleisch-paket-entwurf-1.md), [Prüfung](docs/entwurf/2026-11-30-fleisch-paket-pruefung-1.md), [Nachprüfung 1](docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-1.md), [Nachprüfung 2 mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-2.md). Jede Fassung entsteht mit einem Skript aus der vorigen (`docs/entwurf/2026-11-30-fleisch-paket-1/`), eingebaut mit `anwenden.cjs`.

**Gemessen** (vierte Fassung gegen `test-live`, `messen-mit-r7.cjs`):
- Entdecker (48 Tiere): richtige Antwort einzige längste 25,2 % → 27,0 %, einzige kürzeste 15,8 % → 14,4 %.
- Profi (vorher 18, jetzt 17 Tiere): einzige längste 2,8 % → 5,9 %, einzige kürzeste 15,3 % → 11,8 %. Kein Antworttext ist ab 60 % richtig, wenn er dasteht (vorher „Fleisch“ mit 100 %).
- Die geänderten Listen, die gespielt werden, halten je Tier die Grenzen 33 % (Entdecker) und 25 % (Profi). Über alle 48 Tiere gilt das nicht, das ist alter Stand: Auf Profi ist „Krill“ beim Blauwal in jeder Runde die einzige kürzeste Antwort, auf Entdecker sind Panda und Blauwal immer die kürzeste und Meeresschildkröte und Sepia immer die längste; dazu liegen neun weitere Entdecker-Listen über 33 %, alle unverändert (ganze Liste im BACKLOG, Paket 2).

**Noch offen, für Paket 2** (BACKLOG, Phase 1, „Als Nächstes: Fleisch-Paket 2“): Löwe und Gepard haben auf Profi je nur eine Falle, die echtes Wissen braucht. Beim Gepard enthält nur die richtige Antwort das Wort „kleine“ (Spieltest). Der Futter-Tipp hilft bei großer Beute nicht. Paket 2 bringt Pflanzen- und Allesfresser mit genaueren Antworten zurück auf Profi und damit neue Fallen. Ebenfalls dort: ein Browser-Test für eine gespeicherte Futter-Runde mit der alten Antwort „Fleisch“ (heute deckt diesen Weg der Unit-Test) und ein Raubtier im Browser-Test der Auflösungen.

**Arbeitssystem** (für Kinder unsichtbar):
- **Push-Wächter, neuer Schritt:** Er lintet vor jedem Push die JavaScript- und TypeScript-Dateien der ungepushten Commits im Stand des Commits, Warnungen eingeschlossen. Anlass: Lint wurde zum zweiten Mal vergessen (eine Warnung in einem Messskript, `32136b7`). Ohne eigenes `node_modules` oder ohne `eslint.config.*` entfällt nur dieser Schritt. Nach der Schlussprüfung liest er die Dateinamen mit `git log -z -c --no-renames`: So sieht er auch umbenannte Dateien, Namen mit Umlaut oder Leerraum am Rand und Änderungen nur im Merge-Commit, lässt Symlinks aus und liest bei einem sauberen Merge nicht die schon gepushte Gegenseite; dieselbe Leseweise nimmt jetzt die Pass-Datei-Prüfung (Umlaut-Namen). Fälle in `tests/haken.test.mjs`.
- **Lehren der Prüfer** in den Anleitungen von `fakten-pruefer`, `stufen-pruefer`, `kinder-redaktion`, `karten-autor`, `code-pruefer` und `spieltester`; neue Zeilen in `docs/fehler-nicht-wiederholen.md` (Pflanzenfresser-Fehlschluss, eine abgelehnte Falle kam wieder, Tausch ohne Nachmessen, Lint, Dateinamen aus Git in Haken). Aus der Schlussprüfung: zwei Sätze in der Anleitung des `schluss-pruefer` (fünf Fälle für Haken, die Dateinamen lesen; „alle“ gegen die ganze Menge messen) und ein Satz in `/sichern` (während eines Beleg-Laufs nur Unterlagen committen und es im PR-Text sagen).
- **Mitgekommen:** der Bauplan für Design-Schritt 2 „Schriften“ mit seiner Codeprüfung (`docs/entwurf/2026-11-30-umbau-schritt-2-*`, nur Unterlagen; gebaut wird auf einem eigenen Branch).

## Was kann man sich ansehen?

- **Vorschau:** VORSCHAU
- Spielen → „Wer frisst was?“ → „Ändern“ → Profi. Löwe, Gepard, Bengaltiger, Jaguar oder Eisbär einmal falsch und einmal richtig beantworten.

## Prüfung

- [x] `pnpm run check` lokal grün, auf Code-Stand `9b366b0` (Chromium: 23 Suiten, WebKit: `offline-cold`, `backup`). Während des Laufs kam der Sicherungs-Commit `41e0be9` (nur `STATUS.md` und zwei Dateien in `docs/entwurf/`), darum trägt das Protokoll `commitAmEnde`.
- [x] `node tests/browser/run.mjs --suite full core offline-cold-full playground` grün (Kartentext Jaguar; `playground` nach Empfehlung des `code-pruefer`). Protokoll: `commit` `41e0be9`, gebaut 19:14 Uhr aus dem Code von `9b366b0`, fertig 19:45 Uhr deutscher Zeit.
- [x] Übertrag auf den Kopf: Nach den Läufen kamen nur `docs/`, `.claude/` (Push-Wächter, Anleitungen, `/sichern`), `tests/haken.test.mjs` und Markdown im obersten Ordner dazu (Regel in `docs/fehler-nicht-wiederholen.md`). Auf dem Kopf liefen dazu lokal `pnpm test` (583 von 583 grün) und `pnpm run lint` (ohne Befund).
- [x] Jaguar-Karte bei 320 px mit normaler und großer Schrift angesehen: nichts abgeschnitten, kein seitlicher Überlauf. Nebenbei gefunden (alter Stand, alle Tierkarten): Bei großer Schrift bricht „Tiergruppe“ mitten im Wort um; kommt mit Design-Schritt 2 „Schriften“ (BACKLOG).
- [x] Passende Helfer gefragt, Befunde behandelt:
  - Textrunde in drei Runden (Links oben).
  - `code-pruefer` ([Bericht](docs/entwurf/2026-11-30-fleisch-paket-codepruefung.md)): nichts blockierend, vier kleine Punkte, alle behoben (Herkunft der Aliasse im Code, veraltete Sätze zu „Fleisch“ in Anleitungen und BACKLOG, altes Erzeugungs-Skript im BACKLOG ergänzt, „Was ist neu?“ ergänzt); dazu der neue Unit-Test für alte Runden (seine Idee).
  - `karten-autor` und `kinder-redaktion` für „Was ist neu?“ ([Bericht mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-neuigkeit.md)).
  - `spieltester` (10 Jahre am Rechner auf Profi, 6 Jahre mit Elternteil am Handy auf Entdecker; [Bericht mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-spieltest.md)): alles lief durch, keine Konsolenfehler, nichts blockierend; die Punkte zu den Raubtier-Fallen kommen in Paket 2.
  - `schluss-pruefer` ([Bericht mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-schlusspruefung.md)): nichts blockierend. Vor dem Merge behoben: Lint-Schritt des Push-Wächters (Umbenennung, Umlaut-Namen, Merge-Änderungen, Symlink; mit Testfällen), drei zu weit gefasste Sätze in PR-Text und CHANGELOG (alle Listen, Fallen der Raubtiere, Ersatz in 12 Listen), Beleg-Lauf benannt, Satz zum Papageitaucher. Sieben weitere Punkte: fünf im BACKLOG, Jaguar-Karte angesehen (nichts abgeschnitten), ein veralteter Satz berichtigt. Die Korrekturen hat er nachgeprüft: wieder nichts blockierend, sieben kleine Punkte. Vor dem Merge behoben: Der Symlink-Testfall prüft jetzt wirklich (`./ziel.mjs`); `trim` gestrichen (Namen mit Leerraum am Rand); `-c` statt `-m`, damit ein Merge von `test-live` nicht die ganze, schon gepushte Gegenseite liest (vorher bis 25 s, mit Testfällen für Pass-Datei und Lint); zwei Sätze berichtigt; `/sichern` sagt, für welchen Ordner der Satz gilt; die ganze Liste der Entdecker-Ausnahmen steht im BACKLOG. Gegenprobe: Jeder neue Testfall wird rot, wenn seine Korrektur im Haken fehlt. Diese zweite Korrektur hat er nicht noch einmal nachgeprüft, weil nichts blockierend war.
- [x] Entdeckerpass, IDs und alte Links unverändert oder Kompatibilität belegt (Alias, Schutzliste, neuer Unit-Test für gespeicherte Runden)
- [x] Keine neuen Bilder
- [x] Keine echten Pässe, persönlichen Daten oder Zugangsdaten
- [ ] Phasenende: nicht jetzt

## Was ist zu entscheiden?

Nichts. Das „ok“ zum Merge liegt vor (30.11.2026); gemergt wird nach grüner CI samt Engine-Schnellprüfung.

## Nachgeführt

- [x] `STATUS.md`, `BACKLOG.md`, `CHANGELOG.md` (mit Messwerten; die Dauer folgt nach dem Merge)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01464e8kSKjqGsdiH62Zuh32
````
