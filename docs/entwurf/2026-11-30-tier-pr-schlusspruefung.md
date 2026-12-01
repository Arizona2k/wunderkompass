# Tier-PR: Schlussprüfung, 30.11.2026

Helfer: `schluss-pruefer`. Hauptbericht auf `8c5928b`, Nachtrag zum Delta `8c5928b..21e890c` (Prozess-Wächter). Ergebnis beider Teile: nichts blockiert den Merge.

## Entscheidungen (Claude, 30.11.2026)

| Nr. | Fund | Entscheidung |
|---|---|---|
| B1 | journeys-Beleg nennt den falschen Stand; das Protokoll schreibt den HEAD am Ende des Laufs | `journeys` läuft im Schlusslauf auf dem fertigen Stand neu. `tests/browser/run.mjs` merkt sich jetzt den Commit beim Start, meldet `commitAmEnde`, wenn während des Laufs committet wurde, und schreibt die Bauzeit von `dist/` mit (Idee 1). Lehre in `docs/fehler-nicht-wiederholen.md`. |
| B2 | „Vorher“-Zahlen gegen einen Zwischenstand gemessen | Zahlen gegen `test-live` übernommen: Profi 31,4 % (alle 48) → 2,8 % (die 18 gespielten), über alle 48 Profi-Listen heute 22,9 %; Entdecker 35,5 % → 25,2 %. PR-Text, CHANGELOG und Handy-Bericht berichtigt. Lehre in der Fehlerliste und in der Anleitung des `schluss-pruefer`. |
| B3 | Grasfrosch-Karte sagt „Gewässer, Wälder und Gärten“, das Spiel „Teiche, …“ | Karte angeglichen, Exporte neu. Neuer Unit-Test: Die Kartenzeile „Lebensraum“ ist bei allen Tieren wörtlich gleich `animal.habitat` (Idee 2; mit der alten Zeile rot geprüft). |
| B4 | Sätze in PR-Text, CHANGELOG und Code-Kommentar stimmen nicht | Berichtigt: „in keiner gespielten Profi-Liste“, Ausnahme hieß nur „verschiedene“, „Profi-Listen bleiben vorhanden; Runden mit entfernten Fallen bekommen neue Antworten“ (auch in `app/world-game-runde.ts`). Arbeitssystem-Änderungen stehen jetzt im PR-Text. |
| B5 | Kein gültiger Grün-Beleg für `pnpm run check` | Schlusslauf auf dem fertigen, committeten Stand, ohne Änderungen während des Laufs; das neue Protokoll belegt es. Der rote erste Lauf mit Ursache steht im PR-Text. |
| B6 | Zwei alte Commit-Betreffzeilen nennen ein Modell | Frage an den Nutzer (Squash-Merge oder normaler Merge). |
| B7 | `STATUS.md` beschreibt einen überholten Stand | Nachgeführt. |
| K1 | Schutzliste erzwingt „wächst nur“ nicht | Neuer Test mit Mindestzahlen je Spiel und Hinweis „ergänzen, nicht ersetzen“. Rest (ein achtes Spiel fiele nicht auf) ins BACKLOG. |
| K2 | Grenze 21,8 % in R8 zu weit | Auf 5 % gesenkt (heute 0,0 %). |
| K3, N1 bis N4 | Lücken und Fehlalarme im Prozess-Wächter | Alle Fälle zuerst in `tests/haken.test.mjs`, dann der Haken: `kill $P` neben `pgrep`/`pidof`/`lsof -t` angehalten, Programme mit Pfad, `kill 0`/`kill 1`, `kill-port` (auch über `npx`/`pnpm dlx`), `find … -exec`, `killall5`, `skill`; neue Vorsätze in `befehl-teile.mjs` (`setsid`, `busybox`, `stdbuf`, `ionice`, `watch`). Erlaubt: `kill $!`, `kill %+`, `kill %-`, `kill %name`. `K=pkill; $K` und `process.kill` bleiben bewusst offen (exotisch). |
| K4 | Kommentar in `app/world-game-habitats.mjs` ungenau | Berichtigt. |
| N5 | Laufbelege tragen wieder den falschen Stand | Wie B1 und B5. |
| N6 | Unterlagen mit alten Zahlen | Wie B2 und B4. |
| Frage 1 | `wissenskarte` und `spiel-fokus` in Firefox und WebKit | Die Änderung neben dem WebKit-Kommentar kam mit `d7c54ae`; danach waren laut `STATUS.md` alle drei Engines grün, seither keine Änderung an der Datei. Die Engine-Schnellprüfung auf GitHub prüft es vor dem Merge noch einmal. |
| Frage 2 | Wurde `dist/` während des journeys-Laufs neu gebaut? | Nicht mehr sicher zu klären; darum läuft `journeys` neu (B1). |
| Nachtrag, Frage | Greift der Haken auch bei Helfern? | Geprüft: Ein kleiner Probe-Helfer bekam bei `killall` die Meldung des Prozess-Wächters. |
| Anleitung | Punkt 9 (vorher gegen die Basis messen, Startzeit eines Laufs rechnen), Vorgehen (am Ende `git log`/`git status`, Unit-Test mit `--import`), Punkt 10 (Haken mit zwei Listen und den nächstliegenden Umschreibungen proben) | Übernommen in `.claude/agents/schluss-pruefer.md`. |

## Hauptbericht


### 1. Ergebnis

**Bereit mit kleinen Punkten:** Im Code fand ich keinen Weg, auf dem Kinder Antworten, Runden, IDs oder Links verlieren. Vor dem PR-Link müssen aber mehrere Belege und Sätze in PR-Text und CHANGELOG berichtigt werden, und eine Kartenzeile widerspricht dem Spiel.

Während der Prüfung ist der Kopf auf `21e890c` gewandert (Prozess-Wächter, lokal, noch nicht gepusht). Diesen Commit habe ich nur angeprobt, nicht ganz geprüft.

### 2. Befunde

#### Blockiert den Merge
Keine.

#### Vor dem Merge beheben

