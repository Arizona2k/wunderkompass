# Werkzeug-PR D: `CLAUDE.md` alt → neu

Stand: 08.12.2026. Die alte Fassung (53 319 Bytes, 220 Zeilen) liegt in Commit `11ab9671` auf `test-live` (`git show 11ab9671:CLAUDE.md`); nach Schritt 1 (Testregeln in den Kopf von `tests/browser/harness.mjs`) hatte sie 50 782 Bytes, die neue hat 27 194 Bytes und 159 Zeilen. Grundsatz (Bauplan D, OK des Nutzers vom 02.12.2026): Jede Regel bleibt, in einem Satz; Abläufe und Befehle stehen nur noch in den Kurzbefehlen; Zitate des Nutzers fallen weg, das Datum bleibt und heißt jetzt immer „Wunsch oder Freigabe des Nutzers“ (Satz im Kopf von `CLAUDE.md`). Kein Gegenmittel, kein Test und kein Haken fällt weg.

So liest sich die Tabelle: „bleibt“ heißt gleicher Inhalt in kürzeren Worten im selben Abschnitt. Was woanders steht, nennt die Spalte „Jetzt“. „gestrichen“ steht nur bei Sätzen ohne eigene Regel (Begründung, Stand einer Zählung, doppelt).

| Alte Stelle | Jetzt |
|---|---|
| Kopf: Stand, „Kurz, verbindlich, auf Deutsch“, Vorrang einer späteren Weisung im Chat | bleibt; neu im Kopf: „Jede Regel steht an einem Ort“ und was ein Datum in Klammern bedeutet |
| Das Projekt in fünf Sätzen, Zielgruppe | bleibt (Abschnitt „Das Projekt“) |
| Kostenlos | bleibt |
| Kein Bestandsschutz (mit „gilt auch fürs Arbeiten“, 23.11.) | bleibt, beide Daten |
| Wachsen lassen (Pilot als Anfang, kritisch bleiben, Qualität vor Menge) | bleibt; „Quellen, Prüfung, Entwurf und Freigabe gelten weiter“ steht im Arbeitsablauf |
| Einheitlich und stimmig, überall | bleibt (Name unverändert, die Fehlerliste verweist darauf) |
| Gestaltung frei, Design „Kompass“ | bleibt |
| Qualitätsmaßstab für Altes, Neues und Künftiges | bleibt als „Qualitätsmaßstab“ |
| Fehler nur einmal (bis zur letzten Zeile lesen, Prüfung durch `schluss-pruefer` und `technik-pruefer`) | bleibt |
| — | neu: „Neue Regel nur mit Prüfung“ (Bauplan D) |
| Kompatibilität, Ein Lernspeicher, Daten | bleiben |
| Datenschutz (eigener Punkt) | bleibt, im Punkt „Daten“ |
| Bilder (freie Originale zuerst, KI nur gekennzeichnet, echte Menschen, Rekonstruktionen) | bleibt |
| Immer zuerst Originalfotos (24.11., mit Zählung „24 Tierkarten, 3 Erfindungen …“) | bleibt im Punkt „Bilder“; die Zählung vom 24.11. gestrichen (veraltet; offene Bilder führt der Bilder-Strang, `BACKLOG.md`, Phase 1, Punkt 26) |
| Git (nie `main`, kein Force-Push, `vorschau`) | bleibt; neu der Verweis „Ablauf und Befehle: `/pr`“ |
| Stehendes „ok“ mit Bedingungen und Ausnahmen (a) bis (c) | bleibt, Wortlaut der Bedingungen gleich |
| Auto-Merge aktiv, erst nach grüner Engine-Schnellprüfung einschalten | Regelsatz bleibt im Punkt „Stehendes ‚ok‘“; Endpunkt in `/pr`, Schritt 7 |
| GitHub nur über `gh api` (Texte als Datei, großes `-F`, `subscribe_pr_activity`) | bleibt als Regel |
| Rezept „PR anlegen“ mit Platzhalter-Ersatz (`sed …`, „bevor auf die CI gewartet wird“) | `/pr`, Schritt 1 (Fehlerliste und Bericht A2 verweisen jetzt dorthin) |
| Offene PRs, CI eines Stands, Merge, Vollprüfung von Hand, Lauf finden, Jobs, Job wiederholen | `/pr`, Schritte 3 bis 7 (wörtlich gleiche Befehle) |
| Test-Seite und Vorschau (welche Seite wer benutzt, was Vercel baut, `"main": true`) | Abschnitt „Vercel“, erster Punkt |
| Ehrlichkeit, Inhalte | bleiben |
| Neue Pakete, Playwright immer auf der neuesten Version (21.11.) | bleiben, Playwright jetzt im Punkt „Neue Pakete“ |
| Befehle: Tabelle | bleibt, zusammengefasst; Einzelheiten (Budgetdatei, Hover-Prüfung, Lauf-Sperre, Inhalt des CI-Satzes) stehen in den Skripten, in `package.json` und in `tests/browser/suites.mjs` |
| Browser-Runner, `--liste`, Zeiten-Verlauf | bleibt; `--base`, `QA_DIST`, `--shard` und die Zeiten-Dateien erklärt der Kopf von `tests/browser/run.mjs`; `QA_FRAME_DELAY_MS` und `QA_TASTEN_PAUSE_MS` stehen in `/pruefen`, Schritt 3 |
| Regeln für Browser-Tests (Kopf von `tests/browser/harness.mjs`) | bleibt (Schritt 1 dieses PR) |
| Browser holen, CI mit „Required quality checks“, Engine-Schnellprüfung, Vollprüfung | bleibt; dass der Beleg-Wächter bei rotem oder laufendem Lauf anhält, steht in seinem Kopf |
| Arbeitsablauf 1 bis 3 | bleibt; neu in Punkt 3: Ändert ein Branch App, Tests oder Werkzeuge, gibt es gleich nach dem ersten Commit einen Entwurfs-PR (Befehle in `/pr`, Schritt 1, an PR #145 ausprobiert) |
| Arbeitsablauf 4: Tests nach Wortlaut und Auslöser suchen, große Suiten gleich laufen lassen | bleibt; neu nennt Punkt 4 den Kurzbefehl `/pruefen` |
| Arbeitsablauf 4: Zusatzläufe für Karten (`core`, `offline-cold-full`, Exporte), Umbruch in Firefox, neue `full`-Suite einmal laufen lassen, Engine-Sonderverhalten | `/pruefen`, Schritt 2 („Zusatzläufe je Änderung“); `CLAUDE.md` nennt nur noch den Anlass; STATUS und `/textrunde` verweisen dorthin |
| Arbeitsablauf 4: nach CSS oder Schriften heißt nur die ganze Prüfkette „grün“ | bleibt in Punkt 4 |
| Arbeitsablauf 5 bis 8 (Zeigen, 10 von 10, Messwerte, `PR #NNN`, Phasenende) | bleibt; neu in Punkt 7: höchstens 2500 Bytes je CHANGELOG-Eintrag (Test in `tests/unterlagen.test.mjs`, Schritt 3a); „Funde vor dem PR“ heißt jetzt „Funde vor dem Merge“, weil der Entwurfs-PR schon nach dem ersten Commit offen ist (Schlussprüfung, S4; der CHANGELOG nutzte beide Wörter); neue Messwerte aus dem Bauplan (Prüfrunden, Helferaufträge nach Modell, Folgefunde) entfallen mit der schlanken Fassung vom 07.12.2026 (Bauplan, Zeile D „schlank“); „10 von 10“ steht dazu in `/pr`, Schritt 7, im Bericht von `/pruefen` und als Kästchen in der PR-Vorlage |
| Kleine Korrekturen ohne Entwurf | bleibt (Satz vor Punkt 1) |
| Alle Wege prüfen, Tests | bleiben |
| Im Chat immer Deutsch, Uhrzeiten in deutscher Zeit | bleiben (Satz zu Winter- und Sommerzeit gestrichen, `TZ=Europe/Berlin date` reicht) |
| Berichte an den Nutzer (vier Fragen) | bleibt |
| Neuer Chat, Zusammengefasst wird erst spät (`autoCompactWindow`) | bleibt; Einzelheiten zum Cloud-Wert 276 000 gestrichen (Begründung, keine Regel) |
| Übergabe beim Chatwechsel | bleibt; geändert in Schritt 3b: Wünsche und Ideen des Nutzers kommen in die passende Phase des `BACKLOG.md`, in die gedeckelte „Ideen-Sammlung“ nur eigene Ideen und die der Helfer (`/sichern`, Schritt 4, verweist jetzt darauf) |
| Laufend sichern, Commits | bleiben; neu: Ein angekündigter roter Zwischenstand (Betreffzeile endet auf „(Zwischenstand, Tests rot)“, der Commit-Text nennt die roten Tests) steht im PR-Text und unter „späte Funde“, zählt aber nicht mehr als später Fund (`/pruefen`, Schritt 2; `/sichern`, Schritt 1; `/nach-merge` verweist darauf). Grund: Sonst bestrafte die Zählung das Sichern (Schlussprüfung, V2). |
| Helfer melden nur Befunde | bleibt |
| Neue Helfer, Helfer lernen mit, Vorausdenken (auch „Das gilt für alle Helfer“: Ideen höchstens zwei) | bleiben; wie Claude Vorschläge aus dem Vorausdenken behandelt, steht in `/nach-merge`, Schritt 6; neu: Ideen nur mit konkretem Nutzen für Kinder oder gegen einen echten Fehler (Bauplan D); „Am Phasenende prüft der `technik-pruefer`, ob die Anleitungen zum Stand der Seite passen“ steht in seiner Anleitung, Punkt 3, und in `/pruefen`, Schritt 7 |
| Helfer parallel nutzen und Helfer überall am Start | zusammengefasst zu „Überall und parallel“; „Deckt kein Helfer eine Arbeit ab …“ steht bei „Neue Helfer“, „welcher Helfer gerade nichts zu tun hat“ in `/weiter`, Schritt 8 |
| Helfer starten mit jedem Chat | bleibt (Name unverändert, STATUS verweist darauf); „im ersten Bericht sagen, wer woran arbeitet“ steht in `/weiter`, Schritt 8 |
| Helfer müssen laufen (Hauptordner, von Hand einsetzen, `technik-pruefer` nach spätem Fund) | bleibt; „später Fund“ heißt jetzt wie in Arbeitsablauf 7 (auch CI und nach dem Merge) |
| Schlussprüfung mit Fable, Ersatz bei fehlendem Fable, Pilot über drei PRs | bleibt; die Geschichte des Pilots gestrichen, die Regel „seltener einsetzen, wenn er nichts Eigenes findet“ bleibt; Befunde „vor dem Merge beheben“ werden behoben, nachgeprüft wird wie bisher nach blockierenden Funden |
| Helfertabelle | bleibt, Spalte „Aufgabe“ kürzer; Modell und Stufe unverändert (`tests/unterlagen.test.mjs` gleicht sie mit Kopfzeilen und Einsatzplan ab) |
| Modelle entscheidet Claude, `fable` nur für Schlussprüfungen, `haiku` zurzeit nicht, Ob Modell und Stufe passen, Vorübergehende Ausnahmen, Modell-Stand | bleiben; „`haiku` nur nach einer Probe“ steht im Einsatzplan |
| Kurzbefehle (Liste mit Beschreibung) | bleibt als ein Satz; neu `/pr` |
| Haken: Tabelle mit „Wann“ und langer Beschreibung | Tabelle bleibt mit einer kurzen Zeile je Haken; was jeder genau prüft, steht in seiner Datei (Kopf und Kommentare an den Werten) |
| Haken: alle in `tests/haken.test.mjs`, gemeinsame Zerlegung in `befehl-teile.mjs` | bleibt |
| Neue Haken nur bei echtem Fehler und schnell, neue Fälle nur nach Vorfall (07.12.) | bleibt |
| Wo was liegt, Commit `b53f75f` | bleibt, Tabelle zusammengefasst |
| Vercel: IDs, Tageslimit, Prüfung nach dem Merge, Vorschau, Adressen | bleibt; wie nach dem Merge geprüft und eingetragen wird, steht in `/nach-merge`, Schritt 2, und `/weiter`, Schritt 3 |
| Neue Sitzung | bleibt |

## Verweise, die mitgezogen sind

- Kurzbefehle: `/weiter` (offene PRs → `/pr`), `/pruefen` (Vollprüfung → `/pr`; Zusatzläufe neu in Schritt 2; „10 von 10“ im Bericht), `/textrunde` (Zusatzläufe → `/pruefen`).
- Haken-Meldungen: Beleg- und Text-Wächter nennen für Befehlsformen jetzt den Kurzbefehl `/pr`; der Start-Haken nennt den richtigen Abschnitt für „Neuer Chat“.
- `technik-pruefer`, Punkt 9: sucht Regeln mit Datum statt „Wunsch des Nutzers“.
- `docs/fehler-nicht-wiederholen.md` (zwei Zeilen), `STATUS.md` (zwei Zeilen), Bericht A2 (eine Zeile), PR-Vorlage (Kästchen „10 von 10“).
