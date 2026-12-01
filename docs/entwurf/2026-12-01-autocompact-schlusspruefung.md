# Schlussprüfung PR #129 „Später zusammenfassen“

- Helfer: `schluss-pruefer` (fable / high)
- Datum: 01.12.2026, 16:37 bis 16:45 Uhr
- Geprüfter Kopf: `e613488`. Er enthält den Commit `4c68996`, den STATUS-Commit `2bb19df` und einen Merge von `test-live` ohne eigene Änderung.
- Bericht gekürzt übernommen, Einordnung unten.

## Ergebnis

Bereit mit kleinen Punkten. Am installierten Programm 2.1.333 erprobt, nicht nur gelesen: Die Einstellung wirkt wie behauptet und macht nichts kaputt. **Blockierend:** nichts.

## Befunde

**Wichtig**
- **W1: Der Testfall prüfte nur Dateinamen.** Haken, die eingetragen, aber wirkungslos sind, blieben grün:
  - Matcher `Write` statt `Bash`;
  - Ereignis `PreTooluse` (vom Programm übersprungen);
  - Typ `comand`;
  - Befehl `echo .claude/hooks/sicherung.mjs`;
  - Push-Wächter unter `Stop`;
  - eine neue Datei in `.claude/hooks/`, die nicht eingetragen ist;
  - ein zusätzlicher Wert je Modell (200000), der der allgemeinen Schwelle vorginge.

  Vorschlag: Soll-Tabelle mit Ereignis und Matcher, Abgleich mit `readdirSync`.
- **W2: Der allgemeine Schlüssel gilt auch für alle Helfer, das stand nirgends.** `/autocompact 300000` schrieb nur einen Wert für das Hauptmodell. Den Standard der Cloud für die anderen Modelle konnte der Prüfer nicht messen; er kommt vom Server. Empfehlung: Der allgemeine Schlüssel bleibt, weil er einen Modellwechsel übersteht. Der Satz „gilt auch für Helfer“ kommt in `CLAUDE.md` und PR-Text, und der Nutzer erfährt es einmal.

**Klein**
- **K1:** „Erst bei 300000“ ist ungenau. 300000 ist das Fenster. Ausgelöst wird kurz davor, im Container wegen der Vorgabe `CLAUDE_AUTOCOMPACT_PCT_OVERRIDE=92` bei rund 276000. Das ist dasselbe wie nach `/autocompact 300000`.
- **K2:** Bei einem Modell mit kleinerem Kontextfenster wird gekappt, nicht gebrochen. Ein Halbsatz genügt.
- **K3:** „Kaputtes JSON schaltet alle Haken *still* ab“: „still“ ist nicht belegt. Im Aufruf `claude -p` meldet das Programm die Datei.
- **K4:** Irreführende Meldungen des Tests, wenn ein Haken nicht in `.claude/hooks/` liegt, keinen `command` hat oder `hooks` fehlt.
- **K5:** Der STATUS-Satz lässt sich jetzt erproben:
  - `/autocompact` ohne Zahl zeigt „Auto-compact window for <Modell>: 300k tokens (from settings)“.
  - `/autocompact 400000` meldet „higher-priority override is active (300k tokens)“.
- **K6:** Der Beleg im PR-Text beschreibt die Anzeige-Funktion (`DIo`). Den wirksamen Wert baut `p6n()`. Das Ergebnis ist gleich; stärker ist der Beleg aus der Probe.
- **K7:** Für den Nutzer fehlte die Folge: `/autocompact <Zahl>` wirkt nach dem Merge nicht mehr.

## Antworten auf die Prüffragen (Kurzfassung)

1. **Die Projektdatei gewinnt**, erprobt in einem Wegwerf-Ordner mit eigenem `HOME`:
   - Nutzerdatei je Modell 200000 plus Projektdatei 300000 ergibt 300k.
   - Nach `/autocompact 500000` oder `/autocompact 150000` bleibt 300k wirksam.
   - Über der Projektdatei stehen nur `.claude/settings.local.json`, `--settings` und `CLAUDE_CODE_AUTO_COMPACT_WINDOW`. Heute ist keines davon gesetzt.
2. **Die Zeile kann nichts kaputt machen.** Ein ungültiger Wert verwirft nur diesen Schlüssel, die Haken laufen weiter. Ältere Programmversionen ignorieren unbekannte Schlüssel.
3. **Testfall:** dicht für die drei genannten Fälle, darüber hinaus nicht (W1).
4. **Texte:** stimmen bis auf K1, K2, K3 und K6. Die Haken-Tabelle in `CLAUDE.md` stimmt weiter. 600/600 auf `e613488` nachgelaufen.

## Fragen

- Greift die Projektdatei im echten Cloud-Chat? Geprobt wurde nur ohne Anmeldung. Klären mit `/autocompact` im ersten Chat nach dem Merge.
- Wie groß ist das Standardfenster der Helfer-Modelle in der Cloud? Nicht messbar ohne Anmeldung.

## Ideen

1. Programm-Probe `claude -p "/autocompact"` mit eigenem `HOME` als Beleg für jeden PR, der `.claude/settings.json` ändert.

## Für meine Anleitung

1. Punkt 10: Ändert ein PR `.claude/settings.json`, die Wirkung am installierten Programm proben. Einen Test über Einstellungen mit falschem Matcher, falschem Ereignis und Tippfehler im Typ proben.
2. Schritt 5: Meldet der Auftraggeber einen neuen Kopf, danach `git log` noch einmal ansehen.

## Einordnung (Claude)

| Punkt | Entscheidung |
|---|---|
| W1 | Umgesetzt: Soll-Tabelle, Abgleich mit `.claude/hooks/`, kein Wert je Modell. Gegengeprobt mit acht kaputten Fassungen, alle rot. Neue Zeile in `docs/fehler-nicht-wiederholen.md`. |
| W2 | Allgemeiner Schlüssel bleibt (übersteht Modellwechsel, kein Modellname in der Datei). Helfer erreichen das Fenster selten; erreicht einer es, fasst er so zusammen wie der Hauptchat. „Gilt auch für Helfer“ steht jetzt in `CLAUDE.md`, CHANGELOG und PR-Text, der Nutzer erfährt es im Bericht. |
| K1, K2 | Umgesetzt in `CLAUDE.md`, CHANGELOG und PR-Text. |
| K3 | „still“ gestrichen in Testkommentar, CHANGELOG und PR-Text. |
| K4 | Mit W1 erledigt: Die Meldungen nennen jetzt das Ereignis und den Befehl. |
| K5 | `STATUS.md` nennt beide Proben, mit dem Hinweis, dass sie im Cloud-Chat noch nicht liefen. |
| K6 | PR-Text belegt jetzt mit der Probe. |
| K7 | In `CLAUDE.md` („eine Eingabe im Chat wirkt nicht mehr“) und im Bericht an den Nutzer. |
| Idee 1 | Steht in der Anleitung des `schluss-pruefer` (Punkt 10). Ein eigener Schritt in `/pruefen` lohnt erst, wenn `.claude/settings.json` öfter geändert wird. |
| Anleitung 1 und 2 | Übernommen in `.claude/agents/schluss-pruefer.md`. |
