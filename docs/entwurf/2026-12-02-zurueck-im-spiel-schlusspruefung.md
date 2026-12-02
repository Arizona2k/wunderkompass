# Schlussprüfung „Zurück im Spiel und ruhige Kacheln“ (02.12.2026)

> Bericht des `schluss-pruefer` (fable / high), von Claude unverändert gesichert, nur die Pfade zum Scratchpad gekürzt.
> Was daraus wurde, steht am Ende.

Geprüfter Kopf `bf5df41`, Basis `origin/test-live` (`618f017`, auf GitHub unverändert, keine offenen PRs). Der Kopf steht jetzt auf `0c1c1d2`; die drei Commits danach ändern nur `BACKLOG.md`, `CLAUDE.md` und `STATUS.md` und sind gelesen. `git status` im Hauptordner ist sauber.

## 1. Ergebnis

Noch nicht bereit: ein sichtbarer Fehler im neuen Code ist vor dem Merge zu beheben (B1, Patch geprobt), dazu zwei kleine Punkte an Tests und PR-Text.

## 2. Befunde

### Vor dem Merge beheben

**B1: `scheduleRouteRestoreNachLaden` rollt rund 2 Sekunden zu spät, wenn das Ziel fehlt.**
- **Stelle:** `app/hash-route.ts:106` (`if(ziel||++bilder>=120){…scheduleRouteRestore(path)…}`), aufgerufen in `app/earth-explorer.tsx:166`.
- **Weg:** „Wer lebt wo?“ → Antwort → „Wissen vertiefen“ → Karte → Zurück → „Nächste Aufgabe“ oder „Neue Runde“ → Seite neu laden. Der Verlaufseintrag behält `wunderFocus:'game-knowledge-…'` und `wunderScroll`, den Knopf gibt es nicht mehr.
- **Ohne jede Eingabe:** Nach 120 Bildern springt die Seite auf die alte Rollstelle, der Spieltitel liegt dann über dem Bildrand.

  | Engine | Breite | Sprung nach | Spieltitel danach |
  |---|---|---|---|
  | Chromium | 1280 px | 2156 ms | 207 px über dem Rand |
  | Chromium | 390 px | kein sichtbarer Sprung | im Bild |
  | Firefox | 390 px | 2183 ms | 241 px über dem Rand |
  | Firefox | 1280 px | 2307 ms | 220 px über dem Rand |
  | WebKit | 390 px | 2100 ms | 311 px über dem Rand |
  | WebKit | 1280 px | 2103 ms | 220 px über dem Rand |

- **Mit Mausrad (Chromium):** Das Kind rollt bei 436 ms auf y=628, bei 2119 ms springt die Seite auf 485 zurück. Das Rad löst weder `keydown` noch `pointerdown` aus.
- **Auch ohne Neuladen (Chromium):** Über Zurück und Vor im Browser auf denselben Eintrag springt die Seite rund 2 s nach dem Rollen ebenfalls zurück.
- **Kommentar in Zeile 95:** „höchstens rund 2 s“ stimmt nur bei 60 Hz; bei 120 Hz sind 120 Bilder etwa 1 s.
- **Vorschlag**, als Datei-Patch in einer Kopie eingesetzt und gebaut:
  ```
  - const events=['keydown','pointerdown'];
  + const events=['keydown','pointerdown','wheel','touchmove'];
  …
  -  if(ziel||++bilder>=120){stop();weiter=scheduleRouteRestore(path);return;}
  +  if(ziel){stop();weiter=scheduleRouteRestore(path);return;}
  +  if(++bilder>=120){stop();return;}
  ```
- **Probe des Vorschlags:**
  - Kein später Sprung mehr in Chromium, Firefox und WebKit, je 390 und 1280 px. Die Seite steht am Spielanfang.
  - Das Mausrad gewinnt, nach Neuladen und nach Zurück/Vor (nur Chromium geprobt).
  - W2 hält weiter: „Wissen vertiefen“ → Karte → Neuladen → Zurück bringt den Fokus in allen drei Engines auf den Knopf, auch mit 400 ms verzögerten Skript-Teilen.
  - `spiel-auswahl` läuft in der gepatchten Kopie grün (Chromium).