**B1 – Der journeys-Beleg stimmt nicht mit dem Protokoll überein** (PR-Text Zeile 45).
- `.qa-output/browser/zeiten-verlauf.jsonl`: `journeys` fertig 13:51:16 UTC, Dauer 2740,7 s. Der Lauf begann also gegen 13:05:36 UTC (14:05 Uhr deutscher Zeit).
- `7c52ad6` entstand erst 13:22:34 UTC, `8aea52d` (Futter-Fallen Entwurf 2) 13:20:21 UTC. Der Build kann darum nicht „Stand `7c52ad6`“ gewesen sein. Nach den Zeiten war es der Arbeitsstand von `c2e2781` (Paket C, 13:05:41 UTC).
- Das Protokoll nennt als Commit `8c5928b` ohne „+geändert“. Das ist falsch: `gitStand()` in `tests/browser/run.mjs:166` liest den HEAD am Ende des Laufs, nicht den gebauten Stand.
- Die Begründung trägt in der Sache trotzdem. `journeys` berührt die Tiere nur über `equivalentAnimalHabitatsPage` (Lebensraum-Filter; Biene, Kreuzspinne, Schnabeltier, Orca) und die Elefantenkarte. `app/world-index.json` und `tests/browser/` sind seit `c2e2781` unverändert, das Futterspiel spielt `journeys` nicht.
- Vorschlag: Im PR-Text „grün auf dem Build von Paket C (`c2e2781`); danach änderten sich nur Futter-Fallen, Futtertexte, Aliasse, Tipp und das Datum in ‚Was ist neu?‘“. Nicht auf die Protokollzeile als Beleg für `8c5928b` verweisen.

**B2 – Die „vorher“-Zahlen sind gegen einen Zwischenstand gemessen, nicht gegen `test-live`** (PR-Text Zeile 5; `CHANGELOG.md`, Zeile „Fallen neu“).
- `messen-mit-r7.cjs` auf `origin/test-live` ergibt: Profi 31,4 %, Entdecker 35,5 %.
- 30,9 % und 35,1 % kommen vom Branch-Stand vor Entwurf 2 (`c2e2781~1`), nachgemessen.
- 2,8 % und 25,2 % stimmen, ebenso 30 und 18 Tiere.
- Zur Ehrlichkeit: 2,8 % gilt für die 18 gespielten Tiere, 31,4 % für 48. Über alle 48 Profi-Listen wären es heute 22,9 %. Ein Teil des Gewinns kommt also vom Ausschluss.
- Vorschlag: „vorher 31,4 % (alle 48 Tiere), jetzt 2,8 % (die 18 Tiere, die Profi noch spielt)“ und „Entdecker 35,5 % → 25,2 %“.

**B3 – Die Grasfrosch-Karte widerspricht Spiel und Filter.**
- `app/world-catalog.json:13534` zeigt „Lebensraum: Gewässer, Wälder und Gärten.“
- Das Spiel, der Filter der Tierwelt und `world-index.json` sagen „Teiche, Wälder und Gärten“.
- Konkreter Fall: Ein Kind liest die Karte und findet im Spiel genau diese Worte nicht mehr; sie sind zugleich die ausgemusterte Altantwort.
- Bei allen anderen Tieren mit Lebensraum-Zeile ist die Zeile wörtlich gleich der Spielantwort (nachgerechnet). Der PR-Text behauptet die Gleichheit nur für „Nahrung“.
- Vorschlag: Zeile angleichen und `pnpm run export:data`, am besten bevor `core` und `offline-cold-full` starten. Sonst mit Grund ins BACKLOG („Kartenpaket nach der Nachprüfung“); dort steht es noch nicht.

**B4 – Einzelne Sätze in PR-Text und CHANGELOG stimmen nicht.**
- PR-Text Zeile 15, „in keiner Profi-Liste eine Falle“: „Fleisch“ steht in den Profi-Listen von Gorilla, Koala, Honigbiene und Okapi. Alle vier sind auf Profi ausgeschlossen. Richtig wäre „in keiner gespielten Profi-Liste“. Beim Gorilla ist „Fleisch“ nach eurer eigenen Regel halb richtig; sichtbar wird es nur in alten gespeicherten Profi-Runden.
- `CHANGELOG.md` Zeile 16, „Ratemuster-Test ohne ‚verschiedene‘ und ‚wirbellose‘“: Die Ausnahme hieß auf `test-live` `['pflanzen', 'verschiedene']`. „wirbellose“ war nie darin (`git log -S`).
- `CHANGELOG.md` und `app/world-game-runde.ts:81–82`, „Profi-Listen bleiben stehen“: 18 der 30 Listen sind gegenüber `test-live` geändert. Die Runden laufen trotzdem weiter (siehe Abschnitt 4). Besser: „bleiben vorhanden; Runden mit entfernten Fallen bekommen neue Antworten“.
- Im PR-Text fehlen die Änderungen am Arbeitssystem: Haken `zeit-und-limit.mjs`, neuer Haken `prozess-waechter.mjs` mit Eintrag in `.claude/settings.json`, `eslint.config.mjs`, Helfer-Anleitungen.

**B5 – Für `pnpm run check` gibt es noch keinen gültigen Grün-Beleg.**
- Das Protokoll hat für `8c5928b` einen roten CI-Satz (13:55:09 UTC): `retained-answer-wording` und `habitat-answer-semantics` rot, 12 Suiten nach 0,1 s abgebrochen. Ursache laut `21e890c`: ein `pkill` des Spieltesters traf den Server.
- Der zweite Lauf (14:03:13 UTC) ist mit 23 Suiten grün, trägt aber `8c5928b…+geändert`. Nach `docs/fehler-nicht-wiederholen.md` zählt das nicht als Beleg.
- Seit `8c5928b` sind `app/`, `tests/browser/`, `exports/`, `public/`, `content/`, `scripts/` und `package.json` unverändert (Diff leer). In der Sache gilt der Chromium-Lauf also auch für `21e890c`.
- Vorschlag: Im PR-Text genau so schreiben und den roten ersten Lauf mit Ursache nennen. `pnpm test`, `lint` und `typecheck` auf dem endgültigen Kopf neu laufen lassen, weil `tests/haken.test.mjs` sich geändert hat. Den Beleg für den Kopf liefert dann die CI auf GitHub.

