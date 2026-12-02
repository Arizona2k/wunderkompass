# „Zurück im Spiel und ruhige Kacheln“: zweite Code-Prüfung

> Bericht des `code-pruefer` auf dem fertigen Diff (Stand `cc6b1b0`, 02.12.2026), von Claude gesichert. Die Bilder lagen
> im Scratchpad der Sitzung (nicht gesichert). Danach folgt „Was daraus wurde“.

## Bericht

### Ergebnis
Mit Änderungen: Ein Befund blockiert den Merge. Die Unit-Tests sind rot, damit wird auch der Pflicht-Check rot. Dazu kommen zwei wichtige Punkte: Ein altes Spiel bleibt unter dem Spielplatz offen, und der Fokus nach Neuladen stimmt nicht, obwohl die Unterlagen es sagen.

Geprüfte Stände: Am Anfang stand der Branch schon auf 49c824e (seit 90d3a50 nur Unterlagen dazu), am Ende auf cc6b1b0 (dazu kam `app/kern/neuigkeiten.ts`, eine Zeile). Unit-, Typ- und Lint-Lauf habe ich in einer eigenen Kopie von 90d3a50 gemacht. Den Linkwächter habe ich auf cc6b1b0 noch einmal laufen lassen, er ist dort weiter rot. Für die Browser-Proben habe ich eine Kopie des vorhandenen `dist/` benutzt (gebaut 10:08:53 UTC; `app/` gleicht dem Stand von 90d3a50). Ich habe nichts gebaut und keine Suite gestartet.

### Befunde

#### Kritisch (blockiert den Merge)

**K1: `pnpm test` ist rot, im Linkwächter**
- Wo: `tests/linkwaechter.test.mjs:120`, ausgelöst von den Kommentaren in `app/spiel-adresse.ts:1-3`.
- Ganzer Unit-Satz in der Kopie: 628 Tests, 627 grün. Rot ist „Adressen aus Reisen, Startseite, Bereichsleiste und Programmtext führen zu vorhandenen Zielen“:
  ```
  app/spiel-adresse.ts → #games/<familie>/<id> (unbekannte Unteradresse)
  app/spiel-adresse.ts → #games/world/food (unbekannte Unteradresse)
  app/spiel-adresse.ts → #world/... (Welt fehlt)
  ```
- Zwei Ursachen:
  - Der Wächter liest jedes `#…` in Anführungszeichen oder Backticks, auch in Kommentaren.
  - `adressFehler` kennt `games/<familie>/<id>` gar nicht: Jede Unteradresse von `games` gilt dort als „unbekannte Unteradresse“.
- Folge: Die CI führt `pnpm test` im Pflicht-Check aus (`.github/workflows/quality.yml:45`), er wird also rot. `pnpm run check` lief auf diesem Stand noch nicht; im Laufprotokoll stehen nur einzelne Suiten.
- Vorschlag:
  1. `adressFehler` lernt die neue Adressart über `leseSpielAdresse` (zum Beispiel `if (bereich === 'games') return leseSpielAdresse(adresse) ? null : 'Spiel fehlt';`). Dann bewacht der Linkwächter auch die neuen Links.
  2. Die Platzhalter in den Kommentaren ohne `#` in Backticks schreiben (`#games/<familie>/<id>`, `#world/...`).
- Nebenbei: Den neuen `href` in `app/discovery-central.tsx:47` sieht der Wächter nicht, weil er zusammengesetzt wird (`'#'+(…?'games/world/knowledge-challenge':…)`). Als eigene Zeichenkette mit `#` würde er mitgeprüft.

#### Wichtig

**W1: Ein Spiel einer anderen Familie bleibt sichtbar unter dem Spielplatz** (H5; „harmlos“ war meine eigene frühere Einschätzung, und sie war falsch)
- Wo: `app/earth-explorer.tsx:211` (`zeigeSpiel` setzt `gamePanel` und schließt die andere Familie nicht) und `:338`/`:341`. Dort sind die Hüllen der Familien bei `gamePanel===null` sichtbar (`hidden={gamePanel!==null&&gamePanel!=="world"}`).
- Fall, in Chromium gemessen, beide Richtungen:
  - Kachel „Wer frisst was?“ → Leiste „Welten“ → „Flaggen-Forscher“ öffnen → „Alle Spiele“. Auf `#games` steht der Spielplatz, und darunter (ab 8181 px) der ganze Raum „Wer frisst was?“ mit Frage, „Alle Spiele“ und „Neue Runde“.
  - Umgekehrt: „Flaggen-Forscher“ im Hintergrund, dann ein Welt-Spiel, dort „Alle Spiele“ → der Flaggen-Raum bleibt sichtbar.
  - Die Leiste „Spielen“ auf `#games` schließt ihn nicht (`gamePanel` ist `null`, also passiert nichts).
