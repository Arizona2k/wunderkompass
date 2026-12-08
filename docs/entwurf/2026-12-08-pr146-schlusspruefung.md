# Schlussprüfung PR #146 (Playwright 1.65.2, CI ohne Abbruch)

08.12.2026, Helfer `schluss-pruefer`, Stufe high, geprüft auf `c181eedf` gegen `origin/test-live` (`9c4489a2`). Wörtlich übernommen; was daraus wurde, steht am Ende.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** Nichts blockiert. Die Entfernung der concurrency-Gruppe ist richtig, gut getestet und in der Praxis belegt. Vor dem Merge sind zwei Zahlen- und Nachtragspunkte offen, dazu ein Sicherungspunkt außerhalb des Diffs.

## 2. Befunde

### Blockierend

Keine.

### Vor dem Merge beheben

**V1. `STATUS.md:58`: Die Paketcache-Zahlen stimmen nicht.**
- Dort steht „12 Browser-Jobs … 9 aus dem Cache, 3 über das Netz“.
- Nachgezählt mit dem Befehl aus derselben Zeile, je Commit: Beim Schreiben (`ef051c82`) waren es 15 Jobs, 12 aus dem Cache, 3 über das Netz (`b50926d5`, `f10559df`, `79b4d6e0`, `7c09854f` je 3 aus dem Cache, `52910cf3` 3 über das Netz).
- Stand jetzt, mit dem fertigen Lauf auf `c181eedf`: **24 Browser-Jobs, 18 aus dem Cache, 6 über das Netz**, alle auf `20261129.29.1`.
- Auch die Begründung ist unvollständig: 3 Netzläufe kommen vom Kommentar im Skript, 3 vom Playwright-Update.
- Der Schluss „Zählen entfällt“ bleibt richtig, es gab nur ein Image.
- Das wiederholt die Fehlerliste „Zahlen im PR-Text nicht nachgezählt“.

**V2. Nachträge, die noch auf „läuft“ oder „folgt“ stehen.**
- PR-Text, „Prüfungen bisher“: `pnpm run check` ist seit 19:59 Uhr grün auf `c181eedf` (`node scripts/beleg.mjs HEAD`: „Prüfkette grün auf c181eed“). Das Protokoll zeigt beide Zeilen mit `commit` = `c181eedf`, ohne `commitAmEnde`, `gebaut` 18:51:18 UTC nach dem Commit.
- CI auf `c181eedf`: Pflicht-Check (20:01 Uhr), Engine-Schnellprüfung Firefox und WebKit, „Paketcache anlegen“ und vier Proben sind grün.
- Paketcache-Weg im PR-Text nennen (Fehlerliste „Grüner Job, der nichts prüfte“):
  - Auf dem Kopf liefen alle drei Browser-Jobs **über das Netz**.
  - Der neue Schlüssel `…pw1.65.2-s76d9244b` wurde im PR angelegt, und die vier Proben installierten daraus (Log gelesen: „Cache hit“, kein „entfällt“).
  - Der Trefferweg der Quality-Jobs mit dem neuen Schlüssel ist **noch nicht belegt**. Er zeigt sich beim nächsten Push von selbst, sonst mit dem Rezept in `/pr`, Schritt 6.
- `CHANGELOG.md:13`: „Funde vor dem Merge: folgt“ vor dem Merge füllen. `STATUS.md:57` nennt als offen nur die Dauer.
- Haken „Passende Helfer gefragt“: ehrlich sagen, dass nur der `schluss-pruefer` lief, kein `code-pruefer`.

**V3. Außerhalb des Diffs, aber jetzt: Das Rennen-Paket liegt nur lokal.**
- `/home/user/wk-rennen`, Branch `rennen-lokal`, Kopf `98fd2b1f`: 11 Commits über `7c09854f`, schon mit Befunden einer Code-Prüfung. Kein Branch auf `origin` enthält sie.
- Das wiederholt die Fehlerliste, Zeile 15 („Nur lokale Zweige“): Ein Zweig neben einem offenen PR wird gleich als `claude/...` gepusht.
- `STATUS.md:55` nennt das Paket nur als „Als Nächstes … nach dem Plan“. Dass schon gebaut ist, steht nirgends.

### Später / klein

