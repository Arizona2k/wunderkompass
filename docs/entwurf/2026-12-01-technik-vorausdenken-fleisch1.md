<!-- Bericht des technik-pruefer vom 01.12.2026 („Vorausdenken“ nach PR #125/#126, Punkte 9 bis 11), unverändert gesichert. Entscheidungen von Claude am Ende. -->

# Vorausdenken nach Fleisch-Paket 1 (technik-pruefer, 01.12.2026)

## Ergebnis

Das Arbeitssystem ist gesund: CI-Puffer gut, Modelle stimmig, keine späten Funde seit #120. Es gibt aber drei Muster, die der Nutzer sonst selbst ansprechen würde:
- Fable findet vor allem Fehler in Haken, die in Inhalts-PRs mitreisen, und in PR-Texten.
- Welche Suiten eine Stelle decken, sucht jeder Prüfer von Hand zusammen.
- Für die Schriften und für Fleisch-Paket 2 fehlen noch Tests, die die neue Stelle wirklich treffen.

Achtung, dein Stand ist veraltet: Auf `d428b28` sind die Bauplan-Schritte 3, 4 und 6 schon committet, nicht nur 1 und 2.

Gelesen habe ich `origin/test-live` = `114e752` und `origin/claude/schriften-schritt-2` = `d428b28`, beide als Kopie im Scratchpad. Geändert habe ich nichts.

## Befunde

### Dringend

**D1. Schriften-Branch: Nunito ist entfernt, die Browser-Tests prüfen aber noch Nunito. Der CI-Satz ist auf `d428b28` darum sicher rot.**
- Fundstellen: `tests/browser/kern-huelle.mjs:57,160-188`, `tests/browser/offline-cold.mjs:78-83`, `tests/offline-assets.test.mjs:10-11`.
- Beleg: `c1a8f87` hat Nunito und `@fontsource-variable/nunito` entfernt. `kern-huelle` und `offline-cold` stehen im CI-Satz, `offline-cold` läuft zusätzlich in WebKit. Im Arbeitsordner sind genau diese drei Dateien gerade geändert, das ist also Schritt 5 in Arbeit. `STATUS.md:41` sagt noch „Schritte 1 und 2 sind fertig, weiter mit Schritt 3“.
- Vorschlag: Der Beleg-Lauf (`pnpm run check`, danach `--suite full core offline-cold-full`) kommt erst nach Schritt 5. `STATUS.md` beim nächsten Sichern auf „3, 4, 6 fertig, offen 5 und 7“ stellen. Der Merge-Commit `73421d6` im Hauptordner liegt nur lokal, der Branch `claude/great-heisenberg-q2c0fe` steht nicht auf GitHub. Bald pushen (Regel „Laufend sichern“).

**D2. Fleisch-Paket 2: Der geplante Test „mindestens 16 Tiere auf Profi“ schützt nichts.**
- Beleg, gemessen auf `test-live`: Profi-Futter spielt heute schon 17 Tiere. Alle 17 haben die Futterart `animal`, 31 stehen in `profiVorerstNicht.nahrung`.
- Vorschlag: Der echte Schutz ist „mindestens zwei Futterarten auf Profi“. Der ist heute rot, also richtig. Dazu eine Sperrklinke: Die Liste `profiVorerstNicht.nahrung` darf nur schrumpfen. Heute 31; nach Paket 2 die erreichte Zahl festschreiben, bei 8 zurückgeholten Tieren höchstens 23. Die Zahl 16 in `BACKLOG.md:275` und `STATUS.md:40` entsprechend ersetzen.

### Bald

**B1. Kein Test sieht Wortbrüche außerhalb von „Was ist neu?“. Genau das ändert eine neue Schrift überall.**
- Fundstellen: `kurzeWoerterGanz` (`tests/browser/kern-huelle.mjs:721`) läuft nur bei den Neuigkeiten. Der bekannte Bruch „Tiergrupp/e“ auf jeder Tierkarte bei 320 px mit großer Schrift (`BACKLOG.md`, Ideen-Sammlung) fällt in keiner Suite auf.
- Vorschlag: Den Rundgang von `kontrast` nutzen (16 Hauptansichten mit erwartetem Selektor, CI-Satz). Bei 320 px einen zweiten Durchgang mit `.large-reading`, darin `kurzeWoerterGanz`, waagerechten Überlauf und Knopftext-Überlauf (`scrollWidth > clientWidth` an `.primary-button`, `.secondary-button`, `.kern-knopf`). Wenigstens den Steckbrief einer Tierkarte in `wissenskarte` prüfen. Erst die Suite bauen, dann den Bruch beheben: Dann wird sie einmal rot gesehen.

**B2. Der Test mit verzögerten Schriften (Bauplan Vorgehen 5) hat drei Fallstricke in Firefox und WebKit.**
- Service Worker: Ist er aktiv, holt er die Schriften selbst, und `page.route` greift nicht verlässlich. Vorschlag: den Kontext mit `serviceWorkers: 'block'` anlegen.
- `document.fonts.ready` kann sich erfüllen, bevor eine Schrift überhaupt angefragt ist, vor allem in WebKit. Vorschlag: je Schrift `document.fonts.load(…)`, dann `status === 'loaded'` prüfen; gemessen wird erst danach.
- Toleranz: `d428b28` nimmt für den fetten Ersatz notfalls die normale Arial über den Familiennamen (`kern.css:87-88,99-100`). Wo die fetten Namen fehlen, kehrt damit genau der 9-%-Fehler aus Codeprüfung M1 zurück. Die Toleranz vorher festlegen und nicht aufweiten, damit der Test grün wird. Braucht WebKit einen eigenen Wert, kommt ein Kommentar zum Engine-Sonderverhalten an die Stelle (Regel `CLAUDE.md` Punkt 4).

**B3. Das Größenbudget hat kaum Luft, und der Plan für Windows sprengt es.**
- `fontBytesStart` 115 852 von 125 000 Byte (7 % Puffer), `fontBytes` 197 540 von 210 000 Byte (6 %). Die Rückfalllösung „mit Hinting“ kostet rund 9 KB je Datei: beim Start etwa +18 KB, gesamt etwa +36 KB. Beide Grenzen wären überschritten.
- Vorschlag: Im PR-Text vorher festhalten, welche Grenzen dann gelten.

**B4. Der Bauplan prüft weniger als der freigegebene Entwurf.**
- `docs/entwurf/2026-11-25-design-umbau.md:48,62` verlangt für Schritt 2 zusätzlich `home home-visits components journeys`; der Bauplan nennt nur `core offline-cold-full` und die CI-Vollprüfung.
- Vorschlag: Die Vollprüfung von Hand früh starten, gleichzeitig mit dem `schluss-pruefer` (die Gruppen für Chromium enthalten diese vier Suiten), im PR-Text als Beleg nennen. Erster Aufruf über `gh api` (`CLAUDE.md`: „noch nicht benutzt“), danach dort nachtragen.

**B5. Zwei Fehler kamen wieder, haben aber keine Zeile in `docs/fehler-nicht-wiederholen.md`.**
- Modellnamen: In #123 in zwei Betreffzeilen (seitdem zwei Branches, die nie normal gemergt werden dürfen), in #125 „(Fable)“ im PR-Text. Das Gegenmittel ist bisher nur ein Satz in `schluss-pruefer.md`. Vorschlag 3 unten macht daraus eine Prüfung.
- Abgelehnte Fallen: Für „Abgelehnte Falle kam wieder“ gibt es nur einen Satz für den `karten-autor`. Die Textrunde zu Paket 2 läuft gerade; ein Test lohnt sich darum genau jetzt (F3).

### Klein

- **K1. Modellname im CHANGELOG:** Die Messwerte schreiben „Nur die Schlussprüfung (Fable) fand“ (`CHANGELOG.md:18,32,74`), die Schlussprüfung zu #125 behauptet „kein Modellname … im neuen CHANGELOG-Eintrag“. Vorschlag: In `schluss-pruefer.md` Punkt 7 klar sagen, ob der CHANGELOG zählt.
- **K2. Doppelte „Was ist neu?“-Einträge:** Schriften (Schritt 7) und Paket 2 schreiben beide in `app/kern/neuigkeiten.ts`, dazu CHANGELOG und STATUS. Wer als Zweiter mergt, holt `test-live` herein und lässt `pnpm test` ganz laufen. `tests/schriften.test.mjs` liest alle Texte der App, darum fallen neue Zeichen aus Paket 2 erst dort auf.
- **K3. Pilotfrage `spieltester`:** seit dem 24.11. offen. Er lieferte in jedem PR eigene Funde (#123: 8, #125: 8). Empfehlung: dem Nutzer „bleibt fest“ vorlegen.

## Punkt 9: Vorausdenken (drei Vorschläge)

**1. Suiten-Karte mit Beleg-Befehl: Welche Suiten treffen den Diff, und welche sind für HEAD grün?**
- Anlass: Codeprüfung zu Fleisch-Paket 1: „Das Zusammensuchen kostete die meiste Zeit dieser Prüfung.“ Im Tier-PR fehlte `challenge` in der Liste der großen Suiten. Zweimal stand ein Name im Plan, der keine Suite ist (`text-geometry`). Fable fand in drei PRs Beleg-Fehler (#120, #123, #125).
- Was sich ändert: `tests/browser/abdeckung.mjs` ordnet Pfadmuster Suiten zu (`ci`/`full`, Hinweis auf Engine-Sonderverhalten). Die Regeln aus `CLAUDE.md` Punkt 4 wandern dorthin. Ein Unit-Test prüft: Jeder Name ist ein Schlüssel in `suites.mjs`, und jede Datei unter `app/` und `build/` trifft mindestens eine Regel. `scripts/belege.mjs` (BACKLOG, Idee 1) liest `git diff --name-only origin/test-live...HEAD` und gibt drei Listen aus: betroffen, belegt (mit Übertrag und Commit des Laufs), fehlt. PR-Text, `code-pruefer`, `schluss-pruefer` und `/pruefen` nehmen die Ausgabe; `CLAUDE.md` wird kürzer.
- Kosten: etwa 1,5 Stunden, Laufzeit unter 1 s.
- Wovon ich abrate: automatische Ableitung über den Import-Graphen oder Coverage (zerbrechlich, langsam).

**2. Haken-Änderungen nicht mehr in Inhalts-PRs, und die Haken-Probe läuft als Test statt über Fable-Runden.**
- Anlass: #123 brachte den `prozess-waechter` mit, #125 den Lint-Schritt im Push-Wächter. Fable fand dort 12 von 23 (#123) und 13 von 13 Funden (#125) in Haken, Belegen und PR-Text; in #125 betraf kein Fund das Spiel. Der `code-pruefer` hat keinen Abschnitt zu Haken.
- Was sich ändert: Neue Regel: Die Lehre kommt weiter im selben PR in die Fehlerliste, der Haken-Code aber in den nächsten Werkzeug-PR. Das Arbeitssystem-Paket wird direkt nach den Schriften ein eigener PR, mit Idee 2 aus dem BACKLOG (Generator für Umschreibungen und die fünf Git-Namensfälle). Der `code-pruefer` bekommt die Probeliste aus `schluss-pruefer.md` Punkt 10.
- Kosten: etwa 1 Stunde für den Generator, ein Satz in `CLAUDE.md` und `code-pruefer.md`.
- Wovon ich abrate: Haken einzufrieren oder den `schluss-pruefer` bei Haken auszulassen.

**3. Ein Wächter für PR-Text und Betreffzeilen, mit festen Prüfungen statt eines Satzes im Prüferauftrag.**
- Anlass: B5 (Modellnamen) und Suitennamen, die keine sind.
- Was sich ändert, alles im vorhandenen `push-waechter.mjs`: Betreffzeilen ungepushter Commits auf `\b(Fable|Opus|Sonnet|Haiku)\b` prüfen (ohne Abschlusszeilen wie `Co-Authored-By`); bei `gh api … /pulls` mit `-F title=@…`/`-F body=@…` die Dateien lesen: Modellnamen, und `--suite ci|full <name>` gegen `suites.mjs`. Fälle zuerst in `tests/haken.test.mjs`.
- Kosten: etwa 45 Minuten.
- Wovon ich abrate: „grün“ im Text automatisch gegen Läufe zu prüfen.

## Punkt 10: Vorausplanen

### Schriften

| Was | Wer deckt es heute | Lücke |
|---|---|---|
| Kontrast | `kontrast` (ci, nur Chromium) | Knöpfe in 680 zählen bei axe nicht als fett (Grenze 700); große Knöpfe brauchen dann 4,5:1 statt 3:1. Gleich nach dem Einbau laufen lassen. |
| Umbruch bei 320 px und großer Schrift | `kern-huelle` (Leiste, Startfragen, Neuigkeiten), `design-pruefer` | B1 |
| Springen beim Laden | geplant in `kern-huelle` | B2 |
| Offline-Liste | `offline-cold` (ci, auch WebKit), `offline-cold-full` | Offline-Vorrat wächst um etwa 122 KB; keine Grenze für die Gesamtgröße offline. |
| Größenbudget | `measureBuild` mit genau 6 bzw. 3 Dateien | B3 |
| Firefox/WebKit | Engine-Schnellprüfung | `performance` und `kontrast` nur in Chromium; den Sprung beim Laden in Firefox und WebKit sieht nur der neue Test. |
| Textbreiten in Buch, Laboren, Tieren, Reisen | nur die Vollprüfung | B4 |

### Fleisch-Paket 2: Tests mit dem Einbau

- **F1 (Unit-Test, `tests/tier-fallen-muster.test.mjs`):** mindestens zwei Futterarten auf Profi, dazu die Sperrklinke für `profiVorerstNicht` (D2).
- **F2 (Unit-Test): Obergrenze für den Fallenvorrat.** `vorrat()` gibt es schon (Zeile 60), kein Test nutzt sie. Heute „Vor allem kleine Säugetiere“ in 8 von 17 Profi-Listen (47 %); beim Lebensraum „Antarktis“ in 20 und „Arktis“ in 19 von 48 Listen. Grenze je Spiel etwa 30 %, Ausnahmeliste, die nur schrumpft.
- **F3 (Unit-Test): Liste „Nie als Falle“** (`tests/fixtures/tier-fallen-abgelehnt.json` mit Tier, Text, Grund, Fundstelle; gefüllt aus den Entscheidungen zu Paket 1). Am besten vor dem Einbau bauen.
- **F4 (Unit-Test): Wörter, die nur in der richtigen Antwort stehen** (Signalwort wie „klein“, „vor allem“, „Meer“ muss auch in mindestens einer Falle stehen; Anlass Gepard).
- **B2 aus dem BACKLOG als Unit-Test:** `worldGameWrongFeedback` nennt das Tier eindeutig (Verwechslung „Eisvogel“ beim Eisbären); im Browser höchstens ein Tier der Gruppe tauschen.
- **B1 aus dem BACKLOG (Futterfall in `habitat-answer-semantics`):** als zweiter Fall in derselben Seitensitzung, nicht als neue Suite.

## Punkt 11: Helfer-Einsatzplan

| PR | Funde nur `schluss-pruefer` | Davon App/Inhalt/Test |
|---|---|---|
| #120 | 7 | 6 |
| #121 | 14 (Werkzeug-PR) | 0 |
| #123 | 23 | 1 |
| #125 | 13 | 0 |

Zusammen 57, davon etwa 7 an Dingen, die Kinder sehen, rund 30 an Haken, rund 10 an PR-Text und Belegen.
- `schluss-pruefer`: fable/high lassen; mit den Vorschlägen 2 und 3 wird er für Inhalt und Design frei.
- `fakten-pruefer`: im selben PR zweimal derselbe Fehler (nicht alle Kartenquellen gelesen). Rutscht in Paket 2 wieder so etwas durch, für Fallen-Runden auf xhigh.
- `code-pruefer`: opus/high lassen; Haken-Abschnitt fehlt.
- `spieltester`: bleibt, Pilot beenden (K3).
- `design-pruefer`: opus bis Schritt 7, für die Schriften wichtiger als je.
- `technik-pruefer`: Takt unverändert.

## Geprüft und in Ordnung

- CI-Dauer: „Required quality checks“ 9:01 und 8:36 von 20 Minuten; Engine-Schnellprüfung etwa 6 bis 7 von 35 Minuten.
- Modelle aller 11 Helfer passen zu `CLAUDE.md` und Einsatzplan; keine Ausnahme offen.
- Schriften-Branch: `vendor` im Fingerabdruck, Grenzen in `measureBuild`, `bericht.json` je Suite, drei neue Zeilen in der Fehlerliste, `tests/schriften.test.mjs` vorhanden.

## Nicht geprüft

`pnpm outdated`/`pnpm audit`, Laufzeiten im Container, ob `page.route` bei aktivem Service Worker greift (Einschätzung), Branch-Regeln und Vercel.

## Ideen

1. **Unterlagen-Wächter als Unit-Test:** Jedes `pnpm run X`, jedes `--suite … <name>` und jeder Repo-Pfad in Backticks in `CLAUDE.md`, `STATUS.md`, `.claude/agents/` und `.claude/skills/` muss es geben. Aufwand etwa 45 Minuten.
2. **Alte Remote-Branches aufräumen:** 139 Branches, davon 108 nicht in `test-live`, fast alle `codex/*` vom Oktober, dazu die zwei, die nie normal gemergt werden dürfen. Der Nutzer löscht sie in GitHub; vorher eine Liste aus Name und SHA in `docs/archiv/`.

## Für meine Anleitung

1. Punkt 10 ergänzen: den Stand des Bau-Branches gegen „Nächster Schritt“ in `STATUS.md` und gegen den Auftrag prüfen (`git log origin/test-live..<branch>`).
2. Punkt 11 ergänzen: die Funde des `schluss-pruefer` nach Art zählen (App/Inhalt, Haken, PR-Text/Beleg), nicht nur die Summe.

---

## Entscheidungen (Claude, 01.12.2026)

| Punkt | Entscheidung |
|---|---|
| D1 | Übernommen: Schritt 5 jetzt gebaut (kern-huelle, offline-cold, offline-assets); Branch gepusht; `STATUS.md` nachgeführt. |
| D2 | Übernommen: Test für Paket 2 = „mindestens zwei Futterarten auf Profi“ plus Sperrklinke für `profiVorerstNicht.nahrung` (nur schrumpfen); die Zahl 16 in BACKLOG und STATUS ersetzt. |
| B1 | Übernommen für den Schriften-PR als eigener kleiner Schritt nach Schritt 5: Wortbruch- und Überlaufprüfung bei 320 px mit großer Schrift im Rundgang. Erster Fund schon in `kern-huelle`: zwei Startfragen brachen mitten im Wort, behoben (29 px). |
| B2 | Übernommen: `serviceWorkers: 'block'`, `document.fonts.load` je Schrift, Toleranz vorher festgelegt (5 % Breite, 1 px Zeilenhöhe) und nicht geweitet. Neu gefunden: WebKit unter Linux wendet `font-optical-sizing: auto` nicht an; Ausnahme mit Gegenprobe und Kommentar (Engine-Sonderverhalten). |
| B3 | Übernommen: im PR-Text festhalten (bei Hinting neue Grenzen 145 000 / 250 000 Byte, nach Messung). |
| B4 | Übernommen: Vollprüfung von Hand früh starten, im PR-Text nennen, Aufruf in `CLAUDE.md` nachtragen. |
| B5, Vorschlag 3 | Ins Arbeitssystem-Paket (BACKLOG); Zeile in der Fehlerliste kommt mit dem Paket. |
| K1 | Klein: in `schluss-pruefer.md` Punkt 7 klarstellen, im Arbeitssystem-Paket. |
| K2 | Beachtet: Paket 2 kommt nach den Schriften; Merge-Reihenfolge und ganzer `pnpm test`. |
| K3 | Dem Nutzer vorlegen (Bericht). |
| Vorschlag 1 | BACKLOG, Arbeitssystem-Paket (größter Nutzen; nach den Schriften). |
| Vorschlag 2 | Regel vorschlagen (Bericht an den Nutzer); Generator ins Arbeitssystem-Paket. |
| F1–F4 | F1 mit Paket 2 (Pflicht); F3 vor dem Einbau von Paket 2; F2 und F4 mit Paket 2, wenn sie mit der Textrunde zusammenpassen. |
| Ideen 1, 2 | BACKLOG, Ideen-Sammlung; Branch-Liste nur nach OK des Nutzers. |
| Für meine Anleitung | Beide in `.claude/agents/technik-pruefer.md` übernommen. |