- Wie ich geöffnet habe: über die Adresse `#games/extra/flags` bzw. `#games/world/food`. Das läuft durch dasselbe `zeigeSpiel` wie Suche und „Dazu passt“.
- Bilder: ``proben/h5-chromium.png``, Ausschnitt ``proben/h5-unten.png``.
- Wahrscheinlich gab es das schon auf `test-live` (dieselbe Logik in `searchGame`), gemessen habe ich das nicht. Neu ist ein weiterer Weg dorthin: Spiel A (Welt) vom Spielplatz → Welten → Suche → Spiel B (Extra) → zweimal Zurück. Dann öffnet der Layout-Effekt A, und B bleibt offen.
- Vorschlag:
  - Entweder eine Hülle nur zeigen, wenn ihre Familie offen ist (`hidden={gamePanel!=="world"}` usw.).
  - Oder beim Wechsel der Familie die vorige schließen, mit einem eigenen Signal je Familie, damit das neue Spiel nicht mitschließt.
  - Dazu einen Fall mit zwei Familien in `spiel-auswahl`, oder in `amSpielplatz` prüfen, dass auf `#games` kein `.game-room` sichtbar ist.
- Den Satz „alle drei harmlos“ im Bauplan (Zeile 47) und in „Was daraus wurde“ für H5 berichtigen.

**W2: Der Fokus nach „Zurück ins Spiel“ stimmt nur ohne Neuladen; Bauplan und Nachtrag sagen mehr**
- Wo: `app/earth-explorer.tsx:165`. Behauptet wird es im Bauplan Zeile 32 und 44 und in „Was daraus wurde“ (Zeile H1, H4).
- Probe in Chromium: „Wer lebt wo?“ (classic:habitats), richtige Antwort, „Wissen vertiefen“ mit Enter → Karte.
  - Ohne Neuladen, dann Zurück: Fokus auf `game-knowledge-habitats-easy-penguin`. Richtig.
  - Mit Neuladen auf der Karte, dann Zurück: Fokus auf `learning-main`.
- Ursache: Der Effekt ruft `scheduleRouteRestore` einmal beim Wechsel der Adresse auf (1–2 Bilder). Nach dem Neuladen ist das Spiel aber noch nicht geladen, der Knopf wird nicht gefunden, und der Fokus fällt auf den Lernbereich.
- Das betrifft nur die Tastatur. Die Unterlagen behaupten aber „der Fokus nach Zurück ins Spiel stimmt“.
- Vorschlag: Bild für Bild nach dem Knopf suchen wie `zurSpielkarte` (höchstens 20 Bilder) oder die Wiederherstellung auslösen, wenn das Spiel sich offen meldet. Sonst den Text auf „ohne Neuladen“ einschränken.

#### Klein

- **Notfall-Timer** (`app/hash-route.ts:17`):
  - Kommt kein Zurück-Ereignis, läuft nach 1 s die Warteschlange, und der Riegel fällt. Schaden habe ich keinen gefunden.
  - Ein realistischer Weg ohne Ereignis fehlt: Der Merker entsteht nur beim Öffnen von genau `#games` aus, der Eintrag davor gehört also zur App, auch nach dem Neuladen.
  - Künstlich nachgestellt (Merker auf dem ersten App-Eintrag) geht das Zurück aus der App hinaus (`about:blank`). Das liegt am Nachbau.
  - Auf einem sehr langsamen Gerät mit mehr als 1 s bis zum Zurück-Ereignis wäre das Rennen aus S1 wieder offen. Höchstens einen Satz im Kommentar.
- **Eine Prüfung fiel ersatzlos weg** (`tests/browser/spiel-auswahl.mjs`, `oeffnetObenTrotzWeiterKarte`):
  - Die alte Zeile prüfte: „die Karte ist … in der Übersicht wieder da“. Jetzt prüft niemand mehr, dass „Weiter entdecken“ (Wissenskarte) nach dem Schließen eines Spiels zurückkommt, das nur geöffnet, aber nicht gespielt wurde.
  - Ob die Zeile mit F6 noch gilt (merkt schon das Öffnen von „Tierdetektiv“ das Spiel als letzte Aktivität?), habe ich nicht gemessen.
  - Vorschlag: den erwarteten Zustand nach „Alle Spiele“ ausdrücklich prüfen.
- **Grenzen der Hover-Prüfung** (`scripts/hover-pruefung.mjs:19`): `@media not (hover: hover)` und `@media (hover: hover), (pointer: coarse)` zählen als geschützt; ein `{` in einem `content:"…"` bringt das Zerlegen durcheinander. Heute kommt beides nicht vor, nur als Grenze notiert.

