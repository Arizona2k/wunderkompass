# Schlussprüfung PR #159 (Zeitreise Z2), Stufe high

Schlussprüfung des `schluss-pruefer` (Stufe high) zu PR #159, Stand 93e4b0c6, 15.12.2026. Bericht wörtlich; „Was daraus wurde“ am Ende.

Geprüfter Kopf: `93e4b0c6` (am Anfang und am Ende gleich, `git status` sauber, kein neuer Commit). Basis `origin/test-live` = `30a58d01`. PR-Text gelesen in der Fassung von 10:34:28 UTC (bis zum Ende unverändert).

## 1. Ergebnis

Nicht bereit zum Merge: Nichts blockiert, aber sechs Punkte gehören vorher erledigt; der wichtigste ist der Ausschnitt der „Dazu passt“-Kachel an breiten Handys (V1).

## 2. Befunde

### Blockiert den Merge
Keine.

### Vor dem Merge beheben

**V1. „Jedes Gesicht ist im Bild“ stimmt an Handys nur knapp oder gar nicht** (`app/kern/karte/karte.css:283`, `app/world-photos.json`, PR-Text Zeile 19, CHANGELOG Zeile 10).
- Die Kontaktbögen liefen nur bei 390 und 560 px. Bei 560 px ist das Raster schon zweispaltig (`karte.css:266`, `minmax(min(100%, 210px), 1fr)`), die Kachel nur 254 px breit, also großzügig. Der engste Fall ist die breiteste einspaltige Kachel: einspaltig bis rund 465 px Fensterbreite, Bildfläche dann 416 × 104 px. Geräte mit 412 und 430 px liegen genau dort.
- Schon bei 390 px (dein eigenes Bild `/tmp/claude-0/s/245646116875/scratchpad/z2/kachel/bilder/da-390-neu-person-henrietta_swan_leavitt.png`) stehen bei Leavitt, Mae Jemison, Darwin, Karl Benz und Bertha Benz nur Haare, Stirn und die Augen am unteren Rand; Nase und Mund fehlen. Bei Mandela (neuer `focus` „50% 50%“) fehlt der Mund.
- Ab 430 px sind bei Leavitt und Jemison auch die Augen angeschnitten, bei 464 px bei Darwin und Bertha Benz.
- Gegen `test-live` ist das an diesen Karten schlechter: Dort war die Kachel 190 px hoch und zeigte das ganze Gesicht (`…/z2/kachel/bilder/da-390-alt-person-henrietta_swan_leavitt.png`, `da-390-alt-person-nelson_mandela.png`).
- Wie gemessen: ohne Browser aus den Bilddateien gerechnet (cover, Bildfläche Fensterbreite − 48 × 104 px, Lage 20 % oder `focus`), bei 320, 390, 412, 430, 464 px. Die Rechnung deckt sich bei 390 px mit deinen echten Bildern (Mandela, Karl Benz, Leavitt, Jemison). Im Browser bei 412 bis 464 px ist es nicht gemessen.
- Belege: `/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/a.png`, `/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/b.png`, `/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/c.png`; Skript `/tmp/claude-0/s/245646116875/scratchpad/sp/kachel.py`.
- Vorschlag, an den Bilddateien geprobt (`/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/vorschlag.png`): eigener `focus` für `henrietta-swan-leavitt`, `mae-jemison`, `charles-darwin`, `karl-benz`, `bertha-benz` um „50% 30%“ (28 bis 32 % zeigen von 320 bis 464 px Augen bis Mund) und für `nelson-mandela-1994` „50% 58%“.
- Ein allgemeiner Wert von 30 % statt 20 % geht nicht: Mary Anning, Meitner, Pinguin und Apollo 11 verlieren dann den Kopf (`/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/y30.png`).
- Danach Kontaktbogen bei 320, 390, 430 und 464 px und den `design-pruefer` darauf (siehe V4). Den Satz im PR-Text erst dann so stehen lassen.

