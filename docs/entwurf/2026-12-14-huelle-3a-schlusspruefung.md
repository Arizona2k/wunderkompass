# Schlussprüfung Umbau-Schritt 3a „Kopf, Leiste, Fuß“ (PR #153)

Helfer: `schluss-pruefer` (fable / high), 14.12.2026. Geprüfter Stand: Code `fd98e2e6` (eigener Bau, Basis-Bau `test-live`). Der Kopf wanderte während der Prüfung auf `34456a5e` (nur Unterlagen: `.claude/agents/technik-pruefer.md`, `BACKLOG.md`, `STATUS.md`, `docs/entwurf/2026-12-14-technik-vorausdenken-pr153.md`); davon BACKLOG- und STATUS-Diff gelesen, Bericht und Anleitungsänderung nur überflogen. Eigene Proben rund 09:21 bis 09:36 UTC, neben der laufenden Prüfkette (09:22 bis 09:32 UTC; sie wurde trotzdem grün). Nichts im Repository geändert, eigene Server und Warteschleife beendet.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** Kein blockierender Befund, kein Fehler in App, Pass, Links oder Offline. Vor dem Merge fehlen nur das Ende der laufenden Läufe auf dem Kopf und vier kleine Text- und Belegpunkte.

## 2. Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben (alles ohne Code)

**V1. Läufe auf dem Kopf `34456a5e` sind noch offen (Stand 09:38 UTC).**
- Fertig und grün: Engine-Schnellprüfung Firefox (09:37:58Z) und WebKit (09:37:34Z).
- Noch in Arbeit: „Required quality checks“ (beide Läufe) und die Vollprüfung von Hand (7 Gruppen, Start 09:32 UTC).
- Warum das zählt: Die Umbenennung „Lernwelt durchsuchen“ → „Suchen“ trifft `core`, `journeys`, `animals` und `offline-cold-full`; die nach `app/kern/kern.css` gewanderten `.offline-*`-Regeln trifft `offline-resilience`. Diese Suiten des Satzes `full` liefen auf diesem Branch noch nie, auch lokal nicht.
- Vorschlag: erst mergen, wenn alle sieben Gruppen grün sind. Im PR-Text den Platzhalter für die Vollprüfung mit Lauf und Stand füllen und abhaken. Beleg dafür: `node scripts/beleg.mjs HEAD` meldet „Prüfkette grün auf fd98e2e (lokal), danach bis 34456a5 nur Übertrags-Pfade (4 Dateien)“.

**V2. Zwei Sätze sagen mehr, als gemessen ist.**
- PR-Text (Marke) und `CHANGELOG.md` (Eintrag 14.12.2026): „…sonst setzt WebKit ihn rund 10 % schmaler“. Gemessen ist nur Playwright-WebKit unter Linux; echtes Safari ist ungeprüft. Richtig steht es in `app/kern/kern.css`, in der Fehlerliste und im BACKLOG. Vorschlag: „WebKit unter Linux (Testbrowser); echtes Safari noch nicht geprüft“.
- PR-Text (Leiste): „die Wörter bleiben beim Wechsel gleich breit“ liest sich wie eine Änderung. Das war schon vorher so: Das alte Gewicht 800 fiel auf die 700er Schriftdatei (Gegenprobe „aktiv 800“ bleibt in drei Engines grün). Neu ist die Messung. Vorschlag: „(jetzt gemessen)“.

**V3. CHANGELOG-Messwerte und Link in STATUS.**
- CHANGELOG sagt „21 ohne die Schlussprüfung“; die Rechnung 10 + 4 + 3 + 4 stimmt. Nachzutragen: die Schlussprüfung (eigens: V2, B1 bis B6). Die Funde der `kinder-redaktion` (Titel, Text, gestrichener Satz) sind nicht mitgezählt; entweder zählen oder in einem Halbsatz sagen, warum nicht. Die Grenze von 2500 Bytes beachten.
- `STATUS.md` verlinkt diesen Bericht; die Datei gab es noch nicht. Vor dem Merge sichern.

**V4. Ein roter Lauf fehlt in der Liste der Prüfungen.**
- `.qa-output/browser/zeiten-verlauf.jsonl`: `kern-huelle`, Chromium, fertig 08:35:52 UTC, Stand `7066a177+geändert`, 103 s, rot. Die Meldung ist nicht gesichert.
- Vermutlich der erste Lauf des neuen Schritts (die Fehlerliste nennt 4,5 px Luft bei 320 px); belegen kann ich es nicht. Der nächste Lauf fünf Minuten später ist grün.
- Vorschlag: einen Satz dazu im gesicherten Bericht oder im PR-Text.

### BACKLOG

