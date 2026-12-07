# Schlussprüfung Werkzeug-PR A1 (03.12.2026)

Bericht des `schluss-pruefer` (Stufe high) auf Kopf `771e55b`, wörtlich. Was daraus wurde: Abschnitt „Was daraus wurde“ am Ende.


Geprüfter Kopf: `771e55b4dd71904c9f0efb52f6d86ca36f5cdb21` (Branch `claude/zealous-bell-6g9150`, Basis `origin/test-live` = `566ba78`). Am Ende der Prüfung (03.12.2026, 01:03 Uhr deutscher Zeit) unverändert: `git log 771e55b..HEAD` leer, `git status` sauber, PR #137 zeigt denselben Kopf.

Hinweis zum Auftrag: „kein PR, nichts auf GitHub“ war überholt. PR #137 ist seit 02.12. 23:49 UTC offen, die CI lief auf `771e55b`; ich habe ihre Job-Logs mitgeprüft.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** Nichts blockiert den Merge. Der Pflicht-Check wird durch den PR nicht häufiger rot, mit einer bekannten Ausnahme (hängender Cache-Dienst, W4). Vor dem Merge fehlen noch: der Beleg für den Trefferweg in `quality.yml`, ein Workflow-Test, der die Wirkung prüft, und einige Textkorrekturen.

## 2. Befunde

### Blockiert den Merge
Keine.

### Vor dem Merge beheben

**B1 – Trefferweg in `quality.yml` ist nirgends belegt** (`/home/user/wunderkompass/.github/workflows/quality.yml`, Schritte `paketcache` / `paketcache-holen` in allen drei Jobs).
- Fall: Lauf „Quality“ 46998040100 auf `771e55b`. Pflicht-Check (Job 143882703000), Firefox (143882703360) und WebKit (143882703367) liefen alle auf Runner-Image `20261122.23.1`.
- Alle drei meldeten „Cache not found for input keys: wk-apt-ubuntu24-20261122.23.1-X64-pw1.65.1-s02e7bfb4“ und nahmen den Netzweg.
- Den Cache dieses PR gibt es nur für `20261129.29.1`, und er wurde erst 23:51:08 gespeichert, nach der Abfrage der Jobs.
- Damit ist die Verdrahtung `WK_PAKETCACHE_TREFFER: ${{ steps.paketcache-holen.outputs.cache-hit }}` → Auto-Modus → Installation ohne Netz noch nie gelaufen. Ein Fehler dort macht nichts rot, der Cache bliebe aber still ungenutzt.
- Vorschlag: Der Push für B2 ändert nur Tests, der Schlüssel bleibt gleich. Danach die drei Job-Logs auf „Version:“ und „aus dem Paketcache“ lesen. Landet kein Job auf `20261129.29.1`, die Jobs neu starten oder es im PR-Text ausdrücklich „nicht belegt“ nennen.
- Achtung: Ändert der Korrektur-Push `scripts/ci-systempakete.sh` oder `paketcache.yml`, ändert sich der Schlüssel. Dann läuft „anlegen“ wieder parallel zu den Quality-Jobs, und der erste Lauf verfehlt den Cache erneut.