**V2. Zwei falsche Sätze zum Mauerfall-Foto, einer zur UNO.**
- `CHANGELOG.md` Zeile 7: „Brandenburger Tor im November 1989“. Foto, Bildtext („Das Brandenburger Tor im Dezember.“) und Quelle (`File:BrandenburgerTorDezember1989.jpg`) sagen Dezember.
- PR-Text, Tabelle: „Menschen auf der Mauer am Brandenburger Tor, 1989“. Auf dem Foto steht niemand auf der Mauer; die Menschen stehen davor und dahinter, wie es auch `alt_de` sagt. Angesehen: `/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/berlin-mauer-brandenburger-tor-1989.png`.
- `CHANGELOG.md` Zeile 13: „UNO ‚Wo?‘ richtiggestellt (gegründet in San Francisco)“. Der alte Text auf `test-live` sagte schon „Gründungskonferenz in San Francisco“; gegenüber der Basis ist es „klarer“ (so steht es im PR-Text), nicht richtiggestellt.

**V3. Roter Firefox-Lauf fehlt in der Liste.**
- `.qa-output/browser/zeiten-verlauf.jsonl`, fertig 10:24:01 UTC, Stand `2a632ba7+geändert`: `kern-huelle`, `umbruch-karten`, `umbruch`, `umbruch-reisen` alle rot.
- Laut `/tmp/claude-0/s/245646116875/scratchpad/z2/zusatz.log` jeweils „Target page, context or browser has been closed“ nach 68 s, also ein Abbruch, kein `assert`.
- Er gehört mit Ursache in den Abschnitt „Prüfung“, und die vier Suiten müssen in Firefox auf dem Kopf grün belegt sein (ist geplant, lief aber noch nicht).

**V4. Code-Commits nach dem letzten Prüfstand der Helfer.**
- `2a632ba7` (Fokus-Effekt in `app/kern/karte/wissenskarte.tsx`, Neu-Export-Prüfung in `scripts/foto-regeln.mjs`, Tests) sah kein `code-pruefer`; sein Bericht steht auf `26aa4286`.
- `93e4b0c6` (Lage 20 %, vier `focus`-Werte) sah kein Helfer; `/pruefen` Schritt 5 verlangt die Nachprüfung.
- Ich habe beide Diffs gelesen und im Code nichts gefunden; der Fund V1 liegt genau im ungeprüften sichtbaren Teil.
- Vorschlag: `code-pruefer` kurz auf `git diff 26aa4286..HEAD -- app scripts tests`, `design-pruefer` auf die Kacheln nach V1. Den Punkt „Code-Commits nach dem letzten Prüfstand eines Helfers“ in den PR-Text aufnehmen.

**V5. Stilvergleich gehört zu einem älteren Stand.**
- `.qa-output/stilvergleich/bericht.json` ist von 10:08:39 UTC, also gegen den Build von `2a632ba7`. Die Lage-Regel kam erst mit `93e4b0c6` (10:35 UTC).
- „314 Unterschiede, alle beabsichtigt“ im PR-Text mit Stand nennen oder nach V1 neu laufen lassen.

**V6. Offenes im PR-Text und in den Unterlagen.**
- PR-Text: „Was kann man sich ansehen?“ und „Prüfung“ stehen auf „Folgt“. Der PR ist noch ein Entwurf.
- Die Vollprüfung von Hand steht aus; bei dieser sichtbaren Änderung ist sie Pflicht. Vorschau und Screenshots fehlen noch.
- `CHANGELOG.md` Zeile 16: Messwerte dreimal „folgt“. `STATUS.md` sagt nicht mehr, wer sie nachträgt: Die frühere Zeile „Messwerte offen“ ist gestrichen, `grep -i messwerte STATUS.md` findet nur noch Zeile 75 zum Werkzeug-PR.

### BACKLOG oder klein

