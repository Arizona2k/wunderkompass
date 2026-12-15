# Schlussprüfung PR #157 „Zeitreise: acht Bilder aus Paket Z1“ (14.12.2026)

Helfer: `schluss-pruefer` (fable / high), 14.12.2026, auf dem Kopf `0b3ed4c4`. Bericht wörtlich; was daraus wurde, steht am Ende.

Prüfer: `schluss-pruefer`, Stufe `high`, 14.12.2026. Geprüfter Kopf: `0b3ed4c4` (Basis `origin/test-live`, 11 Commits, 65 Dateien). Ende der Prüfung 23:33 Uhr deutscher Zeit.

## Ergebnis

**Bereit mit kleinen Punkten:** nichts blockiert, aber ein Pflicht-Zusatzlauf für Fotos fehlt, und der PR-Text braucht vier Korrekturen.

## Befunde

### Blockierend

Keine.

### Vor dem Merge beheben

**V1 – Der Zusatzlauf für Fotos und Startbilder fehlt** (`.claude/skills/pruefen/SKILL.md:12`)
- **Regel:** Bei Änderungen an `app/world-photos.json` verlangt `/pruefen`, Schritt 2, `node tests/browser/run.mjs --suite full home home-visits animals`.
- **Was der PR ändert:** acht Fotos und acht neue Startmotive (`HOME_MOTIFS` 81 → 89, selbst gezählt an `app/world-index.json`).
- **Was lief:** `full core offline-cold-full` in Chromium und `umbruch`, `umbruch-karten`, `umbruch-reisen` in Firefox. `.qa-output/browser/zeiten-verlauf.jsonl` hat seit 17:30 UTC keine Zeile für `home`, `home-visits` oder `animals`; die Vollprüfung in der CI ist bei allen Commits „skipped“.
- **Was dadurch ungeprüft ist:** `home-visits` zeigt jedes Startbild bei 320 und 1440 px mit Nachweis, Lizenz-Link und Überlauf-Messung (`immediateHomePhotoCases` in `tests/browser/discovery-central.mjs`); die langen Nachweise von Timbuktu und Papier sind die Kandidaten. `animals` zeigt jedes Katalogfoto an seiner Karte (`worldPhotoFlow` in `tests/browser/world-photos.mjs`).
- **Teilabdeckung:** `kern-huelle` (`alleStartfragen`) und `foto-ladeweg` im CI-Satz sind in drei Engines grün.
- **Vorschlag:** den Lauf nachholen (die drei Namen sind gültig, `--liste` Exit 0) und in die Prüfzeile des PR-Texts schreiben. Ich durfte keinen Browser starten.

**V2 – PR-Text, vier Stellen** (`/tmp/claude-0/s/245646116875/scratchpad/pr/text.md`, Stand 20:43 UTC, auf GitHub noch der Entwurfstext)
- **Zeile 22, Beleg ohne Commit:** „`pnpm run check` lokal grün (Beleg)“ nennt weder den Commit des Laufs noch, was danach kam (Fehlerliste Zeile 88). Vorschlag: „grün auf `5953106`, danach nur Unterlagen und Helfer-Anleitungen“.
- **Zeile 12, überholt:** „Prüfberichte folgen“ stimmt nicht mehr; `7a6918fd` und `265161b4` haben die Z2-Berichte von Stufen, Kinder und Fakten abgelegt.
- **Zeile 5, alter Wortlaut:** „steht direkt über ‚Rate mal!‘“ ist die Fassung, die die Code-Prüfung (S5) beanstandet hat. Zwischen Bildunterschrift und „Rate mal!“ stehen Nachweiszeile, Titel und Einleitung (`app/kern/karte/wissenskarte.tsx:215`). Vorschlag: „steht im Kartenkopf, vor ‚Rate mal!‘“ wie in den Anleitungen.
- **Fehlt:** Alle acht Karten sind jetzt auch Startbilder. Das steht im CHANGELOG, aber nicht im PR-Text, obwohl es die Startseite sichtbar ändert.

