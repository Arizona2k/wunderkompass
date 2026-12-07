# Vorausdenken nach Werkzeug-PR A1 (technik-pruefer, 03.12.2026)

Auftrag: „Vorausdenken“ (Punkt 9 seiner Anleitung) zu PR #137, Kopf `3b8d089`. Bericht unverändert; was daraus wurde, steht am Ende.

## Ergebnis
A1 ist technisch fertig. Der Trefferweg aus dem Paketcache ist jetzt im Pflicht-Check belegt, in den beiden Engine-Jobs aber noch nicht. Vor A2 sollten vor allem zwei Dinge passieren: die Gegenproben dauerhaft im Repository ablegen, und drei Annahmen über fremde Werkzeuge in A2 vor dem Bau echt proben.

## Neu gemessen am Lauf auf `3b8d089` (zum Einordnen)
- **Pflicht-Check:** Job 143898046715 lief auf Runner-Image `20261129.29.1`. Das Log zeigt „Cache hit for: wk-apt-ubuntu24-20261129.29.1-…“ und `WK_PAKETCACHE_TREFFER: true`. Die Installation hatte 0 Zeilen „Get:“, kam also ohne Netz aus dem Cache. Damit ist B1 für den Pflicht-Check belegt.
- **Firefox und WebKit:** beide auf `20261122.23.1`, beide „Cache not found“. Das lag nicht am Image allein, sondern an einem Wettlauf:
  - „Paketcache anlegen“ lief im selben Push und landete auf `20261122.23.1`.
  - Er speicherte erst um 00:20:47 UTC.
  - WebKit fragte um 00:19:58 nach dem Cache, Firefox um 00:20:05.
- **Proben:** Alle vier Proben liefen diesmal wirklich, auf demselben Image wie „anlegen“: 0 „Get:“, 45 / 12 / 188 Pakete eingerichtet. Damit ist die Lücke aus B3 d geschlossen, aber nur für dieses Image.
- **Tempo:** Der Cache macht die Installation nicht schneller. Mit Cache dauerte sie 42 s, über das Netz auf `771e55b` 41 s. Er hilft nur, wenn ein Spiegel langsam ist. Bitte nicht als Zeitgewinn verkaufen.

## Befunde und Vorschläge (sieben, nach Dringlichkeit)

### Dringend (vor dem Merge von A1 oder vor dem Bau von A2)

**1. Beleg per „Lauf wiederholen“ statt per neuem Push** (A1 jetzt, das Rezept in CLAUDE.md mit A2)
- **Anlass:** Die Entscheidung zu B1 nahm an: „Schlüssel bleibt gleich, also Trefferweg.“ Das stimmt nicht.
  - Landet „anlegen“ auf einem Image, das noch keinen Cache hat, verfehlen ihn die Jobs desselben Pushs.
  - Die Engine-Jobs fragen schon nach rund 20 s nach dem Cache, der Pflicht-Check erst nach rund 90 s.
  - Belegt mit Lauf 47002329618 und den Jobs 143898046623 und 143898046158.
- **Vorschlag:**
  - Die beiden Engine-Jobs einzeln wiederholen lassen (`gh api -X POST repos/Arizona2k/wunderkompass/actions/jobs/<id>/rerun`). Inzwischen haben beide Images einen Cache im Bereich des PR. Ein Handstart sieht diesen Bereich nicht (Code-Prüfung, S1).
  - Das Rezept in CLAUDE.md unter „GitHub nur über `gh api`“ ergänzen, mit dem Satz: ein Lauf zum Beleg ist kein „blindes Wiederholen“.
  - Dasselbe gilt im Pakete-PR: Playwright 1.65.2 ändert den Schlüssel, der erste Quality-Lauf verfehlt den Cache sicher.
- **Aufwand:** 5 Minuten.
- **Nicht geprüft:** ob der Proxy den Aufruf `rerun` durchlässt (er schreibt, darum nicht probiert). Der Beleg-Wächter ist nicht betroffen, weil die Adresse weder „merge“ noch „dispatch“ enthält.