**K1. „Gemessen an allen 52 solchen Karten in 320, 390, 768 und 1280 px“** (CHANGELOG Zeile 10, BACKLOG).
- 52 ist die Summe aus zwei Messungen: `/tmp/claude-0/s/245646116875/scratchpad/z2/mess/kopf.json` hat 49 Karten × 4 Breiten, alt gegen neu, nur Chromium. Die drei neuen (Web, Null, Kompass) stehen in `mess-acht-neu-*.jsonl`.
- Die Firefox-Sprungmessung der Design-Nachprüfung umfasst 51 von 52; es fehlt `person-marie_curie`.
- Satz genauer fassen oder die eine Karte nachmessen.

**K2. `BACKLOG.md` Zeile 241.**
- (a) Satzbruch: „… im Mittelpunkt Gewählt nach der …“, der Punkt fehlt.
- (h) Die geplante Suite soll „bei 390 und 560 px“ messen. Nach V1 gehört die breiteste einspaltige Kachel (rund 464 px) hinein, 560 px ist der leichte Fall.

**K3. Alter UNO-Wortlaut.** `content/research/history.json:367` trägt noch „Gründungskonferenz in San Francisco, USA; internationale Organisation“. Kein Test hängt daran (alle grün); nur nachziehen, falls die Datei den Katalog speisen soll.

## 3. Fragen (Messungen im Browser, nach der Prüfkette)

1. **Kacheln bei 412, 430, 464 px:** `…/z2/kachel/dazu-alle.mjs` mit diesen Breiten (alt 4301, neu 4302), Kontaktbogen wie bisher. Erwartung nach meiner Rechnung: Leavitt und Jemison ohne ganze Augen ab 430 px. Nach der Korrektur noch einmal.
2. **Apollo 11 als Kachel** (`person-katherine_johnson` → `history-apollo11`): Ab 390 px scheint der Helm oben angeschnitten (`/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/c.png`, letzte Zeile). Bitte am echten Bild ansehen; wenn ja, eigener `focus` um 10 %.
3. **Fokus nach der Zustimmung:**
   - Gegenprobe des neuen Schritts in `heikleKarteFragtVorher` gegen den Build von `test-live`; er muss rot sein, sonst schützt er nichts.
   - Tastaturweg in drei Engines: Enter auf „Die Erklärung anschauen“, dann `document.activeElement.id === 'world-topic-title'` und kein Rahmen (`app/kern/kern.css:188` nimmt ihn).
   - Eingebettete heikle Karte (Titel als `h2` in einer Lernroute): Steht der Titel nach `focus({preventScroll: true})` im Fenster?
4. **Ursache des Firefox-Abbruchs um 10:24 UTC:** Lief da ein zweiter Lauf, ein Build oder ein `kill`? Das gehört in den PR-Text.
5. **Marie Curie** in der Firefox-Sprungmessung bei 320 und 1440 px nachmessen.

## 4. Geprüft und in Ordnung

**Stand und Belege**
- `node scripts/beleg.mjs HEAD`: „Prüfkette grün auf 93e4b0c (lokal, 10:48:49 UTC)“. `check3.log` bis zur Belegzeile gelesen.
- Die Läufe auf dem Kopf (Chromium 27 Suiten, WebKit 2) starteten ohne „+geändert“ und ohne `commitAmEnde`.
- GitHub: Für alle sieben Commits mit Läufen sind „Required quality checks“ und beide Engine-Schnellprüfungen grün, auch auf dem Kopf (am Ende noch einmal abgefragt). `304c3fe6` hat keine Läufe (vor dem Öffnen des PR). Kein roter Zwischenstand.

**Punkt 1: Lage 20 % und `focus`**
- `.dazu-passt-bild` gibt es nur in `app/kern/karte/dazu-passt.tsx` (Nachbarkachel und Symbolfläche). Die Regel trifft nur `.world-photo.media-contain img` in der Nachbarkachel.
- Symbol- und Motivkacheln und Fotos mit `cover` (ohne `media-contain`) bleiben unberührt.
- `object-position` steht sonst nur in `app/globals.css:33` und `:68` (`center`). Inline-`focus` aus `fotoMasse` (`app/world-media.tsx:27`) geht vor.
- Im Kartenkopf wirken die vier neuen `focus`-Werte nicht: alle vier sind Hochformate, an der Kopfhöhe gedeckelt, x = 50 %.
- Außerhalb von „Dazu passt“ gibt es für `contain`-Fotos keinen `cover`-Platz. Das gilt auch für meinen Vorschlag in V1.

