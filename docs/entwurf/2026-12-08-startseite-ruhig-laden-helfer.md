# PR #148 „Laden ohne Sprung“: Berichte der Helfer

Stand 08.12.2026. Gekürzte Berichte, Entscheidungen jeweils unter „Was daraus wurde“.

## kinder-redaktion (Eintrag in „Was ist neu?“)

Geprüft: `app/kern/neuigkeiten.ts`, Eintrag `nichts-springt` (alter Titel „Nichts springt mehr“, alter Text „Öffnest du die Startseite oder eine Wissenskarte, rutscht nichts mehr nach unten. Jedes Bild hat seinen Platz, schon bevor es da ist.“).

- Gesamteindruck gut: kurz, warm, im Muster der anderen Einträge, kein Fachwort, Längen eingehalten.
- Befund 1: Satz 2 erklärt, wie es gebaut ist („hat seinen Platz, schon bevor es da ist“), statt zu sagen, was das Kind davon hat (es tippt nicht mehr daneben). Für 5- bis 7-Jährige ist „bevor es da ist“ abstrakt. „Jedes Bild“ ist absolut.
- Befund 2: „springt“ im Titel und „rutscht“ im Text sind zwei Bilder für denselben Vorgang. Vorschlag: Titel „Alles bleibt an seinem Platz“.
- Unsicher: Der Test misst nur die Startseite (390, 1440 px) und die Eisbär-Karte (320 px). Ob „eine Wissenskarte“ für jede Karte stimmt, braucht einen Beleg.
- Idee: `ladenOhneSprung` um eine Karte ohne Tier erweitern.
- Für meine Anleitung: (1) Bei Einträgen über eine Fehlerbehebung die Aussage gegen den Test lesen, der sie belegt; absolute Wörter brauchen diese Abdeckung. (2) Bei Einträgen über Technik sagt Satz 2, was das Kind merkt, nicht, wie es gebaut ist.

### Was daraus wurde

- Titel und Text geändert in `app/kern/neuigkeiten.ts`: „Alles bleibt an seinem Platz“ / „Auf der Startseite und den Wissenskarten rutscht nichts mehr weg, wenn die Bilder kommen. So triffst du gleich den richtigen Knopf.“ Der Zusatz „wenn die Bilder kommen“ hält die Aussage bei dem, was gemessen ist; den Schriftwechsel (25 bis 33 px am Fuß) verspricht der Text nicht.
- Beleg für „Wissenskarten“: sieben weitere Karten und drei andere Tagesentdeckungen nachgemessen, alle 0 px (Tabelle im Bericht `docs/entwurf/2026-12-08-startseite-ruhig-laden.md`, Abschnitt Test).
- Idee: kein weiterer Testfall, Grund im Bericht (Karten mit Zeichnung waren schon vorher ruhig; Porträt und Querformat laufen über dieselben Maße).
- Beide Vorschläge für die Anleitung übernommen in `.claude/agents/kinder-redaktion.md` (Punkt 10 und Muster für „Was ist neu?“).

## code-pruefer (Diff test-live..1e9d304, dazu Unit-Satz auf 6d7df93)

Ergebnis: bereit, nichts blockiert, nichts vor dem Merge zu beheben. Proben und Logs lagen im Scratchpad (`cp148/`).

- Geprüft und in Ordnung: Pass und Speicher (`SpaeteMeldung` ändert nur die Anzeige, `createProgressStore` unverändert); Offline (die Offline-Liste nimmt jede Datei aus `dist/`, `d3-geo` nicht im Startpaket, Startpaket 255 118 Byte gzip); Projektion Zeile für Zeile gegen `equalEarthRaw` (±180° und Pole im Testgitter); `fotoMasse` in 16 von 16 Fällen gleich groß vor und nach dem Laden (auch Fotos mit `contain`, 390 bis 1440 px); alle 253 Bilddateien passen zu den Maßen in `world-photos.json`; `immediatePhoto` greift nur bei gleicher id, alle 92 Karten mit Foto haben `homePhoto` oder liegen im Kern; kein `fallback={null}` mehr in `app/`; Regeln 1 bis 10 im Browser-Test eingehalten, Tore im `finally`; Regel 2 nachgeholt (16 von 16 Läufen grün, viermal gleichzeitig in Firefox und WebKit); Unit-Satz 732 von 732 auf beiden Ständen.
- Mutationen (Chromium): `SpaeteMeldung` mit 0 ms rot (23 px), ohne `immediatePhoto` rot (Eisbär 295 px), ohne die drei `width:min(...)`-Regeln rot (213 px). Jede Teiländerung hat ihren Schutz.
- später 1: Nach `bilderFrei()` prüft der Test nicht, ob ein Foto wirklich ankam.
- später 2: `sizes` in `app/world-media.tsx` und `--foto-platz` in `app/discovery.css` stehen doppelt; ändert sich eins, springt das Foto, und der Test misst 641 bis 1100 px nicht.
- später 3: Die Regeln für 701 bis 800 px und 801 bis 1100 px deckt kein Testfall (gemessen heute 0 px).
- Hinweis: Mit gespeichertem Pass kommt „Weiter entdecken“ 45 bis 60 ms nach der Überschrift; der Fuß rutscht 105 px (1440) bzw. 153 px (390).
- Ideen: (1) Sperrklinke gegen `fallback={null}`; (2) Unit-Test `sizes` gegen `--foto-platz`.
- Für meine Anleitung: (1) `--base` nur mit `--suite smoke`, Rezept für Regel 2 in einer Kopie; (2) Mutationsprobe je Teiländerung.

