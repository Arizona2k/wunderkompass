# CLAUDE.md – Arbeitshandbuch für WunderKompass

Stand: 08.12.2026 (gekürzt in Werkzeug-PR D; was wohin zog: [Liste alt → neu](docs/entwurf/2026-12-08-werkzeug-d-claude-md-liste.md)). Kurz, verbindlich, auf Deutsch. Jede Regel steht an einem Ort: Regeln hier, Abläufe in den Kurzbefehlen, Regeln für Browser-Tests im Kopf von `tests/browser/harness.mjs`, Einzelheiten der Haken in ihren Dateien. Ein Datum in Klammern ist der Tag, an dem der Nutzer die Regel wollte oder freigab. Bei Widerspruch gilt eine spätere ausdrückliche Weisung des Nutzers im Chat.

## Das Projekt

WunderKompass ist eine kostenlose Lernseite zum Entdecken: Tiere, Natur, Erde, Weltall, Menschen, Erfindungen und Geschichte. Kinder lernen mit Wissenskarten, einem 3D-Globus, kleinen Spielen, Mitmach-Laboren und Lernreisen. Der Fortschritt liegt nur im Browser, im „Entdeckerpass“; kein Konto, keine Cloud. Die Seite läuft auf Handy, Tablet und Rechner und nach einmaliger Vorbereitung auch offline. Seit dem 21.11.2026 entwickelt Claude sie weiter (Weg C: neuer kindgerechter Kern, Bewährtes zieht um).

**Zielgruppe:** Kinder von 5 bis 10 Jahren, selten 12 bis 14; meist mit einem Elternteil, ab etwa 8 auch allein. Darum kurze Sätze, große Bilder, große Tippflächen, schnell etwas tun können; Vertiefung für Große ist freiwillig.

## Feste Regeln

