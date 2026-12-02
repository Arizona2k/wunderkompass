# Nachprüfung „Zurück im Spiel und ruhige Kacheln“ (02.12.2026)

> Bericht des `schluss-pruefer` (fable / high) zur Korrektur von B1 und B2 und zu vier weiteren Änderungen, von Claude unverändert gesichert. Pfade zum Scratchpad des Chats gelten nur in diesem Chat. Was daraus wurde, steht am Ende.


**Geprüfter Stand:** Korrektur `69ac5a4..132ef0c`, dazu Kopf `d6760ca` (nur Unterlagen) und die vier ungesicherten Dateien im Hauptordner (`git diff 132ef0c | sha256sum` beginnt mit `463d6f3bd4b1`, am Anfang und am Ende gleich). Ich habe im Repository nichts geändert; `git status` zeigt nur deine vier Dateien.

### 1. Ergebnis

**Noch nicht bereit.** B1 und B2 sind erledigt, die Pass-Änderung in `earth-explorer.tsx` ist in Ordnung. Aber es gibt einen neuen Fund F1 (Fokus auf `<body>`, wenn ein Spiel aus Pass oder Suche aufgeht), an dem `journeys` auch mit deiner neuen Erwartung rot bleibt. Dazu stehen drei falsche Angaben in der Fehlerliste.

### 2. Befunde

**Blockiert den Merge:** nichts.

**Vor dem Merge beheben**

**F1 – Fokus fällt auf `<body>`, wenn ein Spiel aus einem Dialog aufgeht** (`/home/user/wunderkompass/app/hash-route.ts:126–129`, `fokusImFrischenSpiel`)
- **Fall:** Pass öffnen → „Mission beginnen“ oder „Fortsetzen“; oder Suche → „Kreuz und quer“ wählen. Das Spiel geht auf, die Adresse stimmt (`#games/world/chronology`), aber `document.activeElement` ist `BODY`.
- **Gegen die Basis:** auf `618f017` (Adresse `#games`) lag der Fokus auf `learning-main`. Kopf und Arbeitsstand ergeben `BODY`, gemessen in Chromium, Firefox und WebKit.
- **Ursache:** Die Funktion schaut genau ein Bild nach dem Routenwechsel. Da liegt der Fokus noch auf dem Knopf im schließenden Dialog (sichtbar, also „nichts zu tun“); danach fällt er auf `<body>`.
- **Folge für die Prüfung:** `auditPassNavigationPage` in `/home/user/wunderkompass/tests/browser/audit-ui.mjs` prüft in `result()` (Zeilen 93–95) nach der Adresse gleich `insideLearningMain`. Ich habe die echte Prüf-Funktion mit deinen neuen Erwartungen (Zeilen 106/107) gegen den Arbeitsstand laufen lassen: rot nach 39 s mit „world-mission-game focuses the chosen learning view“.
- **Dein laufender Lauf:** `journeys offline-cold-full` (PID 26158, seit 13:01 Uhr) wird daran voraussichtlich rot. Er lief um 13:16 Uhr noch.
- **Vorschlag, geprobt:** eine Zeile, als Patch in `/tmp/claude-0/-home-user-wunderkompass/848523f3-a277-52d1-949f-3536e3102c19/scratchpad/nach/vorschlag-fokus.patch`:
  ```ts
  if(read()===path&&(!aktiv||aktiv===document.body||!aktiv.getClientRects().length||aktiv.closest('[role="dialog"]')))focusLearningMain();
  ```
- **Mit dem Patch:**
  - Die Pass-Navigation aus `audit-ui.mjs` ist grün (42 s, 320 und 1440 px, beide Spiel-Fälle `#games/world/chronology`, Fokus `learning-main`).
  - Pass und Suche ergeben in allen drei Engines `learning-main`.
  - `spiel-auswahl`, `spiel-fokus`, `portable-flows` und `people-learning` sind in Chromium grün.
