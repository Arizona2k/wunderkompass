# Schlussprüfung PR #152 „Nachführung zu PR #151: Beleg-Wächter hält PR-Titel mit Zustand an“

Bericht des `schluss-pruefer` (fable/high), ungekürzt. Seine Proben lagen im Scratchpad und gehen mit dem Chat verloren; die Ergebnisse stehen unten. Was daraus wurde, steht am Ende.

Geprüfter Kopf `9521fa9`, Basis `origin/test-live` = `d777240`, Stufe `high`, 13:28 bis 13:46 Uhr. Der Kopf ist am Ende unverändert, die Arbeitskopie sauber.

## 1. Ergebnis

Bereit mit kleinen Punkten: Der Code tut, was er soll, und nichts blockiert. Vor dem Merge sollten drei Sätze in PR-Text und CHANGELOG stimmen (V1 bis V3).

## 2. Befunde

### Blockierend

Keine.

### Vor dem Merge beheben

**V1 – „alle 99 gemergten Titel“ ist nur eine Seite der API.**
- Stellen: PR-Text Zeile 6, Bericht `docs/entwurf/2026-12-09-pr151-technik-spaeter-fund.md` (Befund 2 und „Geprüft“).
- Die Liste des `technik-pruefer` (titel.tsv im Scratchpad) reicht von #52 bis #151, also eine Seite mit `per_page=100`.
- Nach `test-live` gemergt sind 141 PRs (147 mit `main`, 151 PRs insgesamt).
- Das Ergebnis hält: Ich habe das Muster aus der Hakendatei gegen alle 151 Titel laufen lassen, einziger Treffer ist #151.
- Vorschlag: im PR-Text „gegen alle 141 nach `test-live` gemergten Titel (in der Schlussprüfung nachgezählt, dazu alle 151 PR-Titel)“, und eine Zeile unter „Was daraus wurde“ im Bericht.

**V2 – „alle 12 Stände grün“ stimmt nicht mit den Läufen überein.**
- Stellen: `CHANGELOG.md`, Zeile „Messwerte von PR #151“, und PR-Text Zeile 5.
- PR #151 hat 12 Commits, aber nur 10 haben Check-Läufe: je 4, alle `success` oder `skipped`, `run_attempt` 1, keine Wiederholung.
- `7f884fe` und `a33ae0f` (Stufen-Tabelle, nur Unterlagen) lagen vor dem Öffnen des PR (10:44 Uhr) und haben keinen Lauf.
- Vorschlag: „alle 10 Stände mit CI-Lauf grün“.
- Der späte Fund (1) und die Dauer stimmen: `fd2ba32` 10:10:08, `d777240` 13:11:06, kein roter Lauf auf einem Zwischenstand, Vercel-Status an `d777240` „success“.

**V3 – Haken „Passende Helfer gefragt (… Code …)“ ist angekreuzt, aber kein `code-pruefer` lief.**
- Stelle: PR-Text Zeile 18.
- Die Protokolle der Sitzung zeigen für diesen PR nur den `technik-pruefer` (13:16 Uhr, vor dem Bau; er schlug das Muster vor) und mich.
- `docs/helfer-einsatzplan.md` verlangt den `code-pruefer` bei „Jede Code-Änderung, vor dem PR“.
- Vorschlag: ihn auf dem kleinen Diff laufen lassen, oder in „Gelaufen:“ ehrlich schreiben, dass er nicht lief und was stattdessen geprüft wurde (14 Gegenproben der Schlussprüfung, siehe unten).

### Klein