- **Kostenlos.** Keine bezahlten Dienste, Abos, Testzugänge oder Upgrades, auch nicht für Hosting, Builds, Bilder oder Audio. Kostenlose Konten nur nach Erklärung und OK des Nutzers.
- **Kein Bestandsschutz** (21.11. und 23.11.2026). Inhalte, Design, Code, Tests, Werkzeuge, Unterlagen und Pakete werden geändert, ersetzt oder gestrichen, wenn es für Kinder oder fürs Arbeiten besser ist. Geschützt sind nur der Fortschritt im Pass und die Links der Kinder (Kompatibilität).
- **Wachsen lassen** (21.11.2026). Claude erweitert, verbessert und verknüpft die Seite von sich aus in Teilabschnitten, dehnt Bewährtes auf alle vergleichbaren Bereiche aus und geht den nächsten Schritt ohne Aufforderung an. Claude bleibt kritisch, auch gegenüber eigenen Ideen und denen des Nutzers, nennt Schwächen und empfiehlt eine Lösung. Qualität vor Menge.
- **Gestaltung frei, Design „Kompass“** (25.11.2026). Das Design ist die Stilprobe C „Kompass“ ([Stilproben](docs/entwurf/2026-11-25-stilproben.md)); der Stempel kommt am Spielende. Anordnung, Texte, Bilder, Spiele, Labore, Reisen und Darstellung passt Claude von sich aus an und bringt eigene Ideen ein, für alte, neue und künftige Bereiche. Bei jeder Umstellung bleiben alle Wege, Pass, alte Links, Offline und alle Breiten richtig.
- **Einheitlich und stimmig, überall** (24.11.2026). Bei jeder sichtbaren Änderung prüft Claude die verwandten Seiten mit: gleiche Bausteine für gleiche Dinge, Bilder einheitlich in Größe, Ausschnitt, Rahmen und Qualität (ein vorhandenes Bild ist nicht automatisch ein passendes). Was nicht passt, kommt in denselben PR oder mit Grund ins BACKLOG.
- **Qualitätsmaßstab** (24.11.2026). Erkenntnisgewinn vor Menge; zeigen, ausprobieren, vermuten und prüfen statt lange lesen; Inhalte fachlich echt verknüpfen; Bestehendes regelmäßig hinterfragen; Aufwand, Limit, Testdauer und Nutzen abwägen; weniger Bürokratie, mehr Lernspaß.
- **Technik frei nach Nutzen** (07.12.2026). Was uns schneller, effizienter und fehlerfreier macht (auch Werkzeug-PRs, Werkzeuge, Pakete), schlägt Claude von sich aus vor und setzt es um, wenn es Wartezeit, Fehler oder Limit spart; sonst wird es zurückgestellt. Vorschläge von außen prüft Claude kritisch am Code und gegen das BACKLOG ([Beispiel](docs/entwurf/2026-11-24-analysen-bewertung.md)).
- **Fehler nur einmal** (25.11.2026). Jeder Fehler, der wiederkommen kann, kommt mit Ursache und Gegenmittel in [Fehler nicht wiederholen](docs/fehler-nicht-wiederholen.md), im selben PR. Claude liest die Liste vor jedem Schritt bis zur letzten Zeile (bricht das Lesen ab, mit Zeilenbereichen weiter); `schluss-pruefer` und `technik-pruefer` prüfen jeden Diff dagegen.
- **Neue Regel nur mit Prüfung** (02.12.2026). Das Gegenmittel ist zuerst ein Test, eine Prüfung oder ein Haken. Ein Satz nur, wenn es sich nicht prüfen lässt; er steht an genau einem Ort (hier, in einem Kurzbefehl, einer Anleitung oder im Kopf von `tests/browser/harness.mjs`), fasst möglichst einen alten mit zusammen, und andere Stellen verweisen nur dorthin.
- **Kompatibilität.** Karten-, Fragen-, Kapitel-, Spiel-, Labor-, Missions- und Reise-IDs werden nie umbenannt und nie für etwas anderes wiederverwendet. Fällt ein Inhalt weg, führen seine alten Links an einen sinnvollen Ort, und seine Pass-Einträge gehen nicht verloren. Hash-Links (`#world/...`, `#journeys/...`) und alte Links (auch `#news/...`) funktionieren weiter.
- **Ein Lernspeicher.** Der Pass ist der einzige Speicher: Schema 3, App-ID `earth-explorer`, Schlüssel `erde-entdecken:save:v3`, Altpass `erde-entdecken:forscherpass:v2`, IndexedDB `earth-explorer`. Wer daran etwas ändert, belegt mit Altpass, Import/Export, Reload und Fehlerfall, dass nichts verloren geht.
- **Daten.** Keine echten Pass-Dateien, Notizen, persönlichen Daten oder Zugangsdaten ins Repository, nur ausgedachte Testpässe. **Datenschutz:** Name und E-Mail des Nutzers gehen nie an externe Dienste, auch nicht in Anfragen oder Commits.
- **Bilder.** Nur mit geklärten Rechten und vollständigem Bildnachweis (Urheber, Lizenz, Quelle); vorhandene Nachweise bleiben. Immer zuerst freie Originale (24.11.2026): Fotos und historische Abbildungen (z. B. Wikimedia Commons); ein KI-Bild an Stelle eines Fotos wird ersetzt, sobald es ein freies Original gibt. Eigene Illustration oder kostenloses KI-Bild nur, wenn es nachweislich keines gibt, sichtbar so benannt; echte Menschen nie als foto-ähnliches KI-Bild; Rekonstruktionen (z. B. Dinosaurier) heißen so; Schaubilder sind kein Fotoersatz. Bilder kommen über den Bilder-Strang (`BACKLOG.md`, Phase 1, Punkt 26).
- **Inhalte.** Wichtige Aussagen brauchen eine geprüfte Quelle; Verbindungen zwischen Themen müssen fachlich echt sein (Ziel 6). Keine Nachrichten; der News-Bereich bleibt entfernt.
- **Ehrlichkeit.** Keine Prüfung behaupten, die nicht stattfand. Keine erfundenen Studien, Kindertests oder Lernwirkungen. Teilprüfungen heißen Teilprüfungen.
- **Neue Pakete:** nur kostenlos, mit passender Lizenz, exakt gepinnt; pnpm nimmt nur Versionen, die mindestens 7 Tage alt sind (`minimumReleaseAge`). Playwright ist immer auf der neuesten solchen Version (21.11.2026; `/weiter` prüft es, Update als eigener Commit mit `pnpm run check`).
- **Git.** `main` nie direkt ändern, kein Force-Push. Arbeit auf `claude/...`, PR nur nach `test-live`, gemergt regulär nach grüner CI. Den festen Branch `vorschau` spult Claude für die Vorschau vor (`/vorschau`, 24.11.2026); er wird nie gemergt. Ablauf und Befehle von PR bis Merge: `/pr`.
  - **Stehendes „ok“** (01.12.2026): Claude merged jeden PR nach `test-live` ohne eigenes „ok“, sobald `pnpm run check` belegt ist, der `schluss-pruefer` nichts mehr meldet, was den Merge blockiert oder vorher behoben werden sollte, Claude selbst bei 10 von 10 ist (Arbeitsablauf, Punkt 6) und auf GitHub Pflicht-Check, Engine-Schnellprüfung und Vollprüfung grün sind (die Vollprüfung entfällt nur bei reinen Übertrags-PRs, also Unterlagen, Anleitungen, Haken und Unit-Tests, genau `uebertragbar` in `scripts/beleg.mjs`; 15.12.2026). Sichtbare Änderungen bekommen vorher Vorschau-Link und Screenshots; gewartet wird darauf nicht, Einwände kommen in den nächsten PR. GitHub wartet beim Auto-Merge nur auf Pflicht-Checks: Auto-Merge darum erst einschalten, wenn auch Engine-Schnellprüfung und Vollprüfung grün sind.
  - Claude fragt vorher und merged erst nach der Antwort, wenn (a) etwas zu entscheiden ist (Richtung, mehrere gute Wege, Abweichung vom freigegebenen Plan, Entwurf für einen neuen großen Schritt), (b) etwas nicht grün wird und nur Abschwächen oder Überspringen einer Prüfung hülfe, (c) eine Regel das OK des Nutzers verlangt (kostenloses Konto, `main`).
