# Code-Prüfung Werkzeug-PR A2 „Wächter“ (07.12.2026)

Bericht des `code-pruefer` (Modell und Stufe laut Anleitung: opus / high) zum Code von PR A2, Teile A2 bis A6, geprüfter Stand `9e16f5db`. Wörtlich gesichert; Überschrift und Rahmen der Übergabe weggelassen, Pfade im Scratchpad gekürzt. Was daraus wurde, steht unten unter „Was daraus wurde“.


Geprüfter Stand: Kopf **9e16f5db**. Während der Prüfung kam **109b91d3** dazu („Unterlagen für PR A2 … (Zwischenstand)“, nur Unterlagen); diesen Commit habe ich nicht geprüft.

**Zuerst ein Vorfall, den ich verursacht habe:** Ich wollte nachsehen, ob der pnpm-Store ohne `pnpm install` angelegt ist, und habe dafür pnpm mit leerem HOME gestartet. Dabei hat pnpm sich über 200-mal selbst installiert, immer tiefer verschachtelt. Die Kette endete erst, als ich ihren Ordner weggenommen hatte; danach habe ich aufgeräumt. Laut Koordinator lief dadurch der Speicher voll, und die Browser der Prüfkette wurden beendet (Exit 137). Das tut mir leid.

Dazu habe ich im gemeinsamen Scratchpad die Dateien `body.md` und `titel.txt` überschrieben, falls es sie vorher gab, und danach nach `scratchpad/cp-a2/` verschoben. Ein früherer Inhalt ist nicht wiederherstellbar. Eure PR-Dateien `pr-text.md` und `pr-titel.txt` habe ich nicht angefasst.

### 1. Ergebnis
Mit Änderungen: zwei Befunde sollten vor dem Merge behoben werden (W1, W2). Blockierendes habe ich nicht gefunden.

### 2. Befunde

**W1 – vor dem Merge beheben: `.github/workflows/paketcache.yml:67-70` – übersprungenes `pnpm install` kann den Job „Paketcache anlegen“ rot machen**
- **Was passiert:** `pnpm install` läuft jetzt nur ohne Treffer im Paketcache. `actions/setup-node` steht im selben Job aber weiter mit `cache: pnpm`, und dessen Abschlussschritt will den pnpm-Store speichern.
- **Quelle gelesen,** gepinnte Fassung `949feb24` (v7.1.0), `src/cache-save.ts` und `dist/cache-save/index.js`:
  - Ohne Treffer auf den genauen Lockfile-Schlüssel ruft der Abschlussschritt `cache.saveCache(...)` auf.
  - Gibt es den Store-Ordner nicht, wirft `saveCacheV1`/`V2` „Path Validation Error: Path(s) … do(es) not exist“, und zwar vor seinem `try` (Zeile 90712 im Bündel).
  - setup-node fängt das mit `core.setFailed(...)`, der Job wird rot.
- **Konkreter Fall:** Ein PR ändert `package.json` und Lockfile, aber nicht Playwright (z. B. ein Vite-Update).
  - `paketcache.yml` startet über `paths: package.json`. Der Paketcache-Schlüssel bleibt gleich, also Treffer aus `test-live`, und die Installation entfällt.
  - Den pnpm-Cache zum neuen Lockfile gibt es noch nicht. Der Pflicht-Job speichert ihn erst nach Minuten, der Job hier endet nach rund 30 s.
  - Der Job wird rot, und der Beleg-Wächter hält den Merge an („ein Lauf für diese SHA rot“).
  - Nach dem Merge dasselbe auf `test-live`: `quality.yml` läuft dort nicht bei Push, also legt niemand den pnpm-Cache im Bereich von `test-live` an. Dann ist jeder Lauf alle 6 Stunden rot, bis sich der Schlüssel ändert.
- **Annahme, nicht gemessen:** Dass der Store-Ordner ohne Installation fehlt, habe ich nicht auf dem Runner gemessen. Beim Versuch im Container entstand der Vorfall oben.
- **Vorschlag:** Im Job `anlegen` `cache: pnpm` bei setup-node streichen (die Installation ist dort jetzt selten) oder die Installation wieder unbedingt laufen lassen. Dazu ein Fall in `tests/ci-systempakete.test.mjs`: Hat der Installationsschritt ein `if:`, darf setup-node im selben Job kein `cache:` haben.