### Später (BACKLOG)

**B1 – Neu-Export kann einen Ausschnitt still verlieren** (`scripts/foto-regeln.mjs`, `alterTextBleibt`, erste Rückgabezeile)
- **Fall:** Der alte Text lautet „Auf Commons restauriert. Von uns bearbeitet: Ausschnitt aus dem Original (Rand), dann …“, der Neu-Export kommt ohne `zuschnitt`.
- **Ergebnis:** Der Einbau läuft durch, der neue Text sagt „Bildinhalt nicht beschnitten“. Die Funktion gibt bei „ Von uns “ sofort `true` zurück.
- **Heute trifft es kein Bild:** 0 von 109 Einträgen haben beides; 5 haben „ Von uns “.
- **Folge für die Texte:** „verliert keinen Satz eines alten Bearbeitungstexts mehr still“ (PR-Text Zeile 9, CHANGELOG) gilt nur für den heutigen Bestand.
- **Vorschlag, geprobt:** den ganzen alten Text vergleichen, `alterText === bildBearbeitung({commons_bearbeitung: commonsBearbeitungAus(alterText), zuschnitt: vorschlag.zuschnitt}, alteBreiten)`. Damit gehen alle 5 echten Einträge weiter, und der Fall oben hält an. Dazu ein Testfall in `tests/foto-regeln.test.mjs`.

**B2 – Messwerte zählen zwei Punkte nicht mit** (`CHANGELOG.md`, Eintrag „Bilder für die Zeitreise“, 2364 von 2500 Bytes)
- **`code-pruefer`:** „2 vor dem Merge und 4 kleinere, gleich behoben“; der Bericht hat V1, V2 und S1 bis S5. S4 ging als Grenze ins BACKLOG und fehlt in der Zahl.
- **`stufen-pruefer`, Runde 1:** „6“; der Bericht nummeriert 7 Befunde (Befund 4 betrifft eine Idee des Entwurfs, 5 bis 7 den alten Stand).
- **Vorschlag:** die Zahl anpassen oder sagen, welcher Punkt nicht zählt und warum.

**B3 – Ein abgebrochener Lauf fehlt in der Liste** (`/tmp/claude-0/s/245646116875/scratchpad/check-2.log`, 20:15 UTC)
- **Was das Log zeigt:** alle Chromium-Suiten „FAIL“ mit „Target page, context or browser has been closed“, keine `EXIT`-Zeile, keine Zeile im Zeitprotokoll.
- **Einordnung:** Das sieht nach einem gestoppten Lauf aus, nicht nach einem Testfehler; `check-3.log` ist danach grün mit Beleg. Die Ursache habe ich nicht belegt.
- **Vorschlag:** einen Halbsatz in den Sammelbericht („ein Lauf abgebrochen, weil …“).

### Stil

- **S1 – Papier-Bildtext:** „über 1500 Jahre nach Cai Lun“ steht ohne Einschränkung, die Urheberzeile sagt „wohl“. Commons nennt als Datum 1600, der `fakten-pruefer` begründet 1637. „Rund 1500 Jahre“ stimmt in beiden Fällen.

**Merge:** Nach V1 (Lauf grün) und V2 (PR-Text) halte ich den Merge für vertretbar.

## Fragen

1. **Endgültiger Ausschnitt am gebauten Stand:** Der `design-pruefer` sah den Bau von `d14c4167` und hat die Fokus-Werte für Flug (85% 55%) und Pyramide (50% 40%) vorab gemessen. Die Commits `286f2480` und `5953106e` hat danach kein Helfer mehr im Bild gesehen. Klären lässt sich das mit den Bildern aus dem Lauf zu V1 oder zwei Screenshots (Flug bei 320 px, Pyramide in der 120-px-Kachel).
2. **Beleg-Lauf mit ungesicherten Dateien:** Der Lauf startete auf `5953106e+geändert` und endete auf `1e9b2c4b+geändert`. `scripts/beleg.mjs` lässt das zu, weil nur Übertrags-Pfade betroffen waren; die Fehlerliste (Zeile 88) sagt strenger „ohne ‚+geändert‘, kein `commitAmEnde`“ und „während eines Beleg-Laufs nichts ändern“. Soll der Satz dort die Ausnahme nennen?

