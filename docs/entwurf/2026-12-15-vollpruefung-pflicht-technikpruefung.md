# Werkzeug-PR #158: Technik-Prüfung (Kürzung alt gegen neu, Regeln gegen Wirklichkeit, Kosten der Pflicht)

Helfer: `technik-pruefer` (opus / high), 15.12.2026, gegen 01:10 Uhr; Prüfstand `6e098fc3` (vor dem Ende der Prüfkette, ohne Browser, Build oder Gegenproben). Wörtlich übernommen, nur die Form der Listen angeglichen.

## Ergebnis

Nichts blockiert den Merge. Die Kürzung hat eine Lehre verloren, und an ihrem neuen Ort steht jetzt das Gegenteil. Die neue Pflicht verhält sich im Code so, wie die Unterlagen sie beschreiben. Drei Stellen tragen aber noch alten Wortlaut oder eine ungeklärte Folge. Dazu kommen kleine Abweichungen.

## Befunde

### Vor dem Merge beheben

**V1. Lehre verloren, am neuen Ort widersprochen**
- Fundstellen: `docs/fehler-nicht-wiederholen.md:110` gegen `tests/browser/engine-fehler.mjs:13`.
- Was fehlt: Der alte Wortlaut sagte „in `offline-resilience` aber 2 von 21 (dort ist ein zweites Rot kein sicherer Fund)“. Dieser Satz steht nach der Kürzung nirgends mehr (gesucht in der Fehlerliste, in `BACKLOG.md:531`, in `engine-fehler.mjs`, in der Anleitung des `technik-pruefer`, Punkt 8, und in `/pr`).
  - Die Tabelle „Wohin die Einzelheiten zogen“ nennt als Ziel `engine-fehler.mjs`, Punkt 8 und das BACKLOG. Dort stehen nur die Zahlen.
  - Der Hinweis des Runners sagt sogar das Gegenteil: „Wird die Suite wieder rot, ist es ein echter Fund.“
- Warum es jetzt zählt: Ab diesem PR läuft `offline-resilience` in Firefox (Gruppe „Vollprüfung (firefox offline-tiere)“) vor jedem Code-PR, bis Playwright 1.66.0 nutzbar ist (17.12.2026, 20:57 Uhr). Nach einem ersten Rot ist ein zweites Rot dort zu etwa 10 % derselbe Firefox-Fehler (2 von 21), kein Fehler der App.
- Vorschlag: Den Halbsatz in Zeile 110 wieder aufnehmen (Übertrags-Pfad, keine neue Vollprüfung) und die Bericht-Tabelle ergänzen. Den Hinweis in `engine-fehler.mjs` je Suite zu schärfen, kostet eine neue Vollprüfung (rund 45 min) und lohnt sich nur, wenn ohnehin noch Code kommt.

**V2. Was ist jetzt ein „später Fund“?** (Entscheidung nötig)
- Fundstellen: `CLAUDE.md:68` (*späte Funde* sind „erst in der CI, der Vollprüfung, `test:full` oder nach dem Merge“), `CLAUDE.md`, Abschnitt Helfer („Nach jedem späten Fund … läuft der `technik-pruefer`“), `.claude/skills/pruefen/SKILL.md:30`.
- Was sich ändert: Die gestrichenen Zusatzläufe (`full core offline-cold-full`, `full home home-visits animals`) liefen lokal vor dem PR; ihre roten Läufe waren „Funde vor dem Merge“. Dieselben Fehler fallen jetzt erst in der Pflicht-Vollprüfung auf.
- Folgen nach heutigem Wortlaut: Jeder solche Fehler zählt als später Fund; jedes Mal läuft der `technik-pruefer` als Pflicht; die Messwerte lassen sich mit den PRs vor #158 nicht mehr vergleichen.
- Vorschlag (die Regel ist datiert, also mit dem Nutzer klären): Ein Rot der Pflicht-Vollprüfung in einer Suite, die nur im Satz `full` steht, zählt als eigene Messgröße „Funde der Vollprüfung“, ohne Pflichtlauf des `technik-pruefer`. Später Fund bleibt: ein Rot in einer Suite des CI-Satzes, die Vollprüfung am Phasenende und alles nach dem Merge. Sonst ausdrücklich so lassen und den Mehraufwand hinnehmen.