**2. Drei Annahmen in A2 vor dem Bau proben** (A2; die Lehre steht schon in der Fehlerliste, angewandt auf A2 noch nicht)
- **(a) A4 liest `patch` aus `…/pulls/<n>/files`.** Das ist auf zwei Arten unsicher, beide belegt:
  - GitHub gibt nur 30 Dateien je Seite zurück. PR #135 hat 60 Dateien, ohne `per_page` kommen 30.
  - GitHub lässt `patch` manchmal ganz weg. Bei PR #135 fehlt er für `app/globals.css`, obwohl dort nur 8 Zeilen geändert sind; die Datei hat Zeilen bis 20 035 Zeichen. `CHANGELOG.md` hat Zeilen bis 3 350 Zeichen.
  - Folge: Der Wächter sähe dann keine neue `#NNN`-Zeile und würde still durchlassen.
  - Vorschlag: die neuen Zeilen lokal lesen (`git diff <basis>...<sha> -- CHANGELOG.md STATUS.md BACKLOG.md`). Das braucht keine Seiten, kein `patch` und kein Zeitbudget für Anfragen. Muss es über die API gehen: alle Seiten lesen, und ein fehlendes `patch` bei diesen drei Dateien heißt „anhalten“.
- **(b) Was passiert, wenn ein Haken seine Frist überschreitet?**
  - BACKLOG.md:541 sagt „Vorher klären, ob ein Haken, der seine Frist überschreitet, den Push durchlässt“.
  - Im Bauplan, Abschnitt A2 (Zeile 79), fehlt das. Dort steht auch nicht, was nach der eigenen Frist von 150 s passiert.
  - Die Code-Prüfung nennt die Standardfrist „nicht geprüft“. Mein eigener Satz V9 („lässt Claude Code den Push durch“) war ungeprobt.
  - Vorschlag: Die eigene Frist hält mit Exit 2 an. Dazu ein Fall in `tests/haken.test.mjs` („länger als die Frist → anhalten“). Das Verhalten von Claude Code steht im Bauplan als Annahme.
- **(c) Zeittests unter Last.**
  - Im Push-Haken laufen künftig die Zeittests aus `tests/ci-systempakete.test.mjs` mit (Grenze 4000 ms; „beide Spiegel langsam“ dauerte im CI-Log 2,2 s).
  - Gepusht wird oft, während eine Prüfkette im Hintergrund läuft.
  - Vorschlag: einmal dreimal unter Last messen. Sonst kommen Fehlalarme, und „(Zwischenstand, Tests rot)“ wird zur Gewohnheit.
- **Aufwand:** 30 bis 45 Minuten.
- **Nutzen:** Genau die Fehlerart von A1, eine falsche Annahme über ein fremdes Werkzeug, kommt in A2 nicht wieder.

### Bald

**3. Gegenproben ins Repository** (A2; neu, nicht im Bauplan)
- **Anlass:** In A1 entstanden vier Skripte mit absichtlichen Fehlern, alle nur im Scratchpad: `mutation.py`, `mutation2.py`, `mutation3.py` (78 Zeilen, 34 Fehler je mit dem Test, der rot werden muss) und `schluss/mut.py`. Beim Chatwechsel sind sie weg.
  - Die erste Probe mit 18 selbst gewählten Fehlern zeigte „18 von 18“. Trotzdem fand der `schluss-pruefer` 15 Lücken.
  - A2, E, B1 („Sperrklinke“) und C verlangen wieder solche Proben, jede würde neu geschrieben.
- **Vorschlag:**
  - Ein kleines Skript `scripts/gegenprobe.mjs` und eine Liste `tests/gegenproben/<testdatei>.mjs` mit Datei, alt, neu und erwartetem Test.
  - Das Skript lässt den unveränderten Stand dreimal laufen, dann jede Fehlerzeile, und meldet nur „vom erwarteten Test erkannt“.
  - Prüfer tragen ihre eigenen Fehler dort ein. Die Liste wächst nur, ein Unit-Test hält die Kennungen fest.
  - Nicht in `pnpm test`: 34 Fehler dauern rund 5 Minuten.
- **Aufwand:** etwa 1 Stunde (`mutation3.py` ist die Vorlage).
- **Nutzen:** Proben lassen sich später wiederholen. Wird ein Test später geschwächt, fällt das beim nächsten Lauf auf. Die Arbeit der Prüfer bleibt erhalten.

**4. Weg und Image als Hinweis im Job sichtbar machen** (A2 oder ein kleiner Commit danach)
- **Anlass:** B1 und B3 e fand man nur, indem man drei ganze Logs las. Das Gegenmittel „Grüner Job, der nichts prüfte“ (`docs/fehler-nicht-wiederholen.md:88`) ist nur ein Satz.
  - Hinweise und Warnungen der Jobs kann man über die API gezielt abfragen; geprobt mit `check-runs/<id>/annotations`, „Probe entfällt“ und die Spiegel-Warnung kamen an.
  - Den Weg (Cache oder Netz) schreibt das Skript heute aber nur in die Zusammenfassung, und die gibt die API nicht heraus.