## Geprüft und in Ordnung

- **Pass, IDs, Links:** Der Katalog bekommt nur `image`, eine zweite Quelle und neue Hinweistexte. Die 8 Foto-IDs sind in `app/world-photo-ids.json` und `tests/fixtures/stable-ids.json` nur angehängt.
- **Beleg:** `node scripts/beleg.mjs HEAD` meldet „grün auf 5953106, danach nur Übertrags-Pfade“, auch für `265161b4` (11 Dateien).
- **CI:** Auf 10 von 11 Commits bis `0b3ed4c4` sind Pflicht-Check und Engine-Schnellprüfung grün; `7f07a3a7` hat keine Läufe. Kein roter Zwischenstand.
- **Zusatzläufe:** `core` (994 s) und `offline-cold-full` (189 s) in Chromium sowie die drei `umbruch`-Suiten in Firefox liefen grün auf `0b3ed4c4`, ohne „+geändert“.
- **Unit-Tests einzeln:** `bildtext-hinweise` 4/4, `foto-regeln` 15/15, `content-integrity` 12/12, `discovery` 13/13, `wissenskarte` 21/21, `karten-inhalt` 24/24, `content` 6/6, `linkwaechter` 9/9, `haken` 29/29, `unterlagen` 17/17 (auf `265161b4`).
- **Sperrklinke der Köder-Liste:** Löschen eines Eintrags, Tausch und ein 101. Eintrag werden in einer Kopie jeweils rot.
- **Bilder:** Die 24 Dateien stimmen in den Maßen mit `width` und `height` überein. `docs/bilder/zeitreise-z1-2026-12-14.json` ist in allen 8 Einträgen gleich mit `app/world-photos.json`. Die größte neue Datei hat 227 kB (Bestand bis 279 kB).
- **Nachweise bei Commons, 7 von 8:** Urheber, Lizenz und Datierung stimmen für Olduvai, Tontafel, Gutenberg, Flug, Aldrin, Kitâb (Lizenz über den Bilder-Bericht) und Papier.
- **Texte gegen Karten:** Die Bildtexte widersprechen den Karten nicht. Die neuen Hinweise nennen die richtige Antwort nicht; der Ordnen-Hinweis stimmt (`stimmt-1` vergleicht Steinwerkzeuge mit Feuer). Der Apollo-Alt-Text ohne Fußspuren ist eine begründete Entscheidung aus Runde 3.
- **Fehlerliste:** 39 993 Bytes. Das gestrichene Clownfisch-Detail steht in `docs/archiv/fehler-verlauf-bis-2026-12-07.md`; `tests/lauf-sperre.test.mjs` gibt es noch.
- **Unterlagen:** Die BACKLOG-Einträge decken sich mit Design-, Code- und Z3/Z4-Bericht. Die Helferliste im PR-Text (7 Anleitungen) stimmt mit dem Diff.
- **Regeln:** Autor und Committer stimmen bei allen 13 Commits; keine Modellnamen in Betreffzeilen, App, Tests oder PR-Text; der `design-pruefer` lief.

## Nicht geprüft

- **Browser:** kein eigener Lauf (Rahmen des Auftrags), also auch keine eigene Messung bei 360, 390 und 412 px.
- **Neue Commits:** `7a6918fd` und `265161b4` (Z2-Berichte, vier Anleitungen, BACKLOG) kamen während der Prüfung. Ich habe nur Stat, Beleg und Unterlagen-Tests angesehen, nicht den Inhalt. Die CI auf `7a6918fd` lief um 23:33 Uhr noch; `265161b4` war noch nicht auf GitHub.
- **Pyramide bei Commons:** nicht abgefragt, die API hat gebremst.
- **Messwerte der Textrunde:** Die Zahlen für Fakten (Runde 1 und 2) und Kinder (Runde 1 und 2) habe ich nicht einzeln nachgezählt.
- **Inhalt der Z2- und Z3/Z4-Unterlagen:** nicht mein Auftrag.