**W2 – vor dem Merge beheben: `.claude/hooks/text-waechter.mjs:44` – `woerter.indexOf('api')` lässt einen Schalterwert namens „api“ durch**
- **Was passiert:** Das ist dieselbe Lücke wie K1 im Beleg-Wächter. Dort liest der Wächter seit der Schlussprüfung jedes Wort einmal als Unterbefehl (`beleg-waechter.mjs:73-78`). Der Text-Wächter nimmt nur das erste „api“.
- **Nachgestellt mit dem Haken aus der Kopie (Exit 0, also durchgelassen):**
  - `gh -t api api -X POST repos/o/r/pulls -F title=@… -F body=@<Datei mit „Opus“>`
  - `gh --template api api -X POST repos/o/r/issues/5/comments -f body=OpusDirekt`
- **Echtes gh befragt** (`GH_DEBUG=api`, ein Pfad zu einem Repository, das es nicht gibt): beide Formen senden `POST /repos/…/issues/1/comments`. Zum Vergleich: `gh -R x/y api …` lehnt gh selbst ab („unknown shorthand flag“).
- **Vorschlag:** In `textAufruf` über alle Stellen mit einem Namen aus `GH_BEFEHLE` gehen wie im Beleg-Wächter, oder die Schleife nach `befehl-teile.mjs` holen und von beiden Wächtern nutzen lassen. Die zwei Formen kommen als Fälle in `tests/haken.test.mjs` (Block ab Zeile 406) und als Eintrag in `tests/gegenproben/haken.mjs`.

**K1 – später: `curl` und `wget` an `api.github.com/repos/*/*/(pulls|issues)` mit Text prüft niemand**
- **Fall:** `curl -X POST https://api.github.com/repos/o/r/issues/5/comments -d @datei` gibt im Text-Wächter Exit 0. Der Proxy meldet `curl` selbst an.
- Die Doku nennt nur `gh api`, aber der Beleg-Wächter hat für Merge und Handstart genau diese Lücke geschlossen.
- **Vorschlag:** Schreibendes `curl`/`wget` an diese Pfade anhalten.

**K2 – später: Text-Wächter ohne eigene Frist (`scripts/suiten-im-text.mjs:52`, Grenze 20 s je Satz)**
- **Rechnung:** Bei drei Sätzen sind das zusammen bis zu 60 s, genau die Frist in `.claude/settings.json`. Laut der Probe im Bauplan lässt Claude Code einen Haken danach still durch.
- **Gemessen:** `run.mjs --liste` braucht rund 0,6 s, im Alltag ist das also harmlos.
- **Vorschlag:** 15 s je Satz oder 90 s in den Einstellungen; beim Push-Wächter ist das mit der Frist von 150 s bereits so gelöst.

**K3 – klein: `tests/gegenproben.test.mjs` hält Kennungen fest, aber nicht ihren Zustand**
- **Fall:** Ein Eintrag bekommt `luecke: "…"` (mit `erwartet: []`) oder `entfallen: "…"`. Der Unit-Test bleibt grün, die Gegenprobe meldet nur „bekannte Lücke“. Ein Schutz wird so still abgeschwächt.
- **Vorschlag:** Die Kennungen mit `luecke` oder `entfallen` in der festen Liste vermerken; neue nur mit Änderung dort.

**K4 – klein: Rückfall-Schlüssel ohne genaue Playwright-Version**
- In `quality.yml` führt er richtig über das Netz und nicht zu Rot.
- In `paketcache.yml` hält dagegen `anlegen` an (`return 1`), der Job wird rot, und der Beleg-Wächter sperrt dann den Merge.
- Als Signal für „Version nicht gepinnt“ ist das vertretbar. Der Bauplan sagt aber „nie Rot“ nur für die Quality-Jobs; das bitte im Kommentar so sagen.

