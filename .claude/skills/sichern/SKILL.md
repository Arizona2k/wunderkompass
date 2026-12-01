---
name: sichern
description: Alles in WunderKompass sichern, was beim Nutzungslimit oder beim Chatwechsel verloren ginge – alle Ordner und Branches committen und pushen, Helferberichte als Datei ablegen, STATUS.md nachführen. Bei einem genannten Limit-Stand, vor einem neuen Chat und an jedem Meilenstein.
---

# /sichern – nichts geht verloren

Wann: Der Nutzer nennt einen Stand seines Nutzungslimits (z. B. „90 %“), ein neuer Chat steht an, ein Meilenstein ist erreicht, oder der Sicherungs-Wächter meldet etwas. Claude sieht das Limit nicht. Darum lieber einmal zu oft sichern.

1. **Alle Ordner:** `git worktree list`. In jedem Ordner `git status --short`. Was zur Arbeit gehört, committen, auch halb Fertiges. Die Betreffzeile sagt ehrlich, dass es ein Zwischenstand ist, z. B. „… (Zwischenstand)“. Vorher `git diff --check`. Commit wie immer mit `git -c user.name=Claude -c user.email=noreply@anthropic.com commit` und den Abschlusszeilen. Scratch-Dateien gehören nicht ins Repository.
2. **Alle Branches pushen:** `git log --branches --not --remotes --oneline` zeigt, was noch nirgends liegt. Jeden dieser Branches einzeln und ausgeschrieben pushen: `git push -u origin claude/<name>`. Nie nach `main` oder `test-live`. Ein Branch ohne PR ist auf GitHub sicher, Vercel baut ihn nicht.
3. **Helferberichte:** Jeder fertige Bericht liegt als Datei in `docs/entwurf/` (Kopf: Helfer, Modell, Datum, Auftrag). Bei Helfern, die noch laufen, in `STATUS.md` notieren, woran sie arbeiten, damit der nächste Chat den Auftrag neu geben kann.
4. **Entscheidungen:** Bei einem Chatwechsel kommen Entscheidungen und aufgeschobene Kleinigkeiten aus dem Arbeitsprotokoll (`.superpowers/`, nicht in Git) als Entscheidungsliste nach `docs/entwurf/`. Wünsche und Regeln des Nutzers aus dem Chat gehören sofort in `CLAUDE.md`, Ideen ins `BACKLOG.md` unter „Ideen-Sammlung“.
5. **Laufende Prüfungen:** nie abbrechen. Läuft ein Beleg-Lauf (Prüfkette, große Suiten), während du sicherst: nur Unterlagen committen (Übertragsregel, `docs/fehler-nicht-wiederholen.md`; dann schreibt `pnpm run check` den Beleg trotzdem, Pfadliste `uebertragbar` in `scripts/beleg.mjs`) und im PR-Text sagen, dass ein Sicherungs-Commit in den Lauf fiel; berührt die Sicherung Code, Inhalte oder Tests, erst nach dem Lauf committen. Das gilt nur für den Ordner des Laufs; ein Nebenordner hat seinen eigenen Stand. Droht das Limit, geht Sichern vor, und der Lauf wird danach wiederholt. In `STATUS.md` notieren, was läuft (Befehl, Stand), dass Scratchpad und Protokolle beim Chatwechsel verloren gehen und dass das Ergebnis im neuen Chat neu zu holen ist (CI-Lauf nachsehen oder lokal wiederholen).
6. **`STATUS.md`:** Stand, offene PRs mit Link, offene Fragen, nächster Schritt mit Fundstellen, „Helfer beim Einstieg“, Startnachricht. Committen und pushen (Schritt 1 und 2).
7. **Prüfen:** `git log --branches --not --remotes --oneline` ist leer, und `git status --short` ist in jedem Ordner leer oder enthält nur Scratch-Dateien.
8. **Kurz melden:** was wo gesichert ist und was als Nächstes käme. Bei einem Stand ab etwa 90 %: nichts Neues mehr starten und auf das „Go“ des Nutzers warten (`docs/fehler-nicht-wiederholen.md`, Limits).
