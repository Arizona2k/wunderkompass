# Fleisch-Paket 1: Entwürfe für PR-Text und CHANGELOG (Zwischenstand, 30.11.2026)

Gesichert auf Wunsch des Nutzers („alles sichern, bis ich wieder das Go gebe“, 30.11.2026, 19:17 Uhr). Noch nicht verwendet: Der PR ist nicht angelegt, der CHANGELOG-Eintrag nicht eingetragen. Platzhalter in Großbuchstaben (SCHLUSS, SCHLUSSNUR, SPAET, DAUER) und die offenen Kästchen füllt Claude nach Prüfkette, Schlussprüfung und CI.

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

- **Neue Auflösungen** nach „Richtig!“ für die fünf Raubtiere. Sie erzählen, wie das Tier jagt, zum Beispiel: „Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen.“ Dazu neue Auflösungen für Chamäleon (Futter) und Papageitaucher (Lebensraum), weil die alten nur die Antwort wiederholten (Spieltest am Handy, Tier-PR).
- **Fallen:** Auf Profi sind die Fallen der Raubtiere die Beute der anderen Raubtiere. Wie bisher ist jede Falle wörtlich die richtige Antwort eines anderen Tieres (Weg A). „Fleisch“ ist nirgends mehr eine Falle; in den 12 Listen, in denen es stand, steht ein Ersatz.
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
- Je Tier halten alle Listen die Grenzen 33 % (Entdecker) und 25 % (Profi).

**Noch offen, für Paket 2** (BACKLOG, Phase 1, „Als Nächstes: Fleisch-Paket 2“): Löwe und Gepard haben auf Profi je nur eine Falle, die echtes Wissen braucht. Beim Gepard enthält nur die richtige Antwort das Wort „kleine“ (Spieltest). Der Futter-Tipp hilft bei großer Beute nicht. Paket 2 bringt Pflanzen- und Allesfresser mit genaueren Antworten zurück auf Profi und damit neue Fallen.

**Arbeitssystem** (für Kinder unsichtbar):
- **Push-Wächter, neuer Schritt:** Er lintet vor jedem Push die JavaScript- und TypeScript-Dateien der ungepushten Commits im Stand des Commits, Warnungen eingeschlossen. Anlass: Lint wurde zum zweiten Mal vergessen (eine Warnung in einem Messskript, `32136b7`). Ohne eigenes `node_modules` oder ohne `eslint.config.*` entfällt nur dieser Schritt. Fälle in `tests/haken.test.mjs`.
- **Lehren der Prüfer** in den Anleitungen von `fakten-pruefer`, `stufen-pruefer`, `kinder-redaktion`, `karten-autor`, `code-pruefer` und `spieltester`; neue Zeilen in `docs/fehler-nicht-wiederholen.md` (Pflanzenfresser-Fehlschluss, eine abgelehnte Falle kam wieder, Tausch ohne Nachmessen, Lint).
- **Mitgekommen:** der Bauplan für Design-Schritt 2 „Schriften“ mit seiner Codeprüfung (`docs/entwurf/2026-11-30-umbau-schritt-2-*`, nur Unterlagen; gebaut wird auf einem eigenen Branch).

## Was kann man sich ansehen?

- **Vorschau:** (folgt nach grüner Prüfkette)
- Spielen → „Wer frisst was?“ → „Ändern“ → Profi. Löwe, Gepard, Bengaltiger, Jaguar oder Eisbär einmal falsch und einmal richtig beantworten.

## Prüfung

- [ ] `pnpm run check` lokal grün
- [ ] `node tests/browser/run.mjs --suite full core offline-cold-full playground` grün (Kartentext Jaguar; `playground` nach Empfehlung des `code-pruefer`)
- [x] Passende Helfer gefragt, Befunde behandelt:
  - Textrunde in drei Runden (Links oben).
  - `code-pruefer` ([Bericht](docs/entwurf/2026-11-30-fleisch-paket-codepruefung.md)): nichts blockierend, vier kleine Punkte, alle behoben (Herkunft der Aliasse im Code, veraltete Sätze zu „Fleisch“ in Anleitungen und BACKLOG, altes Erzeugungs-Skript im BACKLOG ergänzt, „Was ist neu?“ ergänzt); dazu der neue Unit-Test für alte Runden (seine Idee).
  - `karten-autor` und `kinder-redaktion` für „Was ist neu?“ ([Bericht mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-neuigkeit.md)).
  - `spieltester` (10 Jahre am Rechner auf Profi, 6 Jahre mit Elternteil am Handy auf Entdecker; [Bericht mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-spieltest.md)): alles lief durch, keine Konsolenfehler, nichts blockierend; die Punkte zu den Raubtier-Fallen kommen in Paket 2.
  - `schluss-pruefer` (Fable): (folgt)
- [x] Entdeckerpass, IDs und alte Links unverändert oder Kompatibilität belegt (Alias, Schutzliste, neuer Unit-Test für gespeicherte Runden)
- [x] Keine neuen Bilder
- [x] Keine echten Pässe, persönlichen Daten oder Zugangsdaten
- [ ] Phasenende: nicht jetzt

## Was ist zu entscheiden?