### 3. Geprüft und in Ordnung
- **Unit-Tests:** voller Satz in einer frischen `git archive`-Kopie von 9e16f5db (mit `git init`/`add` und verlinktem `node_modules`, wie der Haken es macht): **670/670 grün**, 51,6 s neben der laufenden Prüfkette. Das liegt sicher unter der Frist von 150 s; zwei Quellen in einem Push verdoppeln die Zeit.
- **Push-Wächter (A2):**
  - Geprüft wird der Stand des Commits: Baum aus `git archive`, GIT_*-Variablen entfernt, eigene Prozessgruppe, Aufräumen beim Ende, auch nach Fristablauf.
  - Der Merker zählt nur grüne Läufe, je Baum und Node-Version.
  - Die Zwischenstand-Ausnahme gilt nur am Ende der Betreffzeile der getesteten Spitze.
  - Bei der Vorschau-Quelle `$V` prüft er den Baum von HEAD, also denselben Baum wie im Rezept.
  - Fristen: eigene 150 s gegen 240 s in `.claude/settings.json`, Beleg-Wächter 3 × 15 s + 3 × 10 s gegen 120 s. Beides passt, `tests/haken.test.mjs:880` prüft die Werte.
  - Die Betreffzeilen-Prüfung nimmt `MODELLNAMEN` als ganze Wörter.
- **Beleg-Wächter (A4):**
  - Vergleich `basis...kopf` mit drei Punkten, nur hinzugefügte Zeilen.
  - Kopfzeilen werden nur zwischen `diff --git` und dem ersten `@@` gelesen.
  - Code in Backticks fällt vorher weg.
  - Fehlt ein Stand, hält er mit passendem `git fetch` an.
  - Gängige Formen gelesen: Merge mit `-f sha=` hat keine Textfelder, der Text-Wächter lässt ihn durch (nachgestellt).
- **Text-Wächter, gängige Formen:**
  - PR anlegen mit `-F title=@/abs -F body=@/abs` sowie PATCH, Kommentar und `--jq` sind erfasst; ein Modellname im Text hält an (nachgestellt).
  - Die Ausnahme für die Abschlusszeile gilt nur in `commit_message` und nur am Zeilenanfang.
- **CI-Skript im Pflicht-Check:** kein neuer Weg zu Rot gefunden.
  - `archiv_mb` endet bei jedem Fehler in der Kette mit `|| return 0`, der Wert ist dann leer.
  - Das Lesen von `archiv-mb` hat `|| true` und eine Zahlenprüfung, `archiv_pruefen` steht in einem `if`, `playwright_version` endet mit `|| return 0`.
  - Bei `--schluessel` geht auf stdout nur die Zeile `schluessel=…`, die Warnung auf stderr. `hinweis` gibt es nur im Installationsweg.
  - Genau ein Hinweis je Weg: Cache, Netz, „Cache half nicht“ oder alter Weg in `ci-browser.sh`.
- **Archivmessung gegen actions/cache v6.1.0** (`55cc8345`, `dist/save-only/index.js` gelesen):
  - actions/cache packt mit `tar --posix … -P -C <workspace> --files-from` und `zstdmt --long=30`. Das Skript nimmt `zstd -T0` ohne `--long=30`.
  - Die Messung liegt darum eher über der echten Größe, ist also auf der vorsichtigen Seite. Dass die .deb-Dateien schon gepackt sind, ist eine Annahme, nicht gemessen.
  - 230 MB (dezimal) sind rund 219 MiB, auch das ist vorsichtig gegenüber der Grenze von 256 MiB.
- **`scripts/gegenprobe.mjs`:**
  - „Erkannt“ zählt nur, wenn der erwartete Test rot ist; jede Auswahl läuft vorher einmal unverändert.
  - Fristen mit Prozessgruppe.
  - Die Kopie nimmt den Arbeitsstand, so ist es dokumentiert.

### 4. Nicht geprüft
- Commit 109b91d3.
- Die Gegenprobe-Läufe (`haken`, `unterlagen`, `ci-systempakete`) habe ich nicht wiederholt.
- Der echte Push durch den Haken.
- `tests/unterlagen.test.mjs` und `suiten-im-text.mjs` habe ich nur überflogen, nicht mit eigenen Fällen geprobt.
- Branch-Regeln auf GitHub nicht gelesen, Logs der CI-Läufe nicht angesehen.
- Ob der pnpm-Store ohne Installation fehlt (W1), habe ich nicht gemessen.
- Ob `sudo -E` `ImageVersion` für den Hinweis weitergibt, habe ich nicht geprobt.