**V3. Alter Wortlaut zu Auto-Merge**
- `.claude/skills/pr/SKILL.md:16` endet noch mit „einschalten erst, wenn auch die Engine-Schnellprüfung grün ist“; `CLAUDE.md:30` verlangt jetzt „Engine-Schnellprüfung und Vollprüfung“.
- `.claude/hooks/beleg-waechter.mjs:14-15` zitiert `CLAUDE.md` mit dem alten Satz.
- Vorschlag: Beide Stellen nachziehen (Übertrags-Pfade).

### Klein

- **K1. Die Ausnahme ist unvollständig beschrieben.** `CLAUDE.md:30` („entfällt nur bei … Unterlagen, Anleitungen, Unit-Tests“), `/pruefen:19` und die Tabelle der Haken nennen weniger, als `uebertragbar` (`scripts/beleg.mjs:48-51`) freilässt: ganz `.claude/` samt Haken und `settings.json`, `tests/gegenproben/*.mjs`, `tests/haken/*.mjs`, zwei Fixtures und `scripts/haken-vergleich.mjs`. Bei einem PR, der nur Haken ändert, würde Claude nach dem Wortlaut unnötig 45 min Vollprüfung starten. Vorschlag: „Übertrags-Pfade (`uebertragbar`: Unterlagen, `.claude/` samt Haken, Unit-Tests und Haken-Proben)“; App und Build lesen keinen dieser Pfade (geprüft mit `grep` über `app`, `build`, `lib`, `components`, `tests/browser`).
- **K2. Die PR-Vorlage ist kein Übertrags-Pfad.** PR #132 änderte nur `.github/pull_request_template.md` und bräuchte heute eine Vollprüfung; keine Browser-Suite liest `.github/` (einziger Treffer: eine URL in `no-news.mjs`). Vorschlag: die Datei in `UEBERTRAG_DATEIEN` aufnehmen, am besten gleich in diesem PR.
- **K3. Veraltete Kommentare zu den Laufzeiten.** `quality.yml:97` sagt „längste Gruppe rund 35 Minuten (Chromium reisen)“; am längsten ist heute Chromium `rest` mit 2675 s, also 44,6 min (Lauf 49362530769, Artefakt `zeiten-chromium-rest`). `shards.mjs:15` nennt für `rest` „rund 1876 s“; `engine-journeys` allein braucht 850 s.
- **K4. Bericht `docs/entwurf/2026-12-15-fehlerliste-kuerzung-haken-ci.md`:** Zeile 13 nennt „37 682 Bytes nachher“, heute sind es 37 753. Zeile 24: „der Beleg zählt jeden grünen Pflicht-Check“ ist nicht umgezogen; der Kopf von `scripts/beleg.mjs` (Punkt 2) sagt richtiger „der neueste fertige“. Das ist eine Korrektur, kein Umzug; bitte so benennen.
- **K5. Mehrdeutige Punkt-Verweise.** `BACKLOG.md:528` sagt „der `schluss-pruefer` liest ihn (Punkt 1)“; der Satz steht im Vorgehen, Schritt 1 (Punkt 1 der Prüfliste ist „Kinder verlieren nichts“). Ebenso Fehlerliste Zeilen 105 und 106 („`code-pruefer`, Punkt 4“): Der Inhalt steht in Prüfliste 4, Vorgehen 4 ist „Bash-Haken“.
- **K6. Die Haken-Matrix prüft den neuen Fall in keinem Git-Umfeld.** Die Beleg-Umfelder (`tests/haken/umfeld.mjs:52-63`) ändern nur `STATUS.md`, also nur Übertrags-Pfade; `vollpruefungPruefen` läuft so in Unterordner, Nebenordner, Symlink und `-C` nie. Risiko gering (dasselbe `git` aus `gitOrt` wie beim Platzhalter-Fall). Vorschlag fürs BACKLOG: ein Ziel mit einer Nicht-Übertrags-Datei und den sieben Gruppen im Ersatz-`gh`.
- **K7. PR-Vorlage gegen `CLAUDE.md` beim Phasenende.** `pull_request_template.md:19` verlangt am Phasenende `test:full` „lokal“; `CLAUDE.md:69` erlaubt lokal oder die Vollprüfung in der CI. Seit der Pflicht ist der lokale Lauf am Phasenende großteils doppelt.
- **K8. Die Fehlerliste liegt weiter über der Hinweis-Schwelle:** 37 753 Bytes gegen 36 000 (`tests/unterlagen.test.mjs:22`). Bis zum Deckel bleiben rund 2 250 Bytes, also 3 bis 4 neue Zeilen. Die nächste Kürzung früh planen, z. B. „Tests bauen und belegen“ auf dieselbe Form.