**B1. „Sprunglink deckt die Marke ganz ab“ schützt kein Test, und die Reserve ist knapp.**
- Stellen: `app/kern/kern.css:534–559` gegen `kopfPlatz` in `tests/browser/kern-huelle.mjs:782`.
- Eigene Probe, 120 Messungen (15 Breiten von 320 bis 1440 px, normale und große Schrift, Chromium mit und ohne Hinting, Firefox, WebKit): Rose und Wort sind immer ganz verdeckt, die Lupe bleibt mindestens 12 px frei. Der Satz im PR-Text stimmt.
- Reserve rechts: 0,8 px unter 360 px (Link 192 px gegen Marke 191,2 px), 4,2 px von 360 bis 767 px, 1,5 px ab 768 px. Schon 1 px mehr Abstand oder Schriftgröße lässt die Marke hervorschauen, und nichts wird rot.
- Vorschlag: Zusicherung in `kopfPlatz` (Sprunglink fokussieren; sein Kasten umschließt `.kern-marke`, sein rechter Rand liegt links der Lupe), in allen elf Fällen.

**B2. Die feste optische Größe gilt nur für die Marke; das Pass-Wort im selben Kopf bleibt in WebKit unter Linux schmaler.**
- Stelle: `app/kern/kern.css:373` (Knöpfe in Kopfschrift, `font-optical-sizing: auto`).
- Gemessen bei 1280 px: „Entdeckerpass“ 116,8 px in Chromium und Firefox, 105,25 px in WebKit. „Für offline vorbereiten“ 258 gegen 235 px, h1 351,9 gegen 318,7 px. Die Marke ist in allen drei 176,4 px.
- Der BACKLOG-Punkt zur optischen Größe nennt nur h1 bis h3. Vorschlag: Knöpfe ergänzen (`.kern-pass`, `.primary-button`, `.secondary-button`).
- Folge für die Tests: `kopfPlatz` misst in WebKit ab 900 px mehr Luft (34,8 gegen 29 px bei 1200 px). Die offene Frage „Wort ab 768 px“ darum in Chromium oder Firefox ausmessen, nicht in WebKit.

**B3. Regel 8 im Kopf von `tests/browser/harness.mjs`: Die neuen Schritte messen die Startseite ohne `festeTagesentdeckung`.**
- Stellen: `kopfUndLeiste` (`tests/browser/kern-huelle.mjs:736`) und `leisteSystemfarben` (`:872`). `leiste()` (`:499`) prüft dabei den Überlauf der ganzen Startseite, jetzt auch bei 360, 899, 900 und 1200 px.
- Der alte Aufruf in Zeile 29 macht es genauso, es ist also kein neues Muster. Kein roter Lauf gesehen; `startSchriftenGeladen` (mindestens 3 Schriften) verträgt die vierte Schrift.
- Vorschlag: `festeTagesentdeckung(context)` in die Vorbereitung, oder Regel 8 auf „wer misst, was die Startseite lädt“ einschränken.

**B4. Grenze von `tests/marke.test.mjs`: je Bild nur das erste Pixel.**
- Gegenproben in einer Kopie: rot bei geändertem `--kern-petrol`, `--kern-orange`, `--kern-grund`, `ROSE_PEILUNG`, `purpose "any maskable"`, gelöschtem maskable-Eintrag, falschem Apple-Bild und durchsichtigem maskable-Bild.
- Grün bei geändertem `--kern-linie`: Die Farbe steht nur in `og.png`, das Bild wäre dann still veraltet. Klein; ein zweites Pixel auf der Linie würde reichen.

**B5. Drei Fassungen derselben Themenliste.**
- `index.html:3`: „Länder, Tiere, Geschichte, Erfindungen und Wissenschaft“.
- `public/learning.webmanifest:11`: „Erde, Tiere, Geschichte, Technik und Wissenschaft“.
- Neues `public/og.png`: „Tiere · Zeitreise · Große Köpfe / Erfindungen · Bauwerke · Wissenschaft & Weltall“ (passt zu `app/world-index.ts`).
- Beim Teilen stehen Bild und Beschreibung nebeneinander. Mit Schritt 4 angleichen.

**B6. Kleines in der Nähe.**
- `app/globals.css:17`: tote Regeln `.brand-word` und `.brand-period`, keine Verwendung in `app/` oder `components/`.
- „Entdeckerpass schließen“ (`app/pass-shell.tsx:14`) ist 44×44 px neben den runden 48-px-Kopfknöpfen; das BACKLOG nennt nur „Suche schließen“.
- `og.png` wiegt jetzt 143 KB statt 34 KB und gehört weiter zum Offline-Paket (stand schon vorher in der Liste), wird offline aber nie gebraucht.
- Die letzten sichtbaren Korrekturen (`2fa20675`: Sprunglink, Fuß zentriert, aktives Wort, Pille, optische Größe, Vorschaubild) sah der `design-pruefer` nicht mehr. Gemessen und Bilder gesichtet, ein Nachlauf ist nicht nötig. Das ist ein dritter Beleg für den BACKLOG-Punkt „Stand der Korrekturen in der PR-Vorlage“.

