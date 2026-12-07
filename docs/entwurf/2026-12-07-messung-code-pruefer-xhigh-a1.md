# Messung: `code-pruefer` mit Stufe `xhigh` am alten Stand von A1 (07.12.2026)

Teil der [Modell-Prüfung der Helfer](2026-12-07-modell-pruefung-helfer.md) (Idee 1: „Nachlauf an bekannten Funden, bevor eine Stufe steigt“). Gemessen wurde nur ein Fall, darum ist das eine Teilmessung.

**Aufbau:** Nebenordner auf `60e4b59` (Prüfstand der ersten Code-Prüfung von A1), darin die damalige Anleitung des `code-pruefer`, die damalige Fehlerliste und der damalige Auftrag. Basis `566ba78`. Modell Opus, Stufe `xhigh` über den Parameter `effort`. Gelaufen ist ein `general-purpose`-Auftrag mit der damaligen Anleitung des `code-pruefer` als Auftrag, kein Lauf der Helferart selbst; das kann den Vergleich mit `high` mitbestimmen (Schlussprüfung des Nachführ-PR, K5). Laut Protokoll lief jede der 67 Antworten mit `"effort":"xhigh"`. Der Lauf wurde einmal durch einen Neustart des Containers unterbrochen und danach fortgesetzt.

**Gesucht:** der Befund, den die Stufe `high` am selben Stand übersehen hatte, nämlich der schwache Workflow-Test (`tests/ci-systempakete.test.mjs`, damals Z. 373 bis 438: Er zählte Zeichenketten statt die Wirkung zu prüfen; 15 von 16 absichtlichen Fehlern blieben grün, gefunden erst vom `schluss-pruefer`, B2). Ebenfalls erst später gefunden: Der Trefferweg in `quality.yml` lief nie (`schluss-pruefer`, B1).

## Vergleich mit der Prüfung auf `high` ([Bericht vom 03.12.2026](2026-12-03-werkzeug-a1-codepruefung.md))

| Befund | `high` (03.12.) | `xhigh` (07.12.) |
|---|---|---|
| Test „fertig in 0:00 min“ wackelt (`SECONDS`) | W1 | B1 (dazu gemessen: 8 von 20 und 5 von 12 rot) |
| Schlüssel zählt `paketcache.yml` nicht mit | W3 | V-a |
| Hängender Cache-Dienst kann den Job rot machen | W4 | „Später“, genauer: Zeitgrenze für Teilstücke gibt nur eine Warnung, die Grenze des Schritts macht rot |
| Bauplan passt nicht zum Code | K2 (eine Stelle), W2 (Gegenprobe nachprüfen) | V-b (acht Stellen in einer Tabelle), W2 nicht |
| sudo-Neustart, `chown`, `_apt` auf echtem Runner unbelegt | S1 | unter „Nicht geprüft“ |
| Rote Probe hält einen schlechten Cache nicht auf | S2 | nicht gefunden |
| Phased Updates von Ubuntu | S3 | nicht gefunden |
| `tauschen` ohne `\|\| return` | K1 | nicht gefunden |
| Überlange Zeilen | K3 (fünf Zeilen) | eine Zeile |
| Gegenprobe der Sätze 2 bis 4 beweist wenig; `node -p` scheitert ohne Rückfall; Nachsehen vor `pnpm install`; `~/.cache` als root; Rückfall in `ci-browser.sh` ohne Rennen; veralteter Kommentar in `browser-suites.test.mjs`; kein Test für `stoppen` | nicht gefunden | gefunden (klein) |
| **Schwacher Workflow-Test (gesucht)** | übersehen | **übersehen**, sogar ausdrücklich für gut befunden („Der Workflow-Test (Z. 373–405) hält das fest“) |
| Trefferweg in `quality.yml` lief nie | übersehen | übersehen |

## Ergebnis

`xhigh` fand die drei wichtigen Punkte von `high` wieder (W1, W3, W4) und mehr Abweichungen zwischen Bauplan und Code, dazu sieben kleine Punkte. Drei kleine Funde von `high` fehlen (S2, S3, K1). Den gesuchten Befund fand auch `xhigh` nicht. Den Unterschied machte bei A1 nicht die Stufe, sondern die Anleitung: Seit dem Fund des `schluss-pruefer` steht dort „Workflow-Tests prüfen Wirkung, nicht Zeichenketten“ (Punkt 4), und die Gegenprobe enthält solche Fehler.