**B6 – Zwei Commit-Betreffzeilen nennen ein Modell.**
- `420648c` „… Schlussprüfung PR #120 gesichert …“ und `39cef38` „Neuer Helfer schluss-pruefer: … prüft …“ (beide mit Modellnamen).
- Beide sind vom 25.11., liegen nur auf diesem Branch und kämen mit dem Merge in die Historie von `test-live`. Dort gibt es bisher keine solche Zeile.
- Ändern geht nur über einen neuen Branch, weil Force-Push verboten ist. Bitte bewusst entscheiden: hinnehmen und festhalten, oder den Diff auf einem frischen `claude/...`-Branch neu committen.

**B7 – `STATUS.md` beschreibt einen überholten Stand.**
- `STATUS.md` (Abschnitt „Nächster Schritt“) sagt noch: „die Liste selbst ist noch leer“, der Test sei „absichtlich rot“, Einbau stehe bevor.
- Endet der Chat zwischen Merge und `/nach-merge`, liest der nächste Chat das. Kurz nachführen (Regel „Laufend sichern“).

#### BACKLOG oder klein

**K1 – Die Schutzliste erzwingt „wächst nur“ nicht.**
- Geprüft: `tests/fixtures/welt-spiel-antworten.json` ist gegenüber `test-live` vollständig. Alle 7 Spiele, 48/48/48/5/36/24/24 Einträge, jede dort richtige Antwort steht drin, dazu die 7 neuen und die älteren Aliasse Arktis und Antarktis.
- Der Test `tests/welt-spiel-antworten.test.mjs` erzwingt beides, was er sagt: alte Antwort bleibt richtig, neue muss in die Liste.
- Lücke: Wer eine Antwort ändert und in der Liste die alte durch die neue ersetzt statt ergänzt, bleibt grün.
- Vorschlag: feste Mindestzahlen je Spiel (heute 48, 52, 55, 36, 5, 24, 24), wie „die feste Liste ist vollständig“ in `tests/gespeicherte-antworten.test.mjs`. Oder datierte Listen wie dort. Dazu in der Fehlermeldung „ergänzen, nicht ersetzen“.
- Ein achtes Rundenspiel fiele nicht auf, weil der Test nur über die Spiele der Liste läuft.

**K2 – Die Grenze 21,8 % im Test R8 ist zu weit.**
- `tests/tier-fallen-muster.test.mjs`: 21,8 % ist der Zwischenstand, `test-live` hatte 18,1 %, heute sind es 0,0 %.
- Als Schutz gegen Rückfall wäre eine Grenze nahe dem heutigen Wert sinnvoll, etwa 5 %.

**K3 – Prozess-Wächter in `21e890c`, angeprobt mit 14 Fällen.**
- Durch gehen: `kill 0` und `kill -9 0` (ganze Prozessgruppe), `kill 1`, `npx kill-port 4173`, `find … -exec pkill node \;`.
- Richtig angehalten: `kill -- -1`, `timeout 5 pkill`, `sudo pkill`, `env … killall`, `command pkill`, `nohup pkill`, `… | xargs kill`.
- Vorschlag: PID 0 und 1 anhalten, als Fälle in `tests/haken.test.mjs`.

**K4 – Kommentar in `app/world-game-habitats.mjs:15` stimmt nicht ganz.**
- „Die alten Texte stehen in keiner Fallenliste mehr“: „Kleine wirbellose Tiere“ ist die Antwort des Feuersalamanders und eine Profi-Falle beim Jaguar.
- Unschädlich, weil der Alias nur beim Igel gilt und der Test „keine Tier-Falle wird als richtige Antwort gewertet“ das schützt.

### 3. Fragen

- **`wissenskarte` und `spiel-fokus` in Firefox und WebKit:** Die Änderung in `app/kern/karte/wissenskarte.tsx` liegt direkt neben dem WebKit-Kommentar (Zeile 249). `STATUS.md` sagt, beide Suiten seien nach `d7c54ae` in drei Engines grün gewesen. Im Protokoll steht davon nichts mehr (nur drei Zeilen von heute). Klären: Die Engine-Schnellprüfung auf GitHub abwarten, oder vorher `node tests/browser/run.mjs --suite ci --browser webkit wissenskarte spiel-fokus` und dasselbe mit `firefox`.
- **Wurde `dist/` während des journeys-Laufs neu gebaut?** Der Server liest die Dateien von der Platte. Dann hätte der Lauf mittendrin den Stand gewechselt. Aus den Dateien nicht mehr zu klären; du weißt, wann du gebaut hast.

### 4. Geprüft und in Ordnung

- **Gespeicherte Runden von `test-live`, durchgespielt:** Ich habe alle 1509 möglichen gespeicherten Antwortsätze von `test-live` (beide Tierspiele, beide Stufen) gegen den neuen Code laufen lassen.
  - 0 kaputt. 733 bleiben gültig, 776 werden mit der richtigen Zahl von Antworten neu gezogen.
  - Keine früher richtige Antwort zählt jetzt als falsch, keine frühere Falle zählt jetzt als richtig.
  - Keine gezeigte Falle wird als richtig gewertet.
  - Jede Rückmeldung nennt ein Tier.
  - Eine alte falsche Wahl, die es nicht mehr gibt, bekommt den Hinweis „gehört nicht mehr …“ und kann neu gewählt werden.