## 3. Fragen

- **Merge-Art:** `squash_merge_commit_message` steht auf `COMMIT_MESSAGES`, und zwei Betreffzeilen enden auf „(Zwischenstand)“. Beim regulären Merge wie üblich ist nichts zu tun; bei einem Squash eigenen `commit_title` und `commit_message` setzen.
- **PR-Text auf GitHub:** Dort steht noch die alte Fassung („noch in Arbeit“, „mit oranger Nadel“), und der PR ist ein Entwurf. Der Entwurf im Scratchpad wurde um 09:34 UTC noch geändert; die neue Fassung ist gelesen (kein Modellname, Suitennamen gültig).
- **„Bilder gingen an den Nutzer im Chat“** (PR-Text) kann ich nicht prüfen.

## 4. Geprüft und in Ordnung

**Neue Messungen in `kern-huelle`**
- `kopfUndLeiste` und `leisteSystemfarben` einzeln gegen den eigenen Bau: grün in Chromium, Firefox und WebKit. In der CI auf `fd98e2e6` lief `kern-huelle` grün in Firefox (165 s) und WebKit (162 s), also auch auf dem Runner.
- Die Wortbreiten sind in allen Engines auf 0,00 px gleich; `WORT_GLEICH_PX = 0.1` wackelt nicht. Die Schriften sind vor dem Messen geladen.
- Elf Gegenproben per eingespieltem CSS. Rot wie erwartet: Gewichtssprung 500/700 (drei Engines; „Start“ 34,27 statt 35,98 px); ohne feste optische Größe (nur WebKit, 122,2 statt 135,2 px; so gewollt); Pass-Wort ab 768 px; alter Rahmen bei Systemfarben, bleibende Pille, fehlende Unterstreichung; Leiste 15 px bei 320 px (1,1 px Luft); Marke 17 px unter 360 px; eckige Knöpfe.
- Zwei Gegenproben bleiben grün und sind als Grenze erklärbar: „aktiv 800“ (dieselbe Schriftdatei) und Marke 20 px mit optischer Größe 21 (0,24 px Unterschied, unsichtbar).

**Pass, IDs, Links, Offline**
- Der Diff berührt Speicher, Routen und IDs nicht; im Manifest ändern sich nur Farben und Symbole.
- Im eigenen Bau stehen `favicon.svg`, `apple-touch-icon.png`, alle `learning-icon-*.png`, `og.png` und `learning.webmanifest` in `learning-worker.js`.
- `offline-cold` und `backup` sind in der Prüfkette grün (Chromium und WebKit).

**Layout und Einheitlichkeit**
- Alt gegen neu in 9 Breiten, normale und große Schrift: Kopfhöhe sowie Lage von Leiste und `main` sind unverändert.
- Offline-Zeile in allen Zuständen (Start, Fortschritt, „Bereit“, offline) bei 320, 390, 768 und 1440 px, dazu WebKit 390 px und Firefox 360 px: kein Überlauf, Knopf 48 px hoch, 24 px unter dem Hinweis.
- Bilder gesichtet: Kopf, Sprunglink, Leiste, Systemfarben, Eintrag „Was ist neu?“, `og.png`.

**Helferberichte**
- Design 1, 4 bis 8 und 10, Code V1 und K1 bis K3, Spieltest W1 stehen im Code oder sind gemessen. Nichts gilt als „behoben“, was fehlt.

**Belege und Regeln**
- Alle Stände mit CI grün: `7066a177`, `07570da2`, `9e49df00`, `f4d1ba80`, `51113c8e`, `fd98e2e6`. `2fa20675` hat keine eigenen Läufe (zusammen mit `51113c8e` gepusht).
- Der `vorschau`-Commit `1f9d0dea` hat denselben Baum wie `34456a5e`; der Rauchtest dort ist laut Protokoll grün (09:33 UTC).
- Suitenlisten mit `--liste` geprüft (Exit 0). Kein Rest von „Lernwelt durchsuchen“ in App und Tests.
- Autor und Committer stimmen, `git diff --check` ist leer, keine Modellnamen in Betreffzeilen oder PR-Text. Keine neuen Pakete oder Dienste; die Bilder sind eigene Zeichnungen.
- Die Fehlerliste hat die neue Zeile zu WebKit unter Linux.

