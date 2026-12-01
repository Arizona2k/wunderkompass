---
name: nach-merge
description: Nach einem Merge nach test-live in WunderKompass – Test-Seite auf den neuen Stand prüfen, Beobachtung des PR beenden, Messwerte und Unterlagen nachführen, Vorausdenken starten, Arbeitsbranch neu aufsetzen und den Wechsel in einen neuen Chat ansagen.
---

# /nach-merge – Abschluss nach dem Merge

Der Merge ist erst fertig, wenn die Test-Seite den neuen Stand zeigt, die Unterlagen stimmen und der nächste Schritt klar ist.

1. **Merge bestätigen:** Der PR ist gemergt (`gh api repos/Arizona2k/wunderkompass/pulls/<n> --jq '.merged, .merge_commit_sha'`). Merge-Commit notieren. Dazu die Dauer der Jobs aus der letzten CI des PR gegen `timeout-minutes` in `.github/workflows/quality.yml` stellen (Befehl in `.claude/agents/technik-pruefer.md`, Punkt 2): Puffer unter einem Viertel kommt ins BACKLOG (Paketspiegel, 01.12.2026: Pflicht-Check in einem Tag von 8:36 auf 12:28 bei 20 Minuten Grenze).
2. **Test-Seite:** `list_deployments` (Vercel, Branch `test-live`; Team und Projekt aus `CLAUDE.md`, Abschnitt Vercel). Ist der Merge-Commit `READY`, den Link der Test-Seite in den Bericht. Wenn nicht (Tageslimit, Build-Fehler):
   - In `STATUS.md` unter „Adressen“ eintragen: „Test-Seite noch auf Stand `<sha>`“.
   - Im Bericht sagen. Nachgezogen wird mit dem nächsten Merge. Keine Deployments von Hand.
   - Bei einem Build-Fehler die Logs lesen. Ein Fehler im Build ist ein später Fund (Schritt 5).
3. **Beobachtung beenden:** `unsubscribe_pr_activity` für den PR. Erinnerungen, die nur diesem PR galten, löschen (`list_triggers`, dann `delete_trigger`).
4. **Arbeitsbranch neu aufsetzen:** Zuerst `git fetch origin test-live` (sonst vergleicht der nächste Schritt mit dem alten Stand). Hat der Branch dann keine Commits mehr, die nicht in `test-live` stehen (`git log --oneline origin/test-live..HEAD` ist leer), dann `git checkout --no-track -B <branch> origin/test-live`. Sonst erst klären, was die übrigen Commits sind. Nichts verwerfen.
   - **Nach einem Squash-Merge** bleiben die alten Commits auf dem Branch; `origin/test-live..HEAD` ist darum nicht leer. Neu aufsetzen unter demselben Namen ginge nur mit Force-Push, und den hält der Push-Wächter an. Stattdessen:
     1. `git fetch origin test-live`, dann `git -c user.name=Claude -c user.email=noreply@anthropic.com merge --no-edit -m "Stand von test-live nach dem Squash übernommen" -m '<Abschlusszeilen>' origin/test-live`.
     2. Belegen, dass der Branch jetzt nichts mehr hat, was nicht in `test-live` steht: `git diff --quiet origin/test-live HEAD && echo gleich`. Diese Probe nach dem Merge stimmt auch, wenn inzwischen ein anderer PR gemergt wurde. Kommt nicht „gleich“: anhalten und klären.
     3. Der Nachführ-Commit (Schritt 5) kommt obendrauf. Ein weiterer PR von diesem Branch wird wieder als Squash gemergt, nie normal: Sonst kämen die alten Commits nach `test-live`. Darum:
        - In den PR-Text die Zeile „Nur als Squash mergen (alte Commits mit Modellnamen auf dem Branch)“, weil auf GitHub auch der normale Merge erlaubt ist.
        - Kein Auto-Merge für diesen PR (wie der Endpunkt die Merge-Art setzt, ist nicht erprobt).
        - Merge (stehendes „ok“, `CLAUDE.md`, „Git“), Titel mit „ (#<n>)“ und eigener Text mit den Abschlusszeilen, je als Datei außerhalb des Repositorys (nie die Voreinstellung des Repositorys, die alle Betreffzeilen übernimmt): `gh api -X PUT repos/Arizona2k/wunderkompass/pulls/<n>/merge -f merge_method=squash -f sha=<volle SHA des PR-Kopfs> -F commit_title=@<titel.txt> -F commit_message=@<text.md>`
        - `STATUS.md` führt den Branch unter „nie normal mergen“. Der nächste Chat beginnt auf seinem eigenen Branch ab `test-live`.
5. **Nachführen:** `STATUS.md` und `BACKLOG.md` stehen schon im PR auf dem Stand nach dem Merge (nächster Schritt, „Helfer beim Einstieg“, Startnachricht, Erledigtes gestrichen). Nach dem Merge kommt nur noch dazu, was erst jetzt feststeht:
   - `CHANGELOG.md`: *Dauer* des PR (Stunden vom Beginn der Arbeit bis zum Merge, längere Pausen ehrlich nennen, z. B. Nutzungslimit), Messwerte vervollständigen. Späte Funde nach dem Merge zählen mit. Bleiben im CHANGELOG Messwerte offen („folgt“, z. B. Dauer eines Nachführ-PR vor dem Chatwechsel), steht in `STATUS.md` unter „Nächster Schritt“ die Zeile „Messwerte offen: PR #n“, und der nächste Arbeits-PR trägt sie nach; ein eigener Nachtrag-PR nur dafür entfällt (Schlussprüfung PR #132, 01.12.2026).
   - `STATUS.md`: Adressen (Stand der Test-Seite), späte Funde.
   - Dieser Commit geht mit dem nächsten PR nach `test-live`. Gibt es schon einen offenen PR (z. B. den nächsten Schritt), dorthin. Steht ein Chatwechsel an und gibt es keinen offenen PR, vorher einen kleinen PR mit genau diesem Commit öffnen (`CLAUDE.md`, „Übergabe beim Chatwechsel“: gemergt oder in einem offenen PR).
   - Gab es einen späten Fund oder einen Fund, der wiederkommen kann: eine Zeile in `docs/fehler-nicht-wiederholen.md` mit Gegenmittel. Bei einem späten Fund läuft vorher der `technik-pruefer` (`CLAUDE.md`, „Helfer müssen laufen“).
6. **Vorausdenken:** nach einem PR mit App-, Inhalts-, Test- oder Werkzeugänderung (nicht nach reinen Unterlagen), höchstens einmal am Tag: `technik-pruefer` im Hintergrund mit dem Auftrag „Vorausdenken“ (Punkt 9 seiner Anleitung), während der nächste Schritt beginnt. Seinen Bericht sofort als Datei in `docs/entwurf/` sichern. Kleines gleich umsetzen, Größeres dem Nutzer mit Empfehlung vorlegen.
7. **Bericht** in der festen Form (Was ist fertig? / Was kannst du dir ansehen? / Was musst du entscheiden? / Was kommt als Nächstes?), mit dem Link der Test-Seite und den Helfern, die mitgearbeitet haben.
8. **Neuer Chat:** Ist damit alles fertig (`CLAUDE.md`, „Neuer Chat“), kommt immer ein neuer Chat: vorher `/sichern`, dann „Jetzt neuen Chat starten“ und die Startnachricht aus `STATUS.md`. Läuft noch eine Prüfung oder ein Helfer, oder ist ein Nachführ-PR noch offen: erst das zu Ende bringen, dann ansagen.
