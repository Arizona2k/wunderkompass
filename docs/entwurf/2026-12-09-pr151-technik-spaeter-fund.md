# Technik-Prüfung nach dem späten Fund in PR #151: „(Entwurf)“ im Text des Merge-Commits (09.12.2026)

Bericht des `technik-pruefer` (opus/high), ungekürzt bis auf die Überschriften (als Abschnitte gesetzt). Auftrag: Pflichtprüfung nach dem späten Fund (`CLAUDE.md`, Abschnitt Helfer). PR #151 wurde früh als Entwurf geöffnet, sein Titel endete auf „(Entwurf)“. Nach `ready_for_review` blieb der Titel stehen und wurde beim Merge zum Text des Merge-Commits `d777240` („Merge pull request #151 … / Werkzeug-PR W: … (Entwurf)“). Seine Proben (99 gemergte Titel) liefen im Container; die Ergebnisse stehen hier.

**Ergebnis:** Keine Prüfung liest den PR-Titel auf Zustandswörter. Das wirksamste Gegenmittel ist eine kleine Titelprüfung im Beleg-Wächter beim Merge, nicht im Text-Wächter beim Anlegen.

## Befunde

1. **Warum es niemand bemerkt hat** (bald)
   - Text-Wächter `.claude/hooks/text-waechter.mjs:7-15`: Er prüft am Titel nur drei Dinge: ob er als Datei kommt, ob Modellnamen drinstehen und ob genannte Suitennamen es gibt.
   - Beleg-Wächter `.claude/hooks/beleg-waechter.mjs:306-309`: Vor dem Merge liest er den ganzen PR (`prLesen`, Zeile 222), samt `title`. Er prüft aber nur `#NNN` in den Dateien (`platzhalterPruefen`, Zeile 247), die Basis und die Läufe.
   - `/pr` (`.claude/skills/pr/SKILL.md:10`): beschreibt `ready_for_review`, sagt aber nichts zum Titel. „(Entwurf)“ war deine eigene Zutat, `/pr` schlägt sie nicht vor.
   - `schluss-pruefer`, Punkt 7: prüft im PR-Text nur Modellnamen. Als er prüfte, war der PR noch ein Entwurf und der Titel stimmte. Falsch wurde er erst durch `ready_for_review`. Nach Punkt 11 zählt das nicht gegen ihn.
   - Repo-Einstellung belegt den Weg in den Merge-Commit: `gh api repos/Arizona2k/wunderkompass --jq .merge_commit_message` ergibt `PR_TITLE`.
   - **Später Fund?** Ja, formal: Er fiel erst nach dem Merge auf (Arbeitsablauf, Punkt 7). Er gehört also in die Messwerte von PR #151, mit dem Hinweis „nur Commit-Text, ohne Folgen“.

