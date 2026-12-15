# Code-Nachprüfung PR #159 (Zeitreise Z2), Stand 93e4b0c6

Nachprüfung des `code-pruefer` (opus / high) zu `git diff 26aa4286..93e4b0c6 -- app scripts tests`, 15.12.2026, ohne Browser und ohne Build. Bericht wörtlich; „Was daraus wurde“ am Ende.


Der Kopf stand am Anfang und am Ende auf 93e4b0c6. Während der Prüfung hast du im Hauptordner sechs Dateien geändert, aber nicht committet: `.claude/agents/*`, `BACKLOG.md`, `CHANGELOG.md`, `content/research/history.json` und `docs/fehler-nicht-wiederholen.md`. Die Unit-Ergebnisse unten habe ich darum zusätzlich in einer `git archive`-Kopie von 93e4b0c6 gewonnen. `docs/fehler-nicht-wiederholen.md` habe ich bis Zeile 128 gelesen, das ist die letzte Zeile.

### Ergebnis
**Mit Änderungen.** Ein Punkt sollte vor dem Merge behoben werden: Die Baudaten des Null-Bilds gehen sonst mit dem Chat verloren. Bei Fokus, Pass, IDs, Links und Offline habe ich nichts gefunden, das den Merge blockiert.

### Befunde

**Blockiert:** keine.

**Vor dem Merge beheben**

**V1. Die Fehlermeldung beim Neu-Export verweist auf eine Datei, die es nur im Scratchpad gibt** (`scripts/foto-regeln.mjs:59-65`)
- Die Meldung sagt: „zeilen aus der alten Vorschlagsdatei wieder angeben“.
- Die Werte für `bakhshali-zahlzeichen-hoernle` stehen aber nirgends im Repository:
  - `git grep '"schnitt"'` findet nichts.
  - `transformations_de` enthält nur den Grund, nicht `schnitt` oder `abstand`.
- Die einzige Kopie ist `/tmp/claude-0/s/245646116875/scratchpad/z2/z2.json` mit `{"schnitt":0.49,"grund":"damit die Zeichen auf schmalen Bildschirmen groß genug bleiben"}`. Sie geht beim Chatwechsel verloren.
- Fall: Das BACKLOG (Zeile 241, Punkt b) plant, das Null-Bild neu zu bauen. Wer das nach dem Chatwechsel tut, muss `schnitt` raten. Die neue Prüfung lässt jeden gültigen Wert durch, und das Bild wird still anders geteilt (Befund 3 der ersten Runde, nur auf anderem Weg).
- Vorschlag, mindestens: Die Vorschlagszeile in `docs/entwurf/` sichern, wie beim UNO-Ersatz, und die Meldung nennt diesen Ort.
- Besser: `zeilen` und `zuschnitt` im Fotoeintrag (`app/world-photos.json`) speichern und in `ergaenzeNeuExport` mit übernehmen. Dann braucht man die Prüfung nur noch als Rückfall.

**BACKLOG**

**B1. Die Neu-Export-Prüfung vergleicht nur, ob `zeilen` oder `zuschnitt` da sind, nicht ihren Inhalt** (`scripts/foto-regeln.mjs:62-67`)
- Fall: `neu_export` mit `zeilen: {schnitt: 0.3, grund: 'x'}` für die Null geht durch. Danach ist das Bild anders geteilt, und auch der Bearbeitungstext ändert sich.
- Vorschlag: Mindestens den `grund` gegen den Text in Klammern im alten `transformations_de` prüfen. Besser geht es mit V1 („besser“).

