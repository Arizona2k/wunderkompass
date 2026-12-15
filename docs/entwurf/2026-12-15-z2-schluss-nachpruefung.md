# Schluss-Nachprüfung PR #159 (Zeitreise Z2), Stand 235a8ced

Nachprüfung des `schluss-pruefer` (Stufe high) auf `93e4b0c6..235a8ced`, 15.12.2026, ohne Build und ohne Browser-Lauf. Bericht wörtlich; die Messung zu F1 lief danach (Abschnitt „Messung F1“); „Was daraus wurde“ am Ende.

# Nachprüfung der Schlussprüfung zu PR #159 (Zeitreise Z2), Stufe high

Geprüfter Stand: `93e4b0c6..235a8ced8aa61d9c34b701c9b0ba9e4d4c4811c6` (2 Commits, 38 Dateien). Kopf am Anfang und am Ende gleich, `git status` leer, `git log 235a8ced..HEAD` leer. PR-Text gelesen in der Fassung von 13:29:22 UTC. Deinen Nachtrag habe ich beachtet: kein Build, kein Browser-Lauf; die vorbereitete Messung (siehe Fragen) habe ich deshalb nicht gestartet.

## 1. Ergebnis

**Bereit mit kleinen Punkten**, sobald die Vollprüfung auf dem Kopf grün ist und der PR-Text fertig ist. Im Code habe ich nichts gefunden, was den Merge blockiert oder vorher behoben werden muss.

## 2. Befunde

### Blockiert den Merge
Keine.

### Vor dem Merge erledigen (offene Schritte, keine Fehler im Code)
- **Vollprüfung auf dem Kopf läuft noch.** Alle sieben Gruppen sind seit 13:28:59 UTC `in_progress`, ebenso ein zweiter Durchlauf von „Required quality checks“ und Engine-Schnellprüfung. Der erste Durchlauf dieser drei auf `235a8ced` und auf `2e5fdb06` war grün. Erst die Vollprüfung prüft die Fotos 109 bis 115, den Durchgang bei 1440 px, den Rest von `offline-cold-full` und `animals` in WebKit (lokal lief `animals` nur in Chromium und Firefox).
- **PR ist noch Entwurf, der Text hat Platzhalter:** `ERGSCHLUSS`, `ERGZEHN`, `ERGVOLL` (Zeilen 37 und 41) und „Folgt mit Screenshots und Vorschau.“ (Zeile 31). Vorschau und Screenshots fehlen noch (sichtbare Änderung).
- **Satz zum lokalen `full`-Lauf nennt den Stand nicht** (PR-Text, Zeile 52: „Lokal mit beiden Korrekturen (Satz `full`) grün …“). Laut `/home/user/wunderkompass/.qa-output/browser/zeiten-verlauf.jsonl` lief Chromium auf `2e5fdb06+geändert` (`commitAmEnde 235a8ced`), Build von 12:23:43 UTC. Das ist vor der Leisten-Korrektur und vor den Ausschnitten für Hokusai und Murasaki. Firefox `animals` lief gegen denselben alten Build. Vorschlag: einen Halbsatz ergänzen („auf dem Build von `2e5fdb06` mit beiden Korrekturen; die Leisten-Korrektur und zwei `focus`-Werte kamen danach, sie deckt die Vollprüfung auf dem Kopf“).

### Kleiner
- **K1, CHANGELOG fast voll:** Der Eintrag zu PR #159 hat 2492 von 2500 Bytes, und „Dauer: folgt“ muss noch ersetzt werden. Vor dem Nachtragen an anderer Stelle kürzen, sonst wird `tests/unterlagen.test.mjs` rot. `STATUS.md` sagt richtig, wer die Dauer nachträgt.
- **K2, Stilvergleich ohne Stand:** `/home/user/wunderkompass/.qa-output/stilvergleich/bericht.json` ist von 11:41 UTC, also vor den letzten Änderungen an `world-photos.json` und `wissenskarte.tsx`. PR-Text Zeile 50 nennt keinen Stand. Die Aussage ändert sich dadurch kaum (die 17 Ansichten zeigen weder die beiden Kacheln noch die heikle Karte nach der Zustimmung), ein Halbsatz mit dem Stand reicht.
- **K3, Wächter im neuen Unit-Test:** `/home/user/wunderkompass/tests/discovery.test.mjs`, Test „Ersatzbilder der Startseite nur für Karten ohne eigenes Foto“, verlangt `ersatz.length>=10` bei jetzt 11 Einträgen. Bekommen zwei weitere Karten ein eigenes Foto, wird der Test rot mit der Meldung „die Listen werden wirklich gelesen“, obwohl alles stimmt. Vorschlag: Grenze je Liste größer 0, oder BACKLOG.
- **K4, Gegenprobe der Leisten-Korrektur nur in Chromium:** `/tmp/claude-0/s/245646116875/scratchpad/z2/gegen/leiste-voll-chromium.log`. Grün auf dem Kopf ist der Schritt in allen drei Engines. Die Rechnung ist in jeder Engine dieselbe, darum klein. (Scratchpad)
- **K5, Querformat unter 768 px ungetestet:** `QUER` ist 844 × 390 (ohne feste Leiste), `KURZ_HOCH` 390 × 760 (mit Leiste). Die Kombination niedriges Fenster und feste Leiste (z. B. 667 × 375) deckt kein Fall. Der Code behandelt sie gleich; gut als dritter Fall bei BACKLOG (j).