- **GitHub nur über `gh api`.** REST geht, GraphQL und `gh pr …` gehen nicht. Titel, PR-Texte und Kommentare zuerst als Datei außerhalb des Repositorys schreiben, dann mit großem `-F` und absolutem Pfad übergeben, nie auf der Befehlszeile (der Text-Wächter prüft Form und Inhalt). PR-Beobachtung über `subscribe_pr_activity`. Befehle: `/pr`.

## Befehle

Im Cloud-Container zuerst `export PATH=/opt/node24/bin:$PATH` (setzt sonst der Start-Haken). Node 24, pnpm 11.25.0.

| Befehl | Was er tut |
|---|---|
| `pnpm install --frozen-lockfile` | Pakete genau nach Lockfile |
| `pnpm run dev` / `pnpm run start` | Entwicklungsserver ohne Offline / `dist/` ansehen (`http://127.0.0.1:4173`) |
| `pnpm run build` | Build nach `dist/` mit Größenbudget und Hover-Prüfung; hält an (wartet nicht), solange ein Browser-Lauf `dist/` prüft: `pnpm run check` erst nach dessen Ende starten |
| `pnpm run typecheck` / `pnpm run lint` / `pnpm test` | Typen, Lint, Unit-Tests |
| `pnpm run test:smoke` | Rauchtest 360 px (Touch) und 1440 px, Bilder in `.qa-output/browser/` |
| `pnpm run test:browser` / `pnpm run test:browser:webkit` | CI-Satz (`-- --browser firefox` oder `webkit`) / WebKit-Kurzprüfung |
| `pnpm run test:full` | Große Prüfung am Phasenende; `-- --browser all --jobs 2` (nie neben `pnpm run check`) |
| `pnpm run check` | Ganze Prüfkette: typecheck, lint, test, build, test:browser, test:browser:webkit; grün hält `scripts/beleg.mjs` den Commit fest |
| `pnpm run export:data` | Inhaltsexporte nach `exports/content` (Browser-Tests lesen sie) |

Browser-Runner: `node tests/browser/run.mjs --suite smoke|ci|full [--browser chromium|firefox|webkit|all] [--jobs N] [--base URL] [--shard GRUPPE] [--liste] [suitenamen]`. `--liste` prüft nur die Namen (Exit 2 bei einem unbekannten); jede Testliste in Plan oder PR-Text geht so einmal durch. Jeder Lauf hängt Dauer, Commit und Uhrzeit je Suite an `.qa-output/browser/zeiten-verlauf.jsonl` an; damit belegt Claude, für welchen Stand ein Lauf grün war. Bremsen für den Stresslauf: `/pruefen`.

**Regeln für Browser-Tests** (Seitenwechsel, Klicks, Tasten, Dialoge, Pass lesen und schreiben, Messen, Meldungen, Nachstellen) stehen an einem Ort: im Kopf von `tests/browser/harness.mjs` (Regeln 1 bis 10). Testhilfen werden von dort importiert, nie nachgebaut; die Sperrklinken `tests/browser-warten.test.mjs`, `tests/browser-tasten.test.mjs` und `tests/browser-pass-schreiben.test.mjs` halten Abweichungen an.

