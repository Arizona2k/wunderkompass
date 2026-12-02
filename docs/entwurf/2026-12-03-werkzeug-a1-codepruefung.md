# Code-Prüfung PR A1 (03.12.2026)

Bericht des `code-pruefer` zum fertigen Code von PR A1 (Stand `60e4b59`), wörtlich gesichert. Was daraus wurde, steht unten unter „Was daraus wurde“.

**Ergebnis:** Mit Änderungen bereit. Der Kern ist sauber gebaut: Fehlerwege, Exit-Codes, der Rückfall in ci-browser.sh, die Rechte und `sudo -E` stimmen. Vor dem Merge fehlen noch drei Dinge: der korrigierte Test muss in den Commit, der Schlüssel muss `paketcache.yml` mitzählen, und für einen hängenden Cache-Dienst braucht es eine Entscheidung (W3).

**Geprüfter Stand:** Kopf `60e4b59` am Anfang und am Ende, ungepusht ist nichts, einen PR gibt es noch nicht.
- Im Arbeitsordner kam während der Prüfung erst `tests/ci-systempakete.test.mjs` dazu (0:0[01]), dann Unterlagen: Bauplan, Fehlerliste, BACKLOG, CHANGELOG, STATUS und meine Anleitung.
- Das feinere Nachsehen alle 0,2 s steckt schon in `60e4b59`, im Arbeitsordner ist dazu nur die Testzeile geändert.
- Alle Läufe habe ich in einer Kopie aus `git archive 60e4b59` im Scratchpad gemacht.

### Befunde

**Vor dem Merge beheben**

**W1. Der Test auf `60e4b59` wackelt, die Korrektur liegt noch nicht im Commit.**
- Stelle: `tests/ci-systempakete.test.mjs:186-187` im Commit erwartet „fertig in 0:00 min“.
- `SECONDS` zählt ganze Sekunden. Liegt ein Schritt von 0,2 s über einer Sekundengrenze, steht dort 0:01.
- Gemessen: Dieselbe Datei lief dreimal ohne Änderung, einmal grün und zweimal rot. Die Fassung im Arbeitsordner (`0:0[01]`) war fünfmal von fünf grün.
- Folge: Der Pflicht-Check (`pnpm test`) würde zufällig rot.
- Korrektur: Die Änderung aus dem Arbeitsordner committen.

**W2. Mutationsprobe im Bauplan prüfen.** Der Bauplan im Arbeitsordner schreibt „15 absichtliche Fehler, alle rot“.
- Mit dem wackelnden Test ist eine rote Mutation kein Beleg. Meine erste Runde zeigte das: `exec sudo -E env` → `exec env` ändert als root gar nichts und war trotzdem „rot“, nur durch den Tempo-Test.
- Mit dem korrigierten Test habe ich neu geprobt. Von zehn Mutationen wurden acht vom passenden Test erkannt: `unset APT_CONFIG` weg, lo mitzählen, dritter Versuch mit Abbruch, Rücktausch weg, partial/lock bleiben, mkdir partial weg, Gegenprobe weg, Treffer-Bedingung weg.
- Nicht erkannt werden nur `chown` und der sudo-Neustart. Das ist erwartbar, belegt wird beides erst auf GitHub.
- Korrektur: Die eigene Probe mit dem korrigierten Test wiederholen und je Mutation den erwarteten roten Test nennen, nicht nur Exit 1.