- **„Profi vorerst nicht“:** 6000 neue Profi- und Experten-Runden mit zufälligen fälligen Wiederholungen und `vorige`. Immer 8 Tiere, 4 Antworten, nie ein ausgeschlossenes Tier. Kein anderer Weg startet einzelne `world-game:`-Einträge (grep). Ausgeschlossene Tiere erscheinen auf Profi nur in alten gespeicherten Profi-Runden, wie gewollt.
- **Aliasse:** Alle 7 geänderten richtigen Antworten haben einen, je Spiel und Tier. Titel und IDs sind unverändert, `stable-ids.json` und `progress-storage` nicht im Diff, „Karl (Carl) Benz“ bleibt Titel.
- **Filter:** Alte Werte werden abgebildet, das Auswahlfeld zeigt den neuen Wert.
- **Karte gegen Spiel beim Futter:** Die Futterzeilen von Fuchs, Waschbär, Walross und Igel passen zu Spielantwort und Auflösung.
- **Stichprobe Inhalte:** Clownfisch-Schleim („Was ist neu?“ gegen Auflösung), Walross-Haut (als Vermutung formuliert, wie in der Endfassung vermerkt), Schreibweise „Carl“ (kein „Karl Benz“ mehr in gezeigten Texten außer Titel und Alias).
- **Stufen-Vorschlag:** Die Browser-Fälle in `karte-stufen.mjs` und `playground.mjs` passen zum neuen Verhalten.
- **Unit-Tests selbst gelaufen** (Stand mit Prozess-Wächter): `haken`, `welt-spiel-antworten`, `world-game-runde`, `animal-game-save-compatibility`, `world-game-habitat-semantics`, `tier-fallen-muster`, `ratemuster`. 55 von 55 grün.
- **Regeln:** 50 Commits mit Autor und Committer Claude/noreply, `git diff --check` leer, keine neuen Pakete, keine neuen Bilder (nur Unterschrift und Alt-Text bei Benz), keine Pass-Dateien, keine Modellnamen in App und Inhalten.
- **GitHub:** Keine offenen PRs nach `test-live`, `test-live` steht weiter auf `5974f35`. Eine Merge-Probe entfällt.
- **Fehlerliste:** Die neuen Zeilen zu Unit-Satz, Lint, alter Antwort, Limit-Fehlalarm und fremdem Server sind da.

### 5. Nicht geprüft

- Keine Browser-Suite und kein Build gestartet, wie verlangt. Die Ergebnisse von `core`, `offline-cold-full`, `playground`, `animals`, `challenge`, der WebKit-Kurzprüfung und beider Spieltests kenne ich nicht.
- Kein Blick auf 320 px, Fokus und `prefers-reduced-motion` im Browser. Ein `design-pruefer` steht nicht in der Helferliste des PR-Texts; die Änderungen sind allerdings nur Text in vorhandenen Bausteinen.
- Fakten nur als Stichprobe. Quellen im Netz nicht abgerufen.
- Commit `21e890c` nur angeprobt (Haken-Fälle, Unit-Test, Diff gelesen).
- CI auf GitHub: Es gibt noch keinen PR.
- Platzhalter im PR-Text nicht bewertet.

### Ideen

1. **Das Laufprotokoll soll den geprüften Build belegen, nicht den HEAD am Ende.** Anlass ist B1: `journeys` trägt `8c5928b`, begann aber 45 Minuten vor diesem Commit. Vorschlag für `tests/browser/run.mjs`: den Commit beim Start merken, die Build-Kennung aus `dist/` mitschreiben und „+anderer Build“ setzen, wenn beide nicht zusammenpassen. Dann stimmt die Regel „grün nur mit Commit“ auch bei langen Läufen neben weiterer Arbeit.
2. **Unit-Test „Karte gleich Spiel“.** Anlass ist B3. Hat eine Tierkarte die Zeile „Lebensraum“, ist sie gleich `animal.habitat`. Heute weicht genau der Grasfrosch ab, alle anderen sind wörtlich gleich. Der Test kostet wenige Zeilen und fängt den Fehler beim nächsten „genaueren“ Antworttext von selbst.

### Für meine Anleitung

1. **Punkt 9 ergänzen:** „Vorher“-Zahlen selbst gegen die Basis nachmessen (`git archive <basis> app | tar -x` ins Scratchpad, Messskript darauf), nicht aus den Unterlagen übernehmen. Bei jedem Lauf im Protokoll die Startzeit rechnen (`fertig` minus `sekunden`) und mit den Commit-Zeiten vergleichen, denn `commit` ist der HEAD am Ende.
2. **Vorgehen ergänzen:** Am Ende `git log <geprüfter Kopf>..HEAD` und `git status` ansehen, weil der Kopf während der Prüfung wandern kann, und im Bericht sagen, was davon ungeprüft ist. Dazu der Aufruf für einzelne Unit-Tests ohne `pnpm`: `node --import ./scripts/test-runtime.mjs --test tests/<datei>` (ohne `--import` findet Node die `.ts`-Module nicht).
## Nachtrag zum Prozess-Wächter


### 1. Ergebnis

**Bereit mit kleinen Punkten:** Der Haken blockiert nichts, was Kurzbefehle, Helfer-Anleitungen, Skripte oder CI heute benutzen. Er lässt aber genau die Umschreibung durch, zu der ein Helfer nach der Sperre als Nächstes greift.

Der Hauptbericht von vorhin gilt weiter (B1 bis B7). Der Delta-Commit ändert nichts in `app/`, `tests/browser/`, `exports/`, `public/`, `content/`, `scripts/` oder `package.json` (Diff leer, nachgesehen).

### 2. Befunde

#### Blockiert den Merge
Keine.

#### Vor dem Merge beheben

**N1 – Dieselbe Panne geht über eine Variable weiter durch.**
- Wo: `.claude/hooks/prozess-waechter.mjs:25`. Erlaubt ist jedes `$NAME`, egal woher der Wert kommt.
- Durchgelassen, einzeln geprobt:
  - `P=$(pgrep -f server.mjs); kill $P`
  - ``P=`lsof -t -i:4173`; kill -9 $P``
  - `for p in $(pgrep -f server.mjs); do kill $p; done`
  - `pgrep -f server.mjs | while read p; do kill $p; done`
- Folge: Der Haken hält `kill $(pgrep …)` an und rät „mit gemerkter PID“. Die naheliegende Umformung trifft wieder den Server der Prüfkette.
- Vorschlag: `kill $NAME` nur durchlassen, wenn derselbe Befehl `NAME=$!` setzt oder aus einer PID-Datei liest. Variablen überleben ohnehin keinen Bash-Aufruf. Einfacher wäre: anhalten, sobald derselbe Befehl `pgrep`, `pidof` oder `lsof -t` enthält und ein `kill` mit Variable. Fälle zuerst in `tests/haken.test.mjs`.

