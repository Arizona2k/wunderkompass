# Seitenrundgang wie am Handy: Bericht des Design-Prüfers (01.12.2026)

Auftrag: alle Bereiche so benutzen, wie ein Kind am Handy, und berichten, was gut aussieht und was nicht. Stand: Build mit der neuen Schrift (Schriften-PR, `59f7f5e`), Vorschau-Server auf Port 4180.

- **Bilder:** 64 Aufnahmen im Scratchpad des Chats (gehen beim Chatwechsel verloren; die Skripte liegen in [`2026-12-01-design-rundgang-skripte/`](2026-12-01-design-rundgang-skripte/) und erzeugen sie neu). Lange Seiten in Spalten gekachelt (`*-k1.png`, `*-k2.png`).
- **Abkürzungen:** `w…` = WebKit mit iPhone-13-Profil (390 px, echtes Tippen); `c…` = Chromium 320 px mit „Größere Schrift“; `d-768-…`, `d-1440-…` = Chromium für die Übersichten.

## Gesamteindruck je Breite

- **390 px (iPhone, WebKit):** Nichts läuft waagerecht über, die Tippflächen sind fast überall groß genug. Aber jede Seite baut gleiche Dinge anders, und im ersten Bildschirm fehlt oft die Handlung.
- **320 px, große Schrift:** Nichts läuft über. Die Weltkacheln auf dem Start sind in zwei Spalten so schmal, dass oft nur ein bis zwei Wörter in eine Zeile passen. Reiterleisten werden abgeschnitten.
- **768 px:** Auf dem Spielplatz stehen Kacheln mit und ohne Vorschau nebeneinander, dadurch entstehen leere Felder.
- **1440 px:** Der Start ist ruhig und gut. Die Weltenseite zeigt riesige Kacheln, im ersten Bildschirm sind nur drei Welten zu sehen.

## Die fünf wichtigsten Funde