- **Test dazu fehlt:** Den Schritt „Ziel fehlt“ habe ich nicht als Suitenschritt geschrieben. Vorlage ist meine Probe `p3.mjs` (nach Zurück „Nächste Aufgabe“, Neuladen, 2,5 s warten, Lage des Spieltitels prüfen).
- **Empfehlung zum Ort:** Diesen Schritt und den W2-Schritt „Ziel vorhanden“ nach `spiel-auswahl` (Satz `ci`) legen. W2 prüft heute nur `playground` (Satz `full`, nur Chromium); Firefox und WebKit sehen ihn in keiner Suite.

**B2: Der Stufenwechsel nach fertiger Runde ist in zwei von drei Dateien ohne Schutz.**
- **Stellen:** `app/classic-reason-game.tsx:35` und `app/knowledge-challenge-game.tsx:34`.
- **Gegenprobe:** In einer Kopie habe ich in beiden Zeilen die neue Bedingung (`round.done&&neu!==stufe` bzw. `session.done&&neu!==stufe`) entfernt. `spiel-auswahl` und `spiel-fokus` blieben grün.
- **Was geprüft ist:** nur `world:habitats` (`tests/browser/spiel-auswahl.mjs:167`). Der PR-Text behauptet es für vier Spiele.
- **Die App selbst stimmt:** Von Hand in Chromium startet der Wechsel in „Wer lebt wo?“, „Stimmt das wirklich?“ und „Kreuz und quer“ eine neue Runde.
- **Vorschlag:** je ein Schritt in `spiel-auswahl` für ein Spiel aus `classic-reason-game` und für „Kreuz und quer“ (fertig als Profi, Pass von Entdecker auf Profi). B1 braucht ohnehin einen neuen Commit und eine neue Prüfkette; sonst mit Grund ins BACKLOG.
- **Fallstrick für den Test:** Eine gefälschte fertige Runde braucht eine gültige letzte Antwort, sonst verwerfen die Lade-Funktionen `done`.

**B3: PR-Text**
- **Zeile 19, „Link zur Wissensprobe“:** Das Wort gibt es in der App nicht. Der Link heißt „Kreuz und quer öffnen“ unter „HEUTE AUSPROBIEREN“ (`app/discovery-central.tsx:47`). Das ist der Fehler aus der neuen Fehlerlisten-Zeile „Spielnamen im Helfer-Auftrag aus dem Gedächtnis“.
- **Zeile 11 (W2):** nach der B1-Korrektur einen Satz zum Fall „Knopf nicht mehr da“ ergänzen.
- **Nicht erwähnt:** Der Branch bringt eine neue Regel in `CLAUDE.md` (Punkt 6: Merge erst bei „10 von 10“), zwei Entscheidungen in `STATUS.md` und den BACKLOG-Punkt „Weniger Papier, gleiche Strenge“.
- **Abschnitt „Prüfung“ (noch Platzhalter), bitte mit Stand schreiben:**
  - Die Prüfkette lief grün auf `e771e83` plus ungesicherten Unterlagen (Protokoll: `e771e83+geändert`, `commitAmEnde` `0c1c1d2`, gebaut 10:57:59 UTC). `node scripts/beleg.mjs HEAD` sagt: grün auf `e771e83`, danach bis `0c1c1d2` nur Übertrags-Pfade (8 Dateien).
  - Die drei `spiel-auswahl`-Läufe (10:55 bis 10:56 UTC) liefen auf `cc6b1b0+geändert`, gebaut 10:54:47 UTC, also vor dem Commit `e771e83` (10:56:15 UTC). Das ist „ungesicherter Stand kurz vor `e771e83`“, nicht „auf `e771e83`“.
  - Der grüne `playground`-Lauf (10:51 UTC) lief vor der Änderung an `discovery-central.tsx`.
  - Nach der B1-Korrektur gilt für App-Code kein Übertrag: Die Prüfkette muss neu laufen.

### BACKLOG