**N2 – Programm mit Pfad geht durch.**
- `/usr/bin/pkill -f server.mjs` und `/bin/kill $(pgrep node)` gehen durch, weil `programm` wörtlich verglichen wird (Zeile 13 und 15).
- Vorschlag: nur den letzten Pfadteil vergleichen.

#### BACKLOG oder klein

**N3 – Weitere Lücken, nach Wahrscheinlichkeit.**
- `npx kill-port 4173` und `pnpm dlx kill-port 4173` beenden über den Port, und 4173 ist der Standard-Port der Vorschau. Der Vorfilter trifft das Wort, `grund()` nicht.
- `kill 0`, `kill -9 0` (ganze Prozessgruppe) und `kill 1` gehen als „feste PID“ durch.
- `busybox pkill`, `setsid pkill`, `stdbuf -o0 pkill`, `ionice pkill`, `watch pkill` und `find … -exec pkill node \;` gehen durch, weil diese Vorsätze `befehl-teile.mjs` nicht kennt.
- `skill`, `killall5`, `K=pkill; $K node` und `node -e "process.kill(…)"` gehen durch. Das ist exotisch und kaum abfangbar; ich würde es lassen.

**N4 – Drei harmlose Schreibweisen werden angehalten.**
- `kill $!` und `node s.mjs & sleep 2; kill $!`: Das ist die eigene, gerade gestartete PID, also genau das, was die Anleitung will. Das Muster kennt aber nur `$NAME`.
- `kill %+` (und `%-`, `%name`): Das Muster erlaubt nur `%` mit Ziffern.
- `kill $(cat s.pid)` wird angehalten, `P=$(cat s.pid); kill $P` geht durch. Der Testfall `kill "$(cat server.pid)"` zeigt, dass das Absicht ist. Stimmig wird es erst mit N1.

**N5 – Die Laufbelege tragen wieder den falschen Stand** (wie B1 und B5 im Hauptbericht).
- In `.qa-output/browser/zeiten-verlauf.jsonl` steht:
  - CI-Satz Chromium, 14:03:13 UTC: `8c5928b…+geändert`, 23 Suiten grün.
  - WebKit-Kurzprüfung, 14:04:51 UTC: Commit `21e890c`, 2 Suiten grün. Der Commit entstand 14:04:08 UTC, mitten im Lauf; gebaut war `dist/` um 13:56:59 UTC.
- In der Sache prüften beide Läufe den Build von `8c5928b`. Seither hat sich nichts geändert, was in den Build eingeht.
- Der Satz „`pnpm run check` grün auf `8c5928b`“ ist also inhaltlich richtig, aber das Protokoll belegt ihn nicht wörtlich. Bitte im PR-Text so schreiben und den roten ersten Lauf (13:55 UTC, Ursache `pkill`) nennen.

**N6 – Unterlagen.**
- `docs/entwurf/2026-11-30-tier-pr-spieltest-handy.md` (Entscheidungstabelle) übernimmt „vorher 35,1 %“. Gegen `test-live` sind es 35,5 % (B2).
- `CHANGELOG.md` Zeile 16 sagt weiter „ohne ‚verschiedene‘ und ‚wirbellose‘“ (B4, unverändert).

### 3. Fragen

- **Greift der Haken wirklich „auch bei Helfern“?** Das behauptet die Haken-Tabelle in `CLAUDE.md`. Ich konnte es nicht prüfen, ohne selbst einen gesperrten Befehl abzusetzen. Klären: einen Helfer einmal `pkill -f gibt-es-nicht-xyz` ausführen lassen und sehen, ob die Meldung kommt.

### 4. Geprüft und in Ordnung

- **Rund 120 Schreibweisen gegen den Haken geprobt.**
  - Richtig angehalten: `pkill`, `killall`, `fuser -k`, `kill` ohne Ziel, `kill -9 -1`, `kill -- -1`, `kill $$`, `sh -c '…'`, `eval`, `&&`, `||`, Klammern, `if … then`, `xargs kill` in allen Formen, `time`, `exec`, `sudo`, `nohup`, `command`, `timeout`, `env`, Anführungszeichen-Tricks (`"pkill"`, `p""kill`, `\pkill`).
  - Richtig durchgelassen: `kill 4387`, `kill -0 $P`, `kill "$P"`, `kill -s TERM $P`, `kill %1`, `trap 'kill $P' EXIT`, `kill -l`, `pgrep`, `ps`, `lsof`, `grep` und `rg` nach den Wörtern, Commit-Nachrichten, Heredocs, `timeout -s KILL 60 node x.mjs`, `pnpm run check`, der Browser-Runner, `git push`.
- **Nichts Gebrauchtes ist gesperrt.** In `.claude/` (Kurzbefehle, Helfer, Haken), `scripts/`, `tests/browser/`, `.github/` und `package.json` benutzt nichts `pkill`, `killall`, `fuser`, `kill-port` oder `kill $(…)`. Die einzige Fundstelle ist der neue Warnsatz in `.claude/agents/spieltester.md`.
- **Eintrag und Nachführung:** `.claude/settings.json` (dritter Bash-Haken, gleiche Form wie die anderen), Haken-Tabelle in `CLAUDE.md`, Zeile in `docs/fehler-nicht-wiederholen.md`, CHANGELOG (jetzt mit Schutzliste und Lint), Spieltester-Anleitung. Das passt zusammen.
- **Unit-Test:** `tests/haken.test.mjs` lief bei mir grün, auf dem gleichen Inhalt wie `21e890c`.
- **Spieltest-Bericht:** keine Adressen, keine Pass-Daten.
- **GitHub:** Keine offenen PRs nach `test-live`. Eine Merge-Probe entfällt.

### 5. Nicht geprüft