**B2 – Der Workflow-Test prüft Namen, nicht Wirkung** (`/home/user/wunderkompass/tests/ci-systempakete.test.mjs:401–438`, Test „Workflows: Paketcache passt zu den Browser-Jobs“).
- Eigene Gegenprobe in einer Kopie: 16 absichtliche Fehler, 15 blieben grün. Ergebnisse in `/tmp/claude-0/-home-user-wunderkompass/15a934e9-4286-55c7-a2e0-327289bffe2c/scratchpad/schluss/mut-ergebnis.txt`, Skript daneben in `mut.py`.
- Grün blieben unter anderem:
  - `id: paketcache-holen` falsch geschrieben: `WK_PAKETCACHE_TREFFER` ist immer leer, der Cache wird nie genutzt, alles bleibt grün.
  - `id: paketcache` falsch geschrieben.
  - Auslöser `push: test-live` gelöscht: kein PR bekäme je einen Cache.
  - Probe ohne `--nur-cache`: immer grün über das Netz.
  - `fail-on-cache-miss` gelöscht, `if` der Probe falsch, `lookup-only` gelöscht.
  - Speichern mit festem Schlüssel, Speichern auch bei Treffer, Zeitplan gelöscht.
  - Restore-Pfad in der Probe anders, `SEGMENT_DOWNLOAD_TIMEOUT_MINS` gelöscht, `timeout-minutes: 5` gelöscht.
  - Im Skript: `tauschen` ohne `|| return 0`, `anlegen` ohne `rm -rf`.
- Die falsche Einheit im Tempo-Wächter (`/1000000` statt `/1000`, `scripts/ci-systempakete.sh:214–215`) wurde nur zufällig über „beide Spiegel langsam“ rot. Ein Fall „gesunder Download, der länger dauert als das Fenster, wird nicht abgebrochen“ fehlt.
- Das ist die Zeile „Test prüft den Namen, nicht die Wirkung“ der Fehlerliste. Der Satz im PR-Text „18 von 18“ stimmt für die gewählten 18, sagt aber nichts über diese Stellen.
- Vorschlag: eine Soll-Tabelle im Test.
  - Jede Referenz `steps.<id>.outputs` hat ihre `id` im selben Job.
  - `on.push.branches` enthält `test-live`, `schedule` ist vorhanden.
  - Die Probe ruft `--nur-cache` und hat `fail-on-cache-miss: true`.
  - Derselbe Key-Ausdruck steht bei `lookup-only` und beim Speichern, und das Speichern hat das `if`.
  - Jeder „Paketcache holen“-Schritt in `quality.yml` hat Schrittgrenze und Teilstück-Grenze.
  - Derselbe `path` steht an allen Stellen.
- Es ändert sich nur `tests/*.test.mjs`: Übertrag, keine neue Prüfkette nötig.

**B3 – Textkorrekturen in PR-Text, CHANGELOG, Kommentaren und BACKLOG.**
- a) `/home/user/wunderkompass/.github/workflows/quality.yml:49`, `:127`, `:201`: Der Kommentar nennt als Schlüsselteil nur „Prüfsumme von scripts/ci-systempakete.sh“. Seit W3 geht auch `paketcache.yml` ein.
- b) `/home/user/wunderkompass/BACKLOG.md:555` (Erledigt-Eintrag „Paketspiegel: hängende Einzelpakete“) hat den Stand vor `771e55b`: „Fassung des Skripts“, „PRs, die Skript oder Workflow ändern“ (es fehlt `package.json`), „15 absichtlichen Fehlern“ (jetzt 18).
- c) PR-Text Zeile 3, ebenso im CHANGELOG: „Gedrosselte Spiegel hatten am 01. und 02.12.2026 sechs Installationen in ihre Grenze laufen lassen“. Laut Fehlerliste und BACKLOG kamen die vier vom 01.12. (Lauf 46665612991) von einem stummen Spiegel. Gedrosselt waren nur die zwei vom 02.12. Vorschlag: „Stumme und gedrosselte Spiegel …“.
- d) PR-Text „Paketcache anlegen … Gegenprobe ohne Netz für alle vier Browser-Sätze“: Laut Log von Job 143882702563 installierte nur der erste Satz (`chromium webkit`, 186 Pakete). Bei den drei anderen war danach nichts mehr zu tun.
  - Der Inhalt des Caches ist trotzdem je Satz gegen den frischen Rechner berechnet (`anlegen`, `scripts/ci-systempakete.sh:302–306`: 186 / 9 / 40 / 186 fehlende Pakete).
  - Frisch aus dem Cache installiert ist nur `chromium webkit` (Job 143883711058, 23:51:53–23:52:22).
  - Für `firefox`, `chromium` und `webkit` einzeln gibt es keinen solchen Beleg. Der PR-Text sagt inzwischen ehrlich, dass diese drei Proben entfielen; der Satz zur Gegenprobe sollte dazu passen.
  - Günstig wäre, die drei Probe-Jobs (143883711276, 143883711073, 143883711043) einzeln neu zu starten, bis sie auf `20261129.29.1` landen. Das Risiko ohne diesen Beleg ist klein, weil der Auto-Modus bei einem unvollständigen Cache auf das Netz zurückfällt.