**Punkt 2: Zahlen**
- 52 `contain`-Karten stimmt (Basis 49).
- 29 Kacheln stimmt: mit der App-Logik (`connectionsFor`, erste Kachel) nachgezählt, 43 Karten mit 29 verschiedenen Zielbildern, deckungsgleich mit den 29 Paaren in `dazu-alle.mjs`. Skript: `/tmp/claude-0/s/245646116875/scratchpad/sp/kacheln.mjs`.
- 16 von 34 Karten der Zeitreise stimmt, ebenso der Text in „Was ist neu?“.
- Sechs Anleitungen stimmt, zwei verstärkte Einträge der Fehlerliste (Zeilen 37 und 74) stimmt.
- CHANGELOG-Eintrag 2233 Bytes (Grenze 2500).

**Punkt 3: Pass, IDs, Links**
- `tests/fixtures/stable-ids.json` wächst um genau sieben Foto-IDs, nichts entfernt.
- `un-flaggen-new-york` kommt nur noch in BACKLOG Zeile 241 vor und war nie auf `test-live`.
- `history-un` hatte auf der Basis kein `image`; gegenüber der Basis ändert sich dort nur der Text „Wo?“.
- Kein Karten-, Fragen- oder Routenschlüssel geändert. Die Neuigkeit behält ihre ID `zeitreise-bilder`.

**Punkt 4: Fehlerliste**
- Ganz gelesen. Der Diff wiederholt keinen Eintrag.
- Fehlende Lehre: zu Zeile 37 der Zusatz „Kontaktbogen an der breitesten einspaltigen Kachel, nicht nur bei 390 und 560 px“. Die Anleitung des `design-pruefer` verlangt 320 bis 430 px schon; der Beleg hielt sich nicht daran.

**Weiteres**
- Drei neue Fotos sind erste Kachel anderer Karten (Westerplatte, Mauer, ISS). Ausschnitte bei 320, 390, 464 px gerechnet und angesehen, in Ordnung: `/tmp/claude-0/s/245646116875/scratchpad/sp/kachel/neu-cover.png`.
- Unit-Tests einzeln, alle Exit 0: `discovery`, `foto-regeln`, `wissenskarte`, `bildtext-hinweise`, `unterlagen`.
- Der Test `HEIKLE_KARTEN_MIT_FOTO` vergleicht ganze Listen und hält damit Tausch und Löschen.
- `BESTAND_HOECHSTENS` sinkt (100 auf 99).
- `node tests/browser/run.mjs --suite ci --liste umbruch umbruch-karten umbruch-reisen kern-huelle wissenskarte`: Exit 0.
- Keine Modellnamen in PR-Text, CHANGELOG-Eintrag und Betreffzeilen. Autor und Committer aller acht Commits „Claude“.

## 5. Nicht geprüft

- Alles im Browser (Auftrag): Kacheln bei 412 bis 464 px, Fokusweg, Engines, Gegenprobe des Fokus-Tests, Stresslauf, Rauchtest, Vollprüfung, Vorschau.
- Bildnachweise gegen Commons: Die API antwortete zweimal mit „too many requests“ auf eine einzige gebündelte Anfrage. Ungeprüft; ich stütze mich hier auf die Nachprüfung der `bild-recherche`.
- Fakten nur als Stichprobe: „Dezember“ und „erst kurz vor Weihnachten“ beim Brandenburger Tor decken sich mit dem Dateinamen der Quelle. „Knapp 9 Zentimeter“ und „über 250 Jahre“ beim Kompass habe ich nicht gegen die Quelle gehalten.
- Eigene Gegenproben zu `scripts/foto-einbau.mjs` und `scripts/foto-regeln.mjs` (zwei Zeilen, Neu-Export-Prüfung): nur gelesen.
- Unterlagen in `docs/entwurf/` nur überflogen, bis auf Design-Nachprüfung und Code-Prüfung.