- Ergebnisse von `core`, `offline-cold-full`, `playground`, `animals`, `challenge` und des zweiten Spieltests (Rechner).
- Inhaltliche Funde im Spieltest-Bericht; ich habe nur den Kopf und die Entscheidungstabelle gelesen.
- Ob `21e890c` schon gepusht ist. Bei meinem letzten Blick stand `origin` noch auf `8c5928b`.

### Ideen

Keine neuen. Die erste Idee aus dem Hauptbericht (Laufprotokoll soll den gebauten Stand belegen) wird durch N5 ein zweites Mal bestätigt.

### Für meine Anleitung

1. **Punkt 10 ergänzen:** Bei einem neuen oder geänderten Bash-Haken zwei Listen proben, „soll anhalten“ und „brauchen wir“. Dazu immer die nächstliegende Umschreibung des gesperrten Befehls (hier `P=$(pgrep …); kill $P`), das Programm mit Pfad und ein `grep` über `.claude/`, `scripts/`, `tests/browser/` und `.github/` nach Befehlen, die der Haken sperrt.

## Nachprüfung (Delta `21e890c..a0dd6d7`)

### Entscheidungen (Claude, 30.11.2026)

| Punkt | Entscheidung |
|---|---|
| D1 CHANGELOG, 5-%-Grenze dem falschen Spiel zugeschrieben | Behoben: „ohne Fachwissen lösbar“ beim Profi-Futter. |
| D2 CHANGELOG, zwei Sätze zu breit | Behoben: „Beim Futter …“; der Unit-Test prüft die Zeile „Lebensraum“. PR-Text ebenso. |
| D3 Push-Wächter lässt `/usr/bin/git` durch | Behoben, zentral in `befehl-teile.mjs` (Idee 1): Das erste Wort verliert seinen Pfad, auch bei Vorsätzen. Fälle in `tests/haken.test.mjs`. |
| D4 Prozess-Wächter, Restlücken | Pfade bei Vorsätzen behoben (zentral). Fehlalarme `kill %%`, `kill -9 -- 4387`, `kill -0 $P` behoben; `kill -- -1` bleibt gesperrt. `ps`/`ss`/`lsof -i`-Suche ins BACKLOG. |
| B6 Squash | Vom Nutzer freigegeben; eigene `commit_title` und `commit_message`, alter Branch nie mergen (STATUS). |
| Anleitung 1 und 2 | Übernommen in `.claude/agents/schluss-pruefer.md`, Punkte 9 und 7. |

### Bericht
#### 1. Ergebnis

**Bereit mit kleinen Punkten.** B1 bis B5, B7, K1 bis K4 und N1 bis N6 sind so behoben, wie die Tabelle sagt. Die Korrektur hat nichts kaputt gemacht. Ein neuer Satz im CHANGELOG ist falsch und sollte vor dem PR-Link berichtigt werden.

#### 2. Befunde

##### Blockiert den Merge
Keine.

##### Vor dem Merge beheben

**D1 – Neuer CHANGELOG-Satz beschreibt die falsche Grenze** (`/home/user/wunderkompass/CHANGELOG.md:16`).
- Dort steht: „die Grenze für die ‚einzige längste‘ Antwort im Lebensraum-Spiel liegt jetzt bei 5 % (heute 0,0 %)“.
- Die 5 % in `tests/tier-fallen-muster.test.mjs:80` gelten für „ohne Fachwissen lösbar“ beim Profi-Futter (R8). Nachgerechnet: 0,0 %.
- Im Lebensraum-Spiel ist die richtige Antwort auf Profi in 22,0 % die einzige längste, die Grenze dort bleibt 25 %.
- Vorschlag: „die Grenze für ‚ohne Fachwissen lösbar‘ beim Profi-Futter liegt jetzt bei 5 % (heute 0,0 %)“. Gleich im PR-Text mitprüfen.

##### Klein oder BACKLOG

**D2 – Zwei CHANGELOG-Sätze sind breiter als der Diff** (`CHANGELOG.md:11` und `:12`).
- Zeile 11, „Auf Profi … nur noch in 2,8 %“: Das gilt nur für „Wer frisst was?“. „Fallen neu“ betrifft beide Spiele, und Lebensraum-Profi liegt bei 22,0 %. Ein „beim Futter“ reicht.
- Zeile 12, „ein Unit-Test prüft es für alle Tiere“: Der Test prüft nur die Zeile „Lebensraum“ (28 Zeilen, wörtlich gleich). Bei „Nahrung“ sind 4 von 27 Zeilen nicht wörtlich gleich (Walross, Fuchs, Waschbär, Igel; in der Sache passend) und ohne Test.

**D3 – Der Push-Wächter lässt `git` mit Pfad durch** (`.claude/hooks/push-waechter.mjs:33`, alter Stand, nicht im Delta).
- Geprobt: `/usr/bin/git push origin main` ergibt Exit 0, ebenso mit `--force`.
- Die neue Zeile in `docs/fehler-nicht-wiederholen.md` („Haken sperrt nur die offensichtliche Form“) verlangt genau das „Programm mit Pfad“, umgesetzt ist es nur im Prozess-Wächter.
- Vorschlag: `path.basename(woerter[0])` wie im Prozess-Wächter, dazu ein Fall in `tests/haken.test.mjs`. Das passt noch in diesen PR.

**D4 – Prozess-Wächter: Restlücken nach N1 bis N3** (`.claude/hooks/prozess-waechter.mjs:16–18`, `.claude/hooks/befehl-teile.mjs:52`).
- `P=$(ps aux | grep '[s]erver.mjs' | awk '{print $2}'); kill $P` geht durch, ebenso mit `lsof -i:4173 | awk` und `ss -ltnp`. Das ist die nächste Umschreibung, wenn `pgrep` gesperrt ist.
- `/usr/bin/env pkill node`, `/usr/bin/sudo pkill`, `/usr/bin/timeout 5 pkill` und `/usr/bin/nohup killall` gehen durch, weil Vorsätze wörtlich verglichen werden.
- Exotisch und meiner Meinung nach offen zu lassen: `find … -exec sh -c 'pkill node' \;`, `watch 'pkill node'`, `npx fkill`, `kill -9 $PPID`.
- Vorschlag fürs BACKLOG: `kill $NAME` nur erlauben, wenn derselbe Befehl `NAME=$!` setzt, und Vorsätze über `basename` vergleichen.
- Harmlose Fehlalarme: `kill %%`, `kill -9 -- 4387`, `pgrep …; kill -0 $P`.