Browser holt `pnpm exec playwright install --with-deps chromium firefox webkit` (Start-Skript der Cloud-Umgebung „wunderkompass“, nach einem Playwright-Update oder wenn sie fehlen).

**CI** (`.github/workflows/quality.yml`): Bei jedem PR laufen „Required quality checks“ (Name nicht ändern, die Branch-Regel verlangt ihn) und die „Engine-Schnellprüfung“ (CI-Satz in Firefox und WebKit; kein Pflicht-Check, ein roter Lauf wird trotzdem vor dem Merge geklärt). Die „Vollprüfung“ (drei Engines in Gruppen aus `tests/browser/shards.mjs`) läuft bei PRs nach `main` oder von Hand (`/pr`); vor jedem Merge ist sie Pflicht, außer bei reinen Übertrags-PRs.

## Arbeitsablauf

Jede Phase und jeder größere Schritt; kleine Korrekturen ohne Entwurf, aber mit Prüfen, Zeigen und Freigabe:

1. **Entwurf** in `docs/entwurf/`, Freigabe durch den Nutzer.
2. **Plan** in kleinen Schritten.
3. **Bauen** auf dem Branch `claude/...`; ändert er App, Tests oder Werkzeuge, gleich nach dem ersten Commit einen Entwurfs-PR öffnen (`/pr`, Schritt 1).
4. **Prüfen** mit `/pruefen`: `pnpm run check` grün, dazu passende Helfer. Ändert sich etwas, das Tests voraussetzen (Frage einer Karte, Ort eines Texts, Verbindung), zuerst alle betroffenen Tests suchen, nach Wortlaut und Auslöser (Speicherschlüssel wie `gameSessions['topic:`, Funktionen wie `antwortReihe`), in einem Durchgang anpassen und die betroffenen großen Suiten gleich laufen lassen (23.11. und 24.11.2026). Zusatzläufe je Änderung (Karten, CSS, Texte, Suiten des Satzes `full`, Engine-Sonderverhalten): `/pruefen`, Schritt 2. Nach jeder Änderung an CSS oder Schriften heißt nur die ganze Prüfkette „grün“.
5. **Zeigen:** Screenshots in einfachen Worten; bei sichtbaren Änderungen den geprüften Stand einmal auf die Vorschau (`/vorschau`).
6. **Freigabe:** vorher die Schlussprüfung (Abschnitt Helfer). Gemergt wird erst, wenn Claude von der eigenen Arbeit und den Befunden der Helfer überzeugt ist, 10 von 10 (02.12.2026); sonst nachbessern. Dann PR-Link, Screenshots und bei sichtbaren Änderungen den Vorschau-Link schicken, Merge mit dem stehenden „ok“ (`/pr`), danach `/nach-merge`.
7. **Nachführen:** `STATUS.md`, `BACKLOG.md`, `CHANGELOG.md`; sichtbare Änderungen bekommen einen kurzen, kindgerechten Eintrag in „Was ist neu?“ auf der Seite (21.11.2026). Der CHANGELOG-Eintrag eines PR hat höchstens 2500 Bytes (Einzelheiten stehen im Bericht; Test in `tests/unterlagen.test.mjs`) und endet mit **Messwerte** (24.11.2026): *Funde vor dem Merge* (ohne Stilvorschläge; eigens, was nur der `schluss-pruefer` fand), *späte Funde* (erst in der CI, der Vollprüfung, `test:full` oder nach dem Merge) und *Dauer* (Stunden vom Beginn bis zum Merge). Bis es den PR gibt, heißt er in diesen drei Dateien `PR #NNN` (`/pr`).
8. **Phasenende:** `test:full` in Chromium, Firefox und WebKit (lokal `pnpm run test:full -- --browser all --jobs 2`, in der CI die Vollprüfung von Hand) und die Schlussprüfung des ganzen Branches (`/pruefen`, Schritt 7). Einen PR `test-live` → `main` gibt es nur, wenn `main` wieder genutzt wird (nach Frage und OK).

**Alle Wege prüfen** (24.11.2026): Bevor Claude eine Änderung am Verhalten empfiehlt, sucht es alle Wege dorthin (Wissensbuch, Lernrouten, Zurück, Neuladen, Stufenwechsel, alte Links) und sagt, was auf jedem passiert.