**Entscheidung (Claude, 07.12.2026):** Der `code-pruefer` bleibt bei `high`, auch für Werkzeug-PRs. Grund: kein Gewinn beim gesuchten Befund, aber höhere Kosten (diese Messung allein kostete einen ganzen Opus-Auftrag). Neu gemessen wird, wenn er bei Werkzeug-PRs wieder etwas übersieht, das schon in seinem Prüfstand steckte (`technik-pruefer`, Punkt 5 und 11).

## Was daraus wurde (Punkte, die am heutigen Stand noch gelten)

Am Stand `f8f27ff` nachgesehen. W1, V-a und W4 sind seit A1 erledigt oder entschieden. Diese Punkte gelten noch und kommen mit A6 (Bauplan, Abschnitt A6, „Nachlese aus der Messung“):

- Kommentar zur Gegenprobe ehrlich machen (`scripts/ci-systempakete.sh:289`): Nach dem ersten Satz ist alles installiert, den Beweis für jeden Satz liefert die Probe-Matrix auf frischen Rechnern.
- Scheitert `node -p` beim Schlüssel (`scripts/ci-systempakete.sh:44`), wird der Job rot. Besser: ein Rückfall-Schlüssel, der nie trifft, damit es über das Netz weitergeht.
- Veralteten Kommentar in `tests/browser-suites.test.mjs:397` („Spiegelwahl, Dauer, Warnung“) nachführen.
- `paketcache.yml`: Schlüssel und „Schon angelegt?“ vor `pnpm install` stellen. Der Schlüssel braucht nur Node und `package.json`; bei einem Treffer spart das je Lauf die Paketinstallation.
- Ein Test, dass `stoppen` den Prozess wirklich beendet.
- **Zeitgrenze des Cache-Schritts:** Das Archiv ist 183 MB groß (Log des Laufs 47772616411 auf `f8f27ff`, „Sent 183372261“). Das sind zwei Teilstücke zu 128 MB, im schlimmsten Fall je 2 Minuten. Die Grenze von 5 Minuten liegt damit genau an der Formel `ceil(MB/128) · 2 + 1`. Wächst das Archiv über 256 MB, macht ein langsamer Cache-Dienst den Pflicht-Check rot. Gegenmittel in A6: die Größe im Job melden und ab 230 MB warnen, oder die Grenze auf 7 Minuten setzen.

Nicht übernommen: „`~/.cache` als root“ (harmlos, wie der Bericht selbst sagt) und der Kommentar zum Rückfall ohne Rennen (`ci-browser.sh` meldet den Rückfall schon mit Warnung).

## Bericht (wörtlich)

## Code-Prüfung PR A1 „CI: Systempakete aus eigenem Paketcache“ (Stand 60e4b59, Basis 566ba78)

**Ergebnis:** Noch nicht bereit für den Merge. Ein neuer Unit-Test im Pflicht-Check ist in rund 40 % der Läufe rot (B1). Außerdem passt der Cache-Schlüssel nicht zu dem, was der Kommentar in paketcache.yml verspricht (V-a). Meine früheren Funde V1, H1, H2 und V3 sind richtig umgesetzt.

Geprüft habe ich im Nebenordner messung-a1. Gemessen habe ich nur in einer Kopie davon (aus `git archive`) unter `/tmp/claude-0/-home-user-wunderkompass/15a934e9-4286-55c7-a2e0-327289bffe2c/scratchpad/messung-a1-probe/`. Geändert habe ich nichts.

### Befunde nach Schwere

**B1 – blockierend: wackeliger Zeittest im Pflicht-Check**
- **Fundstelle:** `tests/ci-systempakete.test.mjs:186–187`. Die Zeilen verlangen `/Paketlisten: fertig in 0:00 min/` und `/Herunterladen: fertig in 0:00 min/`.
- **Ursache:** `scripts/ci-systempakete.sh:90` rechnet `dauer()` aus den ganzen Sekunden von `SECONDS`. Jeder Schritt dauert mindestens eine Pause von 0,2 s und läuft darum oft über eine Sekundengrenze. Dann steht dort „0:01 min“.
- **Messung:** In zwei Reihen war der Test 8 von 20 und 5 von 12 Mal rot, an beiden Prüfungen. Mein erster ganzer Unit-Lauf (643/643 grün) war also nur zufällig grün. Der Test läuft in `pnpm test`, also im Pflicht-Check, und würde PRs zufällig rot machen.
- **Korrektur:**
  - Die Zeit nur über `dauer < 4000` belegen. Die Meldung tolerant prüfen, etwa `/fertig in 0:0[01] min/`.
  - Oder `dauer()` in Millisekunden aus `date +%s%N` rechnen.
  - Danach den Test 20-mal wiederholen, bevor er als grün gilt.
  - Einen Eintrag in `docs/fehler-nicht-wiederholen.md` ergänzen: Zeittests nicht auf ganze Sekunden von `SECONDS` prüfen und vor „grün“ mehrfach laufen lassen.