- **Vorschlag:**
  - `scripts/ci-browser.sh` meldet `::notice title=Paketcache::<ImageVersion>: aus dem Cache | über das Netz`, dazu ein Testfall.
  - `ci-browser.sh` geht nicht in den Schlüssel ein, also gibt es keine neuen Caches und keinen neuen Wettlauf.
  - Danach zeigt ein Einzeiler über alle Jobs eines Commits Image und Weg. Das „Zählen, wie oft der Cache trifft“ aus STATUS.md:47 geht dann über 40 Läufe in Sekunden.
  - Später nutzt `belege.mjs` aus B2 diese Hinweise.
- **Aufwand:** 15 Minuten.

**5. Auch „Für meine Anleitung“ und „Ideen“ in der Entscheidungstabelle prüfen** (A2, Erweiterung von A5 Teil 2)
- **Anlass, Prüfung nach Punkt 9:**
  - Meine beiden Vorschläge „Für meine Anleitung“ aus `docs/entwurf/2026-12-02-werkzeug-bauplan-technik.md:188-190` sind nicht angekommen: Proxy-403-Hinweis und Auftragsart „Bauplan prüfen“.
  - `grep -i 'proxy\|403' .claude/agents/technik-pruefer.md` findet nichts. In der Tabelle des Bauplans fehlen beide. Die Vorschläge von `code-pruefer` und `schluss-pruefer` wurden übernommen.
  - Meine Idee 2 (Haken-Tests vorziehen) steht als E im Plan, ohne Zeile zur Frage, ob sie vorgezogen wird.
- **Vorschlag:**
  - Jeder Bericht in `docs/entwurf/` mit „Für meine Anleitung“ oder „Ideen“, die nicht „keine“ sind, braucht eine Zeile dazu in seinem Abschnitt „Was daraus wurde“.
  - Dieser Abschnitt steht immer im Bericht selbst, wie bei beiden A1-Berichten.
  - Die zwei fehlenden Sätze jetzt übernehmen.
- **Aufwand:** 20 bis 30 Minuten im Test.