- **Dazu gehört:**
  - Ein Schritt im Satz `ci` (z. B. in `spiel-fokus`): Pass „Fortsetzen“ und Suche → Fokus im Lernbereich. Heute sieht das nur `journeys` (Satz `full`, nur Chromium, nach rund 16 Minuten).
  - Der Kommentar über der Funktion (Zeilen 124–125) nennt die Suche als gedeckt; das stimmt erst mit der Korrektur.
  - Eine Zeile in der Fehlerliste.
- Die Erwartung in `audit-ui.mjs:107` (gleiche Adresse) stimmt: `#games/world/chronology`, Verlaufslänge unverändert, in allen drei Engines.

**U1 – Fehlerliste, Zeile 96 „Wartende Hilfe …“** (`/home/user/wunderkompass/docs/fehler-nicht-wiederholen.md:96`)
- Dort steht „bis zu 90 Bilder“ (in Anführungszeichen) und „rund 1,5 Sekunden“.
- Der Code auf `69ac5a4` hatte `++bilder>=120` (`app/hash-route.ts:106`); gemessen habe ich 2,1–2,3 s.
- Vorschlag: „120 Bilder, rund 2 Sekunden“.

**U2 – Fehlerliste, Zeile 97** nennt „(klassisch, Wissensprobe, Welt-Spiel)“.
- Ein Spiel „Wissensprobe“ gibt es in der App nicht; gemeint ist „Kreuz und quer“ (`knowledge-challenge-game.tsx`).
- Das ist derselbe Fehler wie B3 und wie die Zeile über Spielnamen aus dem Gedächtnis.

**U3 – Fehlerliste, Zeile 78 „Haken sperrt nur die offensichtliche Form“**
- `d6760ca` hat den Verweis auf „(Punkt 4)“ gesetzt.
- Die Haken-Probe mit zwei Listen steht in Punkt 10 der Prüfliste (`.claude/agents/schluss-pruefer.md:32`). Bitte zurück auf Punkt 10.

**U4 – Prüfstände ehrlich benennen** (für PR-Text, CHANGELOG und die Tabelle „Was daraus wurde“ in `/home/user/wunderkompass/docs/entwurf/2026-12-02-zurueck-im-spiel-schlusspruefung.md`)
- Die grünen Läufe der Korrektur liefen auf `69ac5a4+geändert` (Build 11:33:46 UTC), nicht auf `132ef0c` (Commit 11:42:22 UTC). Der Inhalt ist gleich, der Stand nicht.
- Der große Lauf (bis 12:00:46 UTC) lief auf dem alten Build von 10:57:59 UTC, `commit` `0c1c1d2`, `commitAmEnde` `132ef0c+geändert`. Er belegt den Kopf nicht.
- In diesem Lauf war `journeys` rot (958 s, `audit-ui.mjs:93`). „Bis auf die letzten Suiten grün“ stimmte so nicht.
- Zwei rote Zeilen fehlten in deiner Liste: `spiel-auswahl` in Chromium um 11:33:29 UTC (gegen den alten `dist/`) und um 11:34:53 UTC (`dist-neu`, 64,8 s; danach hast du die Testdatei geändert, 11:36:06 UTC grün).
- Die Tabellenzeile zu `journeys` braucht F1.

**Später / BACKLOG**

- **Pass laden bei offenem Spiel hat keine Suite.** `passNeuBeiOffenemSpiel` deckt nur „neu beginnen“; den Import habe ich von Hand gemessen (unten). Ein Schritt in `backup` oder `spiel-auswahl` würde ihn schützen.
- **Kommentar `app/hash-route.ts:104`** ist ungenau: „beim ersten Laden bleibt der Fokus mit Absicht“ gilt nur für Einträge ohne `wunderRoute`. Nach Neuladen mit `wunderRoute` setzt `useHashRoute` den Ersatz-Fokus (gemessen: `learning-main`).
- **Vor → Zurück ohne Neuladen, Ziel fehlt:** Die Seite steht sofort auf der alten Rollstelle, der Spieltitel liegt 179–311 px über dem Rand. Das kommt aus der allgemeinen Wiederherstellung, nicht aus dieser Korrektur; die Basis habe ich dazu nicht gemessen.
- **Neuladen im Spiel:** kurzer Ruck, erst die alte Rollstelle (rund 80 ms), dann der Spielanfang (bis rund 0,5 s).
- **Offline-Schritt in `offline-cold.mjs`** prüft Adresse und Welt-Spielraum, nicht den Spieltitel.