- **Toter Zurück-Schritt nach „Pass neu beginnen“ bei offenem Spiel** (`app/earth-explorer.tsx:179`): `replaceHash('games')` lässt `wunderSpielZurueck` und `wunderFocus` am Eintrag stehen. Danach liegt `#games` zweimal hintereinander im Verlauf, ein Zurück ändert nichts Sichtbares. Sonst stimmt der Weg in allen drei Engines: Spielplatz, kein Spielraum, kein spätes Rollen.
- **W1-Schritt in `spiel-auswahl` geht nur über die Adresse** (`location.hash='#games/extra/flags'`), nicht über die echte Suche. Von Hand über die Suche stimmt es in allen drei Engines.
- **Zitat uneinheitlich:** `BACKLOG.md:506` zitiert „damit … alles 10/10 wird“, `STATUS.md:72` „damit deine Arbeit und die darauffolgenden Arbeiten alle eine 10/10 werden“. Eines davon ist nicht wörtlich.
- **„10 von 10“ steht nur in Punkt 6 von `CLAUDE.md`**, nicht in der Bedingungsliste unter „Stehendes ok“ (Abschnitt Git), nicht in `/nach-merge`, `/pruefen` und nicht in der PR-Vorlage.

## 3. Fragen

- **Regel „10 von 10“:** Der Regel-Commit `3045cff` ist von 11:02 UTC (12:02 Uhr deutscher Zeit), das Zitat in `STATUS.md` trägt 12:04 Uhr. Gab es davor schon eine Nachricht des Nutzers dazu? Den Wortlaut im Chat kann ich nicht prüfen; bitte Zitat und Zeit gegen den Auftrag halten.
- **Spiel-Adresse offline neu laden:** Keine Offline-Suite benutzt eine Spiel-Adresse (`offline-cold.mjs` enthält kein `games`). Vermutlich stimmt es, weil nur der Hash neu ist. Klären mit einem Schritt in `offline-cold-full`: offline auf `#games/world/food` neu laden.
- **Pass-Datei laden bei offenem Spiel:** Ich habe nur „Pass neu beginnen“ geprobt. Der Import nimmt denselben Zweig (`hydratedRevision`), gemessen ist er nicht.
- **Fängt eine `full`-Suite den Mutanten aus B2?** `playground` und `challenge` habe ich nicht gegen ihn laufen lassen. Im Diff steht dort kein solcher Schritt.

## 4. Geprüft und in Ordnung

**Wege, alle in Chromium, Firefox und WebKit:**
- Suche → Spiel einer anderen Gruppe → zweimal Zurück → Vor → „Alle Spiele“: Es ist immer nur ein Spielraum offen. Das zweite Zurück landet auf `#games` mit Fokus auf der Kachel.
- Quiz (`#quiz`): Spiel offen → Quiz → „Spielen“ → Zurück → Zurück führt wieder ins Spiel.
- Direktlink, Adresswechsel in derselben Gruppe und Doppelklick auf „Spielen“ stimmen.
- „Spielen“ in der Leiste gleich nach dem Neuladen: fünf Verzögerungen (0 bis 600 ms), zwei Wege (Kachel, Direktlink). Immer `#games`, kein Raum, Verlaufslänge unverändert.

**Diff:**
- **Hover:** Alle 9 CSS-Dateien sind regelweise gleich bis auf den Rahmen `@media (hover: hover)`, gleiche Reihenfolge.
- **`--liste`:**
  - Die geplante `full`-Liste gibt Exit 0.
  - Die `ci`-Liste für Firefox gibt Exit 0.
  - Der unbekannte Name `discovery-central` gibt Exit 2.
  - Die Ausnahme im Haken `lange-pruefung.mjs` ist unbedenklich, weil `--liste` nichts startet.
- **IDs und Links:** Alle 31 Spiel-IDs stehen in `tests/fixtures/stable-ids.json`. Alte Links `#games` bleiben, kaputte Spiel-Adressen landen auf `#games`.
- **„Was ist neu?“:** Der Eintrag ist da, „Technik-Detektiv: So geht das“ ist der 7. und rutscht nach „Früher“.
- **Testanpassungen** (entfernte „Fortsetzen“-Klicks nach Neuladen) folgen dem neuen Verhalten, keine Abschwächung.
- **Regeln:** keine Modellnamen in PR-Text, Betreffzeilen und App. Alle 16 Commits haben Autor und Committer `Claude <noreply@anthropic.com>`.