**V-a – vor dem Merge beheben: Schlüssel deckt den Workflow nicht ab**
- **Fundstellen:**
  - `scripts/ci-systempakete.sh:43–48`: Der Schlüssel enthält nur die Prüfsumme des Skripts (`sha256sum "$0"`).
  - `.github/workflows/paketcache.yml:14–15`: Der Kommentar sagt: „Ändert ein PR das Skript oder diesen Workflow, legt der Lauf einen Cache nur für diesen PR an und prüft ihn.“
- **Was schiefgeht:**
  - Ändert ein PR nur paketcache.yml (zum Beispiel ein neuer Browser-Satz), findet `lookup-only` den Cache von test-live mit demselben Schlüssel.
  - `neu` ist dann false. Es wird weder angelegt noch geprüft.
  - Nach dem Merge gilt dasselbe auf test-live. Der neue Satz kommt erst in den Cache, wenn sich das Skript oder das Image ändert.
  - Die Jobs in quality.yml melden dann einen Treffer. Das Skript erkennt fehlende Pakete und fällt auf das Netz zurück. Das ist nicht rot, aber langsam, und der Kommentar stimmt nicht.
- **Korrektur:**
  - Die Prüfsumme in `--schluessel` über das Skript und die Satzliste bilden (oder über paketcache.yml und die Zeilen in quality.yml). Dazu `package.json` in die `paths` aufnehmen, weil die Playwright-Version im Schlüssel steht.
  - Oder mindestens den Kommentar ehrlich machen.
  - Ein Unit-Test sollte festhalten, dass sich der Schlüssel ändert, wenn sich die Satzliste ändert.

**V-b – vor dem Merge beheben: Bauplan und PR-Text stimmen nicht mehr**
- **Fundstelle:** `docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md` (A1). Der Text beschreibt noch den alten Plan:

| Bauplan sagt | Code macht |
|---|---|
| Paketlisten und Pakete aus dem Cache „an ihren Platz“ | `APT_CONFIG` |
| Abbruch „unter 500 kB/s“ | `MIN_KBS` 200 |
| Schritt 5 „sonst rot“ | Rückfall mit Warnung |
| „PR-Läufe speichern darum nicht“ | paketcache.yml speichert in PRs |
| Zeitplan täglich | alle 6 Stunden |
| Schlüssel ohne Architektur und Prüfsumme | Schlüssel mit beidem |
| Tests in `ci-paketspiegel.test.mjs` | Tests in `ci-systempakete.test.mjs` |
| „Handstart von paketcache.yml auf dem Branch“ | geht laut Workflow-Kommentar erst, wenn die Datei auf test-live liegt |

- **Korrektur:** Den Bauplan auf den Stand des Codes bringen und den PR-Text gegen den Diff prüfen.

**Später – Grenze des Cache-Schritts kann den Pflicht-Check rot machen**
- **Fundstellen:** `.github/workflows/quality.yml:57`, `:135`, `:209` (`timeout-minutes: 5`), dazu `SEGMENT_DOWNLOAD_TIMEOUT_MINS: '2'` in Z. 60, 138, 212.
- **Quelle:** Ich habe actions/cache v6.1.0 in der gepinnten Fassung 55cc834 gelesen:
  - Läuft die Zeitgrenze für ein Teilstück ab, gibt es nur eine Warnung („Failed to restore“). Das Ergebnis ist dann wie ein Fehlschuss, und das Skript nimmt den Netzweg. Das ist gewollt.
  - Läuft dagegen die Schrittgrenze ab, wird der Job rot.
- **Wann das passiert:**
  - Bei einem Archiv über 256 MB: Es kommen drei oder mehr Teilstücke zu 128 MB, je bis zu 2 Minuten.
  - Bei einem hängenden Aufruf an den Cache-Dienst: Der Client versucht es fünfmal und hat keine Zeitgrenze für die Verbindung.
- **Einordnung:** Die pnpm-Cache-Wiederherstellung von setup-node hängt schon heute genauso vom Cache-Dienst ab.
- **Korrektur:**
  - Nach dem ersten echten Lauf die „Cache Size“ ablesen und die Grenze auf mindestens ceil(MB/128)·2+1 Minuten setzen.
  - Oder `continue-on-error` nur für diesen Schritt zulassen. Dafür muss die Regel in `tests/browser-suites.test.mjs:400–412` angepasst werden.
  - Oder wenigstens im Kommentar sagen, dass diese Grenze den Job rot macht.