1. **Vier verschiedene Namen für die Stufen** (neu, Schritt 3). Karte und Spiele: „Entdecker / Profi / Experte“ mit „Ändern“. Labor: „Leicht / Mittel / Schwer“ (`w27`, `c05`). Reise: „Entdecken / Erklären / Übertragen“ (`w30`). Reisen-Übersicht: „3 Denkstufen“; Labore: „frei wählbare Forschungsstufen“. Ein Kind erkennt nicht, dass das dieselbe Sache ist. **Empfehlung:** überall die drei Pass-Stufen mit demselben Baustein wie der Stufen-Dialog in Karte und Spiel.
2. **Klebende Hervorhebung trifft eine Kachel, die das Kind nie berührt hat** (bekannt, schlimmer als gedacht; Schritt 3). Nach „Wer frisst was?“ und „Alle Spiele“ stand „Tier & Lebensraum“ weiß mit Schatten da, weil diese Kachel unter der letzten Fingerstelle liegt (`w20`). WebKit setzt nach jedem Tippen die Hover-Stile, obwohl `(hover:hover)` falsch ist. Im Build sind genau 24 Hover-Regeln nicht durch `@media (hover:hover)` geschützt (BACKLOG Punkt 9), darunter `.world-choice`, `.world-topic-tile`, `.journey-tile`, `.research-tile`, `.game-tile`, `.dazu-passt-kachel`, `.karten-rueckweg a`. **Empfehlung:** alle auf einmal schützen, dazu eine kleine Prüfung auf das gebaute CSS (Ideen).
3. **Spiele haben keine eigene Adresse, die Zurück-Geste führt zum Start** (neu, Schritte 3 und 6). Im Spiel bleibt die Adresse `#games`, der Verlauf wächst nicht. Zurückwischen im Spiel führt zur Startseite statt zum Spielplatz (Protokoll zu `w3.mjs`, `w4.mjs`: „URL nach Zurück aus Spielende http://127.0.0.1:4180/“). Labore (`#labs/volcano`) und Reisen (`#journeys/inside/1`) haben eine eigene Adresse. **Empfehlung:** `#games/<schlüssel>` als Verlaufseintrag; vorher alle Wege prüfen (Pass „Fortsetzen“, Neuladen, alte Links).
4. **Laute KI- und Modell-Kennzeichnungen und Erwachsenensätze überall** (neu in diesem Umfang, Schritte 4 und 7).
   - Welten: dunkles Band *über* dem Bild „Eigene Modellvorschau · mit KI-Unterstützung“ (`w04`), widerspricht `VISION.md` („nie über Fotos“).
   - Labore: 11-mal „Eigene Modellvorschau · KI-unterstützt“ und jeweils „Momentaufnahme eines Modellzustands.“ (`w25`), dazu „Stark abgekühlte Luftportion im qualitativen Modell; keine Messdaten“, „Modellausschnitt: Berlin am 7. Oktober 2026 um 10:00 UTC“.
   - Start: „3D-Modell · KI-unterstützt“ unter dem Globus; „Relative Modellkurven, keine örtlichen Wasserhöhen“, „Eigene Übersicht nach Natural Earth …“, „Erklärungen und Fachquellen findest du …“, „Freiwillige Hinweise helfen beim Weiterdenken“ (`w02`).
   - Karte: „… zeigt keine Mengen, Molekülstruktur oder Reaktionsgeschwindigkeit“ (`w05`).
   - Schein-Knöpfe auch im Labor: Vorschau Wasserkreislauf mit Chips „Verdunstung 1 / Kondensation 2 …“, Schemata mit etwa 8 px Beschriftung (`w25`).
   - **Empfehlung:** Kennzeichnung einheitlich als leise Bildzeile wie ein Fotonachweis (einmal je Bild, klein, grau, unter dem Bild); Modellhinweise für Erwachsene nur in „Für Erwachsene“; Vorschauen als echte kleine Bilder ohne Knopfoptik.
5. **Im ersten Bildschirm fehlt die Handlung** (neu, Schritte 5 bis 7). Spiel: Titel, zwei große Knöpfe, Stufe, „AUFGABE 1 VON 5“, Frage und Foto, die Antworten erst nach dem Scrollen (`w13`, `c10`). Karte: Foto und großer Nachweiskasten, Titel unter dem Rand, „Rate mal!“ noch tiefer (`w07`). Globus: oben „Weiter entdecken“ statt Globus (`w32`). Labor: kein Modell, nur Knöpfe und Anleitung (`w26`). Reihenfolge: Bausteine erst unter vier leeren Plätzen (`w22`). **Empfehlung:** Spielkopf auf eine Zeile („← Alle Spiele“ als Symbolknopf, Stufe klein in der Aufgabenzeile, wie Stilprobe C); Nachweis auf der Karte einzeilig unter dem Foto, Titel davor; auf dem Globus den Globus zuerst.

## Weitere Funde nach Umbau-Schritt

### Schritt 3: Hülle (Leiste, Kopf, Dialoge, Hover)

- **„Weiter entdecken“ in drei Formen mit drei Knopfwörtern:** Reisen hellblau „Fortsetzen“ (zeigt dort das *Labor*: „Dein gespeichertes Forscherlabor“), Buch hellblau „Weiterlernen“, Globus weiß mit Kompass, Knopf in voller Breite „Weiterlernen“, Pass „Weiter entdecken“ (`w28`, `w31`, `w32`). **Empfehlung:** ein Baustein, ein Wort, nur wo er zum Bereich passt.
- **Zurück-Knopf in fünf Formen:** „← Zurück“ weiß mit Textpfeil (Karte), „Alle Welten“ Petrol mit Symbol, „Alle Spiele“, „Alle Experimente“ ohne Symbol, „Alle Lernreisen“ mit Buch-Symbol. **Empfehlung:** ein Rückweg-Baustein.
- **Aufklapper in vier Formen auf einer Karte** (`w08`): „Für Große“ als Kasten mit kleiner Schrift; „Ausprobieren“, „Mehr erfahren“ groß und fett; „Für Erwachsene: Quellen und Lernziele“ 16 px mit klebendem Pfeil („Lernziele⌃“, ebenso in der Reise „wichtig ist⌄“ und der Wissensroute); normale Dreiecke („▶ Deine Tierforscher-Werkstatt · freiwillig“). Tippkasten in drei Formen (beige mit Glühbirne `w13`, weiß mit braunem Dreieck `w22`, schlichtes Dreieck `w30`; bekannt).
- **Großbuchstaben-Etiketten überall**, obwohl die Stilprobe sie ausschließt: „FRAGEN, BILDER UND ZUSAMMENHÄNGE“, „AUFGABE 1 VON 5“, „3 · BEOBACHTEN UND VERGLEICHEN“, „WISSENSROUTE · 5 STATIONEN“; auf dem Globus „MINI-MISSION“ 10 px und „UNSER BLAUER PLANET“ 9 px (gemessen; 11 px am Globus waren bekannt, 9 px sind neu). **Empfehlung:** normale Schreibweise, mindestens 14 px.
- **Antwortknöpfe in zwei Formen:** in Spielen mit A/B/C, in Labor und Reise ohne (`w27`, `w30`).
- Bekannt: Leiste bei 320 px mit großer Schrift (14 px Beschriftung in 53 px breiten Feldern), Leiste zeigt auf dem Globus „Start“, Offline-Kasten hellblau auf *jeder* Seite, auch unter jedem Spiel.

### Schritt 4: Start und Welten, Spielplatz-Übersicht

- **Sechs Welten in zwei Bausteinen:** Start kompakt zweispaltig, bei 320 px groß nur ein bis zwei Wörter je Zeile („Was / verrät / der / Körperbau“, `c01`); Welten riesig, etwa 550 px je Welt am Handy, bei 1440 px nur drei Welten im ersten Bildschirm. **Empfehlung:** eine Weltkachel, unter etwa 360 px mit großer Schrift einspaltig.
- **Drei Kachelarten in den Welten:** Welten als weiße Karte, Routen als weiße Karte mit Symbol, Themen flach mit Trennlinie (`w04`, `w06`).
- **Bildnachweise in drei Formen:** graue Zeile unter Fotos, dunkles Band über Zeichnungen, eingeklappt auf dem Start; dazu Nachweise über drei Zeilen (Eisbär) und mit Internetadresse (`w06`).
- **Wissensrouten:** „Reise beginnen →“ verwechselbar mit „Reisen“; Routentitel in der Textschrift, Weltentitel in Bricolage; Station doppelt gezählt („Station 1 von 5“ und „Station 1/5“), Stationstitel doppelt (`w05`).
- **Tierwelt:** blättern mit „Seite 1 von 4“, blasser Knopf „Vorherige Seite“, „48 passende Entdeckerkarten“; Fotos verschieden breit (bekannt).
- **Startfragen in Erwachsenensprache:** „Was frisst ein Blauwal überwiegend?“, „… hauptsächlich?“, „Wo sucht der Eisvogel unter anderem nach Nahrung?“ (Textrunde).
- **Spielplatz** (bekannt: zwei Kartenarten, „KI-unterstützt“, „31 von 31“). Neu: 31-mal „Noch entdecken“ als Status; „Welches Spiel passt heute?“ ganz unten nach 31 Kacheln; Spielarten in Erwachsenenwörtern („Spuren kombinieren“, „Aussagen prüfen“); leere Felder bei 768 px.

### Schritt 5: Karte

- Erster Bildschirm (Fund 5).
- Unterschrift der Weltkarte groß und dunkel in Erwachsenensprache („Eigene Übersicht nach Natural Earth. Beispielregionen, keine vollständige Tierverbreitung …“).
- „Bearbeitung: Proportional verkleinert und als WebP komprimiert“ steht zweimal.
- Drei Verweis-Abschnitte hintereinander („Das hängt auch damit zusammen“, „Dazu passt“, „Weiterentdecken“); besser einer.
- „Dazu passt“-Kachel ohne Bild: ein Kolben auf großer leerer Fläche.
- Lizenz-Links 35 bis 38 px hoch (bekannt).
- Kein Fehler: In der verkleinerten Aufnahme sah „Weiterentdecken“ wie „Welterentdecken“ aus; in voller Auflösung sind die i-Punkte da.

### Schritt 6: Spielbrett

- Antworten nicht im ersten Bildschirm (Fund 5).
- Fragen und Rückmeldungen in Formularsprache: „Welche Beschreibung passt zur Nahrung? Tier: Gewöhnlicher Krake.“, „Deine Antwort passt zu einem anderen Tier: Eisvogel. Gesucht ist aber: Afrikanischer Strauß.“ (Textrunde).
- Spielfoto klein auf grauem Band statt in voller Breite.
- Spielende: nur ein Haken, kein Stempel (bekannt); kein Vorschlag für das nächste Spiel, nur „Zu einer passenden Entdeckerkarte“.
- „Bring’s in die Reihenfolge“: drei Titel übereinander, „Antippen oder Tastatur“, „0 von 4 Bausteinen gewählt“, Bausteine 14 px, „Deine übrigen Entdeckungen bleiben erhalten“.
- Rückmeldetext zu schmal gesetzt (Feinschliff).

### Schritt 7: Labore, Globus, Reisen, Buch, Pass

- **Labore-Übersicht:** Fund 4; Kopf „0/11 Forscherstempel · eigene Modellstände bleiben erhalten“, „Elf digitale Modelle · sechs Versuche … · frei wählbare Forschungsstufen“.
- **Gezeiten-Labor:** Dezimalpunkt statt Komma („1.46 relative Modelleinheiten“, „Modellzeit: 0.00 Stunden“; beim Mondlabor bekannt, hier neu); Fachtext („Zwei idealisierte harmonische Beiträge … Sonnenamplitude hier 0,46 der Mondamplitude“); zwei Tippkästen direkt untereinander.
- **Reisen-Übersicht:** „etwa 7 Min. Basisweg · 5 Kapitel · 3 Denkstufen“ auf allen 16 Kacheln; Liste rund 7300 px lang. Gut: Fotos einheitlich gerundet.
- **Reise-Kapitel:** Aufgabe „Beschreibe, was eine Zeichnung mit vier gleich breiten Ringen falsch nahelegen würde“; Legende der Erdschichten doppelt; „Kapitel 1 von 5“ auch mit großer Schrift 13 px.
- **Buch:** 180 Wörter als eine Liste mit Lexikontexten; je Wort bis zu sechs Handlungen; Reiterleiste abgeschnitten („Wa…“ bei 320 px groß, halbes Symbol bei 390 px); Kopf „180 Wörter · Warumfragen · eigene Notizen · zwei Atlanten“.
- **Globus:** „Zieh mit dem Finger oder der Maus“; Schalter 46 × 28 px, Etiketten 9 bis 12 px (teils bekannt).
- **Pass:** zuerst Erklärtext und fünf Sprungknöpfe, Stempel und Abzeichen ganz unten, Dialog etwa 4500 px lang; „Zum Gerätewechsel nimmst du eine Sicherungsdatei mit.“ **Empfehlung:** oben die gesammelten Stempel als Bildleiste.
- **„Was ist neu?“:** kindgerecht, aber ohne Link zur Neuheit.

## Was gut ist

Keine Seite scrollt waagerecht; Tippflächen fast überall mindestens 44 px; „Richtig!“ / „Noch nicht ganz“ ruhig mit Haken und Kreuz; nach „Alle Spiele“ kommt der Fokus auf die gespielte Kachel zurück; die untere Leiste ist klar; die Fotos der Reisen sind stimmig; der Start bei 1440 px ist ruhig; „Was ist neu?“ gut lesbar.

## Nicht geprüft

Kein echtes iPhone (Playwright-WebKit unter Linux ist nicht Safari); kein Firefox; nicht mit „Bewegung reduzieren“, Tastatur oder Bildschirmleser; Kontrast nur nach Augenschein; Dialoge Eltern, Suche und Hilfe nicht; nur ein Spiel bis zum Ende („Wer frisst was?“), „Bring’s in die Reihenfolge“ nur bis zur ersten falschen Antwort; eine Karte mit großer Schrift fehlt (falsche ID, die Aufnahme zeigt die Weltenseite).

## Ideen

1. **Ein Kachel-Baustein für alles:** Welten, Routen, Themen, Spiele, Labore und Reisen sind je anders gebaut. Eine `kern-kachel` mit Bild oder Motiv, Titel, einer Zeile und Status würde die Spielplatz-Funde auf allen Seiten auf einmal lösen.
2. **Unit-Test auf das gebaute CSS:** keine `:hover`-Regel außerhalb von `@media (hover:hover)`; läuft in Sekunden (`hover.mjs` in den Skripten zeigt den Weg).

## Für meine Anleitung

1. Den Rundgang fest einbauen, am Ende jedes Umbau-Schritts und am Phasenende, nicht bei jedem PR: WebKit mit „iPhone 13“ und echtem `tap`, nach jedem Tippen `document.querySelectorAll(':hover')` lesen, Zurück-Geste aus jedem Spiel, Labor und jeder Reise; dazu Chromium 320 px groß, 768 und 1440 px nur für Übersichten. Rahmen etwa 60 Bilder, etwa 45 Minuten. Skripte als Werkzeug ins Repository (z. B. `scripts/rundgang/`).
2. Aufnahmen der ganzen Seite: vorher langsam durchscrollen (sonst graue Flächen statt nachgeladener Bilder, der erste Lauf meldete so falsche „Platzhalter“); die feste untere Leiste steht dann mitten im Bild; verkleinerte Aufnahmen lassen i-Punkte in Bricolage verschwinden, vor einer Meldung in voller Auflösung nachsehen.

## Einordnung (Claude, 01.12.2026)

- **Schriften-PR:** kein Fund betrifft die Schrift selbst (kein Überlauf, i-Punkte in voller Auflösung da). Nichts davon blockiert den PR.
- **Funde nach Umbau-Schritt** ins BACKLOG (Punkt 9, „Aus dem Seitenrundgang“). Die Schritte 3 bis 7 nehmen sie dort auf; Fund 3 (Spiele ohne eigene Adresse) braucht vorher „Alle Wege prüfen“ und gehört zu Schritt 6, Fund 1 (Stufennamen) zu Schritt 3, weil der Baustein schon da ist.
- **Textfunde** (Startfragen, Spielfragen, Labor- und Reisetexte, Erwachsenensätze) gehen gesammelt in eine Textrunde (`/textrunde`) je Bereich, zusammen mit dem Umbau-Schritt des Bereichs.
- **Idee 2 (Hover-Prüfung auf das gebaute CSS)** kommt mit Schritt 3, wenn die 24 Regeln geschützt werden; vorher wäre sie rot.
- **Idee 1 (ein Kachel-Baustein)** passt zu Schritt 4 und wird dort im Bauplan entschieden.
- **„Für meine Anleitung“ 1 und 2** stehen jetzt in `.claude/agents/design-pruefer.md`. Die Skripte liegen als Unterlage in [`2026-12-01-design-rundgang-skripte/`](2026-12-01-design-rundgang-skripte/); ein festes Werkzeug unter `scripts/rundgang/` wird es mit Schritt 3, wenn der Rundgang das erste Mal fest läuft.
