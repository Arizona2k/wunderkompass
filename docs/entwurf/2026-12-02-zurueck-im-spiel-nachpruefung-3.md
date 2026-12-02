# Nachprüfung 3 „Zurück im Spiel und ruhige Kacheln“ (`schluss-pruefer`, 02.12.2026)

Bericht des `schluss-pruefer` im Wortlaut, danach „Was daraus wurde“. Auftrag: kurze Nachprüfung des Diffs `5a93f94..HEAD` (T1 und P1 bis P4 aus der [Nachprüfung 2](2026-12-02-zurueck-im-spiel-nachpruefung-2.md)), PR-Text gegen Diff und Laufprotokoll, Gültigkeit der Läufe auf `dist-f1` für den Endstand.

---

**Stand:** 14:51 Uhr deutscher Zeit (13:51 UTC). Geprüfter Kopf: `0642dee` (gepusht, Arbeitsbaum sauber). Beim Start war der Kopf `e8911aa`; `0642dee` (STATUS, BACKLOG, CHANGELOG) kam um 13:44 UTC dazu und ist mitgeprüft. Ich habe im Repository nichts geändert.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** T1 und P1 bis P4 sind behoben, der neue Diff bringt keinen Fehler, und die Begründung für `dist-f1` trägt. Offen sind vier kleine Stellen in den Texten und das Ergebnis von `pnpm run check`, das gerade läuft.

## 2. Befunde

**Blockiert den Merge:** nichts.

**Vor dem Merge beheben (alle klein, nur Text)**

- **N1 – „PR #135“ steht schon in den Unterlagen, den PR gibt es noch nicht.**
  - Stellen: `CHANGELOG.md` (1), `STATUS.md` (5), `BACKLOG.md` (5), dazu der PR-Text unter „Nachgeführt“.
  - Auf GitHub ist die höchste Nummer bei PRs und Issues 134; 135 ist also die nächste, aber noch nicht vergeben.
  - Vorschlag: nach dem Anlegen die Nummer prüfen; weicht sie ab, die elf Stellen ändern.

- **N2 – Großer Lauf im PR-Text: zwei Commits fehlen.**
  - Der Satz nennt `5a93f94` und „danach `7a19019`“. Während des Laufs kamen auch `e8911aa` (13:38 UTC) und `0642dee` (13:44 UTC), beide nur Unterlagen.
  - Das Protokoll zeigt `commit` `318d076+geändert` und `commitAmEnde` `0642dee`.
  - Werte für die Platzhalter: Start 12:31:28 UTC, Ende 13:49:25 UTC, 4676,9 s, alle acht Suiten grün.

- **N3 – `schluss-pruefer` „dreimal“ im PR-Text.**
  - Mit dieser Nachprüfung sind es vier. `STATUS.md` sagt schon „dreimal, dazu eine kurze Nachprüfung“.
  - Die Messwerte im CHANGELOG (22 Funde: 7 + 9 + 6, nachgezählt) brauchen dann die Punkte von hier.

- **N4 – Vorschau zeigt Stand `0c1c1d2`.**
  - Seitdem änderten sich `app/hash-route.ts` und `app/earth-explorer.tsx` (B1, „Pass neu“, F1).
  - Die Schritte unter „Was kann man sich ansehen?“ gehen auf dem alten Stand trotzdem.
  - Vorschlag: `/vorschau` nach grünem `pnpm run check` noch einmal, oder ein Satz, dass die drei Korrekturen dort fehlen.

**Später / BACKLOG**

- **S1 – Die Pfeiltasten-Schleife drückt im Lauf nie eine Taste** (`tests/browser/spiel-auswahl.mjs:602–608`).
  - Gemessen in drei Engines bei 1280 px: Die Suche „Kreuz und quer“ hat genau einen Treffer, Ziel und Auswahl stehen beide auf Platz 0.
  - Der Gewinn ist echt, aber kleiner als der Wortlaut: Vor dem Enter ist jetzt belegt, dass der gesuchte Treffer gewählt ist.
  - Die Schleife selbst stimmt: Mit „Tier“ → „Tier & Lebensraum“ (Platz 14 von 40) drückt sie 14-mal und öffnet `#games/world/habitats`, in allen drei Engines.
  - „Suche mit Pfeiltasten“ im Commit-Betreff und in der Tabelle der Nachprüfung 2 sagt etwas mehr, als der Test tut. Für den Werkzeug-PR: eine Suche mit mehreren Treffern.