**PR-Text, Zahlen gegen `git diff -U0`:**
- Sieben Ideen (2/2/1/2) stimmen.
- Drei Punkte bei Teilschritt 5 und Schritt 6 stimmen.
- Fehlerliste: eine geänderte und drei neue Zeilen, stimmt.
- Fünf Helfer-Anleitungen stimmen.
- Spielnamen stimmen, außer „Wissensprobe“ (B3).

**Suiten, die die geänderten Stellen decken:**
- Satz `ci`: `spiel-auswahl`, `spiel-fokus`, `animal-game-saves`, `habitat-answer-semantics`, `retained-answer-wording`, `portable-flows`, `people-learning`, `pass-spielstaende`, `kern-huelle`, `kontrast`, `umbruch`, `umbruch-karten`, `umbruch-reisen`, `offline-cold`.
- Satz `full`, nur Chromium: `playground`, `challenge`, `core`, `home`, `home-visits`, `components`, `journeys`.

**Liste der gelaufenen Prüfungen gegen das Protokoll:**
- Der rote `playground`-Lauf von 10:30:19 UTC fehlt in der Liste. Ursache laut `full-3.log`: `playground.mjs:93` wartete noch auf „Fortsetzen“. Der Lauf startete vor der Testanpassung und ist durch die grünen Läufe von 10:20 und 10:51 UTC überholt.
- Die roten Läufe von 10:51:06 und 10:54:16 UTC sind die Gegenproben (Build 10:50:38 UTC).
- Der Firefox-Lauf `umbruch umbruch-karten umbruch-reisen` war 11:11 UTC auf `0c1c1d2` grün.
- Firefox und WebKit sahen nach W1/W2 lokal nur `spiel-auswahl`. Den ganzen CI-Satz deckt erst die Engine-Schnellprüfung auf GitHub. Nach der B1-Korrektur empfehle ich vor dem Push `node tests/browser/run.mjs --suite ci --browser firefox spiel-auswahl spiel-fokus` und dasselbe in WebKit.

## 5. Nicht geprüft

- Der `full`-Lauf `playground core challenge home home-visits components journeys` lief bei Abgabe (12:23 Uhr deutscher Zeit) noch, seit rund 11 Minuten. `components` war grün, den Rest habe ich nicht ausgewertet. Nach der B1-Korrektur muss mindestens `playground` ohnehin noch einmal laufen.
- Gestaltung, Screenshots und Vorschau (Abschnitt „Was kann man sich ansehen?“ ist noch Platzhalter).
- Fakten: kein neuer Sachinhalt außer dem „Was ist neu?“-Text.
- CI auf GitHub für `0c1c1d2`.
- Die Proben mit Mausrad nach Zurück/Vor und der Stufenwechsel von Hand liefen nur in Chromium.

Proben und Patches lagen im Scratchpad des Chats (nicht in Git).

## Ideen

1. **Aufzeichnung „Rollen und Fokus je Bild“ als Hilfe in `tests/browser/harness.mjs`:** Ein Init-Skript schreibt jede Änderung von `scrollY` und Fokus mit Zeit mit. Ein Test kann dann sagen „nach dem Ruhepunkt bewegt sich nichts mehr“. Anlass: B1 sah keine Suite, weil alle nur den Endzustand im Erfolgsfall prüfen.
2. **Die Sperrklinke aus B2 allgemein:** Trägt ein PR dieselbe Bedingung in mehrere Schwesterdateien ein (hier drei `wechsel`-Funktionen), braucht jede Datei einen eigenen Testschritt oder eine gemeinsame Funktion. Eine gemeinsame `brauchtNeueRunde(done, neu, stufe, gespielt)` wäre mit einem Unit-Test für alle drei geschützt.

## Für meine Anleitung

1. Bei wartenden Hilfen (Fokus, Rollen, „bis zu N Bilder“) immer den Fall „Ziel kommt nie“ messen: ohne Eingabe und mit Mausrad, `scrollY` und Fokus je Bild aufzeichnen, in allen drei Engines und in 390 und 1280 px. Ein Zeitlimit, das am Ende trotzdem handelt, ist der Verdachtsfall.
2. Bei „dieselbe Änderung in mehreren Dateien“ je Datei eine Gegenprobe in einer Kopie (Zeile zurücknehmen, kurze Suiten laufen lassen). Den Build einer gerade fertigen Prüfkette lesend kopieren statt neu zu bauen. Fertige Runden für Proben nur mit gültiger letzter Antwort anlegen.