#### 3. B6 (Modellnamen in zwei alten Betreffzeilen)

Ich stimme dem Squash-Merge zu, mit zwei Punkten:
- **Nachricht selbst setzen.** Squash ist im Repository erlaubt, die Voreinstellung für den Text ist aber `COMMIT_MESSAGES`. Ohne eigene Angabe landen alle 52 Betreffzeilen im Text des Squash-Commits, auch die zwei mit Modellnamen. Beim Merge-Aufruf darum `commit_title` und `commit_message` mitgeben.
- **Alten Branch nie mergen.** `origin/claude/tier-aufloesung-vorbereitung` enthält dieselben zwei Commits. In `CLAUDE.md` steht als Merge-Befehl `merge_method=merge`; die Ausnahme für diesen PR sollte in STATUS oder im PR-Text stehen.

#### 4. Geprüft und in Ordnung

- **Stand:** Kopf `a0dd6d7` ist gepusht, der Arbeitsordner sauber, kein Commit danach. Autor und Committer stimmen, `git diff --check` ist leer, die Betreffzeile nennt kein Modell. Es gibt keine offenen PRs, `test-live` steht auf `5974f35`.
- **Unit-Tests selbst gelaufen, alle grün:** `haken` 7, `welt-spiel-antworten` 5, `tier-fallen-muster` 6, `world-game-habitat-semantics` 6, `world-game-runde` 27.
- **B3:** Karte und Export sagen „Teiche, Wälder und Gärten.“. Der alte Text steht nur noch als Alias, Filter-Abbildung, Schutzliste und Test. Im Katalog weicht keine der 28 Lebensraum-Zeilen ab.
- **K1:** Die Mindestzahlen stimmen mit der Liste überein (48, 52, 55, 36, 5, 24, 24).
- **K2:** Die Grenze 5 % steht im Test, heute 0,0 %.
- **B4, K4:** Die Kommentare in `app/world-game-runde.ts:81` und `app/world-game-habitats.mjs:15` stimmen jetzt. „wirbellose“ ist aus dem CHANGELOG raus.
- **B2, N6:** Die Zahlen 31,4 / 2,8 / 22,9 und 35,5 / 25,2 stehen im CHANGELOG und im Handy-Bericht. 2,8 und 25,2 habe ich nachgerechnet.
- **B1, B5, N5:** `tests/browser/run.mjs` schreibt `commit` vom Start, `commitAmEnde` und `gebaut`; die letzte Protokollzeile (14:14 UTC) trägt `gebaut` schon. `dist/` wurde 14:22:26 UTC gebaut, nach dem Commit von 14:21:02 UTC. Der laufende Schlusslauf kann also ein gültiger Beleg werden.
- **K3, N1 bis N4:** Rund 50 neue Proben am Prozess-Wächter. Alle Fälle der Tabelle halten an oder gehen durch wie beschrieben. Befehle mit `.claude/skills` im Pfad lösen trotz des weiteren Vorfilters keinen Fehlalarm aus.
- **Neue Vorsätze:** `setsid`, `stdbuf`, `ionice`, `watch` und `busybox` wirken auch im Push-Wächter und im Wächter für lange Prüfungen.
- **`node --check`:** geht durch. `run.mjs --suite full core --check` rutscht zwar am Haken vorbei, der Runner bricht aber mit „Unbekannte Option“ ab; das ist kein Schlupfloch.
- **B7:** `STATUS.md` beschreibt den jetzigen Stand und die nächsten vier Schritte.
- **Unterlagen:** Fehlerliste mit vier neuen Zeilen, BACKLOG mit K1-Rest und den Spieltest-Punkten; die Anleitungen von `schluss-pruefer` und `spieltester` passen zum Code.

#### 5. Nicht geprüft

- Der laufende Schlusslauf (`pnpm run check`, große Suiten) und sein Protokoll: noch nicht fertig. Ich habe nichts gebaut und keine Browser-Suite gestartet.
- PR-Text, wie verlangt. D1 und D2 dort bitte mitprüfen.
- Der Inhalt des Spieltest-Berichts Rechner: nur über BACKLOG und CHANGELOG gestreift.
- `pnpm test` als Ganzes, `lint` und `typecheck`: laufen in der Prüfkette.
- CI auf GitHub: Es gibt noch keinen PR.

#### Ideen

1. **Ein gemeinsamer Vergleich „Programm ohne Pfad“ in `befehl-teile.mjs`.** Anlass sind D3 und D4: Dieselbe Lücke steckt in zwei Haken und in den Vorsätzen. Wird der Pfad des ersten Worts einmal zentral abgeschnitten, sind alle drei Wächter und alle Vorsätze auf einmal dicht.

#### Für meine Anleitung

1. **Punkt 9 ergänzen:** Bei einer Nachprüfung jeden neu geschriebenen Satz in CHANGELOG und PR-Text mit Zahl oder Testnamen gegen den Test selbst lesen (welches Spiel, welche Stufe, welche Messgröße). Korrektur-Commits bringen leicht neue falsche Sätze, wie D1 zeigt.
2. **Punkt 7 ergänzen:** Bei der Empfehlung Squash-Merge die Voreinstellung prüfen (`gh api repos/<repo> --jq .squash_merge_commit_message`). Bei `COMMIT_MESSAGES` wandern alle Betreffzeilen in den Commit-Text.

## Zweite Nachprüfung (Delta `a0dd6d7..f3e5566`, Kopf während der Prüfung `505cf0c`)

Anlass: Nach der ersten Nachprüfung änderten `3b7a979` und `f3e5566` noch Haken-Code (`befehl-teile.mjs`, `prozess-waechter.mjs`) und Abläufe (`/nach-merge`). Ergebnis: **nicht blockierend.**