- e) PR-Text „Beim ersten Lauf gab es noch keinen Cache für diesen PR“: Zusätzlich liefen alle drei Jobs auf dem anderen Image. Auch ein fertiger Cache hätte nicht getroffen.
- f) Im PR-Text fehlt ein echter Beleg, der nennenswert ist: Im WebKit-Job (143882703367, Log 23:50:53) schlug der Tempo-Wächter erstmals echt an.
  - Meldung: „Herunterladen über azure.archive.ubuntu.com: nur 104 kB/s in den letzten 60 s. Versuch 2 von 3 über archive.ubuntu.com.“
  - Danach kamen 137 MB in 28 s (4877 kB/s); die Installation dauerte 2:03 min.
  - Nach altem Stand wäre das der Fall gewesen, der in die Grenze läuft. Im grünen Lauf steht es als Warnung und gehört nach Regel „Ehrlichkeit“ in den Text.
- g) „Echte Probe im Container“: Der PR-Text nennt den Stand nicht. Laut Auftrag lief sie vor den letzten Korrekturen (Phased-Zeile, Schlüssel, `tauschen`). Die Phased-Zeile ist im Container nur per `apt-config dump` belegt; die echte Installation damit belegen „anlegen“ und die eine Probe auf GitHub.
- h) Noch offen im PR-Text: „`schluss-pruefer`: läuft“, das Häkchen „Passende Helfer gefragt“ und im CHANGELOG „Messwerte … wird ergänzt“. Dort zählt B2 als Fund nur des `schluss-pruefer`, und der späte Punkt „drei Proben grün ohne Prüfung“ gehört dazu.
- i) „Vorher grün auf `60e4b59`“: Die Protokollzeile hat `commitAmEnde: 60e4b59…+geändert`, und der WebKit-Lauf startete schon auf „+geändert“. Der Lauf auf dem Kopf überholt das; den Satz streichen oder „mit ungesicherten Änderungen“ ergänzen.

### BACKLOG / später

- **`/home/user/wunderkompass/CLAUDE.md` kennt den Workflow „Paketcache“ nicht** (nicht im Diff).
  - Er läuft alle 6 Stunden, bei jedem Push nach `test-live` und in PRs mit geändertem `package.json`, also bei jedem Playwright-Update.
  - Ein roter oder laufender Lauf hält über den Beleg-Wächter den Merge an.
  - „anlegen“ hat bewusst keinen Rückfall: Sind beide Spiegel langsam, wird er rot.
  - Ein Satz im CI-Absatz und in „Wo was liegt“ reicht, spätestens mit PR D. Als oberste `.md` wäre es ein Übertrags-Pfad.
- **Image-Umstellung:** Solange zwei Images unterwegs sind, hat jeweils nur das Image einen Cache, auf dem „anlegen“ zuletzt landete. Der PR-Text beschreibt das richtig. „Nach wenigen Läufen meist“ ist eine Erwartung, kein Messwert; siehe Idee 1.
- **„Probe entfällt“ ist grün und nur als Hinweis sichtbar** (`/home/user/wunderkompass/.github/workflows/paketcache.yml:113–123`). Wer nur die Check-Liste liest, sieht „4 von 4 grün“; siehe Idee 2.
- **Optik:** Der übersprungene Matrix-Job heißt auf GitHub wörtlich „Vollprüfung (${{ matrix.browser }} ${{ matrix.shard }})“. Das war vorher schon so; dasselbe gilt für „Probe … (${{ matrix.satz }})“, wenn `neu != true`.
- **`laden`, dritter Versuch:** Ist Versuch 1 langsam und endet Versuch 2 mit einem Fehler, läuft Versuch 3 ohne Abbruch über den „schnelleren“ Spiegel nach gemessenem Tempo. Das kann der fehlerhafte sein. Die Schrittgrenze deckt es ab.

