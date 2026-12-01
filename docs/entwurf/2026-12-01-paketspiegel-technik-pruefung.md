# Technik-Prüfung: später Fund in der PR-CI (Paketspiegel), 01.12.2026

Auftrag: „später Fund“ nach CLAUDE.md, zu Commit `393b044` (PR #127). Helfer: `technik-pruefer` (opus / high). Bericht unverändert übernommen, Entscheidung unten.

## Ergebnis

Die Probe in `393b044` deckt nur einen von drei belegten Ausfällen ab, nämlich den Fall, dass der Spiegel schon beim Start tot ist. Den Fall „erreichbar, aber langsam“ gab es am selben Tag schon eine Stunde früher, und das Skript hat ihn selbst ausgelöst. Empfehlung: statt eines festen Vorzugs die beiden Spiegel gegeneinander antreten lassen und dazu mehr Zeit für den Pflicht-Check geben.

## Befunde

**Dringend**

1. **Langsamer, aber erreichbarer Spiegel: Die Probe hätte ihn durchgelassen.** Fundstelle: `scripts/ci-paketspiegel.sh:20-26`.
   - Beleg ist Lauf 46653912166 um 13:12 UTC, also derselbe SHA `81a1f9d`, der danach scheiterte.
   - Im Job „Vollprüfung (webkit rest)“ kamen alle 203 Dateien von `archive.ubuntu.com`: „Fetched 137 MB in 5min 37s (408 kB/s)“, der Install-Schritt dauerte 6:23.
   - Der Azure-Spiegel stand mit `priority:11` bereit und wurde nicht genutzt. Ebenso langsam waren firefox offline-tiere mit 5:09 und webkit offline-tiere mit 5:55.
   - Zum Vergleich: 111 grüne Install-Schritte aus 21 Läufen (24.11. bis 01.12.) haben einen Median von 47 s und ein p90 von 98 s. Über 5 Minuten lagen nur diese drei, alle um 13:12 UTC.
   - Der Spiegel hat damit drei verschiedene Ausfallarten gezeigt:
     - AWS-Spiegel langsam (24.11.)
     - offizieller Spiegel langsam (01.12., 13:12)
     - offizieller Spiegel tot (01.12., 14:17)
   - Ein fester Vorzug für eine Quelle verliert immer in einer dieser drei Lagen.

**Bald**

2. **Pflicht-Check zu knapp bemessen.** Fundstelle: `.github/workflows/quality.yml:20`.
   - `timeout-minutes: 20` gilt für den ganzen Job. Der Schritt „Install Chromium and WebKit“ (`:46-50`) hat keine eigene Grenze; ein Hänger endet darum als „cancelled“ (Job 142721346637).
   - Die Jobdauer ist gestiegen: 8:36 (46563969786) → 12:28 (46653912166), weil der CI-Satz gewachsen ist.
   - Mit einer Installation wie um 13:12 (6:23 statt 3:31) kämen etwa 15:20 heraus. Das ist ein Puffer von 23 %, also unter der Viertel-Regel.
   - Das Repository ist öffentlich, Actions-Minuten kosten also nichts. Vorschlag: Job auf 30 Minuten, Install-Schritt mit eigener Grenze wie in den anderen Jobs.

3. **BACKLOG und Fehlerliste nennen die verbleibende Lücke nicht.**
   - In `BACKLOG.md:419` ist der Eintrag durchgestrichen („erledigt“). Die Lücke „langsam“ steht nur im Kommentar des Skripts (Zeile 12), nicht in `docs/fehler-nicht-wiederholen.md`. Details unter Frage 3.

**Klein**

4. Die Probe prüft einen einzelnen HTTPS-Abruf. `archive.ubuntu.com` hat mehrere Adressen; fällt nur ein Teil davon aus, kann die Probe trotzdem bestehen. Das deckt Vorschlag A unten mit ab.

## Antworten auf die Fragen

**1. Reicht das Gegenmittel?** Für „tot beim Start“ ja, für „langsam“ und „fällt mitten im Lauf aus“ nein.

- **apt-Zeitgrenze (`Acquire::https::Timeout`): abgeraten.**
  - Woher die 15 s kommen, ist nicht belegt. Im Log liegen sie sehr gleichmäßig bei 15,1 s je Datei. Eine Runner-Einstellung oder die Verbindungslogik von apt ist möglich; einmal `apt-config dump | grep -iE 'timeout|retries'` im Schritt würde es klären.
  - Entscheidend: apt (`mirror+file`) merkt sich einen toten Spiegel nicht. Im Log wird jede der 16 Indexdateien zweimal ignoriert, danach jedes Paket einzeln.
  - `apt-get update` allein dauerte so „13.7 MB in 9min 58s“. Danach kam der Job bis Paket 31 von 181.
  - Selbst mit 3 s Grenze wären es etwa 210 Wartezeiten × 3 s ≈ 10 min, das passt nicht ins Budget des Pflicht-Checks. Gegen einen langsamen Spiegel wirkt eine Zeitgrenze gar nicht, weil weiter Daten fließen.
- **Browser zwischenspeichern: kein Gewinn.** Der Download von `cdn.playwright.dev` dauert etwa 2 s (WebKit 13:19:10 → 13:19:12). Die Zeit geht ausschließlich bei apt verloren.
- **Systempakete zwischenspeichern: hilft nicht.** `playwright install --with-deps` führt immer `apt-get update` aus, und genau das dauerte im Ausfall 10 Minuten. Fertige Cache-Actions für apt wären zudem eine Fremdabhängigkeit.
- **`--with-deps` nur für fehlende Pakete: kein Hebel.** apt überspringt Vorhandenes schon („already the newest version“); 181 Pakete fehlen wirklich (WebKit und Medien-Bibliotheken).
- **Zeitgrenze mit Wiederholung: geht, ist aber fummelig.** Sie deckt alle Ausfallarten ab, auch einen Ausfall mitten im Lauf. Wird `dpkg` beim Abbruch getroffen, braucht es vor dem zweiten Versuch `sudo dpkg --configure -a`. Im Pflicht-Check bleiben nur etwa 9 Minuten für beide Versuche.

**Empfehlung:**

- **A (jetzt in PR #127, etwa 30–45 min): „Rennen“ statt fester Vorliebe.**
  - Das Skript holt dieselbe Datei von etwa 1–2 MB (z. B. eine `Packages.gz` aus `dists/<codename>-updates/main/binary-amd64/`, Größe vorher nachsehen) gleichzeitig vom Spiegel des Rechners (die Zeile mit `priority:1`) und vom offiziellen Spiegel, je mit `--max-time 8`.
  - Der schnellere bekommt Priorität 1, der andere bleibt als Ersatz dahinter. Antwortet keiner, bleibt die Liste unverändert.
  - Das deckt alle drei belegten Ausfälle ab und kostet höchstens 8 s je Job. Die Testfälle „einer fehlt“ und „beide fehlen“ gehen wie bisher mit `file://`.
  - Dazu Befund 2: Job-Grenze des Pflicht-Checks auf 30 Minuten (eine Zeile, kostenlos).
- **B (erst bei einem vierten Spiegel-Ausfall, mit dem Nutzer entscheiden): Playwright-Container (BACKLOG-Option b).**
  - Gewinn: kein apt mehr, Skript und Test fallen weg.
  - Pflege: Ein Unit-Test sollte prüfen, dass der Image-Tag zur Playwright-Version in `package.json` passt (1.65.1).
  - Unbelegte Risiken, die erst ein Probelauf mit Vollprüfung klären kann: Systemschriften im Container (Umbruch-Suiten), Lauf als root, Werkzeuge im Image.
  - Aufwand etwa 1–2 h plus ein Vollprüfungslauf.

**2. Weitere einzelne äußere Quellen**

- **`packages.microsoft.com`** ist in der apt-Liste des Runners eingetragen (Log: Get:6–8). Fällt es aus, würde auch `apt-get update` darauf warten. Das Risiko ist gering; ein billiges Gegenmittel ohne Eingriff in die Runner-Konfiguration ist nicht in Sicht. Beobachten.
- **Browser-Download:** Playwright 1.65.1 hat schon drei Download-Adressen mit Ausweichen (`coreBundle.js:34504-34508`). In Ordnung.
- **npm-Registry:** Nur bei einem Cache-Fehlschlag nach einer Änderung am Lockfile, dazu der Download von pnpm durch `pnpm/action-setup`. pnpm wiederholt Abrufe selbst. Geringes Risiko, kein Handlungsbedarf.
- **Die App selbst:** In der Stichprobe lädt sie keine fremden Adressen; die `https://`-Treffer in `app/*.ts(x)` sind nur Quellenlinks. Die Tests hängen also nicht an fremden Servern.

**3. Stimmt der Eintrag in der Fehlerliste?** Größtenteils, mit drei Ungenauigkeiten:

- „bei jedem der rund 180 Pakete 15 s“: Schon das Laden der Paketlisten kostete 10 Minuten (16 Dateien, jede zweimal). Abgebrochen wurde bei Paket 31 von 181.
- „alle drei Browser-Jobs liefen in die 20-Minuten-Grenze“: Das stimmt. Beim Pflicht-Check war es aber die Grenze des ganzen Jobs („cancelled“), bei der Engine-Schnellprüfung die Grenze des Schritts („failure“).
- „Derselbe Stand war eine Stunde vorher grün“: Das stimmt (46653912166 auf `81a1f9d`). Es fehlt aber, dass der Spiegel dort schon langsam war (408 kB/s, bis 6:23). Und dass die Probe gegen „langsam“ nicht hilft, steht nur im Skript-Kommentar.

Vorschlag: Diese Lücke im Eintrag nennen, mit „Gegenmittel greift für ‚tot beim Start‘, nicht für ‚langsam‘“. Den BACKLOG-Eintrag wieder öffnen oder durch einen neuen ersetzen.

## Geprüft und in Ordnung

- Diff von `393b044`: Skript, Test und die drei Unterlagen.
- `quality.yml` vollständig.
- Logs der Jobs 142721346637 (Pflicht-Check, Wiederholung) und der langsamen Installation in 46653912166.
- Schrittdauern aller grünen und roten Läufe der letzten 40 Workflow-Läufe.
- Die Probe zählt Zeitüberschreitungen als wiederholbaren Fehler; „10 s, ein zweiter Versuch“ stimmt (schlimmstenfalls etwa 21 s).
- Der Test braucht kein Netz.
- Download-Ersatzadressen von Playwright.
- Die App lädt in der Stichprobe keine fremden Adressen.

## Nicht geprüft

- Lauf 46674641207 mit der Korrektur: Die Logs gab es während des Laufs noch nicht (HTTP 404). Die Install-Schritte der Engine-Schnellprüfung waren nach 1:15 und 0:59 grün; ob die Probe bestand oder anschlug, ist offen.
- Woher die 15 s kommen (dafür bräuchte es einen Runner).
- Ob der Container-Weg machbar ist.
- Die Erreichbarkeit im Cloud-Container (Netzregel).

## Ideen

1. **Frühwarnung im grünen Lauf:** Der Install-Schritt schreibt Dauer und Spiegel nach `$GITHUB_STEP_SUMMARY` und gibt ab 3 Minuten `::warning::` aus. Der langsame Lauf um 13:12 war grün und fiel niemandem auf; das war die Vorwarnung.
2. **Jobdauer gegen Zeitgrenze automatisch prüfen:** In `/nach-merge` die Dauer der Jobs per `gh api` gegen `timeout-minutes` stellen (Viertel-Regel). Der Pflicht-Check ist in einem Tag um fast 4 Minuten gewachsen.

## Für meine Anleitung

1. **Punkt 2:** einen fertigen Befehl für Schrittdauern über viele Läufe aufnehmen (`.../runs/<id>/jobs` mit `.steps[]`, Median und Maximum). Dazu der Hinweis: Bei einem späten CI-Fund frühere grüne Läufe desselben SHA auf langsame Vorstufen prüfen.
2. **Punkt 8:** Bei Gegenmitteln gegen äußere Quellen (Spiegel, CDN, Registry) alle Ausfallarten durchgehen, also tot beim Start, langsam und Ausfall mitten im Lauf, und in der Fehlerliste sagen, welche davon das Gegenmittel nicht abdeckt.