### Was daraus wurde

- später 1 und 3 umgesetzt in `tests/browser/kern-huelle.mjs`: Fall „Startseite 1024“ und die Prüfung, dass das Foto ankommt (`angekommen`).
- später 2 und beide Ideen umgesetzt in `tests/laden-ohne-sprung.test.mjs` (Suspense ohne Platzhalter; `--foto-platz` folgt `sizes`), beide gegen einen absichtlich falschen Stand rot geprobt.
- Hinweis eingetragen in `BACKLOG.md` („Karte „Weiter entdecken“ kommt mit dem Pass“, jetzt mit 105 und 153 px).
- Beide Vorschläge für die Anleitung übernommen in `.claude/agents/code-pruefer.md` („Browser-Proben in der Kopie“).

## spieltester (Rolle 7 Jahre mit Elternteil, Handy 390 px, Chromium, Netz gedrosselt auf 60 kB/s und 300 ms; alt 4301 gegen neu 4305)

Alle drei Ziele erreicht (Startseite sofort antippen, Tierkarte mit „Stimmt das?“, Zurück-Geste und Neuladen, „Was ist neu?“). Bilder und Skripte lagen in `.qa-output/spieltester/laden-148/` (nicht im Repository).

- Neu: Überschrift-Link, Suche, „Direkt zur Weltkugel“ und erste Karte bleiben von der ersten Sekunde an an derselben Stelle, während die Fotos kommen; kein Tippen traf ein anderes Ziel. Alt: Die erste Karte rutscht 24 px, die Seite wächst in vier Sprüngen von 3295 auf 6143 px.
- Wichtig 1 (älter als der PR): Bei so langsamem Netz bleibt die Seite rund 20 s ganz leer (alt 19 s). Vorschlag: Ladezeichen im `index.html`.
- Wichtig 2: Große leere Flächen beim Warten, unter der Suche rund 250 px (der jetzt freigehaltene Fotoplatz) und beim Öffnen einer Karte 20 bis 60 s der Kasten „Deine neuen Welten kommen gleich …“. Sieht aus wie ein kaputtes Bild.
- Feinschliff: (3) Das Foto der Tagesentdeckung ist nicht antippbar, nur die Überschrift; (4) Vor-Geste zur Karte landet oben, nicht an der alten Stelle (alt genauso); (5) beim Neuladen der Startseite ändert sich die Höhe weit unter dem Falz noch um 24 px (nicht zugeordnet); (6) in der Tierliste ist die zweite Karte zuerst schmal und springt dann auf volle Breite (alt genauso); (7) Text in „Was ist neu?“ (geprüft am alten Wortlaut) eher einfacher; (8) Überschriften in „Was ist neu?“ zuerst in der Ersatzschrift (gedrosselt, erwartet).
- Keine Konsolen- oder Seitenfehler.
- Ideen: (1) Ladezeichen im `index.html`; (2) Foto der Tagesentdeckung antippbar.
- Für meine Anleitung: (1) `page.screenshot` wartet bei gedrosseltem Netz auf Schriften, besser `Page.captureScreenshot`; (2) Scrollen mit `page.mouse.wheel`, „Stimmt das?“ sperrt nach einer Antwort beide Knöpfe.

### Was daraus wurde

- Befunde 1, 2 (Kasten beim Öffnen einer Karte), 3 und 6 und beide Ideen in `BACKLOG.md` unter dem Eintrag zum Fuß der Startseite („Laden ohne Sprung auf weitere Seiten ausdehnen“, „Ladeanzeige bei langsamem Netz“, „Foto der Tagesentdeckung antippbar“).
- Befund 2 (Fotoplatz sieht leer aus): entschieden mit dem Bericht des `design-pruefer` (unten, F1): Baustein „Bildplatz“ in `BACKLOG.md`.
- Befund 4: nicht ins BACKLOG. Die Vor-Geste nutzen Kinder am Handy kaum, und eine Karte von oben zu beginnen ist kein Fehler.
- Befund 5: Die 24 px liegen weit unter dem Falz; der Test misst ab der Überschrift bis unten und bleibt bei 0 px (mit festgehaltenen Schriften). Vermutlich der Schriftwechsel, wie im Bericht unter „Offen“.
- Befund 7: Der Text ist schon geändert („Alles bleibt an seinem Platz“, Kinder-Redaktion oben); der Vorschlag des Spieltests sagt dasselbe.
- Beide Vorschläge für die Anleitung übernommen in `.claude/agents/spieltester.md`.