## Kosten der Pflicht (Rechnung)

- **Dauer eines Handstarts:** Die letzten 7 grünen Handstarte brauchten 41,5 bis 46,7 min, die zwei jüngsten 45,4 und 46,7 min (steigend). Am längsten läuft immer Chromium `rest`. Zum Vergleich: Pflicht-Check im Median 10,7 min (höchstens 12,1), Engine-Schnellprüfung höchstens 10,0 min.
- **Wartezeit je Code-PR:** Startet der Handstart direkt mit dem Push, kommt der Merge rund 30 bis 35 min später als bisher; läuft der `schluss-pruefer` 45 min oder länger parallel, fällt fast nichts ins Gewicht. Jeder Code-Commit danach kostet einen neuen Handstart (42 bis 47 min). Code-PRs sind im Median rund 1,9 h offen, also etwa +25 bis 40 %.
- **Betroffene PRs:** Von 33 gemergten PRs seit 01.12. ändern 22 mehr als Übertrags-Pfade (gezählt mit dem echten `uebertragbar`); nur 8 dieser Branches hatten einen Handstart. Rund 13 Vollprüfungen in zwei Wochen kommen dazu, etwa eine am Tag.
- **Rechenzeit:** 222 bis 252 Job-Minuten je Handstart; kostenlos, das Repository ist öffentlich (geprüft). Ein Handstart belegt 10 Runner-Plätze, mit dem PR-Lauf 13 von 20.
- **Zeitgrenze:** `timeout-minutes: 75` gegen höchstens 46,7 min gibt 38 % Puffer, mehr als ein Viertel; Pflicht-Check 30 gegen 12,1 und Engine-Schnellprüfung 35 gegen 10,0 ebenso.

## Geprüft und in Ordnung

- **Alt gegen neu:** `comm -23` über Backticks, Zitate und Zahlen mit Einheit; 40 Ausdrücke fehlen im neuen Stand, jeder am Zielort gesucht. Außer V1 steht alles dort: `docs/haken-proben.md` (Ablauf 3; Handproben 2, 3, 5, 7, 10; „Neue Fälle“; `VORSATZ`), Köpfe von `ci-systempakete.sh`, `ci-paketspiegel.sh` und `ci-browser.sh`, Kopf von `tests/ci-systempakete.test.mjs` und `tests/test-runtime.test.mjs`, `tests/haken.test.mjs` (`kill $!`), `lange-pruefung.mjs`, `code-pruefer` (Prüfliste 4), `schluss-pruefer` Punkt 10, `/pr` Schritt 6, `/weiter` Schritt 4, `CLAUDE.md` „Commits“.
- **Lesen die Prüfer die Orte?** `code-pruefer` (Vorgehen 4) und `schluss-pruefer` (Punkt 10) verweisen auf `haken-proben.md`; die Köpfe der CI-Skripte erreicht man über den Verweis in der Fehlerliste, und den lesen alle Prüfer.
- **Alle Pfade in Backticks der Fehlerliste gibt es;** alle Schritt- und Punktnummern zeigen auf passende Inhalte (siehe K5).
- **Beleg-Wächter gegen die Unterlagen:** erwartet für jede Gruppe aus `shards.mjs` einen Lauf „Vollprüfung (<engine> <gruppe>)“ (passt zu den 7 Jobnamen); Ausnahme ab dem gemeinsamen Vorfahren mit der Basis; frühere Stände nach Inhalt; höchstens 2 frühere Stände; nur erfolgreiche Handstarte; Gesamtfrist 100 s. Stimmt mit `/pruefen` Schritt 2, `/pr` Schritte 5 und 7, `/textrunde` Schritt 7, `schluss-pruefer` Vorgehen 1 und der PR-Vorlage überein. Die neuen Testfälle decken Übertrag, frühere Stände, rot, übersprungen und Frist ab.
- **Kein alter Wortlaut der gestrichenen Zusatzläufe** außerhalb von `docs/entwurf/` und CHANGELOG (nur der beabsichtigte Hinweis in `BACKLOG.md:281` und ein Testtext in `haken.test.mjs:1257`).
- **`git status`:** sauber.