### Entscheidungen (Claude)

| Punkt | Entscheidung |
|---|---|
| K1 Push-Wächter: `find -exec /usr/bin/git push` ging durch | Behoben: Vergleich über den Dateinamen. Zwei Fälle in `tests/haken.test.mjs`; vorher gegen den alten Haken geprobt (ging durch), danach angehalten. |
| K2 Prozess-Wächter: `kill -9 -1 4387` ging durch | Behoben wie in Bash: Nur das erste `-SIGNAL` (oder `-s`/`-n` mit Wert) ist ein Signal, danach ist jedes Wort ein Ziel. Fünf Fälle; `kill -9 -- 4387` und `kill -s TERM 4387` gehen weiter durch. |
| K3 `/nach-merge`: Verweis auf einen Aufruf, den es nicht gibt | Behoben: Aufruf des Squash-Merge im Kurzbefehl ausgeschrieben, kein Auto-Merge für PRs von diesem Branch, Zeile „Nur als Squash mergen“ in den PR-Text. Die Gleichheitsprobe läuft jetzt nach dem Merge (`git diff --quiet origin/test-live HEAD`), so stimmt sie auch, wenn inzwischen ein anderer PR gemergt wurde. |
| K4 `STATUS.md` „Stand 15:30 Uhr“ veraltet | Behoben: PR #123 offen, nächster Schritt nachgeführt. |
| BACKLOG-Funde (`command -v pkill`, `$(which git) push`, `G=…; $G push`, `find -exec env pkill`, `corepack pnpm run check`) | Ins Arbeitssystem-Paket im BACKLOG. |
| Frage: `echo $!` bei Hintergrundaufgaben | Geklärt: In einem normalen Aufruf mit `… > log 2>&1 & echo $!` kommt der Aufruf sofort zurück (im Container geprobt). Diese Form steht jetzt wörtlich in den Anleitungen von `spieltester` und `design-pruefer`. |
| Frage: Zitat in `505cf0c` | Das Zitat stammt aus dem Chat (30.11.2026, 15:54 Uhr: „ich bin komplett einverstnaden und hast mein ok“). |
| Ideen 1 und 2 | Ins BACKLOG zu den Ideen 1 und 2 des Arbeitssystem-Pakets (Build-Kennung im Beleg-Befehl; `find -exec` und „Signal, dann `-1`“ in den erzeugten Umschreibungen). |
| Für meine Anleitung 1 und 2 | Übernommen in `.claude/agents/schluss-pruefer.md` (Punkte 4 und 5). |

### Bericht (gekürzt auf Befunde, Fragen und Ideen; Prüfumfang siehe Entscheidungen)

**Befunde, vor dem Merge beheben (klein) oder ins Arbeitssystem-Paket:**
- K1: Push-Wächter lässt `find -exec` mit Pfad durch (`push-waechter.mjs:51`, `w.indexOf('git', 1)` vergleicht wörtlich). `find . -name x -exec /usr/bin/git push origin main \;` → Exit 0, ebenso mit `--force`. Das Kürzen in `befehl-teile.mjs` greift nur beim ersten Wort eines Aufrufs.
- K2: Prozess-Wächter lässt `kill -9 -1 4387`, `kill -TERM -1 4387`, `kill -s TERM -1 4387` und `kill -KILL -4387 4388` durch. Bash liest nur das erste `-…` als Signal; `-1` danach heißt „alle Prozesse“. Die Lücke bestand schon auf `a0dd6d7`.
- K3: `/nach-merge` Schritt 4.3 verweist auf einen Aufruf in `STATUS.md`, den es nicht gibt; dazu kein Auto-Merge (Merge-Art des Endpunkts unerprobt) und „nur als Squash mergen“ in den Text des Folge-PR, weil `allow_merge_commit` an ist.
- K4: `STATUS.md:35–38` leicht veraltet (Stand 15:30 Uhr, PR als kommender Schritt).

**BACKLOG (schon vor dem Delta vorhanden, selten):** `command -v pkill` als Fehlalarm; `$(which git) push origin main` und `G=/usr/bin/git; $G push origin main` gehen durch; `find … -exec env pkill node \;` geht durch; `corepack pnpm run check` im Vordergrund geht durch; die Gleichheitsprobe in `/nach-merge` 4.1 schlägt an, wenn zwischendurch ein anderer PR gemergt wurde.

**Geprüft und in Ordnung (Auszug):** Haken-Tests 7 von 7; rund 100 Proben gegen alle drei Wächter, kein Fehlalarm bei Befehlen, die wir brauchen; der Squash-Fall im Wegwerf-Repository durchgespielt (Merge ohne Konflikt, Baum gleich, Push ohne Force geht durch, ein Squash mit eigenem Titel und Text bringt die alten Betreffzeilen nicht nach `test-live`, ein normaler Merge schon); Übertragsregel dicht (Tailwind mit `source(none)` liest nur `app`, `components`, `migration`; die Build-Kennung liest keine der erlaubten Pfade; kein `import.meta.glob`, kein `?raw`; „Was ist neu?“ kommt aus `app/kern/neuigkeiten.ts`); CHANGELOG-Zahlen gegen den Test nachgerechnet.

**Nicht geprüft:** `505cf0c` nur als Diff (keine Haken, keine App); CI auf dem Kopf lief noch; Beleg-Lauf und PR-Text; der echte Squash-Aufruf auf GitHub.

**Ideen:** (1) Beleg-Befehl vergleicht die Build-Kennung von Beleg-Commit und Kopf. (2) Erzeugte Umschreibungen im Haken-Test auch für `find … -exec` (mit und ohne Pfad) und `kill` mit „Signal, dann `-1`, dann PID“; K1 und K2 wären so von selbst aufgefallen.

**Für meine Anleitung:** (1) Bei Nachprüfungen im Nebenordner dessen Stand am Anfang und am Ende notieren. (2) Git-Abläufe im Wegwerf-Repository ohne `git push` simulieren (`git update-ref`), weil der Push-Wächter auch dort Pushes nach `test-live` anhält.