## 3. Fragen (gerechnet, nicht im Browser gemessen)

**F1: Wirkung der neuen `focus`-Werte in der Tagesentdeckung.** `fotoMasse` in `/home/user/wunderkompass/app/world-media.tsx:27` setzt `objectPosition` an jedem Platz, nicht nur in „Dazu passt“.
- Wo: Im gebauten CSS (`/tmp/claude-0/s/245646116875/scratchpad/z2/dist-neu/assets/index-Ds686Tv7.css`) steht `.world-photo.media-contain img{height:420px;max-height:none;padding:12px}` bei Byte 243115, die gleich starke Regel `.discovery-daily .world-photo img{height:auto;max-height:320px}` bei 71818. Beide liegen außerhalb der Ebenen, also gewinnt die spätere: Ganz sichtbare Fotos haben in der Tagesentdeckung einen festen Rahmen von 420 px (bis 600 px Breite 320 px) mit hellem Grund. (Scratchpad)
- Was: Bei Querformaten bleibt senkrecht Platz, und das Bild sitzt nicht mehr mittig. Gerechnet für die 380 px breite Spalte am Rechner:

| Foto | Rand oben / unten neu | vorher |
|---|---|---|
| Murasaki (`50% 0%`) | 12 / 122 px | 67 / 67 px |
| Hokusai (`50% 65%`) | 114 / 67 px | 90 / 90 px |
| Octavia Butler (`50% 30%`) | 49 / 99 px | 74 / 74 px |
| Apollo 11 (`50% 8%`) | 15 / 49 px | 32 / 32 px |

- Am Handy (390 px): Murasaki 12 / 46 px statt 29 / 29 px.
- Wie oft: Jede Karte ist als Tagesentdeckung selten dran (Menschen an einem von sieben Tagen, 36 Karten, also etwa alle 36 Wochen). Kein Kind verliert etwas.
- Wer es sah: niemand. Der `design-pruefer` nennt „Tagesentdeckung und Wissensspur mit den neuen `focus`-Werten“ als nicht geprüft.
- Meine Einstufung: klein, BACKLOG, am besten bei (h) mit dem geplanten Unit-Test für `focus`. Mögliche Lösung: `focus` bei `contain`-Fotos nur als Variable mitgeben und nur in `.dazu-passt-bild` auswerten.
- Klären: Mein Mess-Skript liegt bereit, `/tmp/claude-0/s/245646116875/scratchpad/sp-nach/probe.mjs` (Chromium, 390 bis 1920 px, Tagesentdeckung und Weltkacheln, braucht einen Vorschau-Server auf `dist-neu`). Es ist nicht gelaufen. (Scratchpad)

**F2: Weltkacheln bei zwei Spalten (561 bis etwa 760 px).** Gerechnet bleiben dort bei Hokusai rund 47 px und bei Murasaki rund 16 px senkrecht frei, die Verschiebung ist höchstens 8 px. Der `design-pruefer` maß 320, 390 und 1280 px und ohne diese beiden Fotos. Dasselbe Skript misst es mit.

## 4. Geprüft und in Ordnung