**W3. Der Cache-Schlüssel kennt `paketcache.yml` nicht. Der PR-Auslöser für den Workflow wirkt darum nicht, und der Kommentar stimmt nicht.**
- Stelle: `scripts/ci-systempakete.sh:42-51`. Der Schlüssel besteht nur aus Image, Architektur, Playwright und `sha256` des Skripts.
- Auslöser: `paketcache.yml:14-20`, „Ändert ein PR das Skript oder diesen Workflow, legt der Lauf einen Cache nur für diesen PR an und prüft ihn“.
- Fall: Ein PR ändert nur `paketcache.yml`, etwa einen neuen Browser-Satz in `--anlegen` und in der Matrix. Der Schlüssel bleibt gleich.
  - PR-Läufe lesen auch Caches des Basis-Branch. Der Schritt „Schon angelegt?“ (`lookup-only`) findet also den Cache von test-live.
  - Anlegen und Probe entfallen, der PR belegt nichts.
  - Nach dem Merge findet der Push-Lauf denselben Schlüssel und legt ebenfalls nicht neu an.
  - Der neue Satz fehlt im Cache, bis ein neues Image kommt. Bis dahin nimmt jeder Lauf mit Warnung den Netzweg.
- Den Test „Workflows: Paketcache passt …“ stört das nicht: Er prüft nur, dass die Listen gleich sind, nicht dass sich der Schlüssel ändert.
- Korrektur: In `--schluessel` die Prüfsumme über Skript und Workflow bilden, etwa `cat "$0" "$hier/../.github/workflows/paketcache.yml" | sha256sum | cut -c1-8`, und den ersten Test anpassen. `quality.yml` liest dieselbe Datei, der Schlüssel bleibt also auf beiden Seiten gleich.

**Vor dem Merge entscheiden**

**W4. Ein hängender Cache-Dienst kann einen PR rot machen.**
- Stelle: `quality.yml`, die Schritte „Paketcache holen“ mit `timeout-minutes: 5` in allen drei Jobs.
- Gemessen im Code von `actions/cache` v6.1.0 (`dist/restore-only/index.js`):
  - Fehler fängt die Aktion ab und macht daraus nur eine Warnung (Z. 94516-94529). Das ist gut.
  - `SEGMENT_DOWNLOAD_TIMEOUT_MINS` gilt aber nur für das Herunterladen der Teilstücke (Z. 92777).
  - Für die Abfrage nach dem Cache-Eintrag fragt der Twirp-Client bis zu fünfmal (Z. 93858). Jede Anfrage endet erst nach 3 Minuten ohne Daten (Z. 39972).
  - Steht die Verbindung, reißt so die 5-Minuten-Grenze, und der Schritt ist **rot**. Ohne `continue-on-error`, das die Regel in `tests/browser-suites.test.mjs:412` verbietet, ist der Pflicht-Check damit rot.
- Vorher gab es diese Abhängigkeit nicht. Auf GitHub nicht gemessen, wohl selten. Der Bauplan im Arbeitsordner nennt es schon („Notbremse (rot)“).
- Empfehlung: eine enge Ausnahme in der Regel. `continue-on-error: true` nur für Schritte mit `uses: actions/cache/restore@…` erlauben, und der Test hält genau das fest. Ein Cache, der nicht kommt, ist nie ein Qualitätsfehler.
- Weil das eine Prüfregel lockert, gilt CLAUDE.md, Git (b): erst den Nutzer fragen.

**Später**

**S1. sudo-Neustart, `chown` und `_apt` sind auf einem echten Runner noch unbelegt.**
- Am Code finde ich keinen Fehler:
  - `WK_PAKETCACHE` wird vor `exec sudo -E` aus dem `HOME` des Runners gesetzt und vererbt.
  - Für `NOPASSWD:ALL` ist `SETENV` eingeschlossen.
  - `actions/cache` legt `~` unter `/home/runner` ab.
  - Nach `chown` und dem Entfernen von partial und lock kann `runner` alles packen.
  - Playwright `--dry-run` legt als root nichts in `HOME` an (gemessen mit leerem `HOME`).
  - apt meldet auf GitHub vermutlich „Download is performed unsandboxed as root“, weil `_apt` nicht in `/home/runner` darf. Das ist nur ein Hinweis, kein Fehler.
- Belegen wird es der Lauf von `paketcache.yml` im PR.
- Achtung: Damit `quality.yml` selbst den Trefferweg zeigt, den Lauf der Engine-Schnellprüfung **erneut starten (rerun)**, nicht von Hand auf dem Branch starten. Ein Handstart sieht den Cache im PR-Bereich (`refs/pull/N/merge`) nicht.