- **S2 – `passSchliessen` kennt nur einen Öffner** (`tests/browser/harness.mjs:189–193`).
  - Die App gibt den Fokus an das Element zurück, das den Pass geöffnet hat, sonst an `#learning-main` (`returnGuideFocus`, `app/earth-explorer.tsx:116`).
  - Öffnet eine Suite den Pass anders als über „Entdeckerpass öffnen“, wird die Hilfe nach 5 s rot. Sie wird laut rot, nicht still grün.
  - Für den BACKLOG-Eintrag „Pass per Knopf schließen nur noch mit `passSchliessen`“: ein freiwilliger Parameter `oeffner`. `audit-ui.mjs:36` hat schon einen eigenen Öffner.

- **S3 – „fünf Vorschläge in den Werkzeug-PR“.** Die Tabelle des Vorausdenkens hat sechs Zeilen mit Ziel Werkzeug-PR (V1 bis V3, Idee 1 und 2, dazu der Befund B3). Als „Vorschläge“ gezählt stimmt fünf; B3 fehlt im Satz.

## 3. Fragen

- **`pnpm run check`** läuft seit etwa 13:50 UTC auf `0642dee`. Danach bitte `diff -rq dist <dist-f1>` wie angekündigt; nach meiner Probe unten wird er leer sein.
- **Stresslauf der neuen Schritte** (`QA_FRAME_DELAY_MS=150`) habe ich nicht gemacht, um die Prüfkette nicht zu bremsen. Die neuen Schritte warten alle mit 5 s Frist und ohne feste kurze Pause. Wenn du ihn willst: nach der Prüfkette `spiel-auswahl` einmal in WebKit.

## 4. Geprüft und in Ordnung

**Auftrag 1: T1 und P1 bis P4**

- **T1 behoben.** `passNeu` ruft `passSchliessen` (`spiel-auswahl.mjs:488`): Knopf, warten bis `.passport-dialog` verborgen ist, dann `fokusZurueck` auf „Entdeckerpass öffnen“.
  - Das ist mein Vorschlag aus Nachprüfung 2 als Hilfe; alle drei Aufrufe von `passNeu` öffnen den Pass über diesen Knopf.
  - Der Weg „Pass-Datei laden“ (Zeile 517–528) klickt nach dem Schließen nicht, dort gilt T1 nicht.
- **P1 behoben.** Ich habe alle 23 roten Zeilen von 59 im Protokoll gegen den PR-Text gehalten: 9 Gegenproben und 14 andere, jede kommt vor. Die neun Läufe von 09:47 bis 10:17 und ihre sechs Suitennamen stimmen.
- **P2 behoben** bis auf N2. Die Tabellenzeile in der ersten Nachprüfung ist richtiggestellt.
- **P3 behoben.** B1, „Pass neu“ und W1 heißen „in der ersten Fassung dieses PR“.
- **P4 behoben.** Der Halbsatz zu `lange-pruefung.mjs` steht unter „Werkzeug“.

**Auftrag 2: der neue Diff**

- **`passSchliessen`** wartet auf nichts, das es nicht gibt (siehe S2 für die Grenze).
- **Pfeiltasten-Schleife** kann nicht hängen: Sie ist begrenzt, danach 5 s Frist. Ein falsches Ziel wird rot, weil Enter erst nach `aria-selected` am gesuchten Treffer kommt und danach Spiel und Adresse geprüft werden. Die Trefferliste war sofort und 300 ms später gleich.
- **Fall 4 prüft, was er sagt.**
  - Die Gegenprobe `mut-t` ändert nur den Weg aus dem anderen Tab (`replaceHash('games')` hinter einem Schalter in `app/earth-explorer.tsx:181` und `app/local-progress-store.ts:116–117`).
  - Sie wird genau an `spiel-auswahl.mjs:552` rot (`'#games' !== ''`), mit der Testdatei des Kopfs.
  - Ein stilles Grün über `about:blank` scheidet aus, weil Zeile 543 vorher `#games` verlangt.