**Belege und Läufe**
- Prüfkette auf dem Kopf: Log `/tmp/claude-0/s/245646116875/scratchpad/z2/check-235a8ced.log` bis zum Ende gelesen („Beleg: Prüfkette grün auf 235a8ce festgehalten“, Exit 0). `node scripts/beleg.mjs HEAD` bestätigt: grün auf `235a8ce`, 13:28:44 UTC. Die Kette startete 13:16:47 UTC, nachdem `tests/browser/world-photos.mjs` nach der Gegenprobe wiederhergestellt war (13:16:34 UTC). (Scratchpad)
- Zeitprotokoll: Alle roten Zeilen seit `93e4b0c6` sind erklärte Gegenproben; kein unerklärter roter Lauf. „Vier von sieben Gruppen rot“ auf `93e4b0c6` stimmt mit GitHub.
- Gegenproben-Logs gelesen, jede wurde rot:
  - Leiste: Titel bei 705 bis 739 px, frei bis 696 px.
  - Fotohilfe ohne Zustimmung: „Foto westerplatte-denkmal erscheint nicht …“.
  - Karte ohne Foto war zuerst grün (schützte nicht), darum der Fall mit der Fotokarte, der rot wurde.
  - Regeln +28 und +60, Firefox ohne Maße, ohne Fokus, ohne Rollen, ohne `padding:0`.

**Neue Grenze in `/home/user/wunderkompass/app/kern/karte/wissenskarte.tsx` (Zeilen 72 bis 88)**
- Ohne Leiste (ab 768 px, auch 844 × 390) ist `scrollPaddingBottom` `auto`, daraus wird 0; die Bedingung ist dann dieselbe wie in `restoreRouteView`.
- Mit Leiste zieht sie 64 px plus Schutzrand ab. `behavior: 'instant'` hängt nicht an `scroll-behavior: smooth`.
- Wege: Fokus und Rollen laufen nur nach dem Klick auf „Die Erklärung anschauen“. Bei Neuladen, Zurück, Stufenwechsel und zweitem Tab passiert beides nicht; `key={topic.id}` setzt den Merker zurück.
- Eingebettet: Keine der acht Lernrouten enthält eine heikle Karte (nachgerechnet).
- Kein zweiter Roller auf diesem Weg.

**Unterlagen gegen Code und Logs**
- Keine Reste der ISS-Zeichnung in App und Tests, außer einem erklärenden Kommentar.
- „Vierzehn Fotos mit eigenem `focus`“ stimmt (14 mit `contain`), ebenso „acht Helfer-Anleitungen“.
- Fehlerliste: 39 935 Bytes, längste Zeile 951 Bytes, drei neue Zeilen. Die vier verdichteten Zeilen behalten ihre Gegenmittel; der alte Wortlaut steht in `docs/entwurf/2026-12-15-fehlerliste-verdichtet.md`.
- Messwerte im CHANGELOG gegen die Helferberichte nachgezählt: stimmig.
- `tests/unterlagen.test.mjs` einzeln: 18 von 18 grün.
- Neuer Unit-Test der Ersatzlisten nachgerechnet: 11 IDs, keine mit eigenem Foto; mit `history-iss` zusätzlich wäre er rot.
- PR-Text: keine Modellnamen. Der Punkt „Code-Commits nach dem letzten Prüfstand eines Helfers“ stimmt mit `git log`: Die letzten Korrekturen (Hokusai 65 %, Murasaki 0 %, Leiste) sah nach dem Einbau nur ich. Die beiden Werte sind genau die vom `design-pruefer` geprobten.
- Bild `/tmp/claude-0/s/245646116875/scratchpad/z2/ausschnitt/bogen.png` angesehen: Hokusai zeigt Welle, Fuji und Boote, Murasaki das Gesicht frei neben dem Schild. (Scratchpad)

## 5. Nicht geprüft

- Vollprüfung auf dem Kopf (läuft); die Check-Läufe konnte ich am Ende nur als `in_progress` sehen.
- F1 und F2 im Browser.
- Leisten-Korrektur ohne Korrektur in Firefox und WebKit (K4), Querformat unter 768 px (K5).
- Für die `focus`-Werte selbst gibt es weiterhin keinen Test (BACKLOG (h)).
- Echte Geräte, große Schrift, Vorschau und Screenshots (noch nicht da).

## Ideen