## Ideen

1. **Kachel-Ausschnitt als Unit-Test ohne Browser.** Aus `width`, `height`, `fit`, `focus` und der Kachelgeometrie lässt sich der sichtbare Streifen rechnen; meine Rechnung traf die echten Bilder bei 390 px. Mit einem Feld für die Motivhöhe je Porträt (BACKLOG (h) nennt `motiv`) hält `pnpm test` in Millisekunden fest, dass Augen bis Mund bei 320 bis 464 px im Streifen liegen. Anlass: Zum zweiten Mal im selben PR gingen Gesichter verloren.
2. **`scripts/foto-einbau.mjs --vorschau` baut die Kachel an der ungünstigsten Breite**, aus dem Raster gerechnet (knapp unter dem Spaltenwechsel), statt an festen Breiten. Feste Breiten wie 560 px sehen streng aus und sind der leichte Fall.

## Für meine Anleitung

1. Bei PRs, die einen Zuschnitt ändern (`object-position`, Kachelhöhe): die ungünstigste Breite aus dem Raster rechnen (bei `auto-fit` die breiteste einspaltige Kachel) und die Ausschnitte aller betroffenen Bilder ohne Browser aus den Bilddateien rechnen und ansehen (Python mit PIL liest WebP im Container), einmal gegen ein echtes Bild abgeglichen. So ging es auch neben einer laufenden Prüfkette.
2. Zur Commons-Abfrage: Auch eine einzige gebündelte Anfrage kann gesperrt sein. Dann einmal wiederholen, als „ungeprüft“ melden und auf die HTML-Dateiseiten verweisen (wie in der Anleitung der `bild-recherche`), statt weiter zu fragen.

## Was daraus wurde