**S2. Eine rote Probe auf frischem Rechner hält einen schlechten Cache nicht auf.**
- „Paketcache speichern“ läuft vor dem Job „probe“. Scheitert die Probe, bleibt der Cache bis zum nächsten Schlüssel aktiv, und jeder Lauf nimmt mit Warnung den Netzweg. Rot wird kein PR.
- Siehe Idee 1.

**S3. Phased Updates von Ubuntu, nicht gemessen.**
- apt wählt Versionen, die gerade schrittweise verteilt werden, je nach Machine-ID. Der Rechner, der anlegt, und der, der den Cache nutzt, könnten verschiedene Versionen wählen. Dann scheitert `--no-download`, und es geht mit Warnung über das Netz.
- Günstige Absicherung: `APT::Get::Always-Include-Phased-Updates "true";` in die apt.conf von `cache_nutzen` (Z. 99). Dann gilt dieselbe Wahl beim Anlegen, beim Verbrauch und für `--dry-run`.

**Klein**

**K1. `tauschen` (Z. 148-155) und `ci-paketspiegel.sh` (Z. 261, 286) haben kein `|| return`.**
- Der Kommentar in Z. 96 sagt aber „Jeder Schritt mit || return“.
- In `laden`, das mit `||` aufgerufen wird, gilt `set -e` nicht. Scheitert dort das `awk`, überschreibt `cat` die Spiegelliste mit einer leeren Datei.
- Unwahrscheinlich. Trotzdem: `awk … > "$arbeit/liste" || return 0`.

**K2. Bauplan im Arbeitsordner:** Dort steht „Prüfsumme des Skripts, 12 Zeichen“, Code und Test nehmen 8 (`cut -c1-8`).

**K3. Zeilenlänge.** Mehrere Kommentar- und Code-Zeilen sind länger als 150 Zeichen: Z. 112, 137, 142, 174, 201. Bei 174 und 176 ist der Kommentarumbruch beim Nachführen verrutscht.

### Funde aus dem Bauplan-Bericht
- **V1 umgesetzt:**
  - Es wird über `/proc/net/dev` ohne lo gemessen, nicht mit `du`.
  - `stoppen` trifft apt-get direkt, nie `sudo`, mit Kommentar.
  - `APT_CONFIG` statt Kopieren.
  - Die Grenzen stehen mit `-o` auf der Befehlszeile.
  - Der Plantext wird gerade nachgeführt (Arbeitsordner, siehe K2).
- **H1 umgesetzt:** Der Kommentar sagt jetzt „fertige Pakete bleiben, halbe beginnen von vorn“.
- **H2 umgesetzt:** `cache_nutzen` hat `|| return`, und das abschließende `zusammenfassung` gibt immer 0 zurück. Ausnahmen: siehe K1.
- **V3 umgesetzt:** `fehlende()` prüft Überschrift und Zahl, sonst Exit 3. Der Test mit dem echten Playwright setzt `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE`.

### Geprüft und in Ordnung
- Diff gelesen: `ci-systempakete.sh`, `ci-browser.sh`, `paketcache.yml`, `quality.yml`, beide Testdateien, dazu `ci-paketspiegel.sh` und die Bewertung in `beleg-waechter.mjs` (skipped zählt als grün).
- **Exit-Codes:** Im Auto-Modus geht es vom Cache bei Fehler zum Netz, `APT_CONFIG` wird dabei zurückgesetzt. Scheitert auch das Netz, gilt im Netzweg `set -e` wieder. Exit 3 und ein Fehler von apt kommen bei ci-browser.sh an, das dann mit Warnung `--with-deps` nimmt. `melden` behält den Exit-Code.
- **Schlüssel:** in beiden Workflows gleich (gleicher Pfad, gleiche Fassung von `actions/cache`, nur genaue Treffer). Bei einem Fehlschlag ist `cache-hit` leer, der Treffer-Wert also nicht `true` (v6.1.0 Z. 94943).
- **Sicherheit:** Ein PR oder Fork schreibt nur in den eigenen PR-Bereich, `permissions: contents: read`, `persist-credentials: false`, keine Einschleusung über `matrix`. Das Repository ist öffentlich, der 6-Stunden-Lauf kostet also nichts.
- **Unit-Satz:** 643 von 643 in der Kopie von `60e4b59`, als root unter Node 24. Das Ergebnis gilt nur mit Vorbehalt, weil der Test aus W1 wackelt.
- **Als normaler Benutzer:** `tests/ci-systempakete.test.mjs` lief als `nobody` 16 von 16 grün und nahm dabei den sudo-Zweig mit dem Ersatz-sudo.
- **Lint und Leerzeichen:** ESLint über die drei Testdateien sauber, `git diff --check` sauber, `bash -n` sauber.