### Geprüft und in Ordnung
- **Unit, Typen, Lint:**
  - Ganzer Unit-Satz in der Kopie von 90d3a50: nur K1 rot. Er lief gut 50 s, weil daneben Suiten liefen.
  - `tsc --noEmit` grün.
  - eslint grün auf allen geänderten Dateien (App, Skripte, Tests, Haken).
- **Layout-Effekt zum Öffnen, normaler Effekt zum Schließen** (Schwerpunkt 1), am Code durchgedacht:
  - Neuladen + Leiste in allen drei Reihenfolgen: Kind lädt vorher, im selben Durchgang, danach. Das Signal geht nie ins Leere, und ein später geladenes Kind bekommt `resume` undefiniert.
  - Zurück- und Vor-Geste mit und ohne Merker.
  - Chromium zeigt den Hash früh: Ein Rendern auf `games` mit `offenesSpiel=null` schließt nichts doppelt.
  - Neu-Hydrierung: Der Layout-Effekt steigt bei `!hydrated` aus, `replaceHash('games')` und das Zurücksetzen von `offenesSpiel` stimmen.
  - M1-Riegel `zurueckLaeuft()`.
  - StrictMode benutzt die App nicht.
  - Ein „ein Bild lang offenes Spiel“ auf `#games` sieht man nicht, weil vorher schon das Spiel zu sehen war.
- **Browser-Proben in Chromium, Firefox und WebKit:**
  - „Alle Spiele“ und gleich im selben Takt eine andere Kachel: Das neue Spiel öffnet mit Merker, `history.length` bleibt gleich, Zurück führt auf `#games` mit Fokus auf der Kachel.
  - Leiste „Spielen“ zweimal schnell: nur ein Schritt zurück, Fokus auf der Kachel.
- **Wege-Tabelle gegen den Code:** Jede Zeile stimmt, außer „Wissen vertiefen“ (W2, nach Neuladen) und der Bewertung von H5 (W1).
- **W1 Stufenwechsel:** Die Bedingung `(done&&neu!==stufe)||…` steht in allen drei Spielen. Erneutes Antippen der aktiven Stufe startet nichts. Eine alte Runde mit anderer Stufe als im Pass verhält sich richtig.
- **F6:** `lastGame` über `gameStatus(...).resume`. Die Bedingung der Karte „Weiter entdecken“ passt zu „Quiz fortsetzen“ im Spielplatz. Alte Runden ohne Stufe bleiben in `playground` über „Fortsetzen“ erreichbar.
- **Angepasste Suiten:** Jeder weggefallene Klick auf „Fortsetzen“ ist durch eine Prüfung der Adresse, ein direktes Öffnen über die Kachel oder ein Warten auf den gespeicherten Stand ersetzt. F6 bekommt eine Zählprüfung (0 Karten). Abgeschwächt ist nur die Stelle unter „Klein“. Übrige `Fortsetzen`-Stellen (`discovery-central:203`, `challenge-hints:91`, `animal-game-saves:56`) gehen über die Startseite und passen weiter.
- **Hover:** 33 `:hover` vorher und nachher, alle in `@media (hover: hover)`. Regelinhalte und Reihenfolge sind unverändert, `pass-atlas.css:7` ist richtig geteilt. `hover-pruefung.mjs` auf der dist-Kopie grün.
- **`--liste`:**
  - Exit 2 bei einem unbekannten Namen.
  - Alle 18 Namen der Testliste im Bauplan sind echte Suiten.
  - Haken: 16 Schreibweisen geprobt (Pipe, `;`, `&`, Umleitung nach `--liste`, Heredoc, Variable, Kommentar, Anführungszeichen, `$(echo) --liste`). Keine lässt einen echten Lauf durch.
  - Als Wert eines Schalters lehnt `run.mjs` `--liste` ab (`--suite`, `--browser`, `--jobs`, `--shard`, `--base` werden geprüft).
  - Node lehnt Werte ab, die wie Schalter aussehen (`--title --liste`, `-r --liste` usw. geprobt).
  - Die neuen Fälle in `tests/haken.test.mjs` wären ohne die Änderung rot.
- **Pass:** Schlüssel, Schema und Speicher-IDs sind unverändert.

### Nicht geprüft
- Keine Browser-Suite selbst gestartet (Auftrag). Die laufenden Suiten (WebKit-CI-Auswahl, `playground core challenge`) habe ich nicht ausgewertet.
- PR-Text (lag nicht vor).
- Pass laden oder zurücksetzen im offenen Spiel im Browser (nur am Code).
- W1 und W2 nur in Chromium. Ob es W1 schon auf `test-live` gibt, ist nicht gemessen.
- W1-Stufenwechsel für „Wer lebt wo?“ / „Stimmt das wirklich?“ und „Kreuz und quer“ im Browser.
- Die nicht committeten Änderungen in BACKLOG und Bauplan.

