# Code-Prüfung PR #159 (Zeitreise Z2: Bilder, Bildkopf passt sich an)

Helfer: `code-pruefer` (opus/high), 15.12.2026, auf Stand `26aa4286`. Bericht wörtlich, unten „Was daraus wurde“.

**Ergebnis:** Bereit mit kleinen Änderungen. Blockierend ist nichts. Vor dem Merge sollten zwei Kleinigkeiten in Text und Kommentar behoben werden.

## Befunde

**Blockierend:** keine.

**Vor dem Merge beheben**

1. **Heikle Karte mit Foto auf der Startseite: Kommentar und PR-Text sagen nicht alles** (`scripts/export-content.mjs:238-239`)
   - Der Kommentar nennt nur Kachel und Kartenkopf. Die Westerplatte erscheint aber auch in der Tagesentdeckung der Startseite, und zwar vor der Zustimmung.
   - Weg: `discoveryDay` in `app/discovery-selection.ts:19-23` wählt aus dem ganzen `WORLD_INDEX`, auch heikle Karten. `app/discovery-daily.tsx:9` zeigt `DiscoveryTopicMedia`, sobald die Karte ein `image` hat.
   - Mit der App-Logik nachgerechnet: `history-ww2` ist Tagesentdeckung am 02.01.2027, 28.08.2027, 22.04.2028 und 16.12.2028. Bisher stand dort die Ortskarte, jetzt das Denkmal-Foto mit dem Satz „Eine ruhige historische Erklärung …“.
   - Das liegt an `image`, nicht an `homePhoto`; `homePhoto` sorgt nur dafür, dass das Foto sofort da ist.
   - Für Z3/Z4 vormerken: Kommt das Stolperstein-Foto für `history-holocaust` vor dem 26.12.2026, steht es an diesem Tag auf der Startseite.
   - Einschätzung: In der Sache in Ordnung (Denkmal ohne Menschen und Gewalt; Nutzer am 14.12.2026: „nie ohne Bild“). Es sollte aber bewusst im Kommentar und im PR-Text stehen.