### B1 und B2

**B1 ist erledigt.** Das Zeitlimit ist meinem Vorschlag gleichwertig, eher besser, weil es nicht am Bildtakt hängt.
- **Ziel fehlt, Neuladen, keine Eingabe** (390 und 1280 px, drei Engines): letzte Bewegung nach 0,5–1,1 s, das ist der Spielraum, der seinen Titel ins Bild rollt. Danach nichts mehr, Titel 12 bzw. 18 px unter dem Rand.
- **Rad nach dem Neuladen** (Firefox, WebKit): Die Stelle bleibt, kein Rücksprung. In Chromium kam das Rad während des Rollens und bewegte nichts; dort sagt die Probe nichts.
- **Ziel kommt spät** (Chromium, Firefox, 1280 px): nach 0, 1500 und 2600 ms Fokus auf der Kachel und alte Rollstelle. Nach 3600 ms passiert nichts mehr. Nach 1500 ms mit Rad gewinnt die Eingabe.
- **Fehlt jetzt etwas?** Nein. Beim ersten Laden und bei Zurück/Vor stellt `useHashRoute` Rollstelle und Ersatz-Fokus sofort her; die späte zweite Wiederherstellung war der Fehler.
- **Gegenprobe zum Schritt „Ziel vorhanden“:** Mutant `if(ziel){stop();return;}` → `spiel-auswahl` rot nach 28,4 s an `spiel-auswahl.mjs:401`. Deine Gegenprobe (a) steht rot im Protokoll (11:38:41 UTC).
- **Stabilität auf eigenem Build von `132ef0c`:** `spiel-auswahl` in Chromium zweimal grün (31,4 und 31,6 s), mit `QA_FRAME_DELAY_MS=150` grün (46,7 s). In Firefox und WebKit sind `spiel-auswahl` und `spiel-fokus` grün.

**B2 ist erledigt.** Die Schritte für `classic-reason-game.tsx` und `knowledge-challenge-game.tsx` sind da, je im eigenen Kontext. Die Gegenproben (k) und (c) stehen rot im Protokoll (11:39:44 und 11:40:47 UTC).

### Die vier ungesicherten Änderungen

**1. `app/earth-explorer.tsx:181`, `spielAdresseVerlassen()` im `hydratedRevision`-Zweig: in Ordnung.**
- **Gemessen** am Arbeitsstand in drei Engines, je Kachel, Kachel plus Neuladen und Adresse direkt, je „Pass laden“ und „Pass neu“.
- **Ergebnis:** Spiel zu, Adresse `#games`, Verlaufslänge unverändert. Zurück führt auf die Startseite, kein totes Zurück.
- **Deine Frage (`zurueckEinmal` gegen die Wiederherstellung):** Der Spielraum taucht zwischendurch nicht wieder auf. In Firefox bleibt die Spiel-Adresse rund 90 ms stehen, bei 0 Räumen; der Schutz `!zurueckLaeuft()` im Layout-Effekt hält. Ein zweiter Aufruf ist durch `zurueckWartet` gedeckt.
- **Pass:** Der geladene Pass bleibt unverändert, keine alte Spielsitzung wird hineingeschrieben.
- **Klein:** Der Fokus springt kurz hinter den Dialog und kommt zurück. Die Seite hinter dem Dialog rollt auf die gemerkte Spielplatz-Stelle.

