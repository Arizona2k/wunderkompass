# Schlussprüfung PR #156 „Vier neue Fotos“ (14.12.2026)

Helfer: `schluss-pruefer` (fable / high). Nur geprüft, nichts geändert. Bericht wörtlich übernommen; unten steht, was daraus wurde.

**Kopf am Anfang und am Ende:** `7c5c66a8e9251aaa7073f06de5bab1eff3b27747`.

## 1. Ergebnis

**Nicht bereit:** Die Suite `home-visits` (Satz `full`) ist mit dem Startbild-Filter rot, und die geplante Laufliste hätte das nicht gezeigt. Dazu kommen zwei kleine Punkte vor dem Merge; an App, Pass und Fotos selbst habe ich nichts Blockierendes gefunden.

## 2. Befunde

### Vor dem Merge beheben

**V1. `tests/browser/discovery-central.mjs:426` – `home-visits` wird rot.**
- `immediateHomePhotoCases` baut die Motivliste selbst: `filter(t=>t.homeQuestion&&t.image)`. Das sind 94 Einträge, auch die 13 entfallenen.
- Für jeden setzt der Test `wunderHero` und den Sitzungsstand, lädt neu und wartet in Zeile 434 auf genau dieses Motiv. Die App zeigt bei den 13 jetzt ein anderes.
- Beleg mit der echten Funktion `discoveryVisitCases` (eigener Server, `installiereSeitenwechsel` wie im Runner):
  - Kopf-Build: **rot nach 86 s**, „page.waitForFunction: Timeout 20000ms exceeded“. Das passt zu Eintrag 82 (`person-henrietta_swan_leavitt`) bei 320 px.
  - Build vor dem Filter (`restbilder/dist-pr`, Stand 3d1bbc8b): **grün nach 163 s**.
  - Einzelschritt am Kopf: Leavitt gesetzt, gezeigt wird `person-neil_armstrong`; ebenso Meitner und Mandela.
- Die Suite läuft weder im CI-Satz noch in der geplanten Liste (`core offline-cold-full`). Die Vollprüfung ist bei PRs nach `test-live` „skipped“. Das wäre ein später Fund am Phasenende geworden.
- Vorschlag: die Liste aus `HOME_MOTIFS` nehmen (Import wie `tests/browser/kern-huelle.mjs:11`). Dazu ein Fall „entfallenes Motiv gesetzt, es erscheint ein anderes aus `HOME_MOTIFS`“; den Weg prüft im Browser bisher nichts.
- Fehlerliste: Das ist die Zeile „Text, Aufbau, Adresse oder Ladeweg geändert, Tests … vergessen“ zum vierten Mal und Regel 8 („alle X“ aus der App gezählt). Die Liste hat nur noch 12 Bytes Platz (39 988 von 40 000).

**V2. Die Laufliste vor dem Merge ist zu eng.**
- Es fehlen `home`, `home-visits` und `animals`.
- `animals` läuft in allen Engines und ruft `worldPhotoFlow` und `offlineWorldPhotos` auf (`tests/browser/world-photos.mjs`). Das prüft jedes Katalogfoto an seiner Karte und liest `tests/fixtures/ersetzte-fotos.json`. Es ist die `full`-Suite, die an `app/world-photos.json` hängt.
- Vorschlag: nach der Korrektur von V1 `node tests/browser/run.mjs --suite full home home-visits animals`. Die Namen sind mit `--liste` geprüft (Exit 0).

**V3. `.claude/agents/design-pruefer.md` – das neue Rezept hält in WebKit nicht.**
- Der neue Satz lautet: „Startmotiv fest einstellen: `sessionStorage[…]` … `history.replaceState` …, dann `page.reload()`“.
- Gemessen am Kopf-Build mit einem gültigen Motiv, je sechs Versuche: Chromium 6 von 6 gehalten, Firefox 6 von 6, **WebKit 0 von 6**.
- In WebKit schreibt die Seite beim Verlassen (`pagehide`) das gezeigte Motiv zurück. Dasselbe steht schon im Kommentar über `alleStartfragen` (`tests/browser/kern-huelle.mjs`, ab Zeile 1216).
- Der `design-pruefer` arbeitet auch mit WebKit (iPhone-Profil) und bekäme dort still das falsche Startbild.
- Vorschlag: ergänzen „hält in Chromium und Firefox; in WebKit über den Rückweg wie `alleStartfragen`: `wunderHero` setzen, `location.hash='updates'`, `goBack()`“.
- Im selben Satz gleich mit ändern:
  - „wenn die Karte eine Mini-Frage hat“ stimmt seit dem Filter nur bis 80 Zeichen.
  - In der Ortsliste fehlen die Wissensspur der Startseite (`app/discovery-connections.json`, „Blauwal & Walhai“) und die Tierspiele „food“ und „habitats“ (`app/world-games.tsx:65`).