## 3. Antworten auf die Schwerpunkte

**Kann der Pflicht-Check häufiger rot werden?**

| Weg | Was passiert |
|---|---|
| Schlüssel-Schritt | deterministisch, ohne Netz |
| Cache-Treffer | Installation ohne Netz |
| Treffer, aber unvollständig oder beschädigt | Warnung, `unset APT_CONFIG`, Netzweg |
| Kein Cache | Netzweg mit Tempo-Wächter; gleich gut oder besser als die Basis, im WebKit-Job echt belegt |
| Eigener Weg scheitert (Exit ≠ 0) | `playwright install --with-deps` wie früher |
| Download des Caches steht | Teilstück-Grenze 2 min, Warnung, `cache-hit` leer, Netzweg (nur gelesen, nie echt ausgelöst) |
| Abfrage beim Cache-Dienst hängt | einziger neuer roter Weg: bis 5 Versuche à bis 3 min, die Schrittgrenze von 5 min macht den Schritt rot (W4, im PR-Text benannt) |

- Am selben Dienst hängt jeder Job schon über `setup-node`. Der Weg in der letzten Zeile ist vertretbar und bewusst ohne `continue-on-error` gelöst (`tests/browser-suites.test.mjs:400–416`).
- Restfall: Liegen beide Spiegel knapp unter 200 kB/s, kostet das rund 2,5 min mehr als früher.

**Passen Schlüssel, Pfad, Fassung und Bereiche zusammen?**
- Schlüssel, Pfad `~/.cache/wk-apt` und `actions/cache` `55cc834…` (v6.1.0) sind in beiden Workflows gleich.
- PR-Läufe lesen den eigenen PR-Bereich und `test-live`; `lookup-only` sieht dieselben Bereiche.
- Der zweite Push bekommt den Trefferweg nur, wenn der Schlüssel gleich bleibt und der Job auf dem Image des Caches landet (B1).
- Nach dem Merge legt der Push-Lauf auf `test-live` neu an. Der PR-Cache zählt dort nicht.

**Sicherheit:** keine Eskalation gefunden.
- `permissions: contents: read`, `persist-credentials: false`, Auslöser `pull_request` (nicht `_target`).
- Caches aus PRs und Forks bleiben im eigenen PR-Bereich und können `test-live` nicht vergiften.
- Matrixwerte sind statisch; der Schlüssel geht über `env` in den Vergleich.
- `sudo -E env "PATH=$PATH" WK_ALS_ROOT=1` reicht nur die Umgebung des eigenen Laufs durch.
- `chown -R "$SUDO_UID"` trifft nur den Cache-Ordner.
- Neustart als root, `chown` und Speichern als `runner` sind im Job „anlegen“ echt belegt: 182 687 452 Bytes gespeichert.

## 4. Fragen (unbelegt)