**2. `passNeuBeiOffenemSpiel`:** sinnvoll und wirksam. Grün in drei Engines (11:46–11:49 UTC, Build 11:45:26 UTC), Gegenprobe rot (11:47:23 und 11:50:22 UTC).

**3. Offline-Schritt:** liegt im kalten Offline-Block, gilt für `ci` und `full`, grün in drei Engines (11:51–11:52 UTC).

**4. `audit-ui.mjs:106/107`:** Die Adress-Erwartung ist richtig, reicht aber nicht (F1).

Auf dem Arbeitsstand (Kopie) sind `tsc --noEmit` und `eslint --max-warnings 0` über die geänderten Dateien sauber; die Unit-Tests `route-view-restore`, `spiel-adresse` und `linkwaechter` laufen 19 von 19 grün.

### Welche Suiten die Stellen decken

- **Satz `ci`, alle Engines:**
  - `spiel-auswahl`: B1 in beiden Fällen, B2, Pass neu.
  - `spiel-fokus`.
  - `offline-cold`: Spiel-Adresse offline.
  - Wie im Vorbericht: `animal-game-saves`, `habitat-answer-semantics`, `retained-answer-wording`, `portable-flows`, `people-learning`, `pass-spielstaende`, `kern-huelle`.
- **Satz `full`, nur Chromium:**
  - `playground`: Neuladen auf der Karte.
  - `journeys`: über `audit-ui.mjs` Spiel aus dem Pass, Adresse und Fokus.
  - `challenge`, `core`, `home`, `home-visits`, `components`, `offline-cold-full`.
- `--liste` gibt für beide Namenslisten Exit 0.

### 3. Fragen

- **Zwei Tabs:** Was passiert im zweiten Tab mit offenem Spiel, wenn der erste den Pass lädt? Nicht gemessen. Klären mit einer Probe mit zwei Seiten im selben Kontext.
- **Große Läufe nach F1:** Bitte `journeys` und `offline-cold-full` neu, dann `pnpm run check` und die Liste `playground core challenge home home-visits components` auf dem endgültigen Kopf. Die großen Suiten habe ich nicht selbst gestartet.

### 4. Geprüft und in Ordnung

- Diff `69ac5a4..132ef0c` ganz gelesen, mit dem Code darum (`useHashRoute`, `scheduleRouteRestore`, `spielAdresseVerlassen`, Layout-Effekt, Spielgruppen mit `key`).
- Eigene Builds von Kopf, Basis, Arbeitsstand, Vorschlag und einem Mutanten; Proben in drei Engines.
- Laufprotokoll gegen deine Liste gehalten.
- `d6760ca`: Autor und Committer stimmen, „10 von 10“ in `CLAUDE.md` ist stimmig, keine Modellnamen in der Betreffzeile.

### 5. Nicht geprüft

- PR-Text (B3 kommt gesondert) und CI auf GitHub. Der Branch ist auf `d6760ca` gepusht; die vier Dateien sind es nicht.
- Firefox: Weg „Vor → Neuladen → Zurück“ bei 1280 px (Frist erreicht).
- WebKit mit spät kommendem Ziel: die Verzögerung griff dort nicht, gemessen ist nur der unverzögerte Fall.
- `touchmove` mit echter Wischgeste. Auf Touch geht `pointerdown` voraus.
- `spiel-fokus` in Chromium auf dem Kopf (bei mir nur mit dem Vorschlag grün).
- Die ganze Prüfkette und alle großen Suiten auf dem endgültigen Stand.
- Alles, was nach `d6760ca` plus Arbeitsbaum `463d6f3bd4b1` kommt.

### Ideen

1. **Tabelle „alle Wege ins Spiel“ im Satz `ci`:** Kachel, Fortsetzen, Suche, Karte, Pass, Startseite; je Adresse und Fokus im Lernbereich oder im Spiel. Anlass: F1 traf drei dieser Wege und fiel nur in einer `full`-Suite auf.
2. **Die Pass-Navigation aus `audit-ui.mjs` als eigene kurze `ci`-Suite** (rund 40 s). Dann fällt eine geänderte Adresse oder ein verlorener Fokus in allen Engines und vor dem großen Lauf auf, nicht nach 16 Minuten in `journeys` und nur in Chromium.