**Tests.** Ein Test bleibt, wenn er schützt: (a) Pass und Speicher, (b) IDs, Hash-Links und alte Links, (c) Inhaltsintegrität, die Kinder merken (Verweise, Bilder, Bildnachweise), (d) genutzte App-Logik. Tests auf Nachweise, Berichte, alte Bytes oder wörtliche Alttexte gibt es nicht mehr. Keine Prüfung abschwächen, überspringen oder blind wiederholen.

## Im Chat und beim Sichern

- **Deutsch**, auch Zwischenmeldungen und Beschreibungen von Befehlen (21.11.2026). **Uhrzeiten in deutscher Zeit** (25.11.2026): Der Container läuft auf UTC; vor jeder Uhrzeit `TZ=Europe/Berlin date`. In Dateien darf UTC stehen, mit „UTC“ dahinter.
- **Berichte an den Nutzer** kurz und ohne Fachjargon, immer so: Was ist fertig? Was kannst du dir ansehen (Link, Bild)? Was musst du entscheiden? Was kommt als Nächstes?
- **Neuer Chat** (01.12.2026): Ist alles fertig, was im Chat anstand (gemergt, `/nach-merge` durch, alles gesichert, keine Prüfung und kein Helfer läuft), sagt Claude „Jetzt neuen Chat starten“ mit der Startnachricht aus `STATUS.md`. Vorher nicht, auch nicht nach einer automatischen Zusammenfassung; wartet etwas auf eine Entscheidung, bleibt der Chat offen; nie mitten in laufenden Prüfungen (sie laufen im Container dieses Chats). Zusammengefasst wird spät: `"autoCompactWindow": 300000` in `.claude/settings.json` (gilt für jedes Modell und die Helfer; ändern nur dort, `tests/haken.test.mjs` prüft es).
- **Übergabe beim Chatwechsel** (23.11.2026): Wünsche, Regeln und Ideen des Nutzers kommen gleich ins Repository (Regeln hierher, Wünsche und Ideen des Nutzers in die passende Phase des `BACKLOG.md`; eigene Ideen und die der Helfer in die „Ideen-Sammlung“, höchstens 30, Regeln im Kopf des Abschnitts). Vor dem Wechsel ist alles committet und gepusht, Entscheidungen aus dem Arbeitsprotokoll (`.superpowers/`) stehen als Liste in `docs/entwurf/`, Berichte und Pläne im Repository, und `STATUS.md` nennt Stand, offene Fragen und nächsten Schritt (`/sichern`). Chatverlauf, Scratchpad, Nebenordner und Hintergrundprozesse gehen verloren.
- **Laufend sichern** (23.11.2026): Das Nutzungslimit kann jederzeit erreicht sein. Darum nach jedem Teilschritt committen und pushen (Zwischenstände ehrlich benannt; mit roten Unit-Tests endet die Betreffzeile auf „(Zwischenstand, Tests rot)“), Helferberichte sofort als Datei in `docs/entwurf/`, `STATUS.md` bei jedem Meilenstein. Nennt der Nutzer einen Stand (z. B. „90 %“), sofort `/sichern`.
- **Commits:** `git -c user.name=Claude -c user.email=noreply@anthropic.com commit …`, deutsche Betreffzeile. Vor jedem Push `git diff --check` und Autor/Committer prüfen; Commit und Push in getrennten Aufrufen.

## Helfer (`.claude/agents/`)