### Später / Hinweise

- **H1, PR-Text und CHANGELOG zu den Startbildern:** „81 von 94“ stimmt. Es fehlt, dass die Basis 92 Startbilder hatte und **12 bisherige wegfallen**, darunter Meitner; ihr neues Foto wird also nie Startbild. Mandela war nie eins. Ein Halbsatz genügt.
- **H2, „ganz gezeigt“:** PR-Text („Alle vier Bilder werden ganz gezeigt“), STATUS und BACKLOG („alle ganz sichtbar“) sagen mehr als die Design-Prüfung. Laut ihrem Befund 3 schneiden die „Dazu passt“-Kacheln Mandela und Meitner oben an. Genauer ist „im Kartenkopf ganz“, wie im CHANGELOG.
- **H3, Fehlerliste:** Für „neues Foto macht die Karte zum Startbild“ gibt es Test und Helfer-Satz, aber keine Zeile. Mit V1 sind es zwei Lehren ohne Platz. Laut `STATUS.md` ist damit der Werkzeug-PR „Fehlerliste entlasten“ fällig.
- **H4, CHANGELOG-Eintrag:** 2366 von 2500 Bytes. Für „SCHLUSS“ und Nachträge bleiben 134 Bytes.
- **H5, Schreibweise:** Einstein heißt jetzt „Schwarz-Weiß-Foto“. Leavitt und Carson haben weiter „Schwarzweißporträt“ (`app/world-photos.json:824` und `:911`). Für die nächste Textrunde.
- **H6, erster Beleg-Lauf:** Die Chromium-Zeile für 3d1bbc8b trägt `commitAmEnde` 051ff91f (STATUS und BACKLOG während des Laufs committet). `scripts/beleg.mjs` lässt das als Übertrag gelten. Für den Kopf ist es ohne Belang, der zweite Lauf ist sauber.

### Für „SCHLUSS“ in den Messwerten

Nur der `schluss-pruefer`: 3 (Suite `home-visits` rot; Laufliste ohne `home`, `home-visits` und `animals`; Startmotiv-Rezept hält in WebKit nicht).

## 3. Fragen

- **Spieltester:** Ich sehe es wie du, er ist nicht nötig. Der Filter nimmt nur Motive weg, und die längsten verbliebenen Fragen habe ich gemessen (Abschnitt 4).
- **Blauwal in „food“ und „habitats“:** nicht gemessen, weil die Runden zufällig sind. Ich erwarte dort nichts: Sechs Tierfotos stehen schon mit `contain` in denselben Spielen, der Walhai mit fast gleichem Seitenverhältnis (1000×666 gegen 960×665).
- **Zeitfenster meiner Proben (deutsche Zeit):**
  - 18:36 bis 18:44 Uhr neben deiner Prüfkette; sie endete trotzdem grün.
  - 18:44 bis 18:49 Uhr neben deinem Lauf `core offline-cold-full` (Start 18:45 Uhr). Wird dort etwas Zeitabhängiges rot, kann das daran liegen.

## 4. Geprüft und in Ordnung

- **Stand und Belege**
  - Kopf ist 7c5c66a8, am Ende unverändert. Der PR-Text ist seit meinem Lesen nicht geändert (18:34 Uhr).
  - `check2.log` endet mit `EXIT 0`; `node scripts/beleg.mjs HEAD` meldet „Prüfkette grün auf 7c5c66a“.
  - CI am Kopf: Pflicht-Check und Engine-Schnellprüfung in Firefox und WebKit sind grün, auch am Ende noch. 3d1bbc8b und 051ff91f sind ebenfalls grün.
  - Der Branch hat acht Commits. Die vier Unterlagen-Commits vor 13c15350 und 13c15350 selbst haben keine CI-Läufe; der Auftrag nannte vier Commits.
  - Im Protokoll steht kein roter Lauf. Offen ist nur PR #156.