**Später – kleinere Punkte**
- **Gegenprobe zu schwach beschrieben** (`scripts/ci-systempakete.sh:293–296`): Nach dem ersten Satz ist alles installiert. Die Gegenprobe der Sätze 2 bis 4 beweist darum fast nichts. Den echten Beweis liefert die Probe-Matrix. Den Kommentar „jeden Satz ohne Netz“ entsprechend abschwächen.
- **Neuer Weg zu rot** (`scripts/ci-systempakete.sh:43`): Scheitert `node -p`, wird der Pflicht-Check rot, statt auf das Netz zurückzufallen. Das Risiko ist gering. Ein Rückfall-Schlüssel wäre eine kleine Absicherung, etwa `|| echo schluessel=wk-apt-kein-schluessel`.
- **Schneller Nachsehen** (paketcache.yml): Der Schlüssel braucht nur node und package.json. Das Nachsehen kann vor `pnpm install` stehen. Das spart bei jedem Push auf test-live Minuten, wenn es einen Treffer gibt.
- **`~/.cache` als root:** Im Job `anlegen` kann `mkdir -p` als root den Ordner `~/.cache` anlegen, chown erfasst nur `$CACHE`. Das ist harmlos, weil danach niemand mehr hineinschreibt. In quality.yml läuft `cache_nutzen` nur bei einem Treffer, dann gehört `~/.cache` schon runner.
- **Nachzüge:**
  - Scheitert ci-systempakete.sh, kommt der Rückfall in `scripts/ci-browser.sh:39–48` ohne vorheriges Spiegel-Rennen. Das ist vertretbar, sollte aber im Kommentar stehen.
  - Der Kommentar in `tests/browser-suites.test.mjs:397` („Spiegelwahl, Dauer, Warnung“) ist veraltet.
  - Die Kommentarzeile `scripts/ci-systempakete.sh:174` ist überlang.
  - Kein Test prüft, dass `stoppen` den Prozess wirklich beendet.

### Geprüft und in Ordnung
- **V1:**
  - Das Tempo wird über `/proc/net/dev` gemessen (ohne lo), nicht mehr über `du`.
  - Das Skript startet sich als root neu (`exec sudo -E env PATH=… WK_ALS_ROOT=1`), damit apt-get ein direktes Kind bleibt.
  - `stoppen` (Z. 158–170) schickt erst TERM und nach 10 s KILL, mit der Regel „nie KILL an sudo“ als Kommentar.
  - Der Cache wird über `APT_CONFIG` eingebunden statt kopiert. Die Zeitgrenzen gehen per `-o Acquire::http(s)::Timeout=10` an apt.
- **H1:** Der Kommentar zu halben Paketen ist korrigiert (Z. 173–174).
- **H2:** `cache_nutzen` hat `|| return $?` an jedem Schritt (Z. 97–101). `zusammenfassung` liefert immer 0.
- **V3:** `fehlende()` (Z. 106–121) liest die Überschrift mit der Zahl und endet sonst mit Exit 3. Der Test mit echtem Playwright 1.65.1 und `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE` deckt den echten Ausgabeweg ab. Ich habe das mit `coreBundle.js` abgeglichen: `apt-get install -s` läuft ohne sudo, gelesen wird `/^Inst (\S+) /`.
- **errexit:** In Funktionen, die mit `||` aufgerufen werden (`laden`, `anlegen`, `installieren_*`), trägt jeder Schritt sein eigenes `|| return`. Der Auto-Modus fällt bei jedem Fehler aus dem Cache mit Warnung auf das Netz zurück (`unset APT_CONFIG`). Auch ci-browser.sh fällt mit Warnung auf `install --with-deps` zurück.
- **Rechte:** `WK_PAKETCACHE` wird vor dem Neustart mit sudo gesetzt und nimmt darum das HOME von runner. Das passt zu `path: ~/.cache/wk-apt`. Sperr- und partial-Ordner werden gelöscht, dann folgt `chown -R` auf SUDO_UID/GID. So kann actions/cache den Ordner als runner packen.
- **Fehler des Cache-Dienstes:** Bei einem Fehler ist `cache-hit` leer, dann geht es über das Netz. Ein Fehlschuss macht nichts rot.
- **Schlüssel zwischen Anlegen und Verbrauch:** Beide Seiten nutzen dasselbe Skript, dieselbe Fassung von actions/cache, denselben Pfad und dieselben Image-Variablen. Der Workflow-Test (Z. 373–405) hält das fest.
- **Sicherheit:**
  - PR-Caches gelten nur für `refs/pull/N/merge`.
  - Läufe aus Forks können den Cache von test-live nicht schreiben.
  - `lookup-only` überschreibt keinen vorhandenen Schlüssel.
  - Die Rechte stehen auf `contents: read`.