**K1. „Browser neu geholt“ ist ungenau** (PR-Text, Commit `69a4ab00`, sinngemäß `BACKLOG.md:398`).
- `browsers.json` ist in 1.65.1 und 1.65.2 gleich: Chromium 1255 (159.0.8154.6), Firefox 1572 (159.0), WebKit 2388 (27.2).
- Geholt wurde kein Browser. Im Container wurden nur zwei Systempakete aktualisiert (`libicu74`, `libharfbuzz0b`, laut `pw-install.txt`).
- Der Firefox-Nachtest lief also mit demselben Firefox-Bau und nur neuem Playwright. Die Aussage bleibt wahr: Ich habe den Minimalfall selbst gefahren (19:57 Uhr, Firefox 159.0, Playwright 1.65.2), dreimal „Page crashed“.
- Vorschlag: im BACKLOG „derselbe Firefox-Bau 1572“ ergänzen.
- Die Kommentare `tests/browser/pass-atlas.mjs:50` und `tests/browser/history-learning.mjs:10` nennen noch „Playwright 1.65.1“. Das ist als Anlass richtig; ein „auch 1.65.2“ wäre genauer.

**K2. `STATUS.md:54`:** Nach „#141 und #143“ fehlt ein Komma oder „und“ vor „der kleine App-PR“.

**K3. Plan `docs/entwurf/2026-12-08-rennen-paket-plan.md` (nur überflogen):**
- Die beiden „davon“-Zeilen ergeben 62 + 109 = 171, nicht 170.
- Schritt 3 nennt Dateien als „Suiten“. `node tests/browser/run.mjs --suite full --liste …` endet mit Exit 2 für `discovery-central`, `connected-discoveries`, `learning-tasks`, `foundation`, `karte-stufen`, `audit-ui`. Vor dem Bau auf Suitennamen abbilden; Schritt 6 verspricht das schon.
- `BACKLOG.md:498` sagt noch „58 eigene Kopien“ und „1 bis 1,5 Stunden“, der Plan 62 und 3 bis 4 Stunden.
- Nachgezählt und richtig: 42 `bereich(…).click()` in 15 Dateien.

**K4. „Rund 192 Minuten“** (`BACKLOG.md:500`, aus dem Vorausdenken-Bericht).
- Gegen die GitHub-API nachgezählt (100 Läufe vor 10:39 UTC): 31 von 82 und „zehn nach 8 Minuten oder mehr“ stimmen.
- Die Summe ist bei mir 184 Minuten (Start bis Ende je Lauf). Vermutlich eine andere Messgröße, kein Fehler in der Sache.

**K5. Zwei Tricks, die der neue Test nicht hält** (höchstens BACKLOG):
- `cancel-in-progress: True` (groß) in einer Job-Gruppe von `paketcache.yml` bleibt grün.
- Ein Schlüssel in Anführungszeichen (`"concurrency":`) in `quality.yml` bleibt grün.
- Ein `/i` am Muster in `tests/ci-systempakete.test.mjs:747` schlösse den ersten.

## 3. Antworten auf die vier Fragen

**(a) concurrency: richtig, vollständig getestet, Nebenwirkungen tragbar.**
- **Praxisbeleg:** Die vier Läufe auf `b50926d5`, `f10559df`, `79b4d6e0`, `7c09854f` überlappten (17:34 bis 17:56 Uhr, bis zu 12 Jobs gleichzeitig) und endeten alle grün. Früher wären drei abgebrochen worden. Der neue Test lief auf dem Runner mit (Job-Log `b50926d5`: Testzeile grün, 724 Tests).
- **Test:** Die vier Gegenproben sind erkannt (Protokoll `gegenprobe-abbruch.log`, Testdatei seither unverändert). Fünf eigene Mutationen in einer Kopie wurden alle rot: Gruppe als Zeichenkette in einer Zeile, mehrzeilige Gruppe im Job `engines`, einzeilige Gruppe im Job `full`, Gruppe in `paketcache.yml` ganz entfernt, Abbruch als Ausdruck `${{ … }}`.
- **Kennungsliste:** Tausch, Löschen und ein nicht mehr passendes `alt` werden in `tests/gegenproben.test.mjs` rot.
- **Doppelte Läufe:** keine. `quality.yml` hört nur auf `pull_request` und `workflow_dispatch`; `paketcache.yml` auf `push` nur für `test-live`. „Ready for review“ löst nichts aus.
- **Paketcache:** `quality.yml` holt nur, speichert nie. `paketcache.yml` behält seine Gruppe. Ein dort wegfallender wartender Lauf schadet nicht, weil der neueste Lauf anlegt.
- **Vollprüfung von Hand:** Zwei Handstarts auf demselben Branch laufen jetzt beide (je 10 Jobs); früher brach der zweite den ersten ab. Ab 21 Jobs wartet einer, wie der Kommentar sagt.
- **Auto-Merge und Beleg:** unberührt, beide werten je SHA. Die Regel „abgebrochene Läufe zählen nicht“ in `scripts/beleg.mjs` und `/pruefen`, Schritt 2, bleibt richtig (Abbruch von Hand, wartender Paketcache-Lauf).
- **Preis:** Jeder Zwischenstand läuft jetzt zu Ende und kann rot werden. Auf `52910cf3` gab es zwei Paketspiegel-Warnungen (80 und 189 kB/s, Versuch 2 von 3, danach grün). Es wird also öfter einen roten Zwischenstand zu klären geben.