- V1 (Gesichter an breiten Handys): behoben in `app/world-photos.json` und `app/kern/karte/karte.css`. Eigener `focus` „50% 30%“ für Mae Jemison, Darwin, Bertha Benz und Octavia Butler, „50% 36%“ für Karl Benz, „50% 38%“ für Leavitt, „50% 35%“ für Tagore, „50% 58%“ für Mandela, „50% 8%“ für das Apollo-Foto (Frage 2: Der Helm war ab 390 px oben angeschnitten). Im Browser gemessen ist die Kachel bei 460 px am flachsten (ab 464 px zwei Spalten); die zuerst geschätzten 464 px waren falsch. Dabei kam ein weiterer Fund heraus: Diese Bilder behielten in der Kachel den Innenabstand von 8 px, der zu `contain` gehört. Sie standen so in einem hellen Rahmen, den andere Fotokacheln nicht haben, und von 428 × 120 px blieben 412 × 104 px Bild. Der Innenabstand ist dort jetzt 0; neuer Fall `ganzSichtbaresFotoInDazuPasst` in `tests/browser/wissenskarte.mjs`. Die Ausschnitte sind ohne Browser aus den Bilddateien gerechnet (die Rechnung trifft den Browser jetzt genau, an Karl Benz verglichen), dann im Kontaktbogen alt gegen neu bei 320, 390, 412, 430, 460, 464, 560, 768 und 1280 px angesehen, `design-pruefer` darauf. Der Kommentar in `app/kern/karte/karte.css` nennt Breiten und Fotos.
- V2 (falsche Sätze): `CHANGELOG.md` sagt „Dezember 1989“ und „klarer“; die Tabelle im PR-Text beschreibt das Mauerfall-Foto richtig (bemalte Mauer, Menschen davor und dahinter).
- V3 (roter Firefox-Lauf um 10:24 UTC): Ursache war Claude selbst. Der erste Anlauf der Zusatzläufe wurde mit `TaskStop` angehalten, weil danach die Kachel-Regel geändert und neu gebaut wurde; 10:22:51 UTC gestartet, 10:24:01 UTC gestoppt, daher „browser has been closed“ nach 68 s. Die vier Suiten liefen danach in Firefox auf dem Kopf grün. Im PR-Text unter „Prüfung“.
- V4 (Helfer nach den letzten Code-Commits): `code-pruefer` auf `git diff 26aa4286..HEAD -- app scripts tests` ([Bericht](2026-12-15-z2-code-nachpruefung.md)), `design-pruefer` auf die Kacheln nach V1. Im PR-Text genannt.
- V5 (Stilvergleich): nach V1 neu gelaufen, gegen den Build von `test-live`, 17 Ansichten bei 390 und 1440 px. Unterschiede nur in sechs: „Karte mit Foto“ (Kopf mit ganz sichtbarem Bild jetzt so hoch wie Bild und Rand, 360 → 343,7 px bei 1440; Kacheln in „Dazu passt“ ohne Innenabstand) sowie „Start“ und „Pass“. Dort zeigt die Tagesentdeckung ein anderes Startbild: Z2 bringt sechs neue Startmotive (102 → 108, Null, Kompass, Web, Mauerfall, ISS, Webb), und derselbe feste Zufallswert trifft darum ein anderes Motiv (alt ein Bild mit `contain`, neu eines mit `cover`). Alles beabsichtigt; die anderen elf Ansichten sind gleich.
- V6 (Offenes): PR-Text vollständig, Vollprüfung neu auf dem Kopf, Vorschau und Screenshots; Messwerte im CHANGELOG; `STATUS.md` führt „Messwerte offen“, bis `/nach-merge` die Dauer nachträgt.
- K1 (52 Karten): Satz in `CHANGELOG.md` genauer (Chromium bei vier Breiten, Firefox ohne Sprung); Marie Curie in Firefox bei 320 und 1440 px nachgemessen, kein Sprung (Frage 5).
- K2 (BACKLOG Zeile 241): Punkt in (a) gesetzt; (h) nennt 320, 390, 460 und 560 px.
- K3 (UNO-Wortlaut): nachgezogen in `content/research/history.json` („Hauptsitz heute in New York“).
- Frage 1 (Kacheln bei 412, 430, 464 px): im Kontaktbogen zu V1, dazu 460 px, die flachste Kachel.
- Frage 3 (Fokus): Die erste Gegenprobe gegen den Build von `test-live` wurde schon an der Kachel in „Dazu passt“ rot (Innenabstand) und erreichte den Fokus-Schritt nicht; für den Fokus belegte sie nichts. Belegt ist er jetzt mit Mutationen des neuen Builds (ohne `focus` rot, ohne Rollen rot) und mit dem Build ohne Titel-Korrektur (rot: „steht der Kartentitel im Fenster“), siehe [Code-Nachprüfung](2026-12-15-z2-code-nachpruefung.md), Frage 1. Dabei kam heraus: Im Querformat lag der Titel unter dem Fenster; behoben. Tastaturweg in drei Engines gemessen (Fokus auf dem Titel, kein Rahmen); eingebettet kommt keine heikle Karte vor (keine Lernroute in `WORLD_ROUTES` enthält eine).
- Frage 4: siehe V3. Frage 5: siehe K1.
- Idee 1 (Kachel-Ausschnitt als Unit-Test): BACKLOG, Bilder-Strang (h).
- Idee 2 (Vorschau an der ungünstigsten Breite): BACKLOG, Bilder-Strang (h).
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/schluss-pruefer.md`: „Zuschnitt ohne Browser rechnen“; dazu in `.claude/agents/design-pruefer.md`: „am flachsten ist die Kachel an der breitesten einspaltigen Breite“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/schluss-pruefer.md`: „ist auch die gebündelte Anfrage gesperrt“.