## Was daraus wurde (Claude, 02.12.2026)

| Fund | Entscheidung | Wo |
|---|---|---|
| B1 später Sprung, wenn das Ziel fehlt | behoben: Zeitlimit statt Bilder (`NACHLADEN_HOECHSTENS_MS`, 3 s), nach dem Limit nichts tun, Mausrad und Wischen brechen ab | `app/hash-route.ts`; Test `wissenVertiefenNachLaden` in `spiel-auswahl` (Satz `ci`, alle drei Engines), Gegenprobe rot |
| B2 Stufenwechsel in zwei Dateien ohne Schutz | Tests ergänzt: „Wer lebt wo?“ (klassisch) und „Kreuz und quer“, je eigener Kontext | `stufenwechselNachFertigerRunde` in `spiel-auswahl`; Gegenproben je Datei rot |
| B3 PR-Text | übernommen: Link „Kreuz und quer öffnen“ unter „HEUTE AUSPROBIEREN“, Satz zu W2 ohne Knopf, Regel, Entscheidungen, Prüfstände mit Uhrzeit | PR-Text |
| Toter Zurück-Schritt nach „Pass neu beginnen“ | gleich behoben statt BACKLOG: Ein geladener oder zurückgesetzter Pass verlässt die Spiel-Adresse auf demselben Weg wie „Alle Spiele“ (Schritt zurück, wenn das Spiel vom Spielplatz kam) | `app/earth-explorer.tsx`; Test `passNeuBeiOffenemSpiel` in `spiel-auswahl` (zwei Fälle), Gegenprobe rot |
| W1 nur über die Adresse | BACKLOG | Ideen-Sammlung, „Aus der Schlussprüfung „Zurück im Spiel““ |
| Zitat uneinheitlich | vereinheitlicht, beide Stellen nennen den Wortlaut vom 02.12.2026, 12:04 Uhr | `BACKLOG.md`, `STATUS.md` |
| „10 von 10“ nur in Punkt 6 | in die Bedingungsliste „Stehendes ok“ übernommen; `/pruefen`, `/nach-merge` und PR-Text im Werkzeug-PR | `CLAUDE.md`, BACKLOG „Weniger Papier, gleiche Strenge“ |
| Frage „10 von 10“, Zeit | Die Regel kommt aus der Nachricht von 12:01 Uhr („du sollst am ende von deiner arbeit und von den techniker helfer und anderen helfer überzeugt sein und selbst 10/10 sein“); das Zitat von 12:04 Uhr ist das OK zu „Weniger Papier“. Beides stimmt. | – |
| Frage Spiel-Adresse offline | Schritt ergänzt: offline auf `#games/world/food` neu laden, dasselbe Spiel bleibt offen | `offline-cold.mjs` (ci und full), grün in allen drei Engines |
| Frage Pass-Datei laden bei offenem Spiel | gleicher Zweig wie „Pass neu beginnen“ (`hydratedRevision`), geprüft ist nur das Zurücksetzen | Test `passNeuBeiOffenemSpiel` |
| Frage B2-Mutant in `full` | nicht nötig: `spiel-auswahl` (Satz `ci`) fängt beide Mutanten | – |
| Ideen 1 und 2 | BACKLOG (Aufzeichnung je Bild, `brauchtNeueRunde`) | Ideen-Sammlung |
| Für meine Anleitung 1 und 2 | übernommen | `.claude/agents/schluss-pruefer.md`, Punkte 4 und 5 |
| Dazu (lokaler Lauf der Vollprüfung) | `journeys` war rot: `audit-ui.mjs` erwartete nach dem Öffnen eines Spiels aus dem Pass noch `#games`. Erwartung auf `#games/world/chronology`. Danach blieb `journeys` am Fokus rot: F1 der [Nachprüfung](2026-12-02-zurueck-im-spiel-nachpruefung.md), behoben | `tests/browser/audit-ui.mjs`; Fehlerliste „Alte Adresse in einem Test der Vollprüfung übersehen“ und „Fokus-Hilfe schaut einen Takt zu früh“ |