## 5. Nicht geprüft

- Die Vollprüfung von Hand und „Required quality checks“ auf `34456a5e` (liefen noch) und damit alle Suiten des Satzes `full`.
- Echtes Safari auf iPhone oder iPad, ein echter Android-Starter mit dem maskable-Symbol, der Windows-Kontrastmodus (nur emulierte Systemfarben) und das Vorschaubild in echten Teil-Vorschauen.
- Die Vorschau-Seite selbst (nur Baumgleichheit und das Protokoll des Rauchtests).
- Der Bericht des Vorausdenkens und die Änderung an `.claude/agents/technik-pruefer.md` im Einzelnen.
- Die Ursache des roten Laufs von 08:35 UTC (V4).

## Ideen

1. **Laufweite der Kopfschrift je Engine als Messzeile.** Ein kurzer Schritt misst je einen Text in Kopfschrift (Marke, Pass-Wort, eine h1, ein Knopf) in drei Engines und meldet Unterschiede über 2 %. Anlass: B2. Die Abweichung von 10 % fand der `design-pruefer` nur an der Marke; an Knöpfen und Überschriften steht sie weiter und ändert Umbrüche. Nutzen: gleiche Zeilen für Kinder am iPad, und die Tests messen in allen Engines dieselbe Enge.
2. **Themenzeile aus einer Quelle.** `scripts/marke-bilder.mjs` liest die Themen aus `app/world-index.ts`, und `tests/marke.test.mjs` hält die Beschreibungen in `index.html` und im Manifest dagegen. Anlass: B5, drei Fassungen nach nur einem PR.

## Für meine Anleitung

1. Bei einer Schrift-Korrektur für eine Engine (`font-variation-settings`, `size-adjust`): alle Elemente derselben Schriftfamilie in drei Engines messen (Knöpfe, Überschriften), nicht nur das korrigierte, und sagen, wo der Unterschied bleibt (Anlass B2).
2. Vor der Abgabe die Änderungszeit des PR-Text-Entwurfs gegen den eigenen Lesezeitpunkt halten und ihn bei Bedarf neu lesen. Hier wurde er um 09:34 UTC geändert (neuer Platzhalter, Vorschau-Zeile), nachdem ich ihn gelesen hatte.

## Was daraus wurde (Claude, 14.12.2026)

- V1: Vor dem Merge warten Pflicht-Check und die Vollprüfung von Hand auf `34456a5e` (alle sieben Gruppen); Lauf und Ergebnis stehen im PR-Text.
- V2: berichtigt in PR-Text und `CHANGELOG.md`: „WebKit unter Linux (Testbrowser)“ mit dem Zusatz, dass echtes Safari noch nicht geprüft ist; bei der Leiste „(jetzt gemessen)“ im PR-Text.
- V3: Messwerte im CHANGELOG nachgetragen, mit den 4 Funden der `kinder-redaktion` (Titel, Farbwort, gestrichener Satz, Symbol) und den eigenen Funden der Schlussprüfung; dieser Bericht ist gesichert.
- V4: Ursache aus dem Chatverlauf belegt: Der rote Lauf um 08:35 UTC war der erste Lauf des neuen Falls bei 320 px („kopfPlatz 320: zwischen Marke und Knöpfe nur 4.5 px“). Daraus wurde der Name mit 16 px unter 360 px. Ein Satz dazu steht im PR-Text.
- B1 und B3: übernommen in `BACKLOG.md` bei den Hinweisen für 3b1 (dort ändern sich die Kopfknöpfe ohnehin): Zusicherung zum Sprunglink in `kopfPlatz`, `festeTagesentdeckung` in `kopfUndLeiste` und `leisteSystemfarben`.
- B2 und Idee 1: übernommen in `BACKLOG.md` beim Punkt „Optische Größe aller Bricolage-Überschriften“ (Knöpfe dazu, Laufweite je Engine als Messzeile); die Frage zum Wort am Pass ab 768 px wird in Chromium oder Firefox ausgemessen (Memory-PR im BACKLOG).
- B4, B5, Idee 2 und B6: übernommen in `BACKLOG.md` als „Kleines aus der Schlussprüfung 3a“; der dritte Beleg steht beim Punkt „Stand der Korrekturen in der PR-Vorlage“.
- Fragen: Gemergt wird regulär (kein Squash). Der PR-Text auf GitHub wird vor dem Merge ersetzt. Die Bilder gehen mit dem Bericht an den Nutzer.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md`: „alle Elemente derselben Schriftfamilie in drei Engines“, „Änderungszeit des PR-Text-Entwurfs“.