### Nicht geprüft
- Kein Lauf auf GitHub (es gibt noch keinen PR).
- Die Größe des Caches auf dem Runner. Im Container sind die Listen 54 MB groß. Wie viel der Cache vom Repository-Kontingent belegt, ist nicht messbar: `/actions/caches` und `/actions/cache/usage` gibt der Proxy mit 403 nicht heraus.
- Phased Updates (S3).
- Der Lauf der Tests auf macOS (`sha256sum`).
- Die Unterlagen im Arbeitsordner (Fehlerliste, CHANGELOG, STATUS) nur angesehen, nicht bewertet.

### Ideen
1. **Zweistufiger Schlüssel:** „anlegen“ speichert unter `…-kandidat`. Erst ein letzter Job nach grüner Probe auf allen frischen Rechnern holt den Kandidaten und speichert ihn unter dem Schlüssel, den `quality.yml` liest. Dann erreicht nur ein bewiesener Cache die Browser-Jobs, und S2 entfällt.
2. **`package.json` in die `paths` von `paketcache.yml` aufnehmen.** Der geplante Playwright-1.65.2-PR soll laut Bauplan „gleich das Neuanlegen proben“. Ohne diesen Eintrag passiert das erst beim Push nach dem Merge, wo niemand hinsieht. Mit dem Eintrag wird ein geändertes `--dry-run`-Format (Exit 3) im PR rot statt still zur Warnung.

### Für meine Anleitung
1. Bei Testdateien mit Zeitmessung vor jeder Mutationsprobe den unveränderten Stand mindestens dreimal laufen lassen. Eine Mutation gilt nur als erkannt, wenn der erwartete Test rot wird, nicht schon bei Exit 1. Anlass: Hier sah eine Mutation, die als root nichts ändert, rot aus.
2. GitHub-Actions-Cache: Beim Prüfen von Schlüsseln und `lookup-only` die Bereichsregeln durchspielen. PR-Läufe lesen auch den Basis-Branch, ein Handstart auf einem Branch sieht den PR-Bereich nicht. Die Cache-API ist über den Proxy gesperrt (403), Belegung und Löschen gehen also nicht von hier.

## Was daraus wurde

Entscheidung je Befund in der Tabelle „Code-Prüfung am Code von A1“ im [Bauplan](2026-12-02-werkzeug-prs-bauplan.md). Kurz:
- **W1** war schon vor dem Bericht behoben (`81312ba`).
- **W2:** Gegenprobe wiederholt, mit erwartetem Test je Fehler (Ergebnis im Bauplan unter „Belegt vor dem PR“).
- **W3, S3, K1 bis K3, Idee 2** übernommen, mit Tests.
- **W4:** Regel bleibt ohne `continue-on-error`; als „nicht abgedeckt“ in der Ausfalltabelle; die Ausnahme legt Claude dem Nutzer als Möglichkeit vor.
- **S1** belegt die CI des PR. **S2 / Idee 1** steht im BACKLOG (Ideen-Sammlung).
- „Für meine Anleitung“ 1 und 2 stehen in `.claude/agents/code-pruefer.md`, Punkt 4 der Prüfliste.
