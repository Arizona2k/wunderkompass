---
name: vorschau
description: Eine sichtbare Änderung in WunderKompass auf die Vorschau bringen (Branch vorschau, eigener Vercel-Build), warten bis sie fertig ist, kurz prüfen und den Link mit dem richtigen Hinweis an den Nutzer schicken.
---

# /vorschau – Stand auf die Vorschau bringen

Die Vorschau zeigt dem Nutzer eine sichtbare Änderung vor dem Merge auf seinen Geräten. Es gibt nur eine; die neueste Runde ersetzt die vorige, auch die eines anderen Chats.

1. **Nur wenn alles stimmt:**
   - Die Änderung ist sichtbar. Unterlagen, Tests und Werkzeuge kommen nicht auf die Vorschau.
   - `pnpm run check` ist für genau diesen Stand grün.
   - `git status --short` ist leer. Gezeigt wird `HEAD`, nicht Ungespeichertes.
   - `HEAD` ist gepusht.
   - `vercel.json` in `HEAD` enthält `"vorschau": true`. Fehlt es, erst `test-live` in den Arbeitsbranch holen.
   - Eine Runde je Stand: vor dem PR-Link und nach größeren Korrekturen noch einmal, nicht nach jedem Commit (Tageslimit von Vercel, `CLAUDE.md`, Abschnitt Vercel).
2. **Neuer Commit auf `vorschau`**, ohne Force-Push, mit genau den Dateien von `HEAD`. Die `&&` sind wichtig: Schlägt ein Teil fehl, wird nichts gepusht (ein leerer Wert vor dem Doppelpunkt würde den Branch löschen). Die Abschlusszeilen sind dieselben wie bei jedem Commit.
   ```bash
   git fetch origin vorschau && V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree 'HEAD^{tree}' -p origin/vorschau -m "Vorschau: <Thema>, Stand $(git rev-parse --short HEAD)" -m '<Abschlusszeilen>') && git push origin "$V":refs/heads/vorschau
   ```
   - Fehlt `vorschau` auf GitHub (der Fetch meldet einen Fehler), einmal mit `-p origin/<Arbeitsbranch>` statt `-p origin/vorschau` anlegen (`HEAD` ist dort gepusht, Voraussetzung oben). `-p HEAD` hält der Push-Wächter an: Eltern nur aus `origin/…`.
   - Ein neuer Commit muss es sein: Einen Commit, der schon auf `claude/...` lag, baut Vercel auf `vorschau` nicht.
   - `vorschau` ist nur zum Anzeigen da: nie als Basis nehmen, nie mergen.
3. **Warten, bis der Build fertig ist:** `list_deployments` (Vercel; Team und Projekt aus `CLAUDE.md`, Abschnitt Vercel), bis der neue Commit `READY` ist. Nicht im Takt nachfragen. Lieber in der Zwischenzeit etwas anderes tun und dann einmal nachsehen.
   - Schlägt der Build fehl: die Build-Logs lesen, Ursache beheben, eine neue Runde.
   - Ist das Tageslimit erreicht: Screenshots reichen. Die Vorschau zieht mit der nächsten Runde nach. Im Bericht sagen.
4. **Kurz prüfen:** `node tests/browser/run.mjs --suite smoke --base <Vorschau-Adresse>` und ein Bild der geänderten Stelle selbst ansehen.
5. **Link schicken**, mit diesem Hinweis in einfachen Worten:
   - Die Vorschau ist nur zum Ansehen, nicht an Kinder weitergeben. Kinder benutzen die Test-Seite.
   - Die Vorschau hat einen eigenen Entdeckerpass (je Gerät). Was dort gesammelt wird, bleibt dort.
   - Sagen, was es dort zu sehen gibt und wo (zum Beispiel: „Tiere → Tierdetektiv – neue Spuren“).