**6. Fehlerliste kürzen und deckeln** (D; der Bauplan kürzt nur CLAUDE.md)
- **Anlass:**
  - `docs/fehler-nicht-wiederholen.md` ist 52 520 Bytes groß, größer als CLAUDE.md (45 225); der Abschnitt „Tests und Abläufe“ allein hat 35 290.
  - Das Lese-Werkzeug brach bei mir nach Zeile 85 von 106 ab („26340 tokens, cap 25000“). Genau dahinter stehen alle Lehren aus A1 (Zeilen 86 bis 105).
  - Jeder Helfer liest die Liste vor jedem Einsatz, das kostet bei jedem Einsatz rund 26 000 Token.
  - B2 war ein Wiederholungsfall der vorhandenen Zeile „Test prüft den Namen“ (PR #129). Eine lange Liste wird nicht unbedingt angewendet.
- **Vorschlag:**
  - Je Eintrag eine Zeile: Auslöser, dann Gegenmittel mit Datei oder Test.
  - Den Verlauf („Noch einmal passiert …“) ins Archiv.
  - Abschnitte nach Fach, damit jeder Helfer nur seinen liest.
  - Ein Unit-Test als Deckel, etwa 40 kB.
- **Aufwand:** 1 bis 2 Stunden, der Nutzer sieht es mit D ohnehin.
- **Wovon ich abrate:** Gegenmittel oder Tests dabei zu streichen.

### Klein

**7. Vollprüfung einmal in B1 von Hand starten** (B1)
- **Anlass:** Die neuen Cache-Schritte im Job „Vollprüfung“ liefen noch nie (Job 143898050162 übersprungen). B1 ändert viele Suiten (`passSchliessen`, `tasteAuf`).
- **Vorschlag:** In B1 einmal `workflow_dispatch`. Das deckt beides in drei Engines ab, statt erst am Phasenende. Das Rennen um den Cache betrifft den Handstart nicht: Er sieht nach dem Merge den Cache von `test-live`.
- **Aufwand:** ein Aufruf, Wartezeit im Hintergrund.

## Steht schon im Bauplan oder BACKLOG
- **Modell- und Suitennamen:** A3, reicht.
- **„Paketcache“ in CLAUDE.md:** kommt mit D. Das reicht, weil unter A2 bis D nur der Pakete-PR `paketcache.yml` auslöst, und der kommt nach D.
- **Nachbar-Image und „Probe entfällt zählen“:** Ideen im BACKLOG. Vorschlag 4 macht beides messbar.
- **`belege.mjs`:** kommt in B2, nur für lokale Läufe. Später um die Hinweise aus Vorschlag 4 erweitern.
- **Unit-Tests vor dem Push:** kommen in A2, reichen nur mit den Ergänzungen aus Vorschlag 2.

## Wovon ich abrate
- **Pfadfilter je Push für `paketcache.yml`:** Wenn der Schlüssel schon da ist, kostet der Lauf fast nichts und steht nicht im Weg (rund 3 Minuten, Quality braucht rund 10). Sein Lauf heute hat den Cache für das zweite Image erst angelegt. Ein Filter je Push würde genau diesen Fall verstecken.
- **Quality auf Paketcache warten lassen (`needs`):** Das kostet bei jedem PR Zeit, und der Netzweg ist sicher.
- **Mehr Prüfrunden oder ein weiterer Helfer:** Die zwölf Funde der Schlussprüfung sprechen für Vorschläge 3 und 4, nicht für mehr Prüfer.
- **`continue-on-error` beim Cache:** bleibt eine Entscheidung des Nutzers (W4).

## Geprüft und in Ordnung
- **Gelesen:** Fehlerliste ganz, Bauplan, beide A1-Berichte, STATUS „Nächster Schritt“, oberster CHANGELOG-Eintrag.
- **Läufe:** Jobs und Logs von vier Läufen (46998040100, 46998040171, 47002329635, 47002329618), Annotationen, Dateiliste der PRs #135 und #137.
- **Zahlen aus dem Auftrag:** stimmen. „15 von 16“, drei von vier Proben entfielen, beide Images, Beginn 23:04 Uhr; der erste Commit `f419668` ist von 23:10 Uhr.
- **Zeitgrenzen:** Pflicht-Check 30 Minuten gegen 10,5 Minuten Laufzeit, Engines 35 gegen höchstens 8 bis 10,5. Genug Luft.
- **`schluss-pruefer` nach Art, Punkt 11:** In A1 gab es 2 Test- und Beleg-Funde, 1 Sicherheitsbegründung und 9 Text-Funde. Er bleibt, weil er in #135 auch Fehler in der App fand. Die vielen Text-Funde gehen eher durch D und Vorschlag 4 zurück.

## Nicht geprüft
- Ob der Proxy `…/rerun` durchlässt, und das Verhalten von Claude Code, wenn ein Haken seine Frist überschreitet (beides schreibend oder nur live zu proben).
- Der Firefox-Job auf `3b8d089` lief am Ende noch. Sein Cache-Schritt war schon fertig und hatte den Cache verfehlt.
- Belegung der Caches (Proxy 403).
- `pnpm outdated` und `pnpm audit` (nicht Teil dieses Auftrags).

## Ideen
1. **„Fehlerliste vor dem Schreiben“:**
   - `node scripts/fehlerliste.mjs <pfade>` nennt zu den geänderten Dateien die passenden Zeilen der Fehlerliste, etwa bei `.github/workflows/*` „Test prüft den Namen“, „Grüner Job“ und „Cache-Schlüssel“.
   - So kommt die Lehre beim Bauen an, nicht erst beim `schluss-pruefer`.
   - Passt zu B2 (Prüfwahl nach Pfadmustern).
2. **PR-Text „Prüfungen“ erst nach der Schlussprüfung ausfüllen:** Bis dahin steht dort nur „läuft“. 9 von 12 Funden in A1 waren veraltete Sätze aus früheren Runden.

## Für meine Anleitung
1. Punkt 2 und 6 ergänzen:
   - „Hinweise und Warnungen der Jobs: `gh api repos/Arizona2k/wunderkompass/check-runs/<job-id>/annotations`. Job-Logs gibt es erst, wenn der Job fertig ist (vorher `BlobNotFound`).“
   - „Der Proxy sperrt `actions/caches` und fremde Repositorys (403).“
2. Bei Bauplan-Prüfungen jede Aussage über fremde Werkzeuge (apt, GitHub-API, Claude Code) echt proben oder als Annahme markieren. Mir rutschte so in H3 der falsche Satz zur Prüfsumme bei apt durch, und in V9 die ungeprobte Aussage zur Frist der Haken.

Logs und Proben liegen in `/tmp/claude-0/-home-user-wunderkompass/15a934e9-4286-55c7-a2e0-327289bffe2c/scratchpad/vorausdenken/logs/`.
## Was daraus wurde

Entschieden von Claude am 03.12. und 07.12.2026 (stehendes „ok“, nichts davon braucht eine Entscheidung des Nutzers).

| Vorschlag | Entscheidung |
|---|---|
| 1. Beleg per „Lauf wiederholen“ | **umgesetzt:** In PR #137 wurde der Firefox-Job einzeln wiederholt, nachdem der ganze Lauf fertig war (vorher kam 403 „already running“): Treffer aus dem Paketcache, Schlussprobe grün (Job 143903333612, im PR-Text). Der WebKit-Job lag auf demselben Image und wurde nicht eigens wiederholt. Das Rezept steht in `CLAUDE.md` („GitHub nur über `gh api`“), die Lehre in der Fehlerliste („Beleg angenommen: „gleicher Schlüssel, also Treffer““). Gilt auch für den Pakete-PR. |
| 2a. A4 liest `patch` aus der API | **übernommen** in den Bauplan, A4: Die neuen Zeilen liest der Haken lokal mit `git diff`. Fehlt der Stand lokal, hält er an. |
| 2b. Frist des Hakens | **übernommen** in den Bauplan, A2: Die eigene Frist hält mit Exit 2 an, dazu ein Testfall. Das Verhalten von Claude Code steht als Annahme da und wird vor dem Bau geprobt. |
| 2c. Zeittests unter Last | **übernommen** in den Bauplan, A2: vor dem Bau dreimal unter Last messen. |
| 3. Gegenproben ins Repository | **übernommen** als A6 im Bauplan. Die Gegenprobe aus A1 liegt jetzt als Vorlage in `docs/entwurf/2026-12-03-werkzeug-a1-gegenproben/`. |
| 4. Weg und Image als Hinweis im Job | **übernommen** als A6 im Bauplan (Hinweis aus `scripts/ci-browser.sh`, kein neuer Schlüssel). |
| 5. „Für meine Anleitung“ und „Ideen“ prüfen | **übernommen** als A5 Teil 3 im Bauplan. Die zwei fehlenden Sätze (Proxy-403, Auftragsart „Bauplan prüfen“) stehen jetzt in der Anleitung des `technik-pruefer` (Punkte 2 und 6 und der Absatz „Bauplan prüfen“). Die Idee 2 aus dem Bauplan-Bericht (Haken-Tests vorziehen): E kommt gleich nach A2 (Reihenfolge vom 03.12.2026). Weiter vorgezogen wird E nicht, weil A2 den Push-Haken umbaut und E danach im selben Code dessen Lücken schließt. |
| 6. Fehlerliste kürzen und deckeln | **übernommen** in PR D (Zeile im Bauplan), ohne ein Gegenmittel oder einen Test zu streichen. Bis dahin verlangt jede Helfer-Anleitung, die Liste bis zur letzten Zeile zu lesen (Fehlerliste: „Lange Liste nur halb gelesen“). |
| 7. Vollprüfung in B1 von Hand | **übernommen** in die B1-Zeile des Bauplans. |
| Wovon ich abrate (Pfadfilter, `needs`, weiterer Helfer, `continue-on-error`) | **gefolgt:** nichts davon gebaut; `continue-on-error` bleibt eine Entscheidung des Nutzers (W4). |
| Idee 1: „Fehlerliste vor dem Schreiben“ | **BACKLOG**, Ideen-Sammlung. Wird beim Bau von B2 geprüft, weil die Prüfwahl dieselben Pfadmuster braucht. |
| Idee 2: PR-Text „Prüfungen“ erst zuletzt | **in anderer Form übernommen:** Bliebe der Abschnitt bis zur Schlussprüfung leer, könnte der `schluss-pruefer` ihn nicht gegen die Läufe halten. Darum schreibt Claude den Abschnitt nach jedem neuen Commit von Grund auf neu aus den Läufen des Kopf-Commits, statt die alte Fassung fortzuschreiben (`/pruefen`, Schritt 5). Später kann `scripts/belege.mjs` aus B2 ihn erzeugen (BACKLOG, bei der Idee 1). |
| Für meine Anleitung 1 (Punkte 2 und 6) | **übernommen.** |
| Für meine Anleitung 2 (fremde Werkzeuge proben oder als Annahme kennzeichnen) | **übernommen** als Absatz „Bauplan prüfen“ unter „Aus Fehlern lernen und vorausdenken“. |