## design-pruefer (alt 4301 gegen neu 4305; Chromium 320 bis 1440 px mit Zwischenbreiten, Firefox 320 und 1440 px, WebKit 320, 390, 1440 px und „iPhone 13“)

Bilder und Fotos festgehalten, gemessen, freigegeben, bis unten gerollt; dazu ein Vergleich der berechneten Stile aller sichtbaren Elemente über 19 Wissensspuren der Startseite und 23 weitere Seiten. Bilder und Skripte lagen im Scratchpad (nicht im Repository).

- Blockierend: keine. Das fertige Bild ist auf Startseite und Karten pixelgleich mit vorher (10 Breiten, 3 Engines), der Platz vor dem Laden gleich dem fertigen Foto (± 1 px, auch an den Grenzen von `sizes` und bei Bildschirmdichte 3), die Maße in `world-photos.json` passen zu allen 97 Bilddateien, `homePhoto` gleich `world-photos.json` bei allen 86 Karten. Kein Überlauf.
- W1 (wichtig, neu durch den PR): Der Nachweis der Fotosynthese-Zeichnung in „Eine Frage. Zwei Welten.“ (5 von 19 Wissensspuren) hat jetzt 14 statt 16 px Schrift und rückt nicht mehr ein. Ursache: `science-diagram.css` und `topic-map.css` stecken jetzt in der Haupt-CSS vor den Startseiten-Regeln; bei gleicher Spezifität gewinnt die spätere Regel. Sonst kein Unterschied auf allen Seiten.
- W2 (wichtig, alter Stand): Die Kacheln der Welt-Übersicht bringen ihren Nachweis erst mit `world-photos.json`; auf `#world/animals` bei 390 px rutscht der Fuß um 374 px.
- F1: Der freigehaltene Platz von Kopfbild und Tagesentdeckung ist unsichtbar (Kontrast 1,0); wirkt nicht wie ein kaputtes Bild, aber wie eine Lücke. F2: Firefox zeigt im freien Platz den Alt-Text groß als Fließtext. F3: „contain“-Porträts in Firefox vor dem Laden 6,6 px schmaler (alt genauso, kein Sprung). F4: „Was ist neu?“ verspricht zu viel (am alten Wortlaut „Nichts springt mehr“ geprüft). F5: Das Symbol „kompass“ wiederholt sich in der Liste.
- Nicht geprüft: echte Geräte, Bildschirmleser, gebremstes Netz, die 800-ms-Ladezeile bei langsamem Pass.
- Ideen: (1) ein Baustein „Bildplatz“ für alle Fotos (ruhige Fläche, kein Alt-Text als Fließtext); (2) `ladenOhneSprung` auf die Welt-Übersicht und „Weiter entdecken“ mit gespeichertem Pass ausdehnen.
- Für meine Anleitung: (1) Wird ein Teil statisch eingebunden, die berechneten Stile alt gegen neu vergleichen, nicht nur Maße; (2) in WebKit im Haltezustand nur messen, Ergebnisse je Fall als JSONL anhängen.

### Was daraus wurde

- W1: Das neue Bild gilt (wie alle Nachweise der Kacheln, 14 px); `app/discovery.css` nennt das Schaubild jetzt mit einem stärkeren Wähler, so ist die Reihenfolge im CSS egal, auch für große Schrift und die Tagesentdeckung. Die Lehre steht in `docs/fehler-nicht-wiederholen.md` („Teil oder Foto ohne Platz“).
- W2 und Idee 2 (Welt-Übersicht): Die Kacheln bekommen ihre Fotodaten gleich mit (`immediatePhoto` in `app/world-view.tsx`), und `ladenOhneSprung` prüft den Fall „Tierwelt 390“. „Weiter entdecken“ mit gespeichertem Pass steht in `BACKLOG.md`.
- F1 und Idee 1: in `BACKLOG.md` („Baustein „Bildplatz““); eine Fläche nur während des Ladens braucht einen Ladezustand in `WorldPhoto`, damit Zeichnungen mit durchsichtigem Grund danach nicht anders aussehen. Damit ist auch Befund 2 des Spieltests entschieden: kein kaputtes Bild, aber eine Lücke, die mit dem Bildplatz verschwindet.
- F2: `color: transparent` für `.world-photo img` in `app/globals.css`; schlägt ein Bild fehl, zeigt `WorldPhoto` statt des Bildes seine eigene Meldung.
- F3: nichts zu tun. F4: Der Text ist schon geändert („Alles bleibt an seinem Platz … wenn die Bilder kommen“); er spricht nur vom Laden der Bilder, Schriftwechsel und „Weiter entdecken“ sind etwas anderes. F5: Symbol „stern“.
- Beide Vorschläge für die Anleitung übernommen in `.claude/agents/design-pruefer.md` („Ladezustand prüfen“, „Teil wird statisch eingebunden“).