- **Hash-Prüfung:** Der Bauplan sagt im Abschnitt „Sicherheit“, apt prüfe die Pakete aus dem Cache „gegen die Prüfsummen der Listen“. Nach meiner Kenntnis prüft apt bei schon im Archiv-Ordner liegenden `.deb` unter Umständen nur die Größe. Klären: im Container ein `.deb` gleicher Größe verändern und `--no-download install` laufen lassen. Der Schluss „Vertrauen hängt am Bereich des Caches“ bleibt so oder so richtig.
- **Verdrängung:** Zählt `lookup-only` als Zugriff für die 7-Tage-Frist? Wenn nicht, legt der 6-Stunden-Lauf einfach neu an (harmlos).
- **Tag `v6.1.0` ↔ SHA** von `actions/cache`: Der Proxy gab mir für fremde Repositories 403. Belegt ist es nur durch die Code-Prüfung des Bauplans (H3, `git ls-remote`) und dadurch, dass die SHA im echten Lauf lädt und arbeitet.
- **Bestand der Caches:** `actions/caches` ist über den Proxy ebenfalls gesperrt. Ob der PR-Cache noch liegt, zeigt erst der nächste Lauf.

## 5. Geprüft und in Ordnung

- **Gelesen:** der ganze Diff. `scripts/ci-systempakete.sh` (340 Zeilen), `scripts/ci-browser.sh`, `scripts/ci-paketspiegel.sh`, beide Workflows und beide Testdateien Zeile für Zeile. Unterlagen in `docs/entwurf/` nur überflogen.
- **Playwright 1.65.1:** `install-deps --dry-run` am Code nachgelesen (`node_modules/.pnpm/playwright-core@1.65.1/…/coreBundle.js:33769–33826`); der Parser passt dazu.
- **Tests:** `tests/ci-systempakete.test.mjs` und `tests/ci-paketspiegel.test.mjs` selbst laufen lassen: 25/25 grün in 8,2 s; der Zeittest brauchte 524 ms bei Grenze 4000 ms. Der umgezogene `ci-browser`-Test hat Ersatz; keine Prüfung wurde abgeschwächt.
- **Beleg:** `node scripts/beleg.mjs HEAD` meldet „Prüfkette grün auf 771e55b (lokal, 2026-12-02T23:58:02Z)“. Im Protokoll haben ci chromium (26 Suiten) und ci webkit (2) `commit` = `771e55b`, kein `commitAmEnde`, `gebaut` 23:48:53 nach dem Commit von 23:47:27. Keine roten Zeilen.
- **GitHub auf `771e55b`:**
  - Pflicht-Check grün: 644/644 Unit-Tests als Nicht-root, Installation 0:41 über das Netz.
  - Firefox grün (0:35), WebKit grün (2:03, mit Spiegeltausch).
  - „Paketcache anlegen“ grün: Rennen, Listen 0:10, 137 MB in 31 s, 186 Pakete.
  - Eine echte Probe grün, drei entfielen.
  - Der Rückfall `--with-deps` wurde nirgends gebraucht.
- **Zahlen:** 17 + 8 Tests, 644 Unit-Tests, 10 Funde der Code-Prüfung, 22 und 14 Funde am Bauplan, acht PRs und drei neue Zeilen der Fehlerliste stimmen.
- **Regeln:**
  - Keine Modellnamen in PR-Text, Titel und Betreffzeilen.
  - Keine neuen Pakete, keine bezahlten Dienste; die Cache-Größe von rund 174 MB je Image liegt im kostenlosen Rahmen.
  - Squash-Voreinstellung ist `COMMIT_MESSAGES`; gemergt wird mit `merge_method=merge`.
  - #137 ist der einzige offene PR; eine Merge-Probe gegen andere entfällt.
- **App, Pass, IDs, Links, Inhalte:** unberührt. Die Prüflisten-Punkte 1–3 und 6 sind nicht betroffen, Browser-Suiten ändern sich nicht.

## 6. Nicht geprüft