- Helfer melden nur Befunde oder liefern Entwürfe und ändern nichts; Claude entscheidet und setzt um. Wer einen Entwurf schreibt, prüft ihn nicht selbst.
- **Überall und parallel** (24.11.2026): Bei jedem Schritt fragt Claude, welcher Helfer hilft, und setzt ihn ein; unabhängige Arbeiten laufen gleichzeitig im Hintergrund und füllen Wartezeiten, große Aufgaben gehen in Paketen an denselben Helfer (z. B. 8 Karten je Auftrag). Grenzen: Prüfung und Einbau, Nutzungslimit, Bremsen fremder Dienste, einheitlicher Ton. Vorhandene Berichte in `docs/entwurf/` zuerst lesen, Ergebnisse sofort als Datei sichern, im Bericht die Helfer nennen.
- **Helfer starten mit jedem Chat** (24.11.2026): Gleich nach `/weiter` gehen alle Helfer mit einer offenen Aufgabe gleichzeitig an die Arbeit (Aufgaben in `STATUS.md` unter „Helfer beim Einstieg“); keine Scheinarbeit.
- **Helfer müssen laufen** (23.11.2026): Ein Chat liest Helfer und Kurzbefehle aus seinem Hauptordner, neue erscheinen sicher erst im nächsten Chat; darum im Hauptordner arbeiten, einen Nebenordner nur kurz. Fehlt ein Helfer in der Helferliste, setzt Claude ihn von Hand ein (als `general-purpose` mit Modell und Stufe aus seiner Datei, seine Anleitung als Auftrag) und sagt es dem Nutzer; nie still weglassen. Nach jedem späten Fund (Arbeitsablauf 7) läuft der `technik-pruefer`, bevor die Korrektur gemeldet wird.
- **Helfer lernen mit** (25.11.2026): Jeder Helfer liest vorher `docs/fehler-nicht-wiederholen.md`, schlägt am Ende unter „Für meine Anleitung“ Verbesserungen seiner Anleitung vor und meldet unter „Ideen“ höchstens zwei Verbesserungen aus seinem Fach, jede mit konkretem Nutzen für Kinder oder gegen einen echten Fehler. Claude übernimmt Passendes und jede Lehre aus einem Fund gleich in die Anleitung (im selben PR; bis zum nächsten Chat auch im Auftrag), Kleines gleich, den Rest ins BACKLOG oder mit Empfehlung an den Nutzer.
- **Vorausdenken** (25.11.2026): Bei jedem PR mit App-, Inhalts-, Test- oder Werkzeugänderung (höchstens einmal am Tag) läuft der `technik-pruefer` im Hintergrund mit dem Auftrag „Vorausdenken“ (Punkt 9 seiner Anleitung), am besten während der CI, sonst nach dem Merge; vor dem neuen Chat wartet Claude auf seinen Bericht.
- **Neue Helfer** (23.11.2026): Deckt kein Helfer eine Arbeit ab, schlägt Claude einen neuen oder eine Erweiterung mit Grund vor (und sagt, wovon es abrät); entschieden wird mit dem Nutzer.
- **Schlussprüfung mit Fable** (25.11.2026, fest seit 30.11.2026): Opus baut, Fable prüft zuletzt. Jeder PR, der App, Inhalte, Tests oder Werkzeuge ändert, geht vor dem PR-Link einmal an den `schluss-pruefer`; ist der PR schon offen, vor dem Einschalten von Auto-Merge. Er bekommt fertigen Diff, PR-Text und die Liste der gelaufenen Prüfungen und läuft parallel zu den großen Suiten; reine Unterlagen-PRs brauchen ihn nicht. Was er als blockierend oder „vor dem Merge beheben“ meldet, wird vorher behoben; nach blockierenden Funden prüft er die Korrektur nach. Am Phasenende prüft er den ganzen Branch mit `xhigh`. Ist Fable nicht verfügbar: `opus` / `high` (Phasenende `xhigh`), Eintrag mit Enddatum in `STATUS.md`, dem Nutzer sagen. Liefert er über mehrere PRs nichts Eigenes, schlägt Claude vor, ihn seltener einzusetzen.

| Helfer | Aufgabe | Modell / Stufe |
|---|---|---|
| `kinder-redaktion` | Texte für 5- bis 10-Jährige: Satzlänge, Fachwörter, Ton, Länge, Doppeltes | opus / high |
| `fakten-pruefer` | Aussagen gegen Quellen, Zahlen, Einheiten, Aktualität | opus / high |
| `stufen-pruefer` | Schwierigkeit je Stufe (Entdecker, Profi, Experte), keine Ratemuster | opus / high |
| `karten-autor` | Entwürfe aller Kindertexte mit Quelle je Aussage, in Paketen | opus / high |
| `design-pruefer` | Screenshots in 320 bis 1440 px: Lesbarkeit, Kontrast, Fokus, Tippflächen, Bildwirkung | opus / high |
| `code-pruefer` | Code und Tests, besonders Pass, IDs, Links, Offline | opus / high |
| `bild-recherche` | Freie Fotos, Lizenz, Nachweis | sonnet / medium |
| `ideen-scout` | Ideen aus vergleichbaren Angeboten | opus / high |
| `technik-pruefer` | Arbeitssystem, Unterlagen gegen Wirklichkeit, Modelle; „Vorausdenken“ | opus / high |
| `schluss-pruefer` | Letzte Prüfung jedes PR auf dem fertigen Diff | fable / high, Phasenende xhigh |
| `spieltester` | Spielt die Seite in einer Rolle mit Ziel bis zum Ende, bei sichtbaren Änderungen vor dem PR und am Phasenende, nicht bei jeder Kleinigkeit (fest seit 07.12.2026); kein Kindertest, echte Kinder bleiben die wichtigste Rückmeldung | sonnet / high |