1. **`focus` nur dort wirken lassen, wo beschnitten wird.** Anlass ist F1: Ein Wert, der für die `cover`-Kachel gewählt wurde, verschiebt dasselbe Bild in jedem `contain`-Rahmen mit senkrechtem Freiraum. Ein Unit-Test könnte aus `world-photos.json` und den Rahmenmaßen für jedes Foto mit `contain` und `focus` die Verschiebung je Platz rechnen und ab etwa 20 px rot werden. Das geht ohne Browser.
2. **Gleich starke Fotoregeln entflechten.** `.world-photo.media-contain img` in `globals.css` schlägt `.discovery-daily .world-photo img` und `.discovery-hero-art>.world-photo img` nur durch die Reihenfolge im Bündel. Dieselbe Falle lag in „Dazu passt“ (Code-Prüfung, Befund 8) und in PR #148. Eine Prüfung über das gebaute CSS, die gleich starke Regeln mit widersprüchlicher `height` für `.world-photo … img` listet, fände die nächste vorab.

## Für meine Anleitung

1. Bei PRs mit neuem `focus` oder `object-position` am Foto: alle Plätze aufzählen, an denen `WorldPhoto` zeichnet (`grep -rn "WorldPhoto" app`), und je Platz aus dem gebauten CSS (Reihenfolge gleich starker Regeln per Byte-Lage) rechnen, ob senkrecht Platz bleibt. Das geht ohne Browser und neben einer laufenden Prüfkette. Der vorhandene Punkt „Zuschnitt ohne Browser rechnen“ nennt nur die `cover`-Kachel.
2. Sagt der Auftrag „keinen Browser-Lauf“, plane ich Messfragen von Anfang an als Rechnung und lege das Mess-Skript nur bereit; in dieser Runde stand die Messung bis zum Schluss als offener Schritt in meinem Plan.

## Messung F1 (nach dem Bericht, gegen den Build von `235a8ced`)

Das bereitgelegte Mess-Skript lief danach gegen einen Server mit dem Build des Kopfs, in Chromium (Rand oben / unten des Bilds in der Tagesentdeckung, in px):

| Breite | Hokusai | Murasaki | Octavia Butler | Apollo 11 | Karl Benz |
|---|---|---|---|---|---|
| 390 | 57 / 36 | 12 / 37 | 23 / 39 | 12 / 12 | 12 / 12 |
| 700 | 12 / 12 | 12 / 12 | 12 / 12 | 12 / 12 | 12 / 12 |
| 768, 1280, 1920 | 114 / 67 | 12 / 122 | 49 / 98 | 15 / 49 | 12 / 12 |

Die Rechnung stimmt also. Auf den Bildern bei 1280 px sitzt Murasaki oben im Rahmen mit Leerraum darunter, Hokusai etwas tiefer; das Motiv ist ganz zu sehen. Der Teil für die Weltkacheln (F2) fand die Kacheln nicht (`#world/people` zeigt nur 12 Kacheln, Zeitlimit); F2 bleibt ungemessen.

## Was daraus wurde

- Vor dem Merge (Vollprüfung, PR-Text, Satz zum lokalen `full`-Lauf): erledigt im PR-Text; die Vollprüfung lief auf dem Kopf von Hand.
- K1 (CHANGELOG fast voll): Beim Nachtragen der Dauer nach dem Merge wird der Eintrag vorher gekürzt, damit er unter 2500 Bytes bleibt.
- K2 (Stilvergleich ohne Stand): Der PR-Text nennt jetzt den Stand des Stilvergleichs.
- K3 (feste Mindestzahl im neuen Unit-Test): behoben in `tests/discovery.test.mjs`: „eine feste Mindestzahl würde rot“; der Test verlangt jetzt nur noch, dass Kennungen ankommen (eine fehlende Liste meldet schon `sourceConstant`).
- K4 (Gegenprobe der Leisten-Korrektur nur in Chromium): bleibt so; die Rechnung ist in allen Engines dieselbe, und grün auf dem Kopf ist der Schritt in allen drei.
- K5 (Querformat unter 768 px): übernommen in `BACKLOG.md`: „Dritter Fall: Querformat unter 768 px“ (Punkt (j)).
- F1, F2: übernommen in `BACKLOG.md`: „wo `focus` außerhalb der Kachel wirkt“ (Punkt (h)); F1 ist oben gemessen und klein (selten, Motiv ganz zu sehen).
- Ideen 1: übernommen in `BACKLOG.md`: „`focus` nur dort auswerten, wo beschnitten wird“.
- Ideen 2: übernommen in `BACKLOG.md`: „Gleich starke Fotoregeln entflechten“ (neuer Punkt (l)).
- Anleitung 1: übernommen in `.claude/agents/schluss-pruefer.md`: „Zuschnitt an jedem Platz“.
- Anleitung 2: übernommen in `.claude/agents/schluss-pruefer.md`: „Messfragen von Anfang an als Rechnung“.