2. **CHANGELOG-Zahl stimmt nicht** (`CHANGELOG.md`, Eintrag PR #159): Dort steht „Gemessen an allen 54 solchen Karten“. Nachgezählt (`world-catalog.json`, Foto mit `fit: "contain"`, auch mit `world-photo-core.json`): auf HEAD 52 Karten, vor den acht Fotos 50.

**Später**

3. **Neu-Export ohne `zeilen` meldet einen falschen Grund** (`scripts/foto-regeln.mjs:57-58` und `104-110`): `neu_export` für `bakhshali-zahlzeichen-hoernle` ohne `zeilen` wird mit „alter Bearbeitungstext hat eine ältere Form … commons_bearbeitung angeben (oder bearbeitung_alt_ok)“ abgelehnt. Folgt man dem Rat, wird das Bild still wieder als ein langer Streifen gebaut. `ergaenzeNeuExport` übernimmt weder `zeilen` noch `zuschnitt`. Vorschlag: Steht im alten Text „In zwei Zeilen gesetzt“, verlangt die Prüfung ausdrücklich `zeilen`.
4. **`pruefeZeilen` übersieht Tippfehler im Schlüssel** (`scripts/foto-regeln.mjs:374-380`): `{schnitt: 0.5, grund: 'x', abstandt: 0.1}` geht durch. Vorschlag: nur `schnitt`, `grund` und `abstand` zulassen.
5. **Füllfarbe aus der Ecke oben links wird nicht geprüft** (`scripts/foto-einbau.mjs:303-304`): Ein dunkles 4×4-Feld in der Ecke machte die Füllfarbe in einer Probe aus `#eedcbb` zu 70 %/65 %/55 %. In `bakhshali-zahlzeichen-hoernle-640.webp` ist rechts neben der oberen Zeile (etwa x 615–640, y 0–185) ein heller abgesetzter Streifen zu sehen; das soll der `design-pruefer` beurteilen. Maßprüfung und `-splice 0x0` nachgestellt: beide richtig.
6. **`kopfVorschau` passt nicht mehr zum neuen CSS** (`scripts/foto-einbau.mjs`, ab etwa Zeile 330): zeichnet `contain`-Bilder weiter in einen festen 260/360-Rahmen und ohne die 46 px für das Kennwort-Schild.
7. **`focus: "100% 50%"` beim Bakhshali-Bild schiebt es nach rechts** (nicht gemessen): gedacht für einen einzeiligen Streifen mit `cover`; jetzt zweizeilig und `contain`. Wo der Rahmen breiter ist als das Bild, sitzt es rechtsbündig. Vorschlag: `focus` streichen.
8. **Alter Stand, Dazu-passt-Bilder zu hoch** (nicht gemessen): `.world-photo.compact.media-contain img` (`app/globals.css`, 0,3,1) schlägt `.dazu-passt-bild .world-photo img` (`app/kern/karte/karte.css`, 0,2,1). Ganz sichtbare Bilder werden in Dazu-passt-Kacheln 190 px (am Handy 180 px) hoch statt 150/120. 42 Karten haben so eine Kachel; die neuen Bilder sind dort nicht dabei.
9. **Kennwörter an zwei Stellen von Hand gepflegt:** „Teleskopbild“ musste in `LABEL_IM_BESTAND` und in `KENNWOERTER` eingetragen werden. Kein Test hält fest, dass jedes erlaubte Label außer „Foto“ ein Schild bekommt.

## Antworten auf die Prüfpunkte

- **Pass, IDs, Links: stabil.** `stable-ids.json` wächst nur (8 Foto-IDs hinten angehängt); `world-photo-ids.json` nur ergänzt; keine Karten-, Fragen- oder Neuigkeiten-ID geändert; keine Änderung an Speicherschlüsseln, `sensitiveAccepted` gilt weiter je Karte.
- **Wo eine heikle Karte mit Foto erscheint:** Startmotiv nein (`homeQuestion` fehlt, `HOME_MOTIFS` filtert `!t.sensitive`, Test in `tests/discovery.test.mjs`); Wissensspuren und „Eine Frage. Zwei Welten.“ nein (`export-content.mjs:49`); Tagesentdeckung ja (Befund 1); Weltkachel zeigt das Foto vor der Zustimmung mit dem Satz „traurigen Ereignis … Du entscheidest“, wie schon vorher für jedes `image`; Dazu passt nur von `history-ww1` und `history-holocaust`, die selbst heikel sind (BACKLOG „UNO zeigt nicht ww2 als erste Kachel“ hängt nur an der Reihenfolge; mit Foto wiegt das mehr).
- **Neue Startmotive:** 7 neue (89 → 96): `history-zero` „Was ergibt 8 + 0?“, `-compass`, `-un`, `-web`, `-berlin_wall_fall`, `-iss`, `-webb`. Ihre Wirkung als Startbild hat laut Z2-Prüfbericht niemand angesehen.
- **CSS wirkt nur im Kartenkopf** (`.kartenbild-gross` nur in `wissenskarte.tsx:208`). Die neue Regel (0,3,1) schlägt `globals.css` auch in der Handy-Regel. Seitenverhältnis aus `width`/`height` gilt für die Inhaltsbox; der Kommentar stimmt. Bakhshali bei 320 px gerechnet rund 214 px hoch (nicht im Browser gemessen).
- **Offline** (nach dem Code, nicht gemessen): alle 24 neuen WebP kommen ins Offline-Paket (`build/learning-assets.mjs`), zusammen rund 931 KB; kein Budget für die ganze Offline-Größe.
- **`zeilen`:** Grenzen 0,2 und 0,8 richtig; `zeilenBreite` passt zur Rundung; „nie hochskaliert“ nimmt die Breite nach dem Setzen; gleicher Wert beim Neu-Export wird angenommen (außer Befund 3).

## Geprüft und in Ordnung

- Ganzer Unit-Satz in einer `git archive`-Kopie von `26aa428`: 807 von 807 grün, 66 s.
- `git diff --check` ohne Befund; geänderte Tests in `tests/discovery.test.mjs`; Köder-Bestand 99 (Grenze 99); Hinweise gegen ihre Antworten gelesen (Mauerfall, Web, Webb); „17 Karten der Zeitreise“ nachgezählt (vorher 9); Kennwörter in `foto-kennwoerter.json`.

## Nicht geprüft

Alles im Browser (Kopfhöhen, Kennwort-Lage, Befunde 7 und 8, die 7 neuen Startmotive), der laufende `pnpm run check`, fachliche Richtigkeit der Bildtexte, Lizenzen.

## Ideen

1. **Test für Fotos heikler Karten** in `tests/discovery.test.mjs`: Jede heikle Karte mit `image` steht in einer Liste mit Grund („Gedenkort“, „Gegenstand“). Dazu der Test aus dem BACKLOG: „Die erste Verbindung einer nicht heiklen Karte führt nicht zu einer heiklen.“ Nutzen: Ab Z3/Z4 bekommen alle sechs heiklen Karten Fotos, die vor der Zustimmung in Kachel und Tagesentdeckung stehen; jedes neue Foto bräuchte einen bewussten Eintrag.
2. **`KENNWOERTER` aus `LABEL_IM_BESTAND` ableiten** oder per Test gleich halten, damit ein neues Label nicht still ohne Schild bleibt.

## Für meine Anleitung

1. **Bei neuen Bildern alle Leser von `image` durchgehen:** Weltkachel, `DiscoveryTopicMedia` (Tagesentdeckung, Startpaare), Startmotiv, Dazu passt; mit der App-Logik die Tage berechnen, an denen die Karte Tagesentdeckung ist, besonders bei heiklen Karten.
2. **Unit-Satz neben einer laufenden Prüfkette:** den ganzen Satz in einer `git archive`-Kopie laufen lassen, mit echt kopiertem `public` und verlinktem `node_modules` (66 s, schreibt nichts ins echte `.qa-output`).

## Was daraus wurde

- Befund 1 (Kommentar zur Tagesentdeckung): behoben in `scripts/export-content.mjs`; der Kommentar nennt jetzt Kartenkopf und Tagesentdeckung. Die Wahl des Westerplatte-Fotos begründet der neue Test aus Idee 1.
- Befund 2 (CHANGELOG-Zahl): behoben, 52 Karten in `CHANGELOG.md` und `BACKLOG.md`.
- Befund 3 (Neu-Export ohne `zeilen`): behoben in `scripts/foto-regeln.mjs` (`unsereBearbeitung`): War ein Bild schon in zwei Zeilen gesetzt oder zugeschnitten, verlangt ein Neu-Export `zeilen` und `zuschnitt` ausdrücklich. Test in `tests/foto-regeln.test.mjs`, Gegenprobe gegen den alten Code rot.
- Befund 4 (Tippfehler im Schlüssel): behoben, `pruefeZeilen` lässt nur `schnitt`, `grund` und `abstand` zu; Fall `abstandt` im Test.
- Befund 5 (Füllfarbe aus der Ecke): BACKLOG, Bilder-Strang, Punkt (b) zum Null-Bild.
- Befund 6 (`kopfVorschau`): behoben in `scripts/foto-einbau.mjs`: Die Vorschau rechnet die Höhe ganz sichtbarer Bilder wie die Karte (Breiten 292, 722 und 502 px, Platz für das Kennwort, Grundfarbe der Welt). An Null und Kompass nachgestellt: 216 und 340 px wie im Browser gemessen.
- Befund 7 (`focus` der Null): gestrichen in `app/world-photos.json` (auch Design-Prüfung, Befund 3).
- Befund 8 (Dazu-passt-Bilder zu hoch): behoben in `app/kern/karte/karte.css` (150 px, bis 560 px Breite 120 px).
- Befund 9 (Kennwörter an zwei Stellen): siehe Idee 2.
- Idee 1 (Test für Fotos heikler Karten): übernommen in `tests/discovery.test.mjs`: „HEIKLE_KARTEN_MIT_FOTO“. Der zweite Teil (erste Verbindung einer nicht heiklen Karte führt nicht zu einer heiklen) bleibt im BACKLOG.
- Idee 2 (Kennwörter gleich halten): übernommen in `tests/foto-regeln.test.mjs`: „bekommt auf der Karte ein Schild“. Abgeleitet wird nicht, weil die Karte nur die Kennwörter laden soll; der Test hält beide Listen gleich. Gegenprobe ohne „Teleskopbild“ rot.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/code-pruefer.md`: „Neue Bilder“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/code-pruefer.md`: „Unit-Satz neben einer laufenden Prüfkette“.