Nur das „ok“ zum Merge. Gemergt wird nach grüner CI samt Engine-Schnellprüfung und „ok“ im Chat.

## Nachgeführt

- [ ] `STATUS.md`, `BACKLOG.md`, `CHANGELOG.md` (mit Messwerten)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01464e8kSKjqGsdiH62Zuh32
````

## CHANGELOG-Eintrag (kommt oben in CHANGELOG.md)

````markdown
## 30.11.2026 – „Wer frisst was?“: echte Beute für fünf Raubtiere (Fleisch-Paket 1)

In „Wer frisst was?“ suchen Kinder bei Löwe, Gepard, Bengaltiger, Jaguar und Eisbär jetzt ihre echte Beute statt „Fleisch“: „Zebras und Gnus“, „Vor allem kleine Antilopen“, „Hirsche und Wildschweine“, „Kaimane und Gürteltiere“, „Vor allem Robben“. Nach „Richtig!“ erzählt ein kurzer Satz, wie das Tier jagt.

- **Fallen:** Auf Profi sind die Fallen der Raubtiere die Beute der anderen Raubtiere; jede Falle ist weiter wörtlich die richtige Antwort eines anderen Tieres. „Fleisch“ ist keine Falle mehr. Die Gartenkreuzspinne spielt beim Futter vorerst nur auf Entdecker, Profi hat 17 Tiere. Geprüft in drei Runden ([Entwurf](docs/entwurf/2026-11-30-fleisch-paket-entwurf-1.md), [Prüfung](docs/entwurf/2026-11-30-fleisch-paket-pruefung-1.md), [Nachprüfung 1](docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-1.md), [Nachprüfung 2 mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-2.md)). Gemessen gegen `test-live`: Auf Profi ist kein Antworttext mehr ab 60 % richtig, wenn er dasteht (vorher „Fleisch“ mit 100 %); die richtige Antwort ist auf Profi in 5,9 % die einzige längste (vorher 2,8 %), auf Entdecker in 27,0 % (vorher 25,2 %), je Tier innerhalb der Grenzen 25 % und 33 %.
- **Auflösungen** neu für die fünf Raubtiere, dazu Chamäleon (Futter) und Papageitaucher (Lebensraum), deren alte Auflösung nur die Antwort wiederholte.
- **Karte Jaguar:** „Was frisst es?“ nennt Kaimane, Gürteltiere und Wasserschweine und erklärt sie; Tapire meidet der Jaguar.
- **Tipp beim Futter** in Kinderworten („Wie groß ist das Futter? Größer als du, so groß wie deine Hand oder wie ein Krümel? …“).
- **„Was ist neu?“:** „Raubtiere und ihre Beute“.
- **Gespeicherte Antworten:** „Fleisch“ zählt bei den fünf Tieren weiter als richtig, nur im Futter-Spiel. Neuer Unit-Test: Eine gespeicherte Runde mit einer alten Antwort wird nach dem Laden mit der heutigen richtigen Antwort neu gezogen, und die alte Wahl zählt weiter. Die befristete Ausnahme „fleisch“ im Ratemuster-Test ist gestrichen.
- **Noch offen, für Paket 2:** Löwe und Gepard haben auf Profi je nur eine Falle, die echtes Wissen braucht; beim Gepard enthält nur die richtige Antwort „kleine“; der Futter-Tipp hilft bei großer Beute nicht ([Spieltest mit Entscheidung](docs/entwurf/2026-11-30-fleisch-paket-spieltest.md)).
- **Arbeitsweise:** Der Push-Wächter lintet vor jedem Push die Skripte der ungepushten Commits im Stand des Commits, auch Warnungen (Lint war zum zweiten Mal vergessen worden). Lehren der Prüfer in den Anleitungen von `fakten-pruefer`, `stufen-pruefer`, `kinder-redaktion`, `karten-autor`, `code-pruefer` und `spieltester` und in `docs/fehler-nicht-wiederholen.md`.
- **Messwerte:** *Funde vor dem PR:* Die Textrunde ist nicht einzeln gezählt; entschieden wurden 24, 14 und 8 Punkte in drei Runden, darunter drei blockierende: „Vor allem kleine Antilopen“ beim Löwen stimmt nach Kinderwissen halb, die Auflösungen von Tiger und Jaguar nannten den Ort nicht (beide `kinder-redaktion`), die Krebs-Falle beim Dromedar, das sogar Fisch frisst (`fakten-pruefer`). Vor dem Einbau entschieden: Tapire meidet der Jaguar, darum „Kaimane und Gürteltiere“. Einbau und Prüfung: `code-pruefer` 4 (alle klein: Herkunft der Aliasse, veraltete Sätze zu „Fleisch“, altes Erzeugungs-Skript, „Was ist neu?“ fehlte), `kinder-redaktion` zu „Was ist neu?“ 2 (klang, als ginge es im ganzen Spiel nur um Raubtiere; Titel wie ein Spielname), `spieltester` 8 (keiner blockierend, 3 schon aus der Textrunde bekannt), `schluss-pruefer` SCHLUSS. Dazu ein eigener Fund: Lint ein zweites Mal vergessen. *Nur die Schlussprüfung (Fable) fand:* SCHLUSSNUR. *Späte Funde:* SPAET. *Dauer:* DAUER.
````
