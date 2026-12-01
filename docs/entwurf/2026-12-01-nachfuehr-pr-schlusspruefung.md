# Schlussprüfung Nachführ-PR #132 (Start-Haken, Messwerte PR #131)

Stand 01.12.2026. `schluss-pruefer` (fable / high) auf dem Kopf `d28a537`, Basis `f44b7b2` (Merge von PR #131). Gekürzte Fassung des Berichts mit allen Befunden; was Claude daraus gemacht hat, steht jeweils dahinter.

**Ergebnis:** bereit mit kleinen Punkten. Nichts blockiert.

## Vor dem Merge beheben (sollte)

- **S1 – `BACKLOG.md`: Der Eintrag „`session-start.sh` ohne Testfall“ widersprach dem PR.** Der PR legt einen Testfall an, die Zeile blieb stehen.
  → Zeile auf den Rest gekürzt (Node-Zeile in `CLAUDE_ENV_FILE`, Installation nur bei geänderter Prüfsumme, Hinweis vor der Installation).
- **S2 – Die drei „folgt“ im CHANGELOG hatten keinen Abnehmer.** `STATUS.md` sagte dem nächsten Chat nichts vom Nachtragen. Bisher brauchte jeder Nachtrag einen eigenen PR (#128 für #127, #130 für #129, dieser für #131).
  → „Funde vor dem PR“ eingetragen. `STATUS.md` führt „Messwerte offen: PR #132“, der Fleisch-Paket-2-PR trägt späte Funde und Dauer nach. `/nach-merge` (Schritt 5) sagt das jetzt allgemein (Idee 1).

## Klein

- **K1 – CHANGELOG: „1:11 Minuten“ beim Pflicht-Check.** Das Job-Log 142914044579 meldet 1:10 min; 71 s ist die Wanduhr des Schritts.
  → auf 1:10 korrigiert.
- **K2 – Der neue Test prüfte drei Dinge nicht** (geprobt in einer Kopie): Cloud-Schutz entfernt, Hinweis hinter die Installation verschoben, `cd "${CLAUDE_PROJECT_DIR:-.}"` entfernt – jeweils grün. Ohne `cd` liefe im CI-Checkout `pnpm install --frozen-lockfile` am echten Repository.
  → Der Test startet den Haken jetzt im leeren Ordner `LEER` und ruft ihn zusätzlich ohne `CLAUDE_CODE_REMOTE` auf. Gegenproben: ohne Cloud-Schutz rot, ohne `cd` rot. Die Reihenfolge „Hinweis vor der Installation“ bleibt ungetestet (BACKLOG, S1): Ein Fall mit scheiternder Installation riefe `pnpm` echt auf, und ein Ersatz-`pnpm` würde im Container von `/opt/node24/bin` verdeckt.
- **K3 – `STATUS.md`: „Nachträge PR #128 bis #130 (`autoCompactWindow: 300000`)“.** Nur #129 brachte die Einstellung, #128 und #130 waren Messwert-Nachträge.
  → berichtigt.
- **K4 – Fehlerliste: „erinnert nach jeder Zusammenfassung“** ohne „in der Cloud“.
  → ergänzt.

## Fragen

- **F1 – Kommt der Hinweis rechtzeitig an?** Der alte Hinweis war schon deutsch und kam auf demselben Weg, trotzdem war die erste Meldung englisch.
  → Geklärt am eigenen Verlauf: Nach der Zusammenfassung um 20:45 Uhr stand der neue Text gleich im Verlauf, die erste Meldung danach war deutsch. Der alte Text nannte Deutsch nicht ausdrücklich. Eine Beobachtung, in der Fehlerliste vermerkt.
- **F2 – Wer schrieb `node_modules/.session-start.sha256` um 19:45:17 UTC neu?**
  → Der Start-Haken selbst bei dieser Zusammenfassung. Die Prüfsumme umfasst `.claude/hooks/session-start.sh`, das zwei Minuten vorher geändert worden war. Der Haken lief darum einmal `pnpm install --frozen-lockfile` im Hauptordner, wie vorgesehen. Kein Testentwurf ohne `CLAUDE_PROJECT_DIR`.

## Geprüft und in Ordnung (Auszug)

- **Start-Haken.** Ausgabe bei `compact` = alter Text plus der neue Satz (ohne `$`, Backtick oder Backslash). Bei `startup`, `resume`, `clear`, `{}`, kaputtem JSON und leerer Eingabe: Exit 0, still. Ohne `CLAUDE_CODE_REMOTE`: still. `bash -n` ist sauber.
- **Neuer Test.**
  - Gegen den alten Haken rot. Sechs absichtliche Fehler sind alle rot.
  - Er installiert nichts und schreibt nur in seinen `mkdtemp`-Ordner.
  - Auf dem CI-Runner (`ubuntu-24.04`, Node 24) gibt es `bash` und `sha256sum`.
- **Unterlagen gegen GitHub.**
  - Merge von #131 um 20:41 Uhr; auf `427aea1` sind Pflicht-Check und beide Engine-Schnellprüfungen grün, Vercel meldet für `f44b7b2` „success“.
  - Spiegelwerte gegen die Job-Logs: Firefox und WebKit nahmen Azure, der Pflicht-Check lief auf AWS (offizieller Spiegel vorn), kein „Ign:“.
  - Die Dauer „17:03 bis 20:41 Uhr“ passt zu Commit `276d9498`.
- **Git.** Autor und Committer sind Claude, `git diff --check` ist sauber, keine offenen PRs, keine Modellnamen im PR-Text.

## Nicht geprüft

- Die Prüfkette auf `d28a537` lief noch.
- CI für den PR (noch nicht offen).
- Die Wirkung im echten Programm (siehe F1).
- Die Angaben aus dem Chat („englisch“, „20:11 statt 20:10“).

## Ideen

1. **Messwerte ohne eigenen Nachtrag-PR.** → umgesetzt in `/nach-merge` und `STATUS.md`. Einen Unit-Test auf „folgt“ im CHANGELOG gibt es nicht: Tests auf Berichte schließt `CLAUDE.md` aus („Tests“).
2. **Uhrzeit prüfen statt erinnern** (Stop-Haken `sicherung.mjs`). → ins BACKLOG, erst wenn trotz Start-Haken wieder eine geschätzte Uhrzeit vorkommt.

## Für meine Anleitung

1. Bei einem PR, der einen Test oder ein Gegenmittel für einen Haken nachliefert, `BACKLOG.md` nach dem Dateinamen des Hakens durchsuchen.
2. Bei Nachführ-PRs prüfen, ob „folgt“ im eigenen CHANGELOG-Eintrag einen Abnehmer in `STATUS.md` hat. CI-Dauern: Maßgeblich ist die Meldung des Skripts, nicht die Wanduhr des Schritts.

→ beide übernommen in `.claude/agents/schluss-pruefer.md` (Prüfliste, Punkte 9 und 10).