- **Wege mit einem gespeicherten Startbild, das herausfällt** (Meitner; Chromium, Firefox und WebKit, je 390 und 1280 px)
  - Neuer Tab mit altem `wunderkompass-discovery-last`: gültiges anderes Motiv.
  - Zurück innerhalb der Seite mit altem `wunderHero` und altem Fokus-Schlüssel: Das Motiv bleibt, der Fokus geht auf `learning-main`, `scrollY` ist 0.
  - Neuladen mit altem Sitzungsstand: gültiges Motiv; das zweite Neuladen zeigt dasselbe.
  - Die Karte bleibt erreichbar. In 6 von 6 Läufen gab es keinen Seiten- oder Konsolenfehler.
  - Die Tagesentdeckung nimmt alle Karten (`dailyIds`) und ist vom Filter nicht berührt.
  - `animal-honey-bee`, der feste Ersatz in `historySelection`, bleibt Startbild.
  - Der Pass ist nicht berührt. Einen Link mit Startbild-Kennung gibt es nicht.
- **Wirkung der Grenze** (Chromium mit Touch)
  - Längste verbliebene Frage (75 Zeichen): bei 320×568 sechs Zeilen, 59 % des Fotos im ersten Bildschirm; bei 390×664 ganz.
  - Mandela vor dem Filter: bei 320×568 zehn Zeilenkästen samt Pfeil, 0 % des Fotos im Bild.
- **Zahlen**
  - 94 mögliche, 81 bleiben, 13 entfallen; alle 13 sind Personen (35 auf 22). Die Basis hatte 92 Startbilder.
  - 34 von 35 Personenfotos stehen mit `contain` („fast alle“ stimmt).
- **Neuer Unit-Test:** Am alten Filter wären drei Zusicherungen je für sich rot (Konstante, lange Fragen, Mandela). Die Dateien `discovery`, `content-integrity`, `linkwaechter` und `unterlagen` laufen mit 50 von 50 grün.
- **Andere Tests mit Motiven:** `alleStartfragen` und der Linkwächter nehmen `HOME_MOTIFS` und passen sich an. Die Personen-Suiten wählen den Selektor nach `topic.image`.
- **Fotos**
  - Zwölf WebP-Dateien haben die Maße aus dem JSON. Die alten Dateien und Kennungen bleiben (`stable-ids`, `ersetzte-fotos`).
  - Die neuen Bilder stehen in der Offline-Liste des Builds.
  - Die Nachweise sind vollständig (Urheber, Lizenz, Quelle, Bearbeitung).
  - Wissensspur „Blauwal & Walhai“ bei 320, 390 und 1280 px: ganz sichtbar, kein Überlauf (`/tmp/claude-0/s/544560271512/scratchpad/schluss156/spur-390.png`).
  - Spiele nehmen das Foto aus der aktuellen Karte, nicht aus dem gespeicherten Stand.
- **Inhalte, Stichprobe**
  - Mandela: Staatsbesuch 4. bis 7.10.1994, im Amt seit 10.5.1994.
  - „am Kopf“ passt zum Bild; die Wolke steht am Kopfende.
  - Der Verbindungssatz „Säugetier, das Luft atmet“ passt dazu. „Fontäne“ steht nirgends mehr beim Wal.
- **Regeln:** Autor und Committer stimmen, keine Modellnamen in Betreffzeilen, PR-Text und „Was ist neu?“. `git diff --check` ist leer. Keine Pakete, keine Workflows.
- **BACKLOG:** Der gestrichene Punkt „Noch offen im Bilder-Strang“ ist Satz für Satz gedeckt.

## 5. Nicht geprüft

- Die Suiten `home`, `home-visits` und `animals` im Runner. `home-visits` lief nur als Funktion mit eigenem Server, damit dein Protokoll in `.qa-output` sauber bleibt.
- Der laufende Lauf `core offline-cold-full`, der Stresslauf, der Rauchtest und die Vorschau.
- Die zwei neuen, unversionierten Dateien `docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-*.md` in der Arbeitskopie.
- Lizenzen gegen Commons; das Fach der `bild-recherche`.
- Echte Geräte.
- `docs/entwurf/` habe ich nur überflogen.

