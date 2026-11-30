---
name: nach-merge
description: Nach einem Merge nach test-live in WunderKompass – Test-Seite auf den neuen Stand prüfen, Beobachtung des PR beenden, Messwerte und Unterlagen nachführen, Vorausdenken starten, Arbeitsbranch neu aufsetzen und den Wechsel in einen neuen Chat ansagen.
---

# /nach-merge – Abschluss nach dem Merge

Der Merge ist erst fertig, wenn die Test-Seite den neuen Stand zeigt, die Unterlagen stimmen und der nächste Schritt klar ist.

1. **Merge bestätigen:** Der PR ist gemergt (GitHub, `pull_request_read`). Merge-Commit notieren.
2. **Test-Seite:** `list_deployments` (Vercel, Branch `test-live`; Team und Projekt aus `CLAUDE.md`, Abschnitt Vercel). Ist der Merge-Commit `READY`, den Link der Test-Seite in den Bericht. Wenn nicht (Tageslimit, Build-Fehler):
   - In `STATUS.md` unter „Adressen“ eintragen: „Test-Seite noch auf Stand `<sha>`“.
   - Im Bericht sagen. Nachgezogen wird mit dem nächsten Merge. Keine Deployments von Hand.
   - Bei einem Build-Fehler die Logs lesen. Ein Fehler im Build ist ein später Fund (Schritt 5).
3. **Beobachtung beenden:** `unsubscribe_pr_activity` für den PR. Erinnerungen, die nur diesem PR galten, löschen (`list_triggers`, dann `delete_trigger`).
4. **Arbeitsbranch neu aufsetzen:** Hat der Branch keine Commits mehr, die nicht in `test-live` stehen (`git log --oneline origin/test-live..HEAD` ist leer), dann `git fetch origin test-live && git checkout --no-track -B <branch> origin/test-live`. Sonst erst klären, was die übrigen Commits sind. Nichts verwerfen.
5. **Nachführen** (als erster Commit auf dem neuen Stand, er geht mit dem nächsten PR nach `test-live`):
   - `CHANGELOG.md`: *Dauer* des PR nachtragen (Stunden vom Beginn der Arbeit bis zum Merge, längere Pausen ehrlich nennen, z. B. Nutzungslimit), Messwerte vervollständigen. Späte Funde nach dem Merge zählen mit.
   - `STATUS.md`: Stand, Adressen, nächster Schritt mit Fundstellen, „Helfer beim Einstieg“, Startnachricht.
   - `BACKLOG.md`: Erledigtes abhaken oder streichen, aufgeschobene Punkte des PR mit Grund eintragen.
   - Gab es einen späten Fund oder einen Fund, der wiederkommen kann: eine Zeile in `docs/fehler-nicht-wiederholen.md` mit Gegenmittel. Bei einem späten Fund läuft vorher der `technik-pruefer` (`CLAUDE.md`, „Helfer müssen laufen“).
6. **Vorausdenken:** `technik-pruefer` im Hintergrund mit dem Auftrag „Vorausdenken“ (Punkt 9 seiner Anleitung), während der nächste Schritt beginnt. Seinen Bericht sofort als Datei in `docs/entwurf/` sichern. Kleines gleich umsetzen, Größeres dem Nutzer mit Empfehlung vorlegen.
7. **Bericht** in der festen Form (Was ist fertig? / Was kannst du dir ansehen? / Was musst du entscheiden? / Was kommt als Nächstes?), mit dem Link der Test-Seite und den Helfern, die mitgearbeitet haben.
8. **Neuer Chat:** Ausdrücklich sagen, ob jetzt ein neuer Chat sinnvoll ist (`CLAUDE.md`, „Neuer Chat“). Wenn ja: vorher `/sichern`, dann die Startnachricht aus `STATUS.md` nennen. Nie, solange in diesem Container noch Prüfungen laufen.