**B2. Die neue `object-position` wirkt nur, weil `cover` einen Gleichstand nach Ladereihenfolge gewinnt** (`app/kern/karte/karte.css:283`)
- `.dazu-passt-bild .world-photo img {object-fit: cover}` und `.world-photo.media-contain img {object-fit: contain}` in `globals.css` sind gleich stark (0,2,1).
- Im gebauten `dist/` steht die erste Regel im nachgeladenen `world-reader-*.css`, also hinter `index-*.css`, und gewinnt darum. Gesehen habe ich das nur durch Lesen der Dateien, ohne Bauen.
- Wäre `contain` der Sieger, schöbe `50% 20%` breite Bilder in der 150-px-Kachel nach oben.
- Vorschlag: `object-fit: cover` in die neue, stärkere Regel (0,3,1) mit aufnehmen. Dann hängt die Kachel nicht mehr an der Reihenfolge der Pakete (Lehre Zeile 74).

**B3. Die Kopfvorschau in `kopfVorschau` weicht in zwei Punkten von der Karte ab** (`scripts/foto-einbau.mjs:317-333`)
- Ganz sichtbare Bilder setzt sie immer mittig (`-gravity center`) und übergeht `focus`.
- Das Kennwort-Schild zeichnet sie nur bei `contain`, nicht bei Fotos mit `cover` und Schild.
- Das betrifft nur das Werkzeug, Kinder merken davon nichts.

### Fragen (nur im Browser messbar)

1. **Steht der Titel nach der Zustimmung im Bild?** (`app/kern/karte/wissenskarte.tsx:79`)
   - `focus({preventScroll: true})` rollt nicht. Anders als `restoreRouteView` (`app/hash-route.ts:67`) prüft der Effekt danach auch nicht die Lage.
   - Geschätzt, nicht gemessen: Auf 390×844 passt die Einleitung ganz ins Bild. Im Querformat (844×390) oder bei einem niedrigen Fenster (1280×600) muss man zum Knopf rollen. Ab 600 px stehen Bild und Titel nebeneinander, der Titel liegt dann oben im Artikel und wahrscheinlich über dem Fenster.
   - Messvorschlag: `heikleKarteFragtVorher` bei 844×390 (Touch) und 1280×600 laufen lassen, nach dem Tippen `#world-topic-title.getBoundingClientRect()` gegen `innerHeight` halten, in allen drei Engines.
   - Liegt der Titel außerhalb, dieselbe Zeile wie in `restoreRouteView` ergänzen: bei `r.top<8||r.bottom>innerHeight-8` dann `scrollIntoView({block:'center',behavior:'instant'})`. Der Test sollte dann die Lage gleich mit prüfen.
2. **Ladeprüfung (`tests/browser/kern-huelle.mjs:350-353`):** Jede der beiden neuen `calc`-Höhen in `karte.css` ist nur einmal abgedeckt. Die Regel mit Kennwort (+60) prüft nur die Null bei 320 px, die ohne Kennwort (+28) nur das Flugzeug bei 1440 px.
   - Nachgerechnet für den alten Stand beim Flugzeug bei 1440 px (Rahmen rund 502 px): 269 px vor dem Laden, 282 px danach, also ein Sprung von etwa 13 px.
   - Ob das die Grenze von `ladenOhneSprung` reißt, zeigt nur eine CSS-Mutation je Regel in Firefox (`cp -al dist …`, Regel mit `perl -0pi` streichen, `QA_DIST=… node tests/browser/run.mjs --suite ci --browser firefox kern-huelle`).

### Geprüft und in Ordnung

**Fokus-Effekt** (`wissenskarte.tsx:72-80, 89`)
- Er läuft nur nach dem eigenen Klick: Die Ref wird nur im `onClick` gesetzt, Abhängigkeit ist nur `[zugestimmt]`.
- Kein Fokus beim ersten Öffnen, nach Neuladen, bei Zurück/Vor oder bei jedem Neu-Rendern: Dort kommt `zugestimmt` schon als `true` aus dem Spielstand, und die Ref ist `false`.
- `useSavedGame` setzt den Zustand lokal und sofort (`app/saved-games.tsx:21`). Das Speichern über den Pass ändert `zugestimmt` nicht noch einmal.
- Ein Zweit-Tab löst keinen Fokus aus.
- Im StrictMode läuft der Effekt doppelt, die zweite Runde endet aber früh.
- Die Effekte der Kinder (`RateMal` mit `fokus=false`) laufen vorher. Der Effekt der Eltern setzt den Fokus also zuletzt.
- Kein Zusammenstoß mit `restoreRouteView`: Der Klick ändert die Adresse nicht. Eine noch wartende Wiederherstellung bricht `scheduleRouteRestore` bei `pointerdown`, `keydown` oder `focusin` ab.
- Eingebettet: Der Titel hat auch als h2 die ID `world-topic-title` (Zeile 222), der Weg funktioniert also. Heute ist er aber nicht erreichbar: Keine der 8 Routen in `WORLD_ROUTES` enthält eine der 6 heiklen Karten.