- **Gleiche Pakete:** `--no-install-recommends` und die Paketgruppen stimmen mit `install --with-deps` überein (install-deps fügt immer „tools“ hinzu).
- **Unit-Satz:** 643/643 grün in der Kopie unter Node 24, bis auf die Wackelei aus B1. Der Auftrag nannte 642.

### Nicht geprüft
- Den Ablauf auf einem echten GitHub-Runner: sudoers, HOME unter `sudo -E`, eine mögliche Warnung der _apt-Sandbox, die echte Archivgröße.
- Den zehnfachen Lauf der übrigen Tests in `ci-systempakete.test.mjs`. Der Container-Neustart hat ihn abgebrochen. Nach Auftrag habe ich ihn nicht neu gestartet.
- Ob `install-deps --dry-run` als Nicht-root mit `APT_CONFIG` ohne Sperrfehler läuft. In der CI läuft der Aufruf nach dem Neustart als root, darum spielt das dort keine Rolle.

### Ideen
1. Eine kleine Unit-Prüfung, die in Skript-Tests Muster wie `fertig in 0:00 min` meldet, also genaue Sekunden aus `SECONDS`. Oder zeitabhängige Skript-Tests in `pnpm test` gleich mehrfach laufen lassen.
2. Den Schlüssel aus einer Prüfsumme über alles bilden, was den Inhalt bestimmt (Skript, Satzliste, Playwright-Version), und mit einem Test festhalten. Das schließt V-a dauerhaft.

### Für meine Anleitung
- Zeitabhängige Unit-Tests vor einer Aussage über „grün“ rund 20-mal wiederholen. Ein einzelner grüner Lauf belegt nichts (hier: 643/643 im ersten Lauf, danach 40 % rot).
- Bei Workflow-Schritten unterscheiden: Ein Fehler der Aktion wird meist nur zur Warnung, eine Schrittgrenze (`timeout-minutes`) macht den Job rot. Dafür die Quelle der Aktion in der gepinnten Fassung lesen, nicht die Doku.
- Bei Cache-Schlüsseln prüfen, ob alles, was den Inhalt bestimmt, im Schlüssel steckt. Kommentare wie „ändert ein PR X, dann …“ gegen `lookup-only` und den Schlüssel nachrechnen.

## Was daraus wurde: „Ideen“ und „Für meine Anleitung“

| Vorschlag | Was daraus wurde |
|---|---|
| Idee 1: Muster wie „fertig in 0:00 min“ melden oder Zeittests mehrfach laufen lassen | **Teils schon da, teils neu:** `SECONDS` mit einer Sekunde Spiel steht seit A1 in der Fehlerliste und in der Anleitung (Punkt 4). Neu seit heute: Jeder Test, der keinen Abbruch erwartet, misst über mindestens 0,5 s, in der ganzen Datei. Ein eigener Unit-Wächter dafür lohnt nicht, es gibt nur eine Datei mit Zeittests. |
| Idee 2: Schlüssel über alles, was den Inhalt bestimmt | **erledigt in A1** (Prüfsumme über Skript und Workflow, Test „Schlüssel ändert sich, wenn sich der Workflow ändert“). |
| Anleitung 1: Zeittests rund 20-mal | **übernommen, abgewandelt:** „mehrmals“ steht schon da; neu ist das Mindestfenster von 0,5 s (`.claude/agents/code-pruefer.md`, Punkt 4: „misst über mindestens 0,5 s“). 20 Läufe je Zeittest wären bei rund 12 s je Lauf zu teuer, das Fenster schützt besser. |
| Anleitung 2: Fehler der Aktion gegen Schrittgrenze unterscheiden, Quelle der Aktion lesen | **übernommen** (`.claude/agents/code-pruefer.md`, Punkt 4, letzter Satz: „Quelle der Aktion in der gepinnten Fassung lesen“). Erst nach der Schlussprüfung des Nachführ-PR wirklich eingetragen: Die Zeile sagte schon *übernommen*, bevor der Satz dastand (V2). |
| Anleitung 3: Cache-Schlüssel gegen Kommentare nachrechnen | **schon da** („jede Datei, die bestimmt, was in den Cache kommt, gehört in den Schlüssel“, Punkt 4). |