- Der Trefferweg in `quality.yml` (B1) und die Proben für `firefox`, `chromium` und `webkit` einzeln auf frischem Rechner.
- Ein hängender Cache-Dienst (W4) und die Teilstück-Grenze: nur am Code von `actions/cache` gelesen, nie ausgelöst.
- Der Push- und der Zeitplan-Lauf auf `test-live` sowie `workflow_dispatch`: erst nach dem Merge möglich.
- Der Job „Vollprüfung“ mit den neuen Schritten: lief nicht (übersprungen).
- Eine echte Installation im Container auf dem Stand `771e55b`: neben dem Beleg-Lauf nicht gefahrlos.
- Tag ↔ SHA von `actions/cache` und der Bestand der Caches (Proxy 403).
- Eigene Server habe ich nicht gestartet; es läuft kein Prozess von mir. Meine Proben liegen nur unter `/tmp/claude-0/-home-user-wunderkompass/15a934e9-4286-55c7-a2e0-327289bffe2c/scratchpad/schluss/`.

## Ideen

1. **Cache des Nachbar-Images versuchen.**
   - Anlass: Am 02./03.12. liefen zwei Images nebeneinander. 3 von 3 Quality-Jobs und 3 von 4 Proben verfehlten den Cache.
   - Umsetzung: `restore-keys: wk-apt-<ImageOS>-` mit eigenem Treffer-Signal statt `cache-hit`, etwa „Ordner `pakete` vorhanden“.
   - Absicherung: `--no-download` und die Schlussprobe halten den Versuch; scheitert er, greift der Netzweg.
   - Vorher messen, ob die Paketmengen zweier Images nah genug sind. Hier waren es 44 / 187 / 189 fehlende Pakete gegen 40 / 186.
2. **„Probe entfällt“ zählen statt verstecken.**
   - Ein Abschlussjob oder eine Zusammenfassung „n von 4 Proben wirklich gelaufen“.
   - In PRs wird der Lauf bei 0 von 4 rot oder verlangt einen Neustart.
   - Grün heißt sonst „nicht geprüft“ (B3 d).

## Für meine Anleitung

1. **Vor dem Start den Stand auf GitHub ansehen** (`gh api …/pulls?state=open`, `…/commits/<sha>/check-runs`), auch wenn der Auftrag „noch kein PR“ sagt.
   - Bei Workflow-PRs jeden grünen Job im Log darauf lesen, ob er wirklich etwas tat: „entfällt“, „skipped“, Zeile „Version:“ des Runner-Images, „Cache not found“.
   - Hinweis für die Anleitung: Der Proxy sperrt `actions/caches` und fremde Repositories wie `actions/*` (403).
2. **Workflow-Tests mit festen Gegenproben prüfen** (Ergänzung zu Punkt 10).
   - Falsche Schritt-`id` zu einer `steps.<id>.outputs`-Referenz.
   - Gelöschter Auslöser.
   - Gelöschter strenger Schalter (`fail-on-cache-miss`, `--nur-cache`, `lookup-only`, Zeitgrenzen).
   - Ein Test, der nur Zeichenketten zählt, hält keine davon.
## Was daraus wurde

