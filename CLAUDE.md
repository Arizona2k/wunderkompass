# CLAUDE.md – Arbeitshandbuch für WunderKompass

Stand: 01.12.2026. Kurz, verbindlich, auf Deutsch. Bei Widerspruch gilt eine spätere ausdrückliche Weisung des Nutzers im Chat.

## Das Projekt in fünf Sätzen

WunderKompass ist eine kostenlose Lernseite zum Entdecken: Tiere, Natur, Erde, Weltall, Menschen, Erfindungen und Geschichte.
Kinder lernen mit Wissenskarten, einem 3D-Globus, kleinen Spielen, Mitmach-Laboren und Lernreisen.
Der Fortschritt liegt nur im Browser, im „Entdeckerpass“; es gibt kein Konto und keine Cloud.
Die Seite läuft auf Handy, Tablet und Rechner und funktioniert nach einmaliger Vorbereitung auch offline.
Seit dem 21.11.2026 entwickelt Claude die Seite weiter (Weg C: neuer kindgerechter Kern, Bewährtes zieht um).

**Zielgruppe:** Kinder von 5 bis 10 Jahren, selten 12 bis 14. Meistens mit einem Elternteil, ab etwa 8 auch allein.
Daraus folgt: kurze Sätze, große Bilder, große Tippflächen, schnell etwas tun können. Vertiefung für Große ist freiwillig.

## Feste Regeln

- **Kostenlos.** Keine bezahlten Dienste, Abos, Testzugänge oder Upgrades, auch nicht für Hosting, Builds, Bilder oder Audio. Kostenlose Konten nur nach Erklärung und OK des Nutzers.
- **Kein Bestandsschutz** (Nutzer, 21.11.2026). Nichts bleibt, nur weil es es schon gibt. Inhalte, Spiele, Labore, Reisen, Design und Code werden geändert, ersetzt oder gestrichen, wenn es für Kinder besser ist. Das gilt auch fürs Arbeiten (Nutzer, 23.11.2026): Tests, Werkzeuge, Unterlagen, Pakete und alte Dateien, die uns langsamer, unsauberer oder umständlicher machen, werden vereinfacht oder entfernt. Geschützt ist nur, was Kindern sonst verloren ginge: ihr Fortschritt im Pass und ihre Links (nächster Punkt).
- **Wachsen lassen** (Nutzer, 21.11.2026). Claude erweitert, verbessert und verknüpft die Seite von sich aus immer weiter, in Teilabschnitten. Ein Pilot ist der Anfang, nicht das Ende: Was sich bewährt, wird Schritt für Schritt auf alle Karten, Welten, Spiele, Labore und Reisen ausgedehnt, und der nächste Schritt wird ohne Aufforderung vorgeschlagen und angegangen. Claude bleibt dabei kritisch, auch gegenüber eigenen Ideen und denen des Nutzers, nennt Schwächen offen und empfiehlt eine Lösung. Qualität geht vor Menge: Quellen, Prüfung, Entwurf und Freigabe je Phase gelten weiter.
- **Einheitlich und stimmig, überall** (Nutzer, 24.11.2026: „Lass mich das nicht jedes Mal sagen“). Bei jeder sichtbaren Änderung prüft Claude auch die verwandten Seiten und Bereiche: gleiche Bausteine für gleiche Dinge, Bilder einheitlich in Größe, Ausschnitt, Rahmen und Qualität. Ein vorhandenes Bild ist nicht automatisch ein passendes oder schönes. Was nicht passt, kommt in denselben PR oder mit Grund ins BACKLOG.
- **Gestaltung frei, Design „Kompass“** (Nutzer, 25.11.2026: „ich verfolge deine Empfehlung … auch die Anordnung oder sonstige Gestaltung darfst du vornehmen“). Das neue Design ist die Stilprobe C „Kompass“ ([Stilproben](docs/entwurf/2026-11-25-stilproben.md)); der Stempel kommt am Spielende. Anordnung, Reihenfolge, Überschriften, Leisten, Bilder, Texte, Spiele, Labore, Reisen, Design und die Darstellung der Inhalte passt Claude von sich aus an und bringt eigene Ideen ein (wie „Wachsen lassen“), wenn Claude oder ein Prüfer es für Kinder besser findet. Das gilt für alte, neue und künftige Bereiche und Themen (Nutzer, 25.11.2026: „damit wir wachsen, die Seite schön aussieht und alles korrekt ist, du hast genug Helfer“). Die Qualitätsregeln gelten weiter: Quellen, Bildrechte, Prüfung durch die Helfer. Finden Prüfer später weitere Punkte, passt Claude an. Bei jeder Umstellung muss alles weiter richtig laufen: alle Wege prüfen (Regel unten), dazu Pass, alte Links, Offline und alle Breiten. Vorschau und Zeigen bleiben; gemergt wird mit dem stehenden „ok“ (Abschnitt Git).
- **Qualitätsmaßstab für Altes, Neues und Künftiges** (Nutzer, 24.11.2026). Erkenntnisgewinn vor Menge; lieber zeigen, ausprobieren, vermuten und prüfen als lange lesen; Inhalte fachlich echt verknüpfen; was sich bewährt, auf alle vergleichbaren Bereiche übertragen; Bestehendes regelmäßig hinterfragen; Aufwand, Token, Testdauer und Nutzen abwägen; weniger Bürokratie, mehr Lernspaß. Vorschläge von außen prüft Claude kritisch am Code und gegen das BACKLOG, bevor etwas umgesetzt wird (Beispiel: [Bewertung zweier Analysen](docs/entwurf/2026-11-24-analysen-bewertung.md)).
- **Fehler nur einmal** (Nutzer, 25.11.2026: „achtet drauf, dass die Fehler nicht immer wieder passieren … dass wir so effizienter arbeiten“). Jeder Fehler, der wiederkommen kann (später Fund, Helfer-Fund, Limit, Design, Text), kommt mit Ursache und Gegenmittel nach [Fehler nicht wiederholen](docs/fehler-nicht-wiederholen.md), im selben PR. Das Gegenmittel ist möglichst ein Test oder eine Prüfung, sonst ein Satz in jedem passenden Helfer-Auftrag. Claude liest die Liste vor jedem Schritt; `schluss-pruefer` und `technik-pruefer` prüfen jeden Diff dagegen.
- **Kompatibilität.** Karten-, Fragen-, Kapitel-, Spiel-, Labor-, Missions- und Reise-IDs werden nie umbenannt und nie für etwas anderes wiederverwendet. Fällt ein Inhalt weg, führen seine alten Links an einen sinnvollen Ort, und Pass-Einträge dazu gehen nicht verloren. Hash-Links (`#world/...`, `#journeys/...`) funktionieren weiter. Alte Links (auch `#news/...`) werden aufgefangen.
- **Ein Lernspeicher.** Der Pass ist der einzige Speicher: Schema 3, App-ID `earth-explorer`, Schlüssel `erde-entdecken:save:v3`, Altpass `erde-entdecken:forscherpass:v2`, IndexedDB `earth-explorer`. Wer daran etwas ändert, belegt mit Altpass, Import/Export, Reload und Fehlerfall, dass nichts verloren geht.
- **Daten.** Keine echten Pass-Dateien, Notizen, persönlichen Daten oder Zugangsdaten ins Repository. Nur ausgedachte Testpässe.
- **Bilder.** Nur mit geklärten Rechten und vollständigem Bildnachweis (Urheber, Lizenz, Quelle). Vorhandene Nachweise bleiben.
  - Zuerst freie Originale: Fotos und historische Abbildungen (z. B. Wikimedia Commons) nach Prüfung von Lizenz und Namensnennung.
  - Nur wenn es kein passendes Original gibt: gekennzeichnete eigene Illustration oder kostenloses KI-Bild, sichtbar als solches benannt.
  - Echte Menschen nie als foto-ähnliches KI-Bild. Rekonstruktionen (z. B. Dinosaurier) heißen auch so.
  - **Immer zuerst Originalfotos** (Nutzer, 24.11.2026): Wo heute ein KI-Bild oder eine KI-gestützte Zeichnung statt eines Fotos steht (Stand 24.11.2026: 24 Tierkarten, 3 Erfindungen, Personen ohne Foto), kommt ein freies Original, sobald es eines gibt. KI nur, wenn es nachweislich kein freies Original gibt. Erklärende Schaubilder (z. B. Wasserkreislauf) sind kein Fotoersatz. Bilder kommen über den Bilder-Strang (`BACKLOG.md`, Phase 1, Punkt 26).