## Für meine Anleitung

1. **Zusatzläufe gegen die Liste halten:** In Schritt 1 je geänderter Dateiart die Pflichtläufe aus `/pruefen`, Schritt 2, gegen die Liste der gelaufenen Prüfungen und das Zeitprotokoll halten. Hier fehlten `home home-visits animals` bei Fotos; der Fund kam erst beim Lesen der Suiten.
2. **Commons bündeln:** Die Commons-API bremst nach wenigen Einzelabfragen. Mehrere Dateien in einer Anfrage mit `|` abfragen und die Antwort ins Scratchpad legen.

## Ideen

1. **Pflicht-Zusatzläufe aus dem Diff ableiten:** Ein kleines Skript (oder der Beleg-Wächter vor dem Merge) liest die geänderten Pfade, kennt die Tabelle aus `/pruefen`, Schritt 2, und meldet Suiten ohne grüne Zeile im Zeitprotokoll auf dem Kopf. Nutzen: V1 und der späte Fund aus PR #156 wären von selbst sichtbar gewesen.
2. **Neu-Export-Test über den ganzen Bestand:** Ein Unit-Test baut für jeden Eintrag in `app/world-photos.json` den Bearbeitungstext aus seinen Feldern neu und verlangt denselben Text. Nutzen: schließt B1 für jedes künftige Bild, bevor ein Nachweis still falsch wird.

Arbeitsdateien: `/tmp/claude-0/s/245646116875/scratchpad/schluss/` (unter anderem `probe-neuexport.mjs`, `probe-vorschlag.mjs`, `karten.txt`). Im Repository habe ich nichts geändert.

## Was daraus wurde (Claude, 14.12.2026)

- V1: Der Lauf `node tests/browser/run.mjs --suite full home home-visits animals` lief nach der Prüfung in Chromium auf `265161b4` (ohne „+geändert“), Ergebnis siehe PR-Text, „Prüfung“.
- V2: alle vier Stellen im PR-Text berichtigt (Beleg auf `5953106` und was danach kam, Z2-Berichte abgelegt, „im Kartenkopf, vor ‚Rate mal!‘“, Startbilder 89 statt 81).
- B1: übernommen in `BACKLOG.md` beim Bilder-Strang: „Ausschnitt still verlieren“; im selben Gang Idee 2.
- B2: im CHANGELOG berichtigt (`code-pruefer` 2 vor dem Merge und 5 kleinere, `stufen-pruefer` in Runde 1 sieben).
- B3: Der Lauf von 20:15 UTC wurde von Hand angehalten, weil nach der Design-Prüfung noch zwei Ausschnitte und ein Bildtext kamen; das steht jetzt im PR-Text.
- S1 (Stil, „rund 1500 Jahre“): kommt mit dem Z2-PR, weil es eine Änderung an der App ist; vermerkt in `STATUS.md`.
- Frage 1: am gebauten Stand der Vorschau nachgesehen (Flug bei 320 px: Wilbur ganz im Bild; Pyramide in der Kachel „Dazu passt“ auf der Giza-Karte, 358 × 120 px: Spitze im Bild). In Ordnung.
- Frage 2: übernommen in `BACKLOG.md` beim Werkzeug-PR „Vollprüfung als Pflicht“: „Ausnahme für Übertrags-Pfade“.
- Idee 1: übernommen in `BACKLOG.md` beim Werkzeug-PR „Vollprüfung als Pflicht“, mit ihm entfallen (PR #158): „Pflicht-Suiten aus den Pfaden“.
- Idee 2: übernommen in `BACKLOG.md` beim Bilder-Strang: „Neu-Export über den ganzen Bestand“.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/schluss-pruefer.md`: „je geänderter Dateiart die Pflicht-Zusatzläufe“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/schluss-pruefer.md`: „gebündelt ab“.