## Nicht geprüft

- Kein Lauf des Wächters gegen echte PRs (Auftrag: nichts starten, während die Prüfkette läuft).
- Ob `pnpm test` auf dem Kopf grün ist (zeigt die Prüfkette).
- Zusammenspiel mit Haken der Umgebung (`~/.claude/launcher-settings.json`).
- Belegung der Caches (der Proxy sperrt `actions/caches`).

## Ideen

1. **Chromium `rest` teilen:** `engine-journeys` (850 s) als eigene Gruppe in `shards.mjs` und `quality.yml`. Dann ist `reisen` mit 2140 s (35,7 min) die längste Gruppe, und jede Pflicht-Vollprüfung endet rund 8 min früher, für einen Runner-Platz mehr (11 von 20).
2. **„Verweise als Test“ vorziehen** (steht schon im BACKLOG): Ein Unit-Test, der „Anleitung des `X`, Punkt N“, „Vorgehen N“, „`/skill`, Schritt N“ und „Handprobe N“ auflöst und den Abschnitt in der richtigen Liste findet, verhindert, dass eine Lehre still ins Leere zeigt (vgl. K5).

## Für meine Anleitung

1. **Punkt 3 (Kürzungen):** Neben `comm -23` über Backticks und Zitate auch Klammersätze vergleichen (`grep -oE '\([^)]{15,}\)'`) und jeden umgezogenen Satz am Ziel auf **Widerspruch** lesen, nicht nur auf Vorkommen.
2. **Punkt 10 (neue Pflicht je PR):** Rezept, wie viele PRs eine Regel trifft: gemergte PRs über alle Seiten holen, je PR `pulls/<n>/files` (alle Seiten), mit `uebertragbar` aus `scripts/beleg.mjs` einordnen; dazu die längste Gruppe aus den Artefakten `zeiten-*` des letzten Handstarts nach Suiten sortieren.

## Was daraus wurde

- V1: Halbsatz wieder übernommen in `docs/fehler-nicht-wiederholen.md` („auch ein zweites Rot kein sicherer Fund“). Den Hinweis des Runners je Suite schärfen kostet eine Vollprüfung: übernommen in `BACKLOG.md` („Hinweis je Suite in“).
- V2: offen, Frage an den Nutzer (steht in `STATUS.md`).
- V3: übernommen in `.claude/skills/pr/SKILL.md` und `.claude/hooks/beleg-waechter.mjs` („wenn auch Engine-Schnellprüfung und Vollprüfung grün sind“).
- K1: übernommen in `CLAUDE.md` („Unterlagen, Anleitungen, Haken und Unit-Tests“) und `.claude/skills/pruefen/SKILL.md` („Unit-Tests der obersten Ebene, Gegenproben und Haken-Proben“).
- K2: übernommen in `BACKLOG.md` („PR-Vorlage als Übertrags-Pfad“); die Änderung an `scripts/beleg.mjs` kostet eine Vollprüfung und kommt in den nächsten Werkzeug-PR.
- K3: übernommen in `BACKLOG.md` („Laufzeit-Kommentare“).
- K4: übernommen in `docs/entwurf/2026-12-15-fehlerliste-kuerzung-haken-ci.md` („der neueste fertige“), dort als Korrektur benannt.
- K5: übernommen in `BACKLOG.md` („(Vorgehen 1)“) und `docs/fehler-nicht-wiederholen.md` („Prüfliste 4“).
- K6: übernommen in `BACKLOG.md` („Haken-Matrix mit Vollprüfungsfall“).
- K7: gehört zur Frage V2; die Angleichung der Vorlage übernommen in `BACKLOG.md` („Vorlage beim Phasenende an“).
- K8: übernommen in `BACKLOG.md` („Fehlerliste kürzen“).
- Idee 1: übernommen in `BACKLOG.md` („rund 8 Minuten früher“).
- Idee 2: übernommen in `BACKLOG.md` („K5 fand wieder drei Verweise“).
- Für meine Anleitung 1: übernommen in `.claude/agents/technik-pruefer.md` („Klammersätze alt gegen neu“).
- Für meine Anleitung 2: übernommen in `.claude/agents/technik-pruefer.md` („wie viele PRs sie getroffen hätte“).