- **Git.** `main` nie direkt ändern. Kein Force-Push. Arbeit auf `claude/...`, PR nur nach `test-live`. Dazu spult Claude den festen Branch `vorschau` vor (`/vorschau`; OK des Nutzers, 24.11.2026); er wird nie gemergt. Gemergt wird regulär nach grüner CI.
  - **Stehendes „ok“** (Nutzer, 01.12.2026: „Können wir immer einstellen, also ein ok, außer du hast Fragen bzw. ich muss was entscheiden?“): Claude merged jeden PR nach `test-live` ohne eigenes „ok“, sobald `pnpm run check` belegt ist, der `schluss-pruefer` nichts Blockierendes mehr meldet und auf GitHub Pflicht-Check und Engine-Schnellprüfung grün sind. Sichtbare Änderungen bekommen vorher trotzdem Vorschau-Link und Screenshots; gewartet wird darauf nicht, Einwände kommen in den nächsten PR.
  - Claude fragt vorher und merged erst nach der Antwort, wenn (a) etwas zu entscheiden ist: Richtung, mehrere gute Wege, Abweichung vom freigegebenen Plan, Entwurf für einen neuen großen Schritt; (b) etwas nicht grün wird und nur Abschwächen oder Überspringen einer Prüfung hülfe; (c) eine Regel hier ausdrücklich das OK des Nutzers verlangt (kostenloses Konto, `main`).
  - Auto-Merge ist auf GitHub aktiv (seit 21.11.2026): Mit dem stehenden „ok“ darf Claude ihn für den PR einschalten; GitHub merged dann erst bei grüner CI. GitHub wartet dabei nur auf Pflicht-Checks: Auto-Merge darum erst einschalten, wenn auch die „Engine-Schnellprüfung“ grün ist (hält der Beleg-Wächter an).
- **GitHub nur über `gh api`** (seit 30.11.2026: die eingebauten GitHub-Werkzeuge sind abgeschaltet). REST geht, GraphQL und `gh pr …` gehen nicht. Titel, PR-Text und Kommentare zuerst mit dem Datei-Werkzeug als Datei außerhalb des Repositorys schreiben, dann mit großem `-F` übergeben, nie in Anführungszeichen auf der Befehlszeile. PR-Beobachtung bleibt `subscribe_pr_activity`.
  - PR anlegen: `gh api -X POST repos/Arizona2k/wunderkompass/pulls -f head=<branch> -f base=test-live -F title=@<titel.txt> -F body=@<text.md>` (Titel ohne Zeilenende).
  - Offene PRs: `gh api "repos/Arizona2k/wunderkompass/pulls?base=test-live&state=open" --jq '.[]|[.number,.head.ref]|@tsv'`
  - CI eines Stands: `gh api repos/Arizona2k/wunderkompass/commits/<sha>/check-runs --jq '.check_runs[]|[.name,.status,.conclusion]|@tsv'`
  - Merge (stehendes „ok“, Abschnitt Git): `gh api -X PUT repos/Arizona2k/wunderkompass/pulls/<n>/merge -f merge_method=merge -f sha=<volle SHA des PR-Kopfs>`. Auto-Merge liegt unter `repos/Arizona2k/wunderkompass/pulls/<n>/ccr/auto_merge` (noch nicht benutzt; beim ersten Mal ausprobieren und hier nachtragen).
  - Vollprüfung von Hand: `gh api -X POST repos/Arizona2k/wunderkompass/actions/workflows/quality.yml/dispatches -f ref=<branch>` (geht seit 01.12.2026; der Lauf startet auf dem gepushten Stand des Branch). Lauf finden: `gh api "repos/Arizona2k/wunderkompass/actions/runs?branch=<branch>&event=workflow_dispatch&per_page=3" --jq '.workflow_runs[]|[.id,.head_sha[0:7],.status,.conclusion]|@tsv'`, Jobs: `gh api repos/Arizona2k/wunderkompass/actions/runs/<id>/jobs --jq '.jobs[]|[.name,.status,.conclusion]|@tsv'`.
- **Test-Seite und Vorschau** (Nutzer, 24.11.2026: „jeder benutzt aktuell nur die Test-Seite“). Die Test-Seite (aus `test-live`) ist die Seite, die alle benutzen. Die Vorschau (aus `vorschau`) zeigt dem Nutzer eine sichtbare Änderung vor dem Merge auf seinen Geräten. `wunderkompass.vercel.app` (aus `main`) ist ein älterer Stand und wird zurzeit nicht genutzt. Vercel baut darum nur `test-live` und `vorschau` (`vercel.json`, `git.deploymentEnabled`). Arbeits-Branches (`claude/...`) und `main` bekommen keinen Build, so bleibt das Tageslimit des kostenlosen Plans frei. Soll `main` wieder genutzt werden: erst `"main": true` in `vercel.json` ergänzen.
- **Ehrlichkeit.** Keine Prüfung behaupten, die nicht stattfand. Keine erfundenen Studien, Kindertests oder Lernwirkungen. Teilprüfungen heißen Teilprüfungen.
- **Datenschutz.** Name und E-Mail des Nutzers gehen nie an externe Dienste, auch nicht in Anfragen oder Commits.
- **Inhalte.** Wichtige Aussagen brauchen eine geprüfte Quelle. Verbindungen zwischen Themen müssen fachlich echt sein (Ziel 6). Keine Nachrichten; der News-Bereich bleibt entfernt.
- **Neue Pakete:** nur kostenlos, mit passender Lizenz, exakt gepinnt. pnpm nimmt nur Versionen an, die mindestens 7 Tage alt sind (`minimumReleaseAge`).