**Testschritt in `heikleKarteFragtVorher`** (`tests/browser/wissenskarte.mjs:209-210`)
- Am Code begründet, wäre er gegen den alten Stand rot: Nach dem Klick werden Knopf und h1 der Einleitung entfernt, `activeElement` wird `BODY`. Kein Weg setzt den Fokus danach wieder auf den neuen Titel. `fokusZurueck` wartet 5 s und schlägt dann fehl, in jeder Engine. In WebKit fokussiert ein Klick den Knopf nicht, aber auch dort bleibt am Ende `BODY`.
- Eine Prüfung „kein Fokus beim Neuladen“ ließe sich nicht abgrenzen, weil `restoreRouteView` dann ebenfalls den Titel fokussiert.

**Neu-Export-Prüfung**
- Mutationen in einer Scratchpad-Kopie, jede macht genau den gedachten Test rot:
  - `[Ii]` durch `I` ersetzt
  - `unsereBearbeitung` gibt den ganzen Text zurück
  - Prüfung auf `zeilen` aus
  - Prüfung auf `zuschnitt` aus
  - Prüfung auf fremde Schlüssel aus (dann wird der `zeilen`-Test rot)
- Über alle 116 Fotoeinträge gruppiert: Nur `bakhshali-zahlzeichen-hoernle` löst die Prüfung aus, richtig. `zaha-hadid` („Commons-Ausschnitt“) löst nichts aus, richtig. Kein falscher Treffer.
- Die Farben in `MOTIV_GRUND` stimmen mit `--motiv-grund` in `karte.css:6-11` überein. Die Höhenrechnung der Vorschau entspricht dem CSS (+28, mit Schild +60, 150 bis Kopfhöhe).

**Pass, IDs, Links, Offline**
- `sensitiveAccepted` bleibt unverändert.
- `stable-ids.json` gegen `origin/test-live` (30a58d01): 7 neue Foto-IDs, keine weg.
- `un-flaggen-new-york` stand nie auf `test-live`. Es fehlt mit Recht in `stable-ids` und `ersetzte-fotos`, ohne Rest außerhalb von `docs/` und BACKLOG. Die Datei ist aus `public/` entfernt, `world-photo-integrity.json` ist neu erzeugt.
- Hash-Links und Karten-IDs sind unverändert.

**`focus`-Werte und Neuigkeit**
- Mandela und Payne-Gaposchkin bekommen „50% 50%“, das ist der Standard: Nur in der Dazu-passt-Kachel ändert sich etwas.
- Eiffelturm und al-Chwarizmi sind Hochformate. Überall sonst gilt `contain`, also wirkt der y-Wert nur in Dazu-passt. Das habe ich nur an den Maßen begründet, nicht gemessen.
- Keine andere `object-position`-Regel konkurriert.
- Die Neuigkeit „16 Karten“ stimmt: 16 Karten mit `category: history` haben ein Bild.
- `HEIKLE_KARTEN_MIT_FOTO` ist ein Vergleich in beide Richtungen, also rot bei Tausch, Hinzufügen und Löschen.

**Unit-Tests einzeln, alle grün**
- Hauptordner, sauberer Stand: `foto-regeln`, `discovery`, `content-integrity`, `wissenskarte`, `css-reihenfolge`, `hover`, `browser-tasten`, `browser-warten` (136 von 136).
- Kopie von 93e4b0c6: `bildtext-hinweise`, `content`, `karten-inhalt`, `neuigkeiten`, `world-photo-demand`, `foto-regeln`, `discovery`, `wissenskarte`, `browser-warten` (117 von 117).
- ESLint auf den 8 geänderten Code-Dateien: ohne Meldung.