- **Testdateien der Läufe 13:19 bis 13:22 UTC** sind die des Kopfs: `harness.mjs` und `spiel-auswahl.mjs` wurden zuletzt 13:18:53 und 13:19:23 UTC geändert, der erste Lauf startete 13:19:45.

**Auftrag 3: PR-Text gegen Diff und Protokoll**

- Zeiten und Dauern stimmen: 50,2 / 58,8 / 59,7 s; 29,8 / 38,2 / 38,0 s; `spiel-fokus` 12:22 bis 12:24; Firefox-Umbruch auf `0c1c1d2`; Gegenproben 10:51, 10:54, 11:38 bis 11:40, 11:47, 11:50, 12:20, 13:24.
- Seit `0c1c1d2` kein CSS geändert. Seit `5a93f94` keine Datei unter `app`, `components`, `lib`, `build`, `scripts`, `public`.
- Sechs Helfer-Anleitungen, sieben neue und zwei ergänzte Zeilen der Fehlerliste, zwei Sätze in `CLAUDE.md`: nachgezählt.
- `--liste` gibt für beide Namenslisten Exit 0.
- Keine Modellnamen in PR-Text, Titel und den drei neuen Betreffzeilen. Autor und Committer von `0642dee` stimmen.
- CHANGELOG-Eintrag in `0642dee`: Zahlen der Messwerte gehen auf (12 = 1 + 4 + 6 + 1; 6 = 1 + 2 + 3; 22 = 7 + 9 + 6). „Späte Funde“ und „Dauer“ stehen auf „folgt“, und `STATUS.md` sagt, wer nachträgt.
- `playground.mjs:94` prüft die zweite „Fortsetzen“-Karte; die Testnamen in `tests/spiel-adresse.test.mjs` passen zum Satz.

**Auftrag 4: gelten die Läufe auf `dist-f1` für den Endstand? Ja.**

- **Build:** Ein eigener Build des Kopfs `0642dee` aus dem Hauptordner (`vite build --outDir` ins Scratchpad) ist byte-gleich mit `dist-f1`, `diff -rq` leer. Keine App-Datei ist jünger als `dist-f1` (12:21:03 UTC).
- **Testdateien des großen Laufs:** `suites.mjs` importiert alle Suiten beim Start (12:31:26 UTC). Danach änderten sich nur `harness.mjs` (reiner Zusatz) und `spiel-auswahl.mjs`, die kein `full`-Lauf nutzt.
- **`offline-cold` und `spiel-fokus`:** Ihre Dateien sind seit vor den Läufen unverändert (`offline-cold.mjs` 12:22:49 UTC, Läufe ab 12:26:46).
- **`passSchliessen`** nutzt nur `spiel-auswahl`, und die läuft in der Prüfkette und in der Engine-Schnellprüfung mit.

## 5. Nicht geprüft

- Ergebnis von `pnpm run check` und CI auf GitHub (noch kein PR).
- Stresslauf der neuen Testschritte.
- Unit-Tests und Lint auf `0642dee` habe ich nicht selbst laufen lassen (laufen in der Prüfkette).
- Der Bericht des Vorausdenkens nur überflogen (Tabelle und Zahlen 23 von 59).
- Alles nach `0642dee`.

**Aufgeräumt:** Mein Vorschau-Server (Port 4481, PID 3432) ist beendet und nachgesehen. Meine Proben liefen 13:44:26 bis 13:44:50 UTC (drei Engines, je wenige Sekunden) neben `challenge` im großen Lauf. Die Builds liefen 13:49:32 bis etwa 13:50:20 UTC, der letzte neben der Lint-Phase der Prüfkette. Meine Dateien liegen im Scratchpad der Sitzung unter `np3/` (Probe `suche-probe.mjs`, Builds `dist-haupt`, `dist-kopf`, `dist-kopf2`).

## Ideen