**(b) Zahlen und Aussagen:** Falsch ist nur V1; ungenau sind K1, K3 und K4. Richtig sind:
- 53 Minuten: Registry frisch abgefragt, `playwright` 17:53:45 UTC, `playwright-core` 18:46:17 UTC am 01.12., also 52 min 32 s. Das Update-Commit 18:49 UTC lag nach Ablauf der 7 Tage.
- CHANGELOG-Eintrag: 1455 Bytes, endet mit Messwerten.
- Fehlerliste: 34 805 Bytes, neue Zeile 385 Bytes.
- Messwerte von PR #145: Merge 17:17 Uhr, Pflicht-Check und Engines auf `d443080f` grün, Vercel auf dem Merge-Commit „success“.
- „CI auf `ef051c82` grün“ stimmt.
- Der PR-Text auf GitHub gleicht der Datei bis auf die Abschlusszeilen.
- Kein Modellname außerhalb der Abschlusszeilen der Commits, Autor und Committer überall Claude, `git diff --check` sauber.

**(c) Alter Wortlaut:** keiner gefunden. Gesucht in `.claude/` (Kurzbefehle, Helfer, Haken), `CLAUDE.md`, `STATUS.md`, `.github/`, `scripts/`, `tests/`. Der Playwright-Check steht nur in `/weiter`, das Paketcache-Zählen stand nur in `STATUS.md`. Der Verweis im Skript trifft: „Paketspiegel: hängende Einzelpakete“ steht in `docs/archiv/ideen-sammlung-verlauf.md:150`.

**(d) Playwright-Update:** nichts nachzuziehen. Lockfile: nur die beiden Pakete, Prüfsummen gleich der Registry. Der Cache-Schlüssel wechselt von selbst (`pw1.65.2`, Summe `76d9244b` statt `c9b54c73`). Nach dem Merge legt der Push nach `test-live` den Cache für alle an. Browser-Stände sind gleich, die Workflows nennen keine Playwright-Version, 1.65.2 ist die neueste feste Version.

## 4. Fragen

Keine offene Vermutung. Ein Hinweis zu V3: Falls `rennen-lokal` mit Absicht lokal bleibt, sollte der Grund in `STATUS.md` stehen.

## 5. Geprüft und in Ordnung

- `CLAUDE.md` und die Fehlerliste bis Zeile 119 gelesen.
- Ganzer Diff gelesen, der Plan nur überflogen; beide Workflows ganz, den Workflow-Leser im Test.
- Check-Läufe für alle neun Commits abgefragt: kein roter, kein abgebrochener. `69a4ab00` hat keine eigenen Läufe, weil es zusammen mit `c181eedf` gepusht wurde.
- Unit-Tests auf dem Kopf: 724 von 724 grün (Log der Kette).
- Zusammenführen mit `test-live` ohne Konflikt; #146 ist der einzige offene PR.
- Squash-Voreinstellung ist `COMMIT_MESSAGES`; gemergt wird laut `/pr` mit `merge`, also kein Thema.
- Eigene Proben liefen nur im Scratchpad, kein Server gestartet. Der Firefox-Minimalfall fiel um 19:57 Uhr in die WebKit-Kurzprüfung der Kette; die blieb grün.

## 6. Nicht geprüft