Aufgeräumt: Meine zwei Server (Ports 4291 und 4292) sind über ihre PID beendet. `git status` zeigt nur deine zwei neuen Unterlagen. Skripte und Ausgaben liegen in `/tmp/claude-0/s/544560271512/scratchpad/schluss156/` (`probe1.mjs` bis `probe6.mjs` mit ihren `.log`-Dateien).

## Ideen

1. **Zusatzlauf in `/pruefen`, Schritt 2:** „Startseite (`app/discovery-*`) oder Fotodaten (`app/world-photos.json`) geändert: `--suite full home home-visits animals`“. Dazu eine kleine Sperrklinke: Keine Browser-Suite filtert `homeQuestion` selbst, die Liste kommt aus `HOME_MOTIFS`. Anlass ist V1; die Liste in Schritt 2 kennt bisher nur Karten und CSS.
2. Keine weitere.

## Für meine Anleitung

1. **Eine `full`-Suite rot sehen, ohne das Protokoll des Auftraggebers zu berühren:** die Suiten-Funktion direkt aufrufen. Dazu `scripts/test-runtime.mjs` laden, `ready` aus `harness.mjs`, `monitorBrowserErrors`, `installiereSeitenwechsel(browser)`, eigener Server, Bilder ins Scratchpad; dann dieselbe Funktion gegen den Build vor der Änderung. Der Runner schreibt sonst nach `.qa-output/browser/` und in `zeiten-verlauf.jsonl`. Hier: 86 s rot gegen 163 s grün.
2. **Engt ein PR eine Liste der App ein** (Filter, Grenze): in `tests/browser/` nach Kopien des alten Filters suchen (`grep -n "homeQuestion&&" tests/browser/*.mjs`). Ein Startmotiv hält das Rezept „Sitzungsstand und `replaceState`, dann `reload()`“ nur in Chromium und Firefox fest; in WebKit geht es nur über den Rückweg.

## Was daraus wurde

- V1: behoben. `tests/browser/discovery-central.mjs` nimmt die Startbilder aus `HOME_MOTIFS` und prüft dazu jedes entfallene Motiv: gesetzt im Verlaufseintrag und (seit der [Nachprüfung](2026-12-14-restbilder-schluss-nachpruefung.md), V1, auch über `pagehide` hinweg) im Sitzungsstand, gezeigt wird ein gültiges aus `HOME_MOTIFS` mit seinem Foto (13 Fälle und eine unbekannte ID, bei 320 px). Die Sperre in `tests/discovery.test.mjs` war gegen die alte Zeile 426 rot und ist jetzt grün; `home-visits` lief grün (Chromium, 147 s).
- V2: behoben. Neuer Zusatzlauf in `/pruefen`, Schritt 2 (Startseite oder Fotos: `home`, `home-visits`, `animals`); vor dem Merge laufen diese Suiten und die Vollprüfung von Hand.
- V3: behoben. Die Anleitung des `design-pruefer` setzt das Startmotiv in WebKit über den Rückweg wie `alleStartfragen`.
- H1: behoben im CHANGELOG und im PR-Text (81 statt 92, 12 fallen weg, auch Meitner; Mandela war nie eins).
- H2: behoben in `STATUS.md`, `BACKLOG.md` und im PR-Text („ganz im Kartenkopf“).
- H3: neue Zeile in der Fehlerliste, dazu die Ergänzung zu V1; dafür gekürzt ([Bericht](2026-12-14-fehlerliste-kuerzung-restbilder.md)). Der Werkzeug-PR „Fehlerliste entlasten“ ist im BACKLOG als fällig vermerkt.
- H4: CHANGELOG-Eintrag jetzt 2483 Bytes.
- H5: im BACKLOG beim Durchgang für alte Bildunterschriften (Nebenbefunde, c).
- H6: nichts zu tun. Ein Commit, der nur Übertrags-Pfade berührt, kostet den Beleg nicht (`scripts/beleg.mjs`).
- Idee 1: übernommen in `.claude/skills/pruefen/SKILL.md` und `tests/discovery.test.mjs`: „`home-visits`, `animals`“ (seit 15.12.2026 in der Pflicht zur Vollprüfung vor dem Merge), „Keine Browser-Suite baut die Startbild-Auswahl selbst“.
- Idee 2: nichts zu tun.
- „Für meine Anleitung“ 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md`: „Eingeengte Liste der App“, „installiereSeitenwechsel(browser)“, „alleStartfragen“.