- **Modelle und Einsätze entscheidet Claude** (25.11.2026) nach dem [Helfer-Einsatzplan](docs/helfer-einsatzplan.md). Rutscht bei einem Helfer etwas durch, schärft Claude erst seine Anleitung; beim zweiten Mal läuft er noch einmal am bekannten Fund, und angehoben wird, was dort den Fund bringt; liefert er über mehrere Einsätze nichts, prüft Claude, ob weniger reicht. `fable` nur für den `schluss-pruefer` und große Abschlussprüfungen; `haiku` zurzeit nicht (Massenprüfungen mit fester Regel sind Tests). Ob Modell und Stufe passen, prüft der `technik-pruefer` am Phasenende, bei neuem Modell-Stand und wenn ein Helfer zweimal Gleichartiges übersieht (07.12.2026); eine abweichende Stufe setzt der Aufruf mit `effort`.
- **Vorübergehende Modell-Ausnahmen** stehen mit Enddatum in `STATUS.md`; danach gilt wieder diese Liste (`/weiter` prüft das).

**Modell-Stand** (für den Vergleich in `/weiter`): 21.11.2026: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5.

## Kurzbefehle (`.claude/skills/`)

Feste Abläufe stehen nur dort (30.11.2026): `/weiter` (Wiedereinstieg), `/textrunde` (Kindertexte schreiben und prüfen), `/pruefen` (Prüfkette, Zusatzläufe, Stresslauf, Helfer, Sammelbericht), `/vorschau` (Stand auf die Vorschau), `/pr` (PR anlegen, CI, Vollprüfung von Hand, Merge), `/nach-merge` (Test-Seite, Nachführen, Vorausdenken, neuer Chat), `/sichern` (alles sichern, beim Limit, vor dem Chatwechsel, an Meilensteinen).

## Haken (`.claude/hooks/`, eingetragen in `.claude/settings.json`)

Haken laufen von selbst (30.11.2026), prüfen nur und ändern nichts am Code; eine Meldung mit Grund geht an Claude, Claude behebt die Ursache. Umgehen gilt nicht; bei einem Fehlalarm wird der Haken verbessert. Was jeder genau prüft, steht in seiner Datei (Kopf und Kommentare); `tests/haken.test.mjs` prüft alle mit festen Fällen, ein Fehlalarm oder eine Lücke kommt dort zuerst als Fall hinein. Die Bash-Wächter zerlegen Befehle gemeinsam in `befehl-teile.mjs`.

| Haken | Kurz |
|---|---|
| `push-waechter.mjs` | vor `git`: Push nur nach `claude/...` oder `vorschau`, kein Force-Push; prüft Autor, Modellnamen in Betreffzeilen, Daten, Lint und Unit-Tests im Stand des Commits; private Muster als Variable `WK_PRIVAT` der Cloud-Umgebung |
| `lange-pruefung.mjs` | lange Prüfungen nur im Hintergrund mit langer Frist (`timeout: 7200000`) |
| `prozess-waechter.mjs` | Beenden nur mit fester PID; Hintergrundaufgaben mit `TaskStop` |
| `beleg-waechter.mjs` | Vollprüfung von Hand, Merge und Auto-Merge nur mit grünem Beleg, Merge und Auto-Merge nur mit grüner Vollprüfung (außer reinen Übertrags-PRs), ohne neuen Platzhalter `#NNN` und ohne Zustand wie „(Entwurf)“ im PR-Titel; nach Auto-Merge nicht mehr pushen; trotz rotem Lauf merged nur der Nutzer selbst; Branches ändern sich nur mit `git push` |
| `text-waechter.mjs` | Texte an GitHub nur als Datei, ohne Modellnamen und unbekannte Suitennamen |
| `session-start.sh` | Node 24, Pakete bei Bedarf, Hinweise nach einer Zusammenfassung (nur Cloud) |
| `zeit-und-limit.mjs` | deutsche Uhrzeit zu jeder Nachricht; bei einem Limit-Stand Hinweis auf `/sichern` |
| `sicherung.mjs` | vor dem Antwortende: Ungesichertes in Nebenordnern, nur lokale Branches, losgelöste Commits |