2. **Gegenmittel** (bald)
   - **Besser als (a):** Fall im Beleg-Wächter, für Merge und Auto-Merge (Zeilen 306 und 315). Etwa fünf Zeilen, ohne zusätzlichen API-Aufruf, weil `pr.title` schon geladen ist. Muster: `/\((Entwurf|Zwischenstand[^)]*|WIP|Draft)\)\s*$|^\s*\[?(WIP|Draft)\b|#NNN\b/i`.
     - Dazu Fälle in `tests/haken.test.mjs` und eine Gegenprobe.
     - Warum hier: Er prüft dort, wo der Titel zum Commit-Text wird. Er fängt auch Titel, die später per PATCH oder auf GitHub geändert wurden.
     - Im Entwurfszustand ist „(Entwurf)“ wahr. Ein Halt beim Anlegen (a) wäre dort eher ein Fehlalarm.
   - **Probe auf Fehlalarme:** Ich habe das Muster gegen alle 99 gemergten Titel nach `test-live` laufen lassen. Einziger Treffer ist #151. „Entwurf „Kniffliger spielen““ (#106) und „Bauplan-Entwurf“ treffen nicht, weil nur die Klammer am Ende zählt.
   - **Squash-`commit_title`:** nicht nötig. `/nach-merge`, Schritt 4, verlangt einen eigenen Titel mit „(#n)“, und der Text-Wächter liest ihn schon. Der Fall im Beleg-Wächter prüft `pr.title`, und der zählt bei Squash mit eigenem Titel nicht.
   - (b) nur ein Satz ist laut „Neue Regel nur mit Prüfung“ zweite Wahl. (c) gar nichts reicht nicht, denn der Fehler kann wiederkommen.
   - **Fehlerliste:** Sie hat 36 485 Bytes und liegt damit schon über der Hinweisgrenze von 36 000. Darum keine neue Zeile, sondern die Lehre an die Zeile „Platzhalter blind ersetzt“ (Zeile 116) anhängen, als „Zustand im Titel“.

3. **Verwandte Lücken** (klein)
   - `#NNN` im Titel: Der Beleg-Wächter sucht `PLATZHALTER` nur in CHANGELOG, STATUS und BACKLOG (Zeile 247). Im Verlauf gibt es keinen Fall. Das Muster oben deckt es mit ab.
   - „WIP“ und „Zwischenstand“: In den 99 Titeln und in allen Merge-Texten von `test-live` (`git log origin/test-live --merges --format='%h %b'`) kommen sie nicht vor. Kein Beleg für einen eigenen Fall, sie laufen im selben Muster mit.
   - Der PR-Text landet nicht im Merge-Commit (`PR_TITLE`). Dort besteht keine Lücke.

**Empfehlung:** Den Fall im Beleg-Wächter (Merge und Auto-Merge) mit Test und Gegenprobe bauen. Dazu einen Halbsatz in `/pr`, Schritt 1, etwa: „Titel ohne Zustand, den zeigt GitHub“. Das ist genau ein Satz, der auf den Haken verweist.

**Geprüft:** Fehlerliste ganz gelesen, `CLAUDE.md`, beide Haken, `/pr`, `/nach-merge` (Squash), `schluss-pruefer` (Punkte 1 und 7), Merge-Einstellungen des Repositorys, 99 PR-Titel, Merge-Texte von `test-live`.

**Nicht geprüft:** Ob Vercel die Commit-Nachricht anders anzeigt als den Text von `d777240` (kein Zugang nötig, für die Folgen unerheblich).

## Ideen

- keine

## Für meine Anleitung

1. Punkt 3 um diesen Schritt ergänzen: „Bevor du einen neuen Haken-Fall vorschlägst, sieh nach, welche Daten der Haken an der Stelle schon geladen hat (z. B. `prLesen`). Ein Fall ohne zusätzlichen Aufruf ist dann meist der verhältnismäßige.“

## Was daraus wurde

- **Befund 1:** Claude hat die Aussagen am Code nachgesehen (`prLesen` lädt den ganzen PR samt `title`, Einstellung `merge_commit_message` ist `PR_TITLE`). Der Fund zählt als später Fund in den Messwerten von PR #151, mit „ohne Folgen“.
- **Befund 2:** gebaut wie empfohlen: `titelPruefen` im Beleg-Wächter für Merge und Auto-Merge, mit dem vorgeschlagenen Muster. Dazu Fälle in `tests/haken.test.mjs` (hält bei „(Entwurf)“, „(Zwischenstand, Tests rot)“, „WIP:“ und „PR #NNN“ an, lässt „Bauplan-Entwurf“ und „Entwurf „Kniffliger spielen““ frei) und vier Gegenproben (`pr151-titel-merge`, `pr151-titel-auto-merge`, `pr151-titel-klammer-ueberall`, `pr151-titel-gross-klein`). Nach der Schlussprüfung (K1 bis K3) halten auch „(Entwurf, …)“, „[Entwurf]“ und „Entwurf:“ an, `#NNN` in Backticks zählt im Titel nicht, mit fünf weiteren Gegenproben `pr151-titel-*`. Halbsatz in `/pr`, Schritt 1. Die Lehre steht an der Zeile „Platzhalter blind ersetzt“ der Fehlerliste, keine neue Zeile.
- **Befund 3:** `#NNN` im Titel läuft im selben Muster mit; für „WIP“ und „Zwischenstand“ kein eigener Fall.
- **Für meine Anleitung 1:** übernommen in `.claude/agents/technik-pruefer.md`: „welche Daten der Haken an der Stelle schon geladen hat“. Abweichend vom Vorschlag nicht in Punkt 3 (dort geht es um Unterlagen gegen Wirklichkeit), sondern im Abschnitt „Aus Fehlern lernen und vorausdenken“ neben „Bauplan prüfen“, wo es um Vorschläge geht.
- **Zahl der Titel (Schlussprüfung PR #152, V1):** Die 99 Titel oben waren eine Seite der API (`per_page=100`, #52 bis #151). Nach `test-live` gemergt sind 141 PRs, 151 PRs gibt es insgesamt. Die Schlussprüfung hat das Muster gegen alle 151 Titel laufen lassen, Claude das spätere, breitere Muster ebenso: Einziger Treffer bleibt #151. Die Lehre steht in der Anleitung des `technik-pruefer` („Listen von GitHub über alle Seiten“).