### Nicht geprüft
- Der ganze Unit-Satz, `typecheck` und das ganze `lint`: Laut Auftrag nur einzelne Testdateien, und `tests/browser-suites.test.mjs` startet `run.mjs`.
- Alles im Browser: Lage des Titels (Frage 1), Wirkung der Ladeprüfung (Frage 2), wie die Kacheln mit dem neuen `object-position` aussehen, Fokusring auf dem Titel.
- Die Vorschau-Bilder von `foto-einbau.mjs --vorschau`, weil das Werkzeug ImageMagick und Netz braucht.

### Ideen
1. **Bauplan im Fotoeintrag:** Ein Feld `bauplan` (`zuschnitt` und `zeilen`) in `app/world-photos.json`, das `ergaenzeNeuExport` übernimmt. Damit fallen die Textsuche (`unsereBearbeitung`) und die Gefahr aus V1 und B1 ganz weg. Jeder Neubau ergibt dann genau dasselbe Bild, auch nach einem Chatwechsel. Anlass: Der einzige Bauplan der Null liegt heute im Scratchpad.
2. **Eine Hilfe „Fokus nach Selbstentfernung“ für die App:** Fokus ohne Rollen setzen und nur bei Bedarf ins Bild holen, wie in `restoreRouteView`. Gemeinsam genutzt von `zudecken` (Memory), der Zustimmung und künftigen Knöpfen, die sich selbst wegnehmen. Anlass: Zeile 70 der Fehlerliste und dieser Fall. Das Muster entsteht gerade zum zweiten Mal, jedes Mal mit eigener Lage-Logik.

### Für meine Anleitung
1. Bei Werkzeugen, die einen alten Zustand nachbauen (`neu_export`): prüfen, ob die Eingaben, auf die eine Fehlermeldung verweist („alte Vorschlagsdatei“), im Repository liegen und nicht nur im Scratchpad. `grep` nach dem Feldnamen in `docs/` und im Scratchpad.
2. Die Regel „immer den ganzen Unit-Satz“ widerspricht Aufträgen, die nur einzelne Testdateien erlauben, solange daneben Browser-Prüfungen laufen. Gut wäre ein Satz, welche Unit-Tests selbst Prozesse oder Server starten (`browser-suites`, `world-photo-demand`, `haken`) und ob der ganze Satz in einer Kopie dann noch erlaubt ist.

### Was daraus wurde