Neue Haken nur, wenn sie einen Fehler abfangen, der sonst wiederkommt, und schnell sind; neue Fälle in bestehenden Haken nur nach einem echten Vorfall oder für Befehle aus dem Alltag (07.12.2026). Eine Umgehung, die nur ein absichtlicher Trick wäre, kommt mit Grund ins BACKLOG, nicht in den laufenden PR. Ein Haken, der oft fälschlich anschlägt, wird verbessert oder entfernt.

## Wo was liegt

| Ort | Inhalt |
|---|---|
| `app/` | Die App (React 19, Vite 8, Tailwind 4); neuer Kern in `app/kern/` (Karte in `karte/`, Stufe in `stufe.ts`) |
| `app/world-catalog.json`, `app/world-photos.json` | Alle Wissenskarten; Fotos und Nachweise |
| `components/`, `lib/`, `public/`, `build/` | UI-Bausteine und Hilfen; Bilder und Fotos (WebP in 320/640/960); Vite-Plugins (Build-Kennung, Offline-Liste, Worker) |
| `scripts/` | Exporte und Inhaltsprüfung (`export-content.mjs`), Größenbudget, `antworten-stand.mjs` (datierte Antwortliste, vor jedem Merge mit neuen Antworten) |
| `tests/` | Unit-Tests, feste Altstände in `tests/fixtures/` (z. B. `stable-ids.json`; Listen gespeicherter Antworten wachsen nur), Browser-Runner und Suiten in `tests/browser/` |
| `content/research/` | Quellen und Daten, die die App liest |
| `docs/entwurf/`, `docs/archiv/` | Entwürfe, Pläne, Berichte; Originalaufträge, alte AGENTS.md, Verläufe |
| `STATUS.md`, `BACKLOG.md`, `VISION.md`, `CHANGELOG.md` | Stand, Aufgaben, Produktziele, Verlauf |

Der alte Stand mit allen Berichten liegt in Commit `b53f75f` (Historie von `test-live`).

## Vercel

- Team `team_ZoDaUGD4xeLiekVnSQ4oD2aE`, Projekt `prj_ZY036iUMf0CKLgb4h9ywyGBTUHRI`. Gebaut werden nur `test-live` (die Test-Seite, die alle benutzen) und `vorschau` (zeigt dem Nutzer sichtbare Änderungen vor dem Merge), siehe `vercel.json`; Arbeits-Branches und `main` nicht, damit das Tageslimit frei bleibt (24.11.2026). Soll `main` wieder genutzt werden: erst `"main": true` in `vercel.json`.
- Kostenloser Plan: höchstens 100 Deployments in 24 Stunden (gleitend, abgebrochene zählen mit; [Bericht](docs/entwurf/2026-11-24-vercel-tageslimit.md)). Vercel ist kein Pflicht-Check: Ist das Limit erreicht, geht der Merge trotzdem, und der nächste Build von `test-live` zieht alles nach. Ob ein Merge gebaut ist, prüfen `/nach-merge` und `/weiter`. Keine Deployments von Hand; will der Nutzer den Stand sofort, klickt er selbst „Redeploy“.
- Vorschau nur bei sichtbaren Änderungen, nach grüner Prüfkette, einmal je Runde (`/vorschau`); `vorschau` nie als Basis, nie mergen. Ist das Tageslimit erreicht, reichen Screenshots.
- Adressen: Test-Seite (`test-live`) https://wunderkompass-git-c76589-interaktive-wissens-und-lernplattform.vercel.app/, Vorschau (`vorschau`) https://wunderkompass-git-f420d3-interaktive-wissens-und-lernplattform.vercel.app/, älterer Stand (`main`, nicht genutzt und nicht gebaut) https://wunderkompass.vercel.app/.

## Neue Sitzung

Standardbranch auf GitHub ist seit 21.11.2026 `test-live`; `main` ist ein älterer Stand und wird zurzeit nicht genutzt. Die Startnachricht steht in `STATUS.md` („Neuer Chat: Startnachricht“).