| Befund | Entscheidung |
|---|---|
| B1: Trefferweg in `quality.yml` nie gelaufen | Der Korrektur-Push ändert nur Tests, Unterlagen und Kommentare in `quality.yml`; der Schlüssel bleibt gleich. Danach die Job-Logs auf „Version:“ und „aus dem Paketcache“ lesen; Ergebnis im PR-Text (belegt oder ausdrücklich „nicht belegt“) |
| B2: Workflow-Test prüft Namen, nicht Wirkung | übernommen: kleiner Leser für Jobs und Schritte; vier Tests statt einem (jede `steps.<id>.outputs`- und `needs.<job>.outputs`-Angabe hat ihr Ziel; Sätze, Fassung von `actions/cache` und Ordner gleich; jeder Browser-Job holt mit Schritt- und Teilstück-Grenze und gibt `cache-hit` weiter; `paketcache.yml` mit Auslösern, `lookup-only`, Speichern nur bei Neuem, strenger Probe). Dazu „gesunder Download länger als das Fenster: kein Abbruch“ (deckt die Einheit im Tempo-Wächter) und „anlegen leert alte Pakete und Listen“. Gegenprobe wiederholt: erst dreimal unverändert grün, dann 34 absichtliche Fehler, darunter die 16 des `schluss-pruefer`; 33 machten genau den Test rot, der dafür gedacht ist, einer ist die bekannte Lücke darunter (Bauplan, „Belegt vor dem PR“). Unit-Tests: 648 grün |
| B2, `tauschen` ohne `\|\| return 0` | kein Test: `awk` scheitert dort nur bei einem Schreibfehler auf der Platte, ein Test bräuchte ein falsches `awk` im `PATH`. Bleibt als bekannte Lücke der Gegenprobe benannt |
| B3 a: Kommentar in `quality.yml` | berichtigt (Prüfsumme über Skript und `paketcache.yml`) |
| B3 b: Erledigt-Eintrag im BACKLOG | berichtigt (Fassung von Skript und Workflow, `package.json`, Zahl der Gegenprobe) |
| B3 c: „Gedrosselte Spiegel“ | berichtigt in PR-Text und CHANGELOG: „Stumme und gedrosselte Spiegel“ |
| B3 d: Gegenprobe beim Anlegen | PR-Text berichtigt: Inhalt je Satz gegen den frischen Rechner berechnet, installiert hat nur der erste Satz; frisch aus dem Cache belegt ist nur `chromium webkit` |
| B3 e: alle drei Quality-Jobs auf dem anderen Image | im PR-Text ergänzt |
| B3 f: Tempo-Wächter schlug echt an | im PR-Text ergänzt (WebKit-Job 143882703367) |
| B3 g: Stand der echten Probe im Container | im PR-Text ergänzt: vor den Korrekturen der Code-Prüfung; Phased-Zeile im Container nur per `apt-config dump`, echt belegt durch „anlegen“ und die eine Probe auf GitHub |
| B3 h: Schlussprüfung, Häkchen, Messwerte | im PR-Text und im CHANGELOG nachgetragen |
| B3 i: „Vorher grün auf `60e4b59`“ | gestrichen |
| Frage Hash-Prüfung | im Container geklärt: apt prüft schon liegende Pakete nur nach Größe. Bauplan („Sicherheit“) berichtigt, Fehlerliste „Sicherheitsannahme über ein fremdes Werkzeug nicht geprobt“, Satz in der Anleitung des `code-pruefer` |
| Fragen Verdrängung, Tag ↔ SHA, Bestand der Caches | offen, harmlos: Ein verdrängter Cache wird beim nächsten Lauf neu angelegt; die SHA lädt und arbeitet im echten Lauf |
| BACKLOG: CLAUDE.md kennt „Paketcache“ nicht | kommt mit PR D (gekürzte CLAUDE.md), dort ein Satz im CI-Absatz und in „Wo was liegt“ |
| BACKLOG: Image-Umstellung | nach dem Merge zählen, wie oft der Cache trifft (`STATUS.md`); dazu Idee 1 |
| BACKLOG: „Probe entfällt“ ist grün | Idee 2 in der Ideen-Sammlung; Fehlerliste „Grüner Job, der nichts prüfte“ |
| BACKLOG: Optik der übersprungenen Matrix-Jobs | bleibt (war vorher schon so, kein Schaden) |
| BACKLOG: `laden`, dritter Versuch über den fehlerhaften Spiegel | bleibt (nachgelesen in `laden`: nach „langsam, dann Fehler“ wird nicht getauscht): Der andere Spiegel bleibt in der Liste als Ersatz für apt, endet der dritte Versuch mit Fehler, installiert Playwright selbst (Rückfall), und die Schrittgrenze begrenzt die Dauer |
| Idee 1: Cache des Nachbar-Images | BACKLOG, Ideen-Sammlung |
| Idee 2: „Probe entfällt“ zählen | BACKLOG, Ideen-Sammlung |
| Für meine Anleitung 1 und 2 | übernommen in `.claude/agents/schluss-pruefer.md` (Vorgehen 1, Prüfliste 10) |