### Ideen
1. Den Leser für gh-Aufrufe einmal zentral bauen: eine Funktion in `befehl-teile.mjs`, die alle Lesarten liefert (jede Unterbefehl-Stelle). Beleg- und Text-Wächter rufen nur noch sie auf, und ein gemeinsamer Satz an Schreibweisen läuft gegen beide. W2 zeigt, dass eine bei K1 geschlossene Lücke beim nächsten Wächter wieder aufging.
2. Ein Workflow-Test „bedingte Installation und Cache von setup-node vertragen sich“: Jedes `if:` an einem Installationsschritt verlangt, dass setup-node im selben Job kein `cache:` hat. Das fängt die ganze Fehlerart aus W1.

### Für meine Anleitung
1. **Lehre aus dem Vorfall:** Keine Proben, die pnpm (oder einen anderen Paketmanager) mit leerem oder fremdem HOME starten oder viele Prozesse erzeugen. pnpm installiert sich dann wegen `packageManager` selbst, immer wieder verschachtelt, füllt den Speicher der gemeinsamen Befehlsgruppe, und der OOM-Killer beendet die laufende Prüfkette (Exit 137, 07.12.2026). Verhalten fremder Aktionen und Werkzeuge im Runner lieber aus der Quelle der gepinnten Fassung lesen (`raw.githubusercontent.com/<org>/<repo>/<sha>/…` geht über den Proxy) und den Rest als „Annahme, nicht gemessen“ kennzeichnen.
2. **Das Scratchpad teilt sich der Prüfer mit Claude:** Proben nur in einem eigenen, neuen Unterordner anlegen (z. B. `scratchpad/<prüfung>/`) und nie Dateien mit allgemeinen Namen (`body.md`, `titel.txt`) direkt ins Scratchpad schreiben. Ich habe dort zwei Dateien überschrieben, und eine alte Kopie `kopie/` mit `.git` lag schon da: `git archive | tar -x` gehört immer in einen leeren Ordner.

## Was daraus wurde

- **Vorfall:** Ursache und Gegenmittel stehen als neue Zeile „Versuch eines Helfers füllt den Speicher, die Prüfkette stürzt ab“ in `docs/fehler-nicht-wiederholen.md`. Die abgestürzte Prüfkette lief neu und wurde dann angehalten, weil W1 `.github/` ändert; die ganze Prüfkette läuft auf dem fertigen Stand.
- **W1** behoben: Im Job `anlegen` hat setup-node kein `cache: pnpm` mehr (Kommentar in `.github/workflows/paketcache.yml`). Neuer Test „eine Paketinstallation mit Bedingung“ in `tests/ci-systempakete.test.mjs`, Gegenprobe `a6-anlegen-mit-pnpm-cache`.
- **W2** behoben: Beide Wächter lesen jede Stelle, die ein Unterbefehl sein kann, über eine gemeinsame Funktion (`ghStellen` in `.claude/hooks/befehl-teile.mjs`). Die zwei Formen aus dem Bericht sind Fälle in `tests/haken.test.mjs`, Gegenprobe `a2-gh-nur-erste-stelle` (prüft beide Wächter).
- **K1** behoben: Der Text-Wächter hält `curl` und `wget` an PRs und Issues an, auch mit der Adresse in einer Variable; Fälle in `tests/haken.test.mjs`, Gegenprobe `a2-text-curl-durch`.
- **K2** behoben: 15 s je Satz (`scripts/suiten-im-text.mjs`); `tests/haken.test.mjs` rechnet Sätze mal Frist gegen die Grenze in `.claude/settings.json`.
- **K3** behoben: `tests/gegenproben.test.mjs` hält die Kennungen mit `luecke` oder `entfallen` in einer festen Liste fest.
- **K4** behoben: Kommentar am `return 1` in `scripts/ci-systempakete.sh` („Rot ist hier Absicht“).
- **Idee 1:** übernommen in `.claude/hooks/befehl-teile.mjs`: „Jede Stelle, an der ein Unterbefehl von gh stehen kann“.
- **Idee 2:** übernommen in `tests/ci-systempakete.test.mjs`: „eine Paketinstallation mit Bedingung verträgt kein“.
- **Für meine Anleitung 1:** übernommen in `.claude/agents/code-pruefer.md`: „Starte `pnpm` nie mit leerem oder fremdem `HOME`“, „Annahme, nicht gemessen“.
- **Für meine Anleitung 2:** übernommen in `.claude/agents/code-pruefer.md`: „Das Scratchpad teilst du mit Claude“, „in einem neuen, leeren Ordner an“.