- V1 (Bauplan nur im Scratchpad): behoben. Der Bauplan der Null steht jetzt im Fotoeintrag (`bauplan.zeilen` in `app/world-photos.json`), `ergaenzeNeuExport` in `scripts/foto-regeln.mjs` übernimmt ihn, und `scripts/foto-einbau.mjs` schreibt ihn bei jedem Einbau mit Zuschnitt oder zwei Zeilen dazu. Ein neuer Test in `tests/foto-regeln.test.mjs` verlangt für jedes Bild, dessen Bearbeitungstext einen Zuschnitt oder zwei Zeilen nennt, denselben Grund im Bauplan. Gegenproben je rot: Übernahme gestrichen (Neu-Export-Test), Bauplan der Null gestrichen und anderer Grund (Bauplan-Test). Echter Neubau der Null mit `neu_export`: alle drei WebP byte-gleich mit dem Bestand. Gegenmittel in `docs/fehler-nicht-wiederholen.md`.
- B1 (Neu-Export prüft nur, ob `zeilen` oder `zuschnitt` da sind): mit V1 zum größten Teil erledigt, denn ohne eigenen Vorschlag kommen beide jetzt wörtlich aus dem Fotoeintrag. Bringt ein Vorschlag eigene Werte mit, gehen sie vor; das ist gewollt (ein bewusst neuer Zuschnitt), und der Bauplan-Test hält dann fest, dass Text und Bauplan wieder zusammenpassen.
- B2 (`cover` gewinnt nur nach Ladereihenfolge): behoben in `app/kern/karte/karte.css`. Die Regel heißt jetzt `.dazu-passt-bild .world-photo.media-contain img` und schlägt `globals.css` durch ihre Spezifität, nicht mehr durch die Reihenfolge.
- B3 (`kopfVorschau` übergeht `focus` und rechnet anders als die Karte): ins BACKLOG, Bilder-Strang, Punkt (i). Mit Idee 1 der Schlussprüfung (Kachel-Ausschnitt als Unit-Test) zusammen bauen.
- Frage 1 (Titel nach der Zustimmung im Bild): gemessen in drei Engines bei 390×800, 1280×800, 1280×600 und 844×390 (Touch). Nur im Querformat lag der Titel nach der Zustimmung unter dem Fenster (oben 423 px bei 390 px Fensterhöhe), in allen drei Engines. Behoben in `app/kern/karte/wissenskarte.tsx` mit der vorgeschlagenen Zeile: Der Effekt rollt nur, wenn der Titel nicht im Fenster steht. `heikleKarteFragtVorher` prüft die Lage jetzt mit, im Querformat an der Westerplatte (`HEIKEL_FOTO` in `tests/browser/wissenskarte.mjs`). Der erste Testfall nahm die Holocaust-Karte; sie hat kein Foto, ihr Titel stand auch ohne Korrektur im Fenster, und die Gegenprobe gegen den Build ohne Korrektur blieb grün. Jetzt verlangt der Test, dass die Karte ein Foto hat. Gegenproben: ohne `focus` rot („nach der Zustimmung liegt der Fokus auf dem Kartentitel“), ohne Rollen rot („steht der Kartentitel im Fenster: oben 423, unten 474, Fenster 390“), Build ohne Korrektur rot („steht der Kartentitel im Fenster: oben 423, unten 474, Fenster 390“). Mit Korrektur grün in Chromium, Firefox und WebKit.
- Frage 2 (jede `calc`-Höhe nur einmal abgedeckt): CSS-Mutationen in Firefox: Ohne die Regel mit +28 oder ohne die mit +60 blieb der Sprung-Test grün. Die Rechnung oben trifft nicht zu, weil dann die feste Kopfhöhe gilt (260 px, ab 600 px 360 px): kein Sprung, aber ein Rahmen, der nicht zum Bild passt. Darum misst `ladenOhneSprung` jetzt auch den Rahmen (`rahmenWieBild` in `tests/browser/kern-huelle.mjs`: Rahmen so hoch wie Bild und Innenabstand, 2 px Spiel). Gegenproben in Chromium: ohne +28 rot (Flugzeug bei 1440 px: Rahmen 360 px, Bild und Innenabstand 282 px), ohne +60 rot (Null bei 320 px: Rahmen 184 px, Bild und Innenabstand 216 px). Mit ungültiger Rechnung (Höhe `auto`) in Firefox rot am Sprung (43 px). Ohne `padding:0` in der Kachel rot in `ganzSichtbaresFotoInDazuPasst`. Mit Korrektur grün in Chromium, Firefox und WebKit. Die Lehre steht in `docs/fehler-nicht-wiederholen.md` („Messhilfe oder Testfall erreicht den Fall nie“) und in der Anleitung des `code-pruefer`.
- Idee 1 (Bauplan im Fotoeintrag): übernommen in `app/world-photos.json`: „bauplan“ (siehe V1).
- Idee 2 (gemeinsame Hilfe „Fokus nach Selbstentfernung“): übernommen in `BACKLOG.md`: „Fokus nach Selbstentfernung“ (beim Memory-Punkt zum Sprung nach dem Zudecken, weil beide Stellen dieselbe Hilfe brauchen).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md`: „Baut ein Werkzeug einen alten Stand nach“, „Eigene Prozesse starten dabei“.
