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