## Befehle

Im Cloud-Container zuerst: `export PATH=/opt/node24/bin:$PATH` (dort ist sonst Node 22 aktiv; der Start-Haken setzt das von selbst, doppelt schadet nicht). Node 24, pnpm 11.25.0.

| Befehl | Was er tut |
|---|---|
| `pnpm install --frozen-lockfile` | Pakete genau nach Lockfile |
| `pnpm run dev` | Entwicklungsserver (Offline-Vorbereitung ist dort aus) |
| `pnpm run build` | Produktionsbuild nach `dist/` plus Größenbudget (`performance-budgets.json`); hält an, solange ein Browser-Lauf `dist/` prüft (`scripts/lauf-sperre.mjs`) |
| `pnpm run start` | `dist/` lokal ansehen, meist `http://127.0.0.1:4173` |
| `pnpm run typecheck` / `pnpm run lint` | Typen und Lint |
| `pnpm test` | Unit-Tests (`tests/*.test.mjs`, Node-Testrunner) |
| `pnpm run test:smoke` | Rauchtest im Browser: 360 px (Touch) und 1440 px, Bilder in `.qa-output/browser/` |
| `pnpm run test:browser` | CI-Satz: Pass, Sicherung, Offline, alte Links, Sonnensystem-Beschriftung, Tempo, Schriftkontrast und Umbruch (Wortbrüche und Überlauf mit großer Schrift in den Hauptansichten, auf allen Karten und allen Reiseseiten) (zwei Suiten parallel); `-- --browser firefox` oder `webkit` |
| `pnpm run test:browser:webkit` | WebKit-Kurzprüfung: `offline-cold` und `backup` in WebKit (Safari), bei jedem PR |
| `pnpm run test:full` | Große Prüfung, am Ende einer Phase; `-- --browser firefox` oder `webkit` oder `all` |
| `pnpm run check` | Die ganze Prüfkette: typecheck, lint, test, build, test:browser, test:browser:webkit; ist alles grün, hält `scripts/beleg.mjs` den geprüften Commit fest (nur bei gesichertem Stand; den Beleg verlangt der Beleg-Wächter vor dem Handstart der Vollprüfung) |
| `pnpm run export:data` | Inhaltsexporte nach `exports/content` (noch in Git, weil Browser-Tests sie lesen; Ablösung im BACKLOG) |