**K1 – Deutsche Geschwister des echten Falls gehen durch.**
- Stelle: `.claude/hooks/beleg-waechter.mjs:81`.
- Geprobt: „Hülle 3a (Entwurf, CI läuft)“, „Entwurf: Hülle 3a“ und „[Entwurf] Hülle 3a“ bleiben frei.
- Die englischen Formen „[Draft] …“ und „WIP: …“ halten an, kommen aber in 151 Titeln nie vor.
- Fehlerliste („solange der Titel einen Zustand … trägt“) und Haken-Tabelle versprechen mehr, als das Muster hält; der Kopfkommentar ist genau.
- Vorschlag, an den echten Daten geprobt (trifft von 151 Titeln nur #151, hält die sechs Halte-Titel des Tests, lässt die sechs freien frei, auch „Entwurf „Kniffliger spielen““ und „Bauplan … (Entwurf für 3b2)“):
  `/\((?:(?:Entwurf|Zwischenstand)(?:,[^)]*)?|Zwischenstand[^)]*|WIP|Draft)\)\s*$|^\s*(?:\[(?:Entwurf|WIP|Draft)\]|Entwurf\s*:|\[?(?:WIP|Draft)\b)|#NNN\b/i`
- Sonst die Grenze im Kopfkommentar nennen („nicht abgedeckt: …“).

**K2 – Zwei Grenzen des Musters hält kein Testfall fest.**
- Stelle: `tests/haken.test.mjs:1652`, die freien Titel.
- Gegenprobe „WIP/Draft überall“ (ohne `^`) bleibt grün.
- Gegenprobe `Entwurf[^)]*` bleibt grün.
- Vorschlag: zwei freie Titel dazu, etwa „Regel gegen WIP im Titel“ und „Bauplan für die Hülle (Entwurf für 3b2)“. Wird K1 übernommen, dazu „(Entwurf, CI läuft)“ als Halte-Titel.

**K3 – `#NNN` in Backticks hält im Titel an, in den Dateien nicht.**
- Geprobt: „Beleg-Wächter hält `#NNN` und Zustand im Titel an“ ergibt Halt.
- `platzhalterPruefen` (Zeile 276) nimmt Backticks aus („so steht die Regel selbst da“).
- Für einen Werkzeug-PR über den Platzhalter ist so ein Titel naheliegend.
- Vorschlag: im Titel ebenso `replace(/`[^`]*`/g, '')` vor der Suche nach `#NNN`, oder die Abweichung im Kommentar nennen.

**K4 – Der Bericht nennt eine Gegenprobe, die es nicht gibt.**
- Stelle: `docs/entwurf/2026-12-09-pr151-technik-spaeter-fund.md`, „Was daraus wurde“, Befund 2: „die Gegenprobe `pr151-titel-zustand`“.
- Es sind vier: `pr151-titel-merge`, `-auto-merge`, `-klammer-ueberall`, `-gross-klein`.

**K5 – „Funde vor dem Merge: folgt“ im eigenen CHANGELOG-Eintrag.**
- Die Zahl steht vor dem Merge fest (wie im Eintrag von PR #151) und kann mit den Funden dieser Prüfung gleich hinein.
- `STATUS.md` sagt immerhin, wer nachträgt („alle drei“ mit dem nächsten PR); dann dort „zwei“.

### Stil

- **S1:** `docs/fehler-nicht-wiederholen.md:116` trägt jetzt zwei Einträge in einer Zeile. Der Grund „über der Hinweisgrenze“ spart nichts, denn der Deckel zählt Bytes (36 795 von 40 000, die Zeile 608 von 1000), nicht Zeilen. Dem neuen Teil fehlt das Datum (09.12.2026); eine eigene Zeile fände man leichter.
- **S2:** Bei „[Draft] …“ sagt der Stopp-Text „enthält „[Draft““.
- **S3:** `tests/haken/umfeld.mjs:24` („prüft dann nur noch den Platzhalter“) und `docs/haken-proben.md` (Funde zum Beleg-Wächter) kennen die Titelprüfung noch nicht.
- **S4 (zu viel?):** „WIP“ und „Draft“ haben keinen Vorfall (Regel vom 07.12.2026). Sie sind vertretbar, weil sie nichts kosten und 0 von 151 Titeln treffen. Einziger Fehlalarm-Rand: ein Titel, der mit „Draft-…“ beginnt.

### BACKLOG

- **B1:** Beim Squash mit eigenem `commit_title` (`/nach-merge`, Schritt 4) liest niemand den Commit-Titel auf einen Zustand; der Text-Wächter liest ihn nur auf Modell- und Suitennamen. Der Kopfkommentar beschreibt richtig, dass dort der PR-Titel nicht zählt. Das käme nur vor, wenn die Titeldatei früh aus einem Entwurfstitel entstand.
- **B2:** Bei Auto-Merge wird der Titel nur beim Einschalten geprüft; ein späteres Umbenennen sieht niemand (gleiche Grenze wie der spätere Push). Auto-Merge ist noch unbenutzt; ein Halbsatz bei „Grenze“ im Kopfkommentar reicht.

## 3. Fragen

- **F1:** „Build bei Vercel ohne Warnung der eigenen Plugins“ (CHANGELOG): Ich sehe nur den GitHub-Status „Vercel: success / Deployment has completed“ an `d777240`. Wurde das Build-Log gelesen? Wenn ja, ist der Satz gut; sonst streichen.

## 4. Geprüft und in Ordnung

- **CI:** `6fe9451` und `9521fa9` sind je mit Pflicht-Check und Engine-Schnellprüfung (Firefox, WebKit) grün, am Anfang und am Ende abgefragt. Im Job-Log von `6fe9451` lief der Beleg-Wächter-Test wirklich (785 Tests, 0 übersprungen).
- **Beleg:** `node scripts/beleg.mjs HEAD` meldet „grün auf a94061f (lokal), danach bis 9521fa9 nur Übertrags-Pfade (11 Dateien)“; der Baum von `a94061f` ist gleich dem von `d777240`. Im PR-Text sollte „`pnpm run check` lokal grün“ genau so mit Commit und Übertrag stehen.
- **Eigene Gegenproben** (Kopie im Scratchpad, je „tests 1“ mitgelesen):
  - Der alte Haken von `origin/test-live` macht die neuen Fälle rot.
  - Rot wie gewollt: ohne `[^)]*`, ohne `\[?`, ohne `#NNN`, ohne `\s*`, Tausch „Entwurf“ gegen „Vorschau“, ohne `\b`, Klammer-WIP gelöscht, „Draft“ am Anfang gelöscht, Titel aus falschem Feld.
  - Grün geblieben: die zwei Fälle aus K2 und die Reihenfolge der Titelprüfung nach den Läufen (unwichtig).
- **Gegenproben des Auftraggebers:** `--betroffen` ist fertig, 0 Lücken von 390, alle vier `pr151-*` erkannt.
- **Haken-Vergleich:** `node scripts/haken-vergleich.mjs` über 2153 Fälle, keine Abschwächung.
- **Stopp-Text:** Der empfohlene Befehl `gh api -X PATCH …/pulls/<n> -F title=@<datei>` geht durch Beleg- und Text-Wächter (lesend geprobt).
- **Dieser PR selbst:** Der Titel von #152 ist frei, der Diff bringt keinen neuen Platzhalter `#NNN` außerhalb von Backticks, und der PR ist noch Entwurf (vor dem Merge `ready_for_review`).
- **Unterlagen gegen Code:** Kopfkommentar, `/pr` Schritt 1, Haken-Tabelle und die Übernahme in `.claude/agents/technik-pruefer.md` stimmen bis auf K1. Der Verweis „/nach-merge, Schritt 4“ stimmt. Die Kennungsliste wächst nur (+4).
- **Bericht:** Der gesicherte Bericht ist gleich der Rohfassung des Helfers; sein Protokoll zeigt Opus mit Stufe `high`.
- **Regeln:** `git diff --check` sauber, Autor und Committer richtig, keine Modellnamen in Betreffzeilen, PR-Text und CHANGELOG. Die Abschlusszeile im PR-Text auf GitHub schreibt der Proxy um, wie bei #150 und #151.
- **Sonstiges:** `tests/unterlagen.test.mjs` und `tests/gegenproben.test.mjs` auf dem Kopf 22 von 22 grün; die Merge-Probe mit `test-live` hat keinen Konflikt; es gibt keinen anderen offenen PR.

## 5. Nicht geprüft

- Der echte Merge-Aufruf durch den neuen Haken gegen GitHub; er läuft beim Merge dieses PR zum ersten Mal echt.
- Ob der Proxy `PATCH …/pulls/<n>` mit `title` annimmt; nur die Wächter sind geprobt.
- Das Vercel-Build-Log (F1).
- `pnpm run check` lief auf dem Kopf nicht neu; der Übertrag gilt, und die CI ist grün.

## Ideen

1. **Listen von GitHub immer über alle Seiten.** Anlass ist V1: 99 statt 141 Titel, weil `per_page=100` nur eine Seite gibt. Ein Satz in der Anleitung des `technik-pruefer`: bei „alle …“ aus der API die Seiten zählen (oder `--paginate`) und die Zahl gegen `git log --merges origin/test-live | grep -c "Merge pull request"` halten.
2. Keine.

## Für meine Anleitung

1. Punkt 9: „‚Alle N Stände grün‘ zählst du als Commits mit Check-Läufen gegen `git rev-list`; Stände vor dem Öffnen des PR haben keine Läufe (PR #152: 12 Commits, 10 mit CI).“
2. Punkt 9: „Zahlen aus GitHub-Listen (‚alle N PRs/Titel‘): `per_page=100` ist eine Seite; alle Seiten holen und selbst zählen (PR #152: 99 gegen 141).“

Proben und Logs lagen im Scratchpad in sp152/ (prs.tsv, mutationen.log, formen.log, haken-vergleich.log, checks151.txt, job-6fe9451.log).

## Was daraus wurde

Entschieden von Claude am 09.12.2026, alles im selben PR.

- **V1:** behoben. PR-Text und Technik-Bericht nennen die nachgezählten Zahlen: 141 nach `test-live` gemergte Titel, 151 PR-Titel insgesamt. Das breitere Muster aus K1 trifft von allen 151 Titeln ebenfalls nur #151 (in der Liste dieser Prüfung nachgefahren). Zeile „Zahl aus einer Seite der API“ in `docs/fehler-nicht-wiederholen.md`.
- **V2:** behoben. CHANGELOG und PR-Text: „alle 10 Stände mit CI-Lauf grün“.
- **V3:** behoben. Der `code-pruefer` (opus/high) prüfte den Code auf `e66e7a7`: nichts Blockierendes, drei kleine Befunde, zwei Stilpunkte; umgesetzt bis auf die englischen Formen mit Komma ([Bericht](2026-12-09-pr152-codepruefung.md)). Der PR-Text nennt ihn unter „Gelaufen“.
- **K1:** behoben wie vorgeschlagen, etwas vereinfacht: In der Klammer am Ende zählt „Entwurf“ mit oder ohne Komma-Zusatz, „Zwischenstand“ mit beliebigem Zusatz; am Anfang zählen „[Entwurf]“, „[WIP]“, „[Draft]“, „Entwurf:“, „WIP“ und „Draft“. Fehlerliste, Haken-Tabelle und Kopfkommentar nennen die Formen.
- **K2:** behoben. Halte-Titel „(Entwurf, CI läuft)“, „Entwurf: Hülle 3a“, „[Entwurf] Hülle 3a“; freie Titel „Regel gegen WIP im Titel“ und „Bauplan für die Hülle (Entwurf für 3b2)“. Gegenproben `pr151-titel-anfang-ueberall`, `pr151-titel-entwurf-inhalt`, `pr151-titel-entwurf-komma` und `pr151-titel-entwurf-doppelpunkt`, alle erkannt.
- **K3:** behoben. `titelPruefen` nimmt Backticks vor der Suche heraus wie die Platzhalter-Prüfung; freier Titel „Beleg-Wächter hält `#NNN` im Titel an“, Gegenprobe `pr151-titel-backticks`.
- **K4:** behoben. Der Technik-Bericht nennt die vier Gegenproben beim Namen und die fünf neuen.
- **K5:** behoben. *Funde vor dem Merge* stehen im CHANGELOG; `STATUS.md` nennt nur noch *späte Funde* und *Dauer* als offen.
- **S1:** behoben. Eigene Zeile „Zustand im Titel“ mit Datum.
- **S2:** behoben mit K1: Der Stopp-Text nennt „[Draft]“.
- **S3:** behoben. Kommentar in `tests/haken/umfeld.mjs` und Satz zum Beleg-Wächter in `docs/haken-proben.md`.
- **S4:** belassen. „WIP“ und „Draft“ kosten nichts und treffen 0 von 151 Titeln; ein Titel, der mit „Draft-…“ beginnt, würde anhalten und wäre mit einem neuen Titel erledigt.
- **B1 und B2:** als Grenzen im Kopfkommentar des Beleg-Wächters genannt, kein BACKLOG-Eintrag: Den eigenen Squash-Titel schreibt Claude erst beim Merge, und Auto-Merge ist noch unbenutzt.
- **F1:** Der Satz bleibt. Beim Abschluss von PR #151 hat Claude das Protokoll des Builds bei Vercel gelesen (`list_deployment_events`), wie es `/nach-merge` bei einer Änderung an `build/` verlangt.
- **Idee 1:** übernommen in `.claude/agents/technik-pruefer.md`: „Listen von GitHub über alle Seiten“.
- **Idee 2:** keine (der Bericht nennt keine zweite).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/schluss-pruefer.md`: „Commits vor dem Öffnen des PR haben keine Läufe“, „Listen von GitHub über alle Seiten, denn“.