1. **Platzhalter für die PR-Nummer.** In CHANGELOG, STATUS und BACKLOG `PR #NNN` schreiben und nach dem Anlegen ersetzen; ein Unit-Test oder der Push-Wächter hält `#NNN` an. Anlass: N1, elf Stellen mit einer noch nicht vergebenen Nummer.
2. **„Build-Kennung im Laufprotokoll“ (schon im BACKLOG) braucht den Zusatz „gleicher Ordner“.** Ein Build desselben Stands aus einer Kopie in einem anderen Ordner (mit verlinktem `node_modules`) ist nicht byte-gleich: Die Reihenfolge der Vorlade-Listen im Haupt-Chunk ändert sich, damit 35 Dateinamen. Zwei Builds in derselben Kopie sind unter sich gleich. Ein Vergleich über Ordner hinweg (Kopie, CI, Vercel) schlüge fälschlich an.

## Für meine Anleitung

1. **„Byte-gleich“ nur aus demselben Ordner prüfen:** `vite build --outDir <scratchpad>` im Hauptordner (schreibt nichts ins Repository, danach `git status`), nicht in einer `git archive`-Kopie. Die Kopie liefert andere Hash-Namen und sieht wie ein Unterschied aus (hier zuerst Fehlalarm).
2. **Bei einer Schleife im Test zählen, wie oft sie im echten Lauf läuft:** Kopie des Schritts mit Zähler gegen den Build, dazu ein zweiter Fall, der sie wirklich braucht. Eine Schleife mit null Durchläufen ist richtig, aber ungeprüft (S1).

---

## Was daraus wurde (Claude, 02.12.2026)

| Fund | Entscheidung | Wo |
|---|---|---|
| N1 PR-Nummer vor dem Anlegen | Nach dem Anlegen geprüft; weicht sie von 135 ab, werden alle Stellen geändert, bevor gemergt wird | PR, `CHANGELOG.md`, `STATUS.md`, `BACKLOG.md` |
| N2 zwei Commits fehlen im Satz zum großen Lauf | Schon während der Nachprüfung ergänzt: `7a19019` (Tests), `e8911aa` und `0642dee` (Unterlagen), `commitAmEnde` `0642dee`, Ergebnis aller acht Suiten mit Zeiten | PR-Text |
| N3 „dreimal“ | „viermal“ mit Link auf diesen Bericht; Messwerte im CHANGELOG um diese Nachprüfung ergänzt | PR-Text, `CHANGELOG.md` |
| N4 Vorschau auf altem Stand | `/vorschau` nach grünem `pnpm run check`, neue Bilder | PR-Text, Chat |
| S1 Pfeiltasten-Schleife läuft bei „Kreuz und quer“ nie | Wortlaut berichtigt (die Auswahl des Treffers ist vor dem Enter belegt; die Schleife hat der `schluss-pruefer` mit „Tier“ geprobt). Ein Fall mit mehreren Treffern kommt in den Werkzeug-PR | Tabelle der Nachprüfung 2, BACKLOG „Werkbank und Prüfwahl“ |
| S2 `passSchliessen` kennt nur einen Öffner | Freiwilliger Parameter `oeffner` beim BACKLOG-Punkt „Pass per Knopf schließen nur noch mit `passSchliessen`“ | BACKLOG |
| S3 „fünf Vorschläge“ ohne B3 | „ein Befund (B3) und fünf Vorschläge“ | PR-Text, `CHANGELOG.md` |
| Frage `diff -rq` | nach der Prüfkette | PR-Text |
| Frage Stresslauf | gemacht: `spiel-auswahl` in WebKit mit `QA_FRAME_DELAY_MS=150` nach der Prüfkette | PR-Text |
| Idee 1 Platzhalter für die PR-Nummer | BACKLOG, Werkzeug-PR | „Werkbank und Prüfwahl“ |
| Idee 2 Build-Kennung nur im gleichen Ordner | beim BACKLOG-Punkt „Build-Kennung im Laufprotokoll“ ergänzt | BACKLOG |
| Für meine Anleitung 1 und 2 | übernommen | `.claude/agents/schluss-pruefer.md` |