### Für meine Anleitung

1. **Rote Suite bis zur nächsten Zusicherung verfolgen:** Korrigiert der Auftraggeber die Erwartung einer roten Suite, lese ich die Prüf-Funktion bis zur nächsten Zusicherung weiter und lasse genau diese Funktion einzeln gegen einen eigenen Server laufen. Hier folgte auf die Adresse gleich der Fokus, und die korrigierte Erwartung allein machte die Suite nicht grün.
2. **Fokus-Hilfen, die „ein Bild später“ schauen:** immer die Wege aus einem schließenden Dialog (Pass, Suche, Hilfe) gegen die Basis messen. Radix hält den Fokus beim ersten Bild noch im Dialog.
## Was daraus wurde (Claude, 02.12.2026)

| Fund | Entscheidung | Wo |
|---|---|---|
| F1 Fokus auf `<body>`, wenn ein Spiel aus einem Dialog aufgeht | behoben wie vorgeschlagen, dazu `alertdialog`; Kommentar richtiggestellt | `app/hash-route.ts`, `fokusImFrischenSpiel`; Test `spielAusDialog` in `spiel-auswahl` (Satz `ci`, alle Engines, 390 px mit Tippen und 1280 px mit Tastatur: Suche, Pass „Mission beginnen“, Pass „Fortsetzen“), vorher rot an der Suche, Fehlerliste |
| U1 bis U3 Fehlerliste | berichtigt: 120 Bilder, rund 2 Sekunden; Spielnamen aus der App; Haken-Probe wieder Punkt 10 | `docs/fehler-nicht-wiederholen.md` |
| U4 Prüfstände | Im PR-Text steht je Lauf der Stand, auf dem er lief, und ob er rot war. Belegt wird der endgültige Kopf mit `pnpm run check` und den großen Suiten darauf. | PR-Text |
| Pass laden ohne Suite | Schritt ergänzt: Pass-Datei laden bei offenem Spiel, Zurück führt vor den Spielplatz | `passNeuBeiOffenemSpiel` in `spiel-auswahl` |
| Kommentar `hash-route.ts:104` | richtiggestellt (Ersatz-Fokus auch nach dem Neuladen, wenn der Eintrag `wunderRoute` hat) | `app/hash-route.ts` |
| Vor → Zurück, Knopf fehlt; Ruck beim Neuladen | BACKLOG, erst gegen `test-live` messen | Ideen-Sammlung |
| Offline-Schritt prüft nur den Raum | prüft jetzt auch den Spieltitel „Wer frisst was?“ | `offline-cold.mjs` |
| Frage zwei Tabs | Schritt ergänzt: Spiel im zweiten Tab offen, im ersten „Pass neu beginnen“ → der zweite Tab schließt das Spiel, Adresse `#games` | `passNeuBeiOffenemSpiel` |
| Frage große Läufe | `playground core challenge home home-visits components journeys offline-cold-full` liefen ab 12:31 UTC auf einem Build des Arbeitsstands (`dist-f1`), also vor dem Commit `5a93f94` (12:32:51 UTC) mit gleichem Inhalt; `pnpm run check` läuft auf dem endgültigen Kopf, und `diff -rq` belegt, dass dessen Build byte-gleich mit `dist-f1` ist (Nachprüfung 2, P2) | PR-Text |
| Ideen 1 und 2 | BACKLOG (alle Wege ins Spiel; Pass-Navigation als kurze Suite); die Spiel-Wege daraus deckt jetzt `spielAusDialog` | Ideen-Sammlung |
| Für meine Anleitung 1 und 2 | übernommen | `.claude/agents/schluss-pruefer.md`, Punkte 4 und 5 |