### Ideen
1. **Der Linkwächter nutzt die Leser der App:** `leseSpielAdresse` und `app/journey-routing.mjs` statt einer eigenen Tabelle. Anlass K1: Eine neue Adressart fiel nur über einen Kommentar auf. Mit den Lesern der App ist jede neue Adressart vom ersten Tag an bewacht.
2. **Eine gemeinsame Browser-Hilfe „am Spielplatz“** in `harness.mjs`: Hash `#games`, kein sichtbarer `.game-room`, Fokus auf der Kachel. Alle Suiten, die zum Spielplatz zurückkehren, nutzen sie. Sie hätte W1 in jeder Suite gefangen, die zwei Familien berührt.

### Für meine Anleitung
1. „Immer den ganzen Unit-Satz“ ausdrücklich auch dann, wenn der Auftrag nur einzelne Testdateien erlaubt. Dieses Mal steckte der einzige Blocker in einer Datei, die keiner als betroffen nannte (zum zweiten Mal nach dem Tier-PR). Neben laufenden Suiten dauert der Satz eher 50 s als 16 s.
2. In einer `git archive`-Kopie vor `pnpm test` einmal `git init -q && git add -A`, denn `tests/hover.test.mjs` braucht `git ls-files`. Dazu: Zum Proben im Browser `dist/` ins Scratchpad kopieren und mit `vite preview --outDir <kopie> --port <frei>` bedienen. So bleibt der laufende Build unberührt, und es muss nichts gebaut werden.

## Was daraus wurde (Claude, 02.12.2026)

| Befund | Entscheidung |
|---|---|
| K1 | Behoben. `adressFehler` im Linkwächter prüft `#games/…` mit `leseSpielAdresse` aus der App; die Gegenprobe kennt gute und kaputte Spiel-Adressen. Die Platzhalter in den Kommentaren von `app/spiel-adresse.ts` stehen in „…“. Der Link zur Wissensprobe in `app/discovery-central.tsx` steht jetzt als ganze Adresse da und wird mitgeprüft. `pnpm test`: 628 von 628 grün. |
| W1 | Behoben. Jede Familie hat ihren eigenen Zähler `spieleUebersicht`. Öffnet `zeigeSpiel` ein Spiel einer anderen Familie, zählt es die offene Familie hoch und merkt sie in `verdraengt`; deren Rückmeldung verlässt dann die neue Adresse nicht. Test in `spiel-auswahl`: Welt-Spiel offen, „Welten“, Adresse `#games/extra/flags`, „Alle Spiele“ → auf `#games` kein `.game-room`; zweimal Zurück öffnet das Welt-Spiel wieder. `amSpielplatz` prüft jetzt alle Spielräume. Gegenprobe ohne die Korrektur: rot. Grün in Chromium, Firefox und WebKit. |
| W2 | Behoben statt den Text einzuschränken. `scheduleRouteRestoreNachLaden` (`app/hash-route.ts`) wartet bis zu 120 Bilder, bis das Ziel aus `wunderFocus` sichtbar ist, dann stellt es wie bisher her; eine echte Eingabe bricht ab. Test in `playground`: „Wissen vertiefen“ → Karte → Neuladen → Zurück → Fokus auf dem Knopf. Gegenprobe ohne die Korrektur: rot. Bauplan und erster Bericht sind berichtigt. |
| Klein: Notfall-Takt | Ein Satz im Kommentar in `app/hash-route.ts`. |
| Klein: weggefallene Prüfung | Wieder da, mit dem gemessenen Stand: Schon das Öffnen legt eine Runde an, das Spiel ist die letzte Aktivität, nach „Alle Spiele“ bietet es der Spielplatz selbst an, und die Karte „Weiter entdecken“ kommt nicht zurück (F6). |
| Klein: Grenzen der Hover-Prüfung | Nur notiert; heute kommt keiner der Fälle vor. |
| Idee 1 (Linkwächter nutzt die Leser der App) | Für Spiel-Adressen umgesetzt (K1). Für Reisen (`app/journey-routing.mjs`) ins BACKLOG. |
| Idee 2 (gemeinsame Hilfe „am Spielplatz“) | Ins BACKLOG; heute nutzen sie nur `spiel-auswahl` und `playground`. |
| Für meine Anleitung | Beide Punkte in `.claude/agents/code-pruefer.md` übernommen. |