- Der Trefferweg der Quality-Jobs mit dem neuen Schlüssel (siehe V2).
- Der Inhalt von `rennen-lokal`.
- Die Vollprüfung von Hand ohne Gruppe (kein Handstart gemacht).
- Ob pnpm das Update um 19:53 Uhr wirklich ablehnte (nur die Daten belegt).
- Die Zahl 170 im Plan im Einzelnen.

## Ideen

1. **`paths-ignore` als Test statt als Rat.** Der gestrichene BACKLOG-Punkt riet von `paths-ignore` für Unterlagen ab (der Pflicht-Check fehlte dann, der Merge hinge). Der Satz steht jetzt nur noch im Bericht. Meine Mutation `paths-ignore: ['docs/**', '*.md']` an `pull_request` in `quality.yml` blieb grün. Eine Zeile im neuen Test, die dort nur `branches` erlaubt, hielte das an.
2. **Playwright-Check gefiltert.** `npm view <paket> time --json` gibt 5816 und 5802 Zeilen aus (je rund 335 kB), seit diesem PR doppelt, bei jedem Chat-Start. An der echten Ausgabe geprobt, liefert genau die zwei nötigen Zeilen je Paket: `npm view <paket> time --json | grep -E '^ *"[0-9]+\.[0-9]+\.[0-9]+":' | tail -2`.

## Für meine Anleitung

1. Bei Playwright-Updates `browsers.json` alt gegen neu vergleichen (`node_modules/.pnpm/playwright-core@<version>/node_modules/playwright-core/browsers.json`). Sind die Stände gleich, heißt „Browser geholt“ nichts, und ein Engine-Nachtest prüft nur das neue Playwright.
2. Bei eigenen Gegenproben mit verschachteltem `node --test` die Variable `NODE_TEST_CONTEXT` löschen, nicht leer setzen. Mit leerem Wert liefen bei mir null Tests mit Exit 0, und alle Mutationen sahen zuerst grün aus. Darum immer die Zeile „tests N“ mitlesen.

## Was daraus wurde

Claude, 08.12.2026.

| Befund | Entscheidung |
|---|---|
| V1 | Behoben: `STATUS.md` mit dem eigenen Nachzählen je Commit (24 Browser-Jobs, 18 aus dem Cache, 6 über das Netz; je 3 Netzläufe vom Kommentar im Skript und vom Playwright-Update). |
| V2 | Behoben: PR-Text mit grüner Prüfkette und CI auf `c181eedf`, Paketcache-Weg („über das Netz“, Trefferweg mit neuem Schlüssel nicht belegt) und ehrlichem Haken bei den Helfern; CHANGELOG-Messwerte gefüllt. |
| V3 | Grund in `STATUS.md` eingetragen: Diese Sitzung darf nur auf `claude/cool-rubin-m8kfsq` pushen; der Nutzer ist gefragt, ob ein eigener Branch `claude/rennen-paket` erlaubt ist. Ohne Antwort zieht das Paket nach dem Merge von PR #146 auf den Arbeitsbranch. |
| K1 | Behoben im PR-Text und im BACKLOG („derselbe Firefox-Bau 1572“). Die Kommentare in den zwei Suiten bleiben, sie nennen den Anlass; eine Änderung dort hieße neue Browser-Läufe ohne Nutzen. |
| K2 | Behoben. |
| K3 | Erledigt durch den Bau: Der Bericht des Rennen-Pakets nennt die gemessenen Zahlen, die Suiten wurden über die Importe ermittelt und mit `--liste` geprüft; der BACKLOG-Punkt ist dort als erledigt markiert. Der Plan bleibt als Plan stehen. |
| K4 | Keine Änderung: andere Messgröße, kein Fehler in der Sache. |
| K5 | Nicht jetzt: `True` und ein Schlüssel in Anführungszeichen kommen in den Workflows nicht vor, kein echter Fall. |
| Idee 1 | Nicht jetzt: Ein fehlender Pflicht-Check fällt im PR sofort auf (der Merge hält sichtbar an), der Schaden ist klein und sichtbar. |
| Idee 2 | In `.claude/skills/weiter/SKILL.md` übernommen (Schritt 4): „tail -2“. |
| Für meine Anleitung 1, 2 | In `.claude/agents/schluss-pruefer.md` übernommen (Prüfliste 10): „browsers.json“ und „statt die Variable leer zu setzen“. |