Browser-Runner direkt: `node tests/browser/run.mjs --suite smoke|ci|full [--browser chromium|firefox|webkit|all] [--jobs N] [--base URL] [--shard GRUPPE] [suitenamen]`.
`--base` prüft eine laufende Adresse (z. B. die Test-Seite). `QA_DIST=<ordner>` prüft einen anderen Build. `QA_FRAME_DELAY_MS=150` lässt jedes Bild der Seite 150 ms später kommen (Stresslauf, Schritt in `/pruefen`); Takte (`setTimeout`) bremst er nicht. `--shard` wählt eine Gruppe der Vollprüfung aus `tests/browser/shards.mjs`. Jeder Lauf schreibt die Dauer je Suite mit Commit und Uhrzeit nach `.qa-output/browser/zeiten-*.json` und hängt eine Zeile an `zeiten-verlauf.jsonl` an: Damit belegt Claude, für welchen Stand ein Lauf grün war.
**Seitenwechsel im Test** (seit 24.11.2026): `reload`, `goto` und `close` warten von selbst, bis die Seite nichts mehr lädt (`scripts/seitenwechsel.mjs`; die Wartezeit steht im Log unter „Wartehilfe vor Seitenwechseln“). Vor einem Wechsel innerhalb der App (Klick auf einen Bereich, `goBack`, Hash-Wechsel) wartet ein Test selbst mit `ladeanfragen` (`tests/browser/harness.mjs`). Einen echten Mausklick auf etwas, das nachgeladene Teile noch verschieben können (vor allem den Fuß der Startseite), macht ein Test mit `klickNachRuhe`: Playwright prüft das Ziel nur beim Drücken, rutscht es bis zum Loslassen weg, verpufft der Klick still. Ob der Fokus nach dem Schließen eines Dialogs zurückkommt, prüft ein Test mit `fokusZurueck` (`tests/browser/harness.mjs`), nicht sofort mit `document.activeElement`: Radix gibt den Fokus erst einen Takt nach dem Schließen zurück (später Fund in PR #119). Wer danach rollt, Lagen misst oder weiter unten klickt, schließt Hilfe, Pass oder „Für Eltern“ mit `dialogSchliessen`: Diese Dialoge rollen ihren Knopf beim Zurückgeben ins Bild (später Fund in PR #131).
**Playwright** (das Browser-Testwerkzeug) ist immer auf der neuesten Version, die mindestens 7 Tage alt ist (Wunsch des Nutzers, 21.11.2026). `/weiter` prüft das bei jedem Einstieg; ein Update ist ein eigener kleiner Commit mit `pnpm run check`.
Die passenden Browser holt `pnpm exec playwright install --with-deps chromium firefox webkit`: im Start-Skript der Cloud-Umgebung „wunderkompass“, direkt nach einem Playwright-Update oder wenn sie im Container fehlen, sonst nicht. Dann laufen Chromium, Firefox und WebKit auch im Container. Die CI prüft zusätzlich alle drei (Job „Vollprüfung“, bei PRs nach `main` oder von Hand; je Browser in Gruppen aus `tests/browser/shards.mjs`, alle gleichzeitig, Zeiten als Artefakt).

CI (`.github/workflows/quality.yml`): Job **„Required quality checks“** (Name nicht ändern, die Branch-Regel verlangt ihn) läuft bei jedem PR. Dazu läuft bei jedem PR die **„Engine-Schnellprüfung“**: der CI-Satz in Firefox und WebKit (kein Pflicht-Check, aber ein roter Lauf wird vor dem Merge geklärt; der Beleg-Wächter hält den Merge an, solange ein Lauf rot ist oder noch läuft).

## Arbeitsablauf

Jede Phase und jeder größere Schritt:

1. **Entwurf** in `docs/entwurf/`, Freigabe durch den Nutzer.
2. **Plan** in kleinen Schritten.
3. **Bauen** auf dem Branch `claude/...`.
4. **Prüfen:** `pnpm run check` grün, dazu passende Helfer. Ändert sich etwas, das Tests voraussetzen (welche Frage eine Karte zeigt, wo ein Text steht, welche Verbindung es gibt), zuerst alle betroffenen Tests suchen, nach dem Wortlaut und nach dem Auslöser (Speicherschlüssel wie `gameSessions['topic:`, Funktionen wie `antwortReihe`), und in einem Durchgang anpassen, dann die betroffenen großen Suiten gleich laufen lassen, nicht erst am Phasenende (Wunsch des Nutzers, 23.11.2026; Auslöser seit 24.11.2026). Wer Kartentexte oder den Kartenaufbau ändert (`app/world-catalog.json`, `app/kern/karte/`, `app/kern/kern.css`), erzeugt bei Textänderungen gleich die Exporte neu (`pnpm run export:data`, mit committen), lässt danach erst `pnpm run check` und dann `node tests/browser/run.mjs --suite full core offline-cold-full` laufen (rund 18 Minuten, beides im Hintergrund mit `timeout: 7200000`): `core` prüft das Wissensbuch und die verbundenen Entdeckungen, `offline-cold-full` die Karten und Reisen offline; das sieht sonst nur die Vollprüfung (Technik-Prüfung Teil A; `offline-cold-full` dazu seit 24.11.2026). Wortbrüche und Überlauf auf allen Karten und allen Reiseseiten (Kapitel mit allen drei Stufen, Abschlussseiten) prüft die Prüfkette selbst (`umbruch-karten`, `umbruch-reisen`, seit 01.12.2026 im CI-Satz), lokal nur in Chromium; nach Änderungen an CSS oder Texten darum zusätzlich `node tests/browser/run.mjs --suite ci --browser firefox umbruch umbruch-karten umbruch-reisen` (gut 3 Minuten; Firefox trennt am meisten, Schlussprüfung Schriften). Nach jeder Änderung an `app/**/*.css` oder an Schriften heißt nur die ganze Prüfkette „grün“, eine Auswahl von Suiten dient nur zum Ausprobieren ([Fehlerliste](docs/fehler-nicht-wiederholen.md), 01.12.2026). Wer eine Suite mit `set: 'full'` neu schreibt oder ändert, lässt genau diese Suite vor dem Commit einmal laufen (`node tests/browser/run.mjs --suite full <name>`); ein nie gelaufener Testblock gilt nicht als geprüft (Nutzer, 25.11.2026; [Technik-Prüfung](docs/entwurf/2026-11-24-teil-b-pr2-technik-spaeter-fund.md)). **Engine-Sonderverhalten:** Wer Code oder eine Suite ändert, deren Kommentar ein Sonderverhalten von Firefox oder WebKit nennt, lässt genau diese Suite vor dem Commit einzeln in dieser Engine laufen (`node tests/browser/run.mjs --suite ci --browser firefox <name>`, meist unter 30 s; Nutzer, 25.11.2026; [Technik-Prüfung](docs/entwurf/2026-11-25-spaeter-fund-fokusrahmen.md), S1).
5. **Zeigen:** Screenshots (aus `pnpm run test:smoke` oder einer lokalen Vorschau), in einfachen Worten. Bei sichtbaren Änderungen dazu den geprüften Stand einmal auf die Vorschau bringen und den Link schicken (`/vorschau`). Arbeits-Branches selbst haben keine Vercel-Vorschau.
6. **Freigabe:** Vorher die Schlussprüfung mit Fable (Abschnitt Helfer). Dann PR nach `test-live`, PR-Link, Screenshots und bei sichtbaren Änderungen den Vorschau-Link schicken. Merge nach grüner CI mit dem stehenden „ok“ (Ausnahmen unter „Git“). Danach `/nach-merge` (Test-Seite prüfen, Link schicken, nachführen).
7. **Nachführen:** `STATUS.md`, `BACKLOG.md`, `CHANGELOG.md`. Sichtbare Änderungen bekommen einen kurzen, kindgerechten Eintrag in „Was ist neu?“ auf der Seite (Wunsch des Nutzers, 21.11.2026; ab Phase 1). Der CHANGELOG-Eintrag eines PR endet mit einer Zeile **Messwerte** (Wunsch des Nutzers, 24.11.2026): *Funde vor dem PR* (Fehler, die Helfer oder Prüfungen vor dem PR fanden, ohne reine Stilvorschläge; davon eigens gezählt, was nur der `schluss-pruefer` fand), *späte Funde* (erst in der CI auf GitHub, der Vollprüfung, `test:full` oder nach dem Merge) und *Dauer* (Stunden vom Beginn der Arbeit bis zum Merge). So lässt sich mit Zahlen sagen, ob wir schneller werden und weniger spät finden.
8. **Phasenende:** `test:full` in Chromium, Firefox und WebKit, weil alle die Test-Seite benutzen. Lokal geht das mit `pnpm run test:full -- --browser all`. In der CI startet Claude den Job „Vollprüfung“ von Hand auf dem Branch (`workflow_dispatch`, Aufruf unter „GitHub nur über `gh api`“), denn ohne PR nach `main` läuft er nicht von selbst. Den PR `test-live` → `main` gibt es nur, wenn `main` wieder genutzt wird (nach Frage und OK).

Kleine Korrekturen brauchen keinen Entwurf, laufen aber durch Prüfen, Zeigen und Freigabe.

**Alle Wege prüfen** (Wunsch des Nutzers, 24.11.2026): Bevor Claude eine Änderung am Verhalten empfiehlt, sucht es alle Wege, die dorthin führen (Wissensbuch, Lernrouten, Zurück, Neuladen, Stufenwechsel, alte Links), und sagt in der Empfehlung, was auf jedem Weg passiert.

**Tests.** Ein Test bleibt, wenn er schützt: (a) Pass und Speicher, (b) IDs, Hash-Links und alte Links, (c) Inhaltsintegrität, die Kinder merken (IDs, Verweise, Bilder, Bildnachweise), (d) genutzte App-Logik. Tests auf Nachweise, Berichte, alte Bytes oder wörtliche Alttexte gibt es nicht mehr. Keine Prüfung abschwächen, überspringen oder blind wiederholen.

**Im Chat immer Deutsch**, auch kurze Zwischenmeldungen und Beschreibungen von Befehlen (Wunsch des Nutzers, 21.11.2026). **Uhrzeiten im Chat immer in deutscher Zeit** (Nutzer, 25.11.2026: „du gibst immer die falschen Uhrzeiten an“): Der Container läuft auf UTC, eine Stunde hinter der deutschen Winterzeit, zwei hinter der Sommerzeit. Vor jeder Uhrzeit `TZ=Europe/Berlin date` nehmen. In Dateien darf UTC stehen, dann mit „UTC“ dahinter.

**Berichte an den Nutzer** immer in dieser Form, kurz und ohne Fachjargon:

- Was ist fertig?
- Was kannst du dir ansehen (Link, Bild)?
- Was musst du entscheiden?
- Was kommt als Nächstes?

**Neuer Chat:** Am Ende jedes Teilschritts (nach dem Merge) und sobald ein Chat einmal automatisch zusammengefasst wurde, sagt Claude ausdrücklich, ob jetzt ein neuer Chat sinnvoll ist, und nennt die Startnachricht aus `STATUS.md`. Nie mitten in laufenden Prüfungen wechseln: Sie laufen im Container dieses Chats (Wunsch des Nutzers, 21.11.2026). **Zusammengefasst wird erst spät** (Nutzer, 01.12.2026: „kannst du immer einstellen das /autocompact 300000 ist?“): Das Fenster steht als `"autoCompactWindow": 300000` in `.claude/settings.json`; zusammengefasst wird kurz davor (im Cloud-Container bei rund 276000, weil dort 92 % vorgegeben sind). Es gilt in jedem Chat, der nach dem Merge ab `test-live` startet, für jedes Modell und auch für die Helfer; hat ein Modell ein kleineres Fenster, gilt dessen Grenze. `/autocompact` muss niemand mehr eingeben, und eine Eingabe im Chat wirkt nicht mehr, weil die Projektdatei vorgeht. Ändern nur in der Datei (`tests/haken.test.mjs` prüft sie).

**Übergabe beim Chatwechsel** (Wunsch des Nutzers, 23.11.2026): Nichts geht verloren, und der neue Chat muss nichts neu ausdenken. Wünsche, Regeln und Ideen des Nutzers aus dem Chat kommen gleich ins Repository (Regeln in diese Datei, Ideen ins `BACKLOG.md` unter „Ideen-Sammlung“), nicht erst beim Wechsel. Vor der Ansage „Jetzt neuen Chat starten“: alles committet und gepusht (gemergt oder in einem offenen PR, keine nur lokalen Zweige); Entscheidungen und aufgeschobene Kleinigkeiten aus dem Arbeitsprotokoll (`.superpowers/`, nicht in Git) als Entscheidungsliste in `docs/entwurf/`; Helferberichte, Messwerte und Pläne, die der nächste Chat braucht, als Datei im Repository; `STATUS.md` nennt Stand, offene Fragen und den nächsten Schritt mit Fundstellen. Chatverlauf, Scratchpad, Nebenordner und Hintergrundprozesse gehen beim Wechsel verloren.

**Laufend sichern** (Wunsch des Nutzers, 23.11.2026): Das Nutzungslimit des Nutzers kann jederzeit erreicht sein; Claude sieht es nicht. Darum nach jedem Teilschritt einer Aufgabe committen und pushen (Zwischenstände ehrlich als solche benannt), Helferberichte sofort als Datei in `docs/entwurf/` sichern und `STATUS.md` bei jedem Meilenstein nachführen. So kann im selben oder in einem neuen Chat ohne Verlust weitergearbeitet werden. Nennt der Nutzer einen Stand (z. B. „90 %“), sofort `/sichern` und kurz sagen, was als Nächstes käme.

**Commits:** `git -c user.name=Claude -c user.email=noreply@anthropic.com commit …`, deutsche Betreffzeile. Vor jedem Push `git diff --check` und Autor/Committer prüfen. Commit und Push in getrennten Aufrufen: Der Push-Wächter prüft vor dem Aufruf, was schon committet ist, und hält einen Push im selben Aufruf wie einen Commit an.

## Helfer (`.claude/agents/`)

Helfer melden nur Befunde oder liefern Entwürfe und ändern nichts. Claude entscheidet und setzt um. Wer einen Entwurf schreibt, prüft ihn nicht selbst.

**Neue Helfer** (Wunsch des Nutzers, 23.11.2026): Brauchen wir einen Helfer, um schneller, ordentlicher oder effizienter voranzukommen, schlägt Claude ihn mit Grund vor (und sagt auch, wovon er abrät); entschieden wird gemeinsam mit dem Nutzer.

**Helfer lernen mit** (Nutzer, 25.11.2026: „dass sie auch intelligent und schlau werden und sich immer wieder verbessern … sonst entstehen ja diese Fehler“). Jeder Helfer liest vor der Arbeit `docs/fehler-nicht-wiederholen.md` und schlägt am Ende seines Berichts unter „Für meine Anleitung“ Verbesserungen für seine eigene Anleitung vor. Claude übernimmt passende Vorschläge und jede Lehre aus einem Helfer-Fund oder einem Fehler im Auftrag gleich in die Datei des Helfers (`.claude/agents/`), im selben PR. Am Phasenende prüft der `technik-pruefer`, ob die Anleitungen zum Stand der Seite passen.

**Vorausdenken** (Nutzer, 25.11.2026: „wir haben ja einen Technikprüfer, aber dennoch kommt er nicht auf die ganzen Ideen oder Verbesserungen, die ich hier im Chat schreibe … weil ich ja selber vielleicht nicht auf die Idee komme“). Nach jedem Merge mit App-, Inhalts-, Test- oder Werkzeugänderung (höchstens einmal am Tag; Schlussprüfung, 30.11.2026) läuft der `technik-pruefer` im Hintergrund mit dem Auftrag „Vorausdenken“ (Punkt 9 seiner Anleitung), während Claude den nächsten Schritt angeht. Claude prüft seine Vorschläge kritisch, setzt Kleines gleich um und legt Größeres dem Nutzer mit Empfehlung vor. Ziel: Der Nutzer muss Verbesserungen der Arbeitsweise nicht mehr selbst anstoßen. **Das gilt für alle Helfer** (Nutzer, 25.11.2026: „allgemein auch bei den ganzen anderen Helfern“): Jeder meldet in seinem Bericht unter „Ideen“ höchstens zwei Verbesserungen aus seinem Fach, die über den Auftrag hinausgehen (Abschnitt „Aus Fehlern lernen und vorausdenken“ in seiner Anleitung). Claude prüft sie, setzt Kleines gleich um und trägt den Rest ins BACKLOG (Ideen-Sammlung) oder legt ihn dem Nutzer mit Empfehlung vor.

**Helfer parallel nutzen** (Wunsch des Nutzers, 24.11.2026): gut, schnell und effizient arbeiten, weil neue Inhalte und ein neues Design kommen. Unabhängige Arbeiten gehen gleichzeitig an Hintergrund-Helfer (z. B. Bildsuche, Prüfungen, Entwürfe), Wartezeiten (Prüfkette, große Suiten, CI) werden damit gefüllt. Ein Helfer kann mehrmals gleichzeitig laufen: Große Aufgaben werden in Pakete geteilt (z. B. 8 Karten je Auftrag), statt Helfer doppelt anzulegen. Grenzen: Prüfung und Einbau (jede Fassung lesen drei Prüfer, Claude baut ein), das Nutzungslimit, Bremsen fremder Dienste (Wikimedia) und ein einheitlicher Ton. Vor jedem Auftrag in `docs/entwurf/` nachsehen, ob es schon einen Bericht gibt (z. B. Bildkandidaten), und darauf aufbauen. Ergebnisse sofort als Datei sichern.

**Helfer überall am Start** (Wunsch des Nutzers, 24.11.2026): Bei jedem Schritt, auch kleinen, fragt Claude: Welcher Helfer hilft hier? Wo es einen passenden gibt, arbeitet er mit: Ideen (`ideen-scout`), alle Kindertexte (`karten-autor`), Bilder (`bild-recherche`), Prüfungen (`fakten-pruefer`, `kinder-redaktion`, `stufen-pruefer`, `code-pruefer`, `design-pruefer`, `spieltester`), Arbeitssystem (`technik-pruefer`). Deckt kein Helfer eine Arbeit ab, schlägt Claude vor, einen zu erweitern oder neu anzulegen (Regel „Neue Helfer“). Claude sagt im Bericht, welche Helfer mitgearbeitet haben.

**Helfer starten mit jedem Chat** (Wunsch des Nutzers, 24.11.2026: „wenn wir einen neuen Chat starten, … alle Prüfer aktiviert … und fangen an zu arbeiten“): Gleich nach `/weiter` gehen alle Helfer mit einer offenen Aufgabe gleichzeitig an die Arbeit, im Hintergrund, während Claude den nächsten Schritt angeht. Die Aufgaben stehen in `STATUS.md` unter „Helfer beim Einstieg“ (dort bei jedem Meilenstein nachführen), sonst im BACKLOG und in offenen Prüfpunkten. Ein Helfer ohne echte Aufgabe bekommt keine Scheinarbeit (Nutzungslimit). Im ersten Bericht sagt Claude, welcher Helfer woran arbeitet und welcher gerade nichts zu tun hat.

**Helfer müssen laufen** (Wunsch des Nutzers, 23.11.2026). Ein Chat liest Helfer und Kurzbefehle aus seinem Hauptordner; ein neuer Helfer erscheint erst, wenn er dort liegt (manchmal mit Verzögerung, sicher im nächsten Chat). Darum im Hauptordner arbeiten; ein Nebenordner nur kurz, danach den Hauptordner nachziehen. Fehlt ein Helfer aus `.claude/agents/` in der Helferliste des Chats (z. B. neu angelegt): trotzdem einsetzen, von Hand als `general-purpose` mit Modell und Stufe aus seiner Datei und seiner Anleitung als Auftrag, und es dem Nutzer sagen. Nie still weglassen. Nach jedem spät gefundenen Fehler (erst in der CI-Vollprüfung oder in `test:full`) läuft der `technik-pruefer`, bevor die Korrektur gemeldet wird.

**Schlussprüfung mit Fable** (Wunsch des Nutzers, 25.11.2026: Fable soll genutzt werden, wenn es verfügbar ist; nach dem Pilot fest, Nutzer, 30.11.2026). Opus baut, Fable prüft zuletzt. Jeder PR, der App, Inhalte, Tests oder Werkzeuge ändert, geht vor dem PR-Link einmal an den `schluss-pruefer`; ist der PR schon offen, vor dem Einschalten von Auto-Merge. Er bekommt den fertigen Diff, den PR-Text und die Liste der gelaufenen Prüfungen und läuft parallel zu den großen Suiten, damit er nichts aufhält. Reine Unterlagen-PRs brauchen ihn nicht. Was er als blockierend meldet, wird vor dem Merge behoben, danach prüft er nur die Korrektur nach. Am Phasenende prüft er den ganzen Branch mit Stufe `xhigh`.
- Ist Fable nicht verfügbar (Start schlägt fehl, Kontingent erschöpft): Ersatz `opus` / `high`, Eintrag mit Enddatum unter „Vorübergehende Modell-Ausnahmen“ in `STATUS.md`, dem Nutzer sagen. Still weglassen gilt nicht.
- Der Pilot lief über drei PRs (#120, #121, #123). Er bleibt fest (Nutzer, 30.11.2026: „hast mein ok“), weil er in jedem PR Fehler fand, die sonst keiner fand. Claude zählt weiter mit den Messwerten, was nur er fand; liefert er über mehrere PRs nichts Eigenes, schlägt Claude vor, ihn seltener oder anders einzusetzen.

| Helfer | Aufgabe | Modell / Stufe |
|---|---|---|
| `kinder-redaktion` | Texte für 5- bis 10-Jährige: Satzlänge, Fachwörter, Ton, Länge, Doppeltes, Mini-Fragen | opus / high |
| `fakten-pruefer` | Aussagen gegen Quellen, Zahlen, Einheiten, Aktualität | opus / high |
| `stufen-pruefer` | Schwierigkeit je Stufe (Entdecker, Profi, Experte): machbar für Kleine, fordernd für 10- bis 12-Jährige, keine Ratemuster (seit 23.11.2026) | opus / high |
| `karten-autor` | Schreibt Entwürfe für alle Kindertexte: Karteninhalte (Häppchen, „Stimmt das?“, Fragen je Stufe, Tipps, „warum nicht“, Verbindungssätze) und seit 24.11.2026 auch Spiele, Rätsel, Labore, Lernreisen, Missionen und „Was ist neu?“ (ein Schreib-Helfer für alles, damit der Ton einheitlich bleibt; mehr Tempo durch Pakete) mit Quelle je Aussage; prüft nicht selbst, danach prüfen `fakten-pruefer`, `kinder-redaktion`, `stufen-pruefer` unabhängig (seit 23.11.2026) | opus / high |
| `design-pruefer` | Screenshots in 320, 390, 768, 1280, 1440 px: Lesbarkeit, Kontrast, Fokus, Tippflächen, Abgeschnittenes, Bildwirkung | opus / high |
| `code-pruefer` | Änderungen auf Fehler, besonders Pass, IDs und Links | opus / high |
| `bild-recherche` | Freie Fotos suchen, Lizenz und Namensnennung prüfen, Nachweis vorbereiten | sonnet / medium |
| `ideen-scout` | Vergleichbare Angebote ansehen, Ideen als Vorschläge liefern | opus / high |
| `technik-pruefer` | Arbeitssystem: späte Prüfungen, CI-Dauer, Unterlagen gegen Wirklichkeit, Pakete, Modellnamen, Vercel/GitHub; seit 25.11.2026 auch „Vorausdenken“: nach Merges mit App-, Inhalts-, Test- oder Werkzeugänderung Verbesserungen der Arbeitsweise vorschlagen, bevor der Nutzer sie fordern muss | opus / high |
| `schluss-pruefer` | Letzte Prüfung jedes PR mit App-, Inhalts-, Test- oder Werkzeugänderung auf dem fertigen Diff: Pass, IDs, Links, alle Wege, Stimmigkeit über Seiten, welche Suiten die Stelle decken (späte Funde), PR-Text gegen Diff; Fakten nur als Stichprobe (seit 25.11.2026, fest seit 30.11.2026) | fable / high, Phasenende xhigh |
| `spieltester` | Benutzt die Seite im echten Browser in einer Rolle (Alter, Gerät) mit einem klaren Ziel, spielt bis zum Ende, meldet Sackgassen, Verwirrendes, Kaputtes, zu leicht oder zu schwer, mit Bildern. Kein Kindertest; echte Kinder bleiben die wichtigste Rückmeldung. Einsatz bei sichtbaren Änderungen vor dem PR und am Phasenende, nicht bei jeder Kleinigkeit (seit 24.11.2026, Pilot) | sonnet / high |

- **Modelle und Einsätze entscheidet Claude** (Nutzer, 25.11.2026: „wer welches Modell nimmt, musst du entscheiden“), nach dem [Helfer-Einsatzplan](docs/helfer-einsatzplan.md): Modell und Grund je Helfer, wann er anfängt, wann er wieder läuft. Rutscht bei einem Helfer etwas durch, schärft Claude erst seine Anleitung und stuft ihn beim zweiten Mal höher; liefert er über mehrere Einsätze nichts, prüft Claude, ob weniger reicht. Änderungen nennt Claude im nächsten Bericht.
- `fable` (stärkstes Modell) für den `schluss-pruefer` und große Abschlussprüfungen am Phasenende, nicht für Massenarbeit (Nutzungslimit).
- `haiku` für einfache Massenprüfungen, z. B. alle Karten auf kaputte Verweise.
- **Vorübergehende Modell-Ausnahmen** (z. B. Kontingent eines Modells erschöpft) stehen mit Enddatum in `STATUS.md`. Ist das Datum vorbei: wieder das Modell aus dieser Liste nehmen, den Eintrag löschen, dem Nutzer kurz Bescheid sagen. `/weiter` prüft das bei jedem Einstieg.

**Modell-Stand** (für den Vergleich in `/weiter`): 21.11.2026: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5.

## Kurzbefehle (`.claude/skills/`)

Feste Abläufe stehen als Kurzbefehl in `.claude/skills/`, nicht noch einmal ausführlich in dieser Datei (Nutzer, 30.11.2026: „die Kurzbefehle kannst du gerne festhalten“).

- `/weiter` – Wiedereinstieg: Branch prüfen (auf `main` → zu `test-live` wechseln), `CLAUDE.md` und `STATUS.md` lesen, Git-Stand prüfen, Modell-Check, nächsten Schritt nennen.
- `/textrunde` – Kindertexte schreiben und prüfen: `karten-autor` in Paketen, `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer` gleichzeitig, Entscheidungstabelle, nur Geändertes nachprüfen, Einbau und Tests.
- `/pruefen` – vor einer Übergabe: Prüfkette, passende Helfer, ehrlicher Sammelbericht.
- `/vorschau` – sichtbaren Stand auf die Vorschau bringen, warten bis `READY`, Link mit Hinweis schicken.
- `/nach-merge` – nach dem Merge: Test-Seite prüfen, PR-Beobachtung beenden, Messwerte und Unterlagen nachführen, Vorausdenken starten, neuen Chat ansagen.
- `/sichern` – beim Limit, vor einem Chatwechsel und an Meilensteinen: alle Ordner und Branches committen und pushen, Berichte ablegen, `STATUS.md` nachführen.

## Haken (`.claude/hooks/`, eingetragen in `.claude/settings.json`)

Haken laufen von selbst, ohne dass Claude daran denken muss (Nutzer, 30.11.2026). Sie prüfen nur und ändern nichts am Code. Eine Meldung mit Grund geht an Claude, Claude behebt die Ursache. Einen Haken umgehen gilt nicht; bei einem Fehlalarm wird der Haken verbessert.

| Haken | Wann | Was er tut |
|---|---|---|
| `push-waechter.mjs` | vor jedem `git push` | Hält an: Force-Push, Löschen, `--all`/`--mirror`/`--tags`, Gegenstelle nicht `origin`, Ziel nicht ausgeschrieben oder nicht `claude/...`/`vorschau` (also nie `main`, `test-live` oder `HEAD`), Commit und Push im selben Aufruf (das Vorschau-Rezept mit `commit-tree` ist erlaubt); in ungepushten Commits falscher Autor oder Committer, Leerzeichen am Zeilenende, fremde E-Mail-Adressen, Schlüssel, neue Pass-Dateien, geänderte Skripte mit Lint-Befund (auch Warnungen; ohne `node_modules` entfällt nur dieser Schritt). Weitere Muster (z. B. der eigene Name) kann der Nutzer in der Cloud-Umgebung als Variable `WK_PRIVAT` eintragen, getrennt durch `\|`; so stehen sie nie im Repository. Im Zweifel hält er an. |
| `lange-pruefung.mjs` | vor jedem Bash-Befehl | `pnpm run check`, `test:full`, `test:browser`, `--suite full …` und der ganze CI-Satz laufen nur im Hintergrund mit langer Frist: mindestens `timeout: 3600000`, empfohlen `7200000` (sonst Abbruch nach 10 bzw. 30 Minuten). Kurze Läufe (`--suite ci <name>`, `--suite smoke`, Unit-Tests, Build) bleiben frei. |
| `prozess-waechter.mjs` | vor jedem Bash-Befehl, auch bei Helfern | Beenden nur mit fester PID (`kill 1234`, `kill $P`): hält `pkill`, `killall`, `fuser -k`, `kill $(…)` und `… \| xargs kill` an, weil sie über ein Namensmuster auch fremde Prozesse treffen (Spieltest, 30.11.2026: der Server der laufenden Prüfkette). Hintergrundaufgaben beendet Claude mit `TaskStop`. |
| `beleg-waechter.mjs` | vor jedem Bash-Befehl | Hält an: Handstart der Vollprüfung (`…/actions/workflows/<workflow>/dispatches`), solange für den gepushten Stand keine grüne Prüfkette belegt ist (`scripts/beleg.mjs`: Beleg aus `pnpm run check` oder der neueste fertige Pflicht-Check auf GitHub für diese SHA grün, abgebrochene und laufende zählen nicht; danach zählen nur Übertrags-Pfade mit) und solange der Branch lokal weiter ist als gepusht; Merge (`…/pulls/<n>/merge`, nur mit ausgeschriebener `-f sha=`), solange auf GitHub ein Lauf für diese SHA rot ist oder noch läuft; Auto-Merge einschalten (`…/pulls/<n>/ccr/auto_merge`), solange ein Lauf außer dem Pflicht-Check nicht grün ist oder der Pflicht-Check rot ist; beide erst, wenn die Engine-Schnellprüfung begonnen hat. Nach dem Einschalten von Auto-Merge prüft niemand einen späteren Push: danach nicht mehr pushen. Gewertet wird je Check nur der neueste Lauf (ein Handstart legt auf derselben SHA weitere an). Streng: `gh pr merge`, `gh workflow run`, GraphQL-Merge, `curl` oder `wget` an GitHub mit `merge` oder `dispatch` in der Adresse, `$…` in Endpunkt, Methode, SHA oder Branch und jede Schreibweise, die er an einem Merge- oder Handstart-Endpunkt nicht kennt (unbekannter Schalter, `--input`, Platzhalter wie `{owner}`). Soll trotz rotem Lauf gemergt werden, merged der Nutzer selbst auf GitHub. |
| `session-start.sh` | Start, Fortsetzen, nach Zusammenfassung | Node 24 in den Pfad, `pnpm install --frozen-lockfile` nur wenn sich Pakete geändert haben; nach einer Zusammenfassung der Hinweis auf „Neuer Chat“, auf Deutsch im Chat und auf nachgesehene Uhrzeiten. Nur in der Cloud. |
| `zeit-und-limit.mjs` | bei jeder Nachricht des Nutzers | Gibt die deutsche Uhrzeit mit; nennt der Nutzer einen Limit-Stand, der Hinweis auf `/sichern`. |
| `sicherung.mjs` | bevor Claude die Antwort beendet | Meldet Nebenordner mit ungesicherten Dateien und Branches mit Commits, die nur lokal liegen (ergänzt den Stop-Haken der Umgebung, der nur den Arbeitsordner kennt). |

Alle Haken prüft `tests/haken.test.mjs` (läuft in `pnpm test`) mit festen Fällen. Ein Fehlalarm oder eine Lücke kommt dort zuerst als neuer Fall hinein, dann wird der Haken geändert. Die vier Bash-Wächter zerlegen Befehle gemeinsam in `befehl-teile.mjs`.

Neue Haken nur, wenn sie einen Fehler abfangen, der sonst wiederkommt (`docs/fehler-nicht-wiederholen.md`), und schnell sind. Ein Haken, der oft fälschlich anschlägt, wird verbessert oder entfernt.

## Wo was liegt

| Ort | Inhalt |
|---|---|
| `app/` | Die App (React 19, Vite 8, Tailwind 4): Ansichten, Inhalte als JSON/TS, Pass, Service Worker; der neue Kern in `app/kern/` (Karte in `karte/`, Stufe in `stufe.ts`) |
| `app/world-catalog.json` | Alle Wissenskarten; Fotos und Nachweise in `app/world-photos.json` |
| `components/`, `lib/` | Gemeinsame UI-Bausteine und Hilfen |
| `public/` | Bilder, Fotos (WebP in 320/640/960), Karten, statische Dateien |
| `build/` | Vite-Plugins: Build-Kennung, Offline-Liste, Worker |
| `scripts/` | `export-content.mjs` (Exporte und Inhaltsprüfung), Größenbudget, Test-Laufzeit, `antworten-stand.mjs` (datierte Antwortliste, vor jedem Merge, der neue Antworten bringt) |
| `tests/*.test.mjs` | Unit-Tests; `tests/fixtures/` feste Altstände für Kompatibilität (z. B. `stable-ids.json`; `gespeicherte-antworten*.json`: Antworten, die Kinder gespeichert haben können, die Listen wachsen nur) |
| `tests/browser/` | Browser-Runner (`run.mjs`, `suites.mjs`, `harness.mjs`) und Suiten |
| `content/research/` | Quellen und Daten, die die App liest |
| `docs/entwurf/` | Entwürfe und Pläne je Phase |
| `docs/archiv/` | Originalaufträge des Nutzers und die alte AGENTS.md |
| `STATUS.md`, `BACKLOG.md`, `VISION.md`, `CHANGELOG.md` | Stand, Aufgaben, Produktziele, Verlauf |

Der alte Stand mit allen Berichten liegt in Commit `b53f75f` (Historie von `test-live`).

## Vercel

- Team `team_ZoDaUGD4xeLiekVnSQ4oD2aE`, Projekt `prj_ZY036iUMf0CKLgb4h9ywyGBTUHRI` (Git-Anbindung; gebaut werden nur `test-live` und `vorschau`, siehe `vercel.json`).
- Kostenloser Plan: höchstens 100 Deployments in 24 Stunden (gleitendes Fenster, abgebrochene Builds zählen mit; [Bericht](docs/entwurf/2026-11-24-vercel-tageslimit.md)). Ist das Limit erreicht, geht der Merge trotzdem (Vercel ist kein Pflicht-Check). Die Test-Seite zieht dann erst mit dem nächsten Merge nach `test-live` nach.
- **Tageslimit, ohne dass etwas verloren geht** (Wunsch des Nutzers, 24.11.2026). Gebaut werden nur Merges nach `test-live` und Vorschau-Runden, das sind weit unter 100 am Tag. Gezählt oder auf den nächsten Tag verschoben wird nichts. Jeder Build von `test-live` baut den ganzen Stand von `test-live`, ein gesperrter Merge ist darum im nächsten Build mit drin.
  - Nach jedem Merge prüft Claude mit `list_deployments` (Branch `test-live`), ob der Merge-Commit `READY` ist.
  - Wenn nicht: In `STATUS.md` unter „Adressen“ steht dann „Test-Seite noch auf Stand `<sha>`“, und der Nutzer erfährt es im Bericht.
  - `/weiter` prüft bei jedem Einstieg, ob der neueste Commit auf `test-live` gebaut ist. Nachgezogen wird mit dem nächsten Merge. Keine Deployments von Hand: Will der Nutzer den Stand sofort, klickt er selbst in Vercel auf „Redeploy“.
- **Vorschau** (Branch `vorschau`, OK des Nutzers, 24.11.2026): nur bei sichtbaren Änderungen und erst, wenn `pnpm run check` grün ist, einmal je Runde (vor dem PR-Link, nach größeren Korrekturen noch einmal). Unterlagen, Tests und Werkzeuge kommen nicht auf die Vorschau. Ablauf, Befehl und Hinweis an den Nutzer: `/vorschau`. `vorschau` ist nur zum Anzeigen da: nie als Basis nehmen, nie mergen. Ist das Tageslimit erreicht, reichen Screenshots.
- Status über das Vercel-MCP (`list_deployments`), keine Deployments von Hand.
- Feste Adressen: Testseite (`test-live`) https://wunderkompass-git-c76589-interaktive-wissens-und-lernplattform.vercel.app/, Vorschau (`vorschau`) https://wunderkompass-git-f420d3-interaktive-wissens-und-lernplattform.vercel.app/, älterer Stand (`main`, zurzeit nicht genutzt und nicht gebaut) https://wunderkompass.vercel.app/.

## Neue Sitzung

Der Standardbranch auf GitHub ist seit 21.11.2026 `test-live`; neue Sitzungen starten damit auf dem aktuellen Stand. `main` ist ein älterer Stand und wird zurzeit nicht genutzt. Die Startnachricht zum Kopieren steht in `STATUS.md` („Neuer Chat: Startnachricht“); ihre Branch-Zeilen sind nur noch eine Sicherung.
