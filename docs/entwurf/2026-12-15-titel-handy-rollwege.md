# Rollwege und Ankunft auf einer Karte: Vorarbeit zum Design-PR „Titel am Handy höher“

Vorarbeit des `code-pruefer` (opus / high) auf dem Stand `235a8ced`, 15.12.2026, nur lesend (kein Build, kein Browser, kein Unit-Lauf). Bericht wörtlich; „Was daraus wurde“ am Ende. Die Hilfe `app/kern/sichtbar.ts` gibt es noch nicht (geplant).

## Ergebnis
Die Ausgangslage stimmt im Kern. Für den Entwurf ist sie aber breiter: Auf eine Karte führen drei verschiedene Ankunftswege mit unterschiedlichem Ergebnis, und „Zurück“ ohne gemerkten Knopf verliert die Lesestelle. Beides sollte in denselben kleinen PR oder mit Grund ins BACKLOG.

Stand der Prüfung: Kopf `235a8ced` (claude/clever-ritchie-shz6pi) am Anfang und am Ende, `git status` leer, 14:27 Uhr. Ich habe nur gelesen und `--liste` laufen lassen. Kein Build, kein Browser, kein Unit-Lauf. Alle Lagen für 390 × 664 sind aus dem Code abgeleitet („Annahme, nicht gemessen“). Messwerte gibt es nur aus dem Spieltest Z2.

Nachgeprüft:
- `hash-route.ts:69` rollt mit `center`, wenn `r.bottom > innerHeight-8`. Die Leiste wird nicht abgezogen.
- `earth-explorer.tsx:116` hat dieselbe Lücke.
- `spiel-fokus.ts:20/40/55` zieht `scrollPaddingBottom` ab.
- `wissenskarte.tsx:85-87` zieht die Leiste ab. Das kam mit PR #159; `hash-route.ts`, `earth-explorer.tsx` und `spiel-fokus.ts` sind im PR unverändert.
- Die Leiste ist nur unter 768 px fest (`kern.css:451`), `scroll-padding-bottom` ebenso (`kern.css:480`). Der Kopf ist nirgends fest oder klebend. Darum gibt es im Querformat 844 × 390 und am Rechner keinen Abzug.

## Befunde

**Wichtig**

- **W1 „Zurück“ ohne gemerkten Knopf verliert die Lesestelle** (`hash-route.ts:50` und `67-69`).
  - Was passiert: `restoreRouteView` stellt zuerst `wunderScroll` her. Gibt es keinen gemerkten Knopf, prüft es den Kartentitel; steht der nicht im Bild, rollt es ihn in die Mitte.
  - Fall: Karte, „Mehr erfahren“ öffnen, einen Wissenslink tippen, dann „Zurück“. Die Seite springt zum Kopf statt zu „Mehr erfahren“. Grund: Die Wissenslinks (`mehr-erfahren.tsx:109`) haben kein `data-route-focus` und nehmen den Fokus nicht selbst.
  - Derselbe Fall: Wechsel aus Pass oder „Für Eltern“ (`navigateFromGuide`, `earth-explorer.tsx:117`). Dort steht der Fokus beim Sichern noch im Dialog, darum ist `wunderFocus` leer.
  - Vorschlag: Die Wissenslinks bekommen einen Merker und nehmen vorher den Fokus wie in `dazu-passt.tsx:6-7`. In `restoreRouteView` gilt: Ist `wunderScroll` gesetzt und fehlt der Knopf, wird nicht zum Titel gerollt. Dazu ein Testschritt „Zurück nach einem Wissenslink“.
- **W2 Ankunft auf der Karte ist uneinheitlich** (Annahme aus dem Code). Bis zu drei Herstellwege sind geplant: `earth-explorer.tsx:98` (useHashRoute), `earth-explorer.tsx:172` (immer mit Fokus) und `world-view.tsx:24` (eigenes useHashRoute). `WorldView` und `WorldReader` laden nach (`earth-explorer.tsx:60`, `world-view.tsx:14`). Fehlt der Titel im Bild-Takt, geht der Fokus auf `#learning-main`.
  - Direkter Link: Die Seite bleibt oben, das Foto ist ganz zu sehen, der Titel hat keinen Fokus.
  - Aus der App (Suche, Startseite, „Dazu passt“): Die Seite rollt den Titel in die Mitte, das Foto ist weg.
  - Erste Karte aus der Weltliste in einer Sitzung: Die Seite bleibt oben.
  - Folge für die Tests: Die Suite `wissenskarte` öffnet jede Karte mit `goto` (`wissenskarte.mjs:152`), sieht also nur den direkten Weg. Der Rollweg aus Befund 1 des Spieltests ist dort nicht abgedeckt.
- **W3 Unit-Test bricht mit einer neuen Hilfe.** `tests/route-view-restore.test.mjs:7-21` und `40-48` ersetzen `window`, `document` und `innerHeight`, aber kein `getComputedStyle` und kein `document.documentElement`. Jede Hilfe, die die Leiste liest, wirft dort. Die Ersatzobjekte müssen mitwachsen.

**Klein**

- K1 `hash-route.ts:44` setzt `data-focus-at-heading`, aber nichts in `app/` oder `tests/` liest es. Entweder streichen oder mit der neuen Hilfe rechnen.
- K2 Eingebettete Karte: Beim Ankommen auf `#world/route/<id>` nimmt `hash-route.ts:68` zuerst `world-topic-title`, also den h2 der Station. Kopf und Foto der Route rollen weg.
- K3 Diese Stellen setzen den Fokus mit `focus()` ohne `preventScroll`: `world-reader.tsx:16` (zweimal), `rate-mal.tsx:69` und `136`, `stufen-wahl.tsx:28` und `37`, `wissenskarte.tsx:267`. Laut `spiel-fokus.ts:29-35` beachtet Firefox beim Fokus-Rollen die Leiste nicht. Das Ziel kann dort also dahinter liegen (nicht gemessen).

## 1. Wege auf eine Karte (390 × 664)

| Weg | Wer rollt oder setzt den Fokus | Wohin | Zu sehen (Annahme) |
|---|---|---|---|
| Direkter Link, Lesezeichen, erstes Laden | `earth-explorer.tsx:98` (ohne Fokus), `:172` mit Fokus → `hash-route.ts:70/72` (`focusLearningMain`); dann `world-view.tsx:24` (ohne Fokus, `scrollTo(0)`) | oben, Fokus auf `#learning-main` | Foto ganz, Titel je nach Karte unter dem ersten Bildschirm |
| Startseite (`discovery-central.tsx:19`, 46), Suche (`earth-explorer.tsx:291`, 399), Wissensbuch (`book-study.tsx:27`, `people-book-connections.tsx:7`), „Noch einmal nachdenken“ (`:293`), Reise-Kapitel (`learning-journeys.tsx:63`), Labor-Leitfaden (`research-guide.tsx:38`), Globus (`:299`), Pass (`:117` → `:291`) | `navigateHash` (`hash-route.ts:38`, `wunderRoute`, ohne `wunderScroll`) → `restoreRouteView`: `:50` `scrollTo(0)`, `:69` Titel mit Fokus, Mitte, wenn `bottom > innerHeight-8` | Mitte | Spieltest: 355 bis 493 px gerollt, Foto (154 bis 414 px) weg |
| Erste Karte aus der Weltliste in der Sitzung | `WorldReader` lädt noch; die Takte finden keinen Titel → `:70`; danach rollt niemand | oben, Fokus auf main | Foto ganz |
| „Dazu passt“, „Weiter zu …“ (`wissenskarte.tsx:169`), Verbindung in „Mehr erfahren“ (`mehr-erfahren.tsx:60`) | wie App-Navigation; drei Takte geplant, der erste mit Fokus bricht die übrigen über ein echtes `focusin` ab (`hash-route.ts:82`) | Mitte | Foto weg |
| Normaler Link `<a href="#world/topic/…">` (`world-gateways.tsx:20`) | Eintrag ohne `history.state`, nicht erstes Laden → Fokus an (`hash-route.ts:139`) → `:69` | Mitte | Foto weg |
| Zurück mit Merker (Kachel, Leiste, `rate-mal`, Labor- oder Spielkachel) | `:50` `wunderScroll`, `:53-62` Knopf mit Fokus; Mitte nur, wenn er nicht im Bild ist (gegen `innerHeight`, Rand 0 bei `world-topic-*`, sonst 8) | gemerkte Lage | Lesestelle; Lücke: Knopf zwischen Oberkante der Leiste und `innerHeight-8` |
| Zurück ohne Merker (W1) | `:50`, dann `:69` Titel in die Mitte | Mitte | Lesestelle verloren |
| Vorwärts auf eine Karte, die mit Zurück verlassen wurde | Zurück speichert nichts (`rueckweg.tsx`, Browser-Knopf) → wie App-Navigation | Mitte | Foto weg |
| Neuladen, Eintrag aus der App | `:98` findet keinen Titel → main; `world-view.tsx:24` erstes Laden mit `wunderRoute` → `:69` | Mitte | Spieltest: „springt zur Ankunftsstelle“; die Lesestelle wird nicht gesichert (kein `pagehide` in `hash-route.ts`) |
| Neuladen eines direkten Links | wie direkter Link | oben | Foto ganz |
| Stufenwechsel | keine neue Adresse; `stufen-wahl.tsx:28` `focus()` auf „Ändern“ | Browser-Standard | unverändert |
| Heikle Karte nach Zustimmung | `wissenskarte.tsx:78-88` (Leiste abgezogen, Mitte) | Mitte | Foto weg |
| Eingebettete Karte (`world/route/<id>`) | `:68-69` (h2 der Station); Stationswechsel `world-reader.tsx:16` `focus()` | Mitte bzw. Browser | Routenkopf und Foto weg |
| Rückkehr aus Spiel oder Labor | Zurück auf den Karteneintrag: wie „Zurück mit Merker“ (`world-dazu-passt-spiel-`, `-link-`); `scheduleRouteRestoreNachLaden` (`earth-explorer.tsx:166`) gilt nur für Spiel-Adressen | gemerkte Lage | Lesestelle |
| Gleiche Karte aus dem Pass | `earth-explorer.tsx:117` → `scheduleRouteRestore`, ohne `wunderScroll` | Mitte | Foto weg |
| `#news/...` | `hash-route.ts:139` → `replaceHash('home')` | Startseite | keine Karte |
| Unbekannte Karten-ID | `world-view.tsx:24/41`, keine Karte | – | – |
| Offline | dieselben Wege; Teile kommen schneller aus dem Vorrat, das Rennen bei direktem Link und Weltliste kann anders ausgehen | – | nicht gemessen |
| Dialog schließen (Hilfe, Eltern, Pass) | `earth-explorer.tsx:116` gegen `innerHeight-8` | Mitte bei Bedarf | Öffner kann hinter der Leiste liegen; Suche: `:399` Fokus ohne Prüfung |

## 2. Stellen im App-Code, die rollen oder mit Rollen fokussieren

| Stelle | Prüft „sichtbar“ | Leiste abgezogen |
|---|---|---|
| `hash-route.ts:44` | gegen `innerHeight` (nur das tote Attribut aus K1) | nein |
| `hash-route.ts:50` `scrollTo` | – | – |
| `hash-route.ts:61-62` Knopf | ja, `innerHeight` | **nein** |
| `hash-route.ts:65` Reisetitel | ja | **nein** |
| `hash-route.ts:69` Kartentitel | ja | **nein** |
| `hash-route.ts:90` zu hoher Knopf | `height > innerHeight` | **nein** |
| `earth-explorer.tsx:116` `returnGuideFocus` | ja | **nein** |
| `wissenskarte.tsx:85-87` | ja | ja (PR #159) |
| `spiel-fokus.ts:20-23`, `40-42`, `55-56` | ja | ja |
| `game-shell.tsx:12` (`start`), `research-labs.tsx:40` (`start` und `summary.focus()`), `knowledge-book.tsx:66` (`center`), `earth-explorer.tsx:245` (`center`, sanft) | rollen immer | – |
| `focus()` ohne `preventScroll`: `world-reader.tsx:16`, `rate-mal.tsx:69`, `136`, `stufen-wahl.tsx:28`, `37`, `wissenskarte.tsx:267`, `ordne-richtig.tsx:42`, `earth-explorer.tsx:204`, `263`, `learning-journeys.tsx:64`, `learning-games.tsx:66`, `world-games.tsx:65`, `book-note.tsx:7` | Browser entscheidet | Chromium und WebKit ja, Firefox nein (laut `spiel-fokus.ts`) |

Hinweis: `html{scroll-behavior:smooth}` (`globals.css:17`). Jede neue Hilfe rollt darum mit `behavior:'instant'`.

## 3. Tests, die Lage oder Fokus nach dem Öffnen oder Zurück festhalten

Alle Namen mit `--liste` geprüft, Exit 0. Satz ci: `wissenskarte`, `kern-huelle`, `portable-flows`, `spiel-auswahl`, `spiel-fokus`, `offline-cold`, `umbruch-karten`. Satz full: `components`, `journeys`, `engine-journeys`, `core`, `home`, `animals`, `animal-native-zoom`, `playground`, `offline-resilience`.

- `wissenskarte` (ci):
  - `heikleKarteFragtVorher` (`wissenskarte.mjs:226-245`, auch 844 × 390 und 390 × 760): Titel über der Leiste. Muss grün bleiben.
  - `dazuPasstZurueck` (`:310-331`): Kachel im Bild, nur gegen `innerHeight`. Auf die Leiste verschärfen.
  - `dazuPasstZurueckOhneFokus` und `rueckwegNachDazuPasst` (`:334`, `:652`): nur der Fokus.
  - `karte-stufen.mjs:260` („Rate mal!“ schneidet das Fenster).
  - Keiner dieser Schritte misst die Ankunft über die App.
- `kern-huelle` (ci), `zurueckNachLeiste` und `zurueckOhneFokus` (`kern-huelle.mjs:931-1000`): Lesestelle ±2 px nach Zurück. Der gemerkte Knopf liegt dabei in der festen Leiste. Weil sie grün sind, rollt `scrollIntoView` an einem festen Element offenbar nicht (abgeleitet, nicht gemessen). Muss grün bleiben.
- `components` (full, Chromium), `route-focus.mjs:37-48`: Titel hat nach einem Kartenwechsel den Fokus (320 und 1440 × 900); die Lage wird nicht geprüft.
- `journeys` und `engine-journeys` (full):
  - `learning-navigation.mjs:41-64` und `118-126`: Knopf sichtbar gegen `innerHeight` und Lesestelle ±8 px. Darin der Randfall 2 px über der Leiste, der den Rand 0 für `world-topic-*` braucht.
  - `route-revisit.mjs:66`: Titel hat nach dem Stationswechsel den Fokus.
  - `book-context.mjs:9`.
  - `audit-ui.mjs:17` und `109`: Öffner nach dem Schließen gegen `innerHeight`, bei 320 × 950 und 1440.
- Unit: `tests/route-view-restore.test.mjs` (siehe W3; die Fälle in `:29-37` legen die 8-px- und 0-px-Ränder fest).

## 4. Vorschlag für eine gemeinsame Hilfe

- **Ort:** `app/kern/sichtbar.ts`. Weil `hash-route.ts` sie importiert, landet sie im Startpaket und nicht in einer eigenen Datei (Annahme). (geplant)
- **Schnittstelle:**
  - `sichtbarerBereich(): {oben, unten}`. `oben` ist `scrollPaddingTop` von `documentElement` (heute 0; ein künftiger klebender Kopf zählt dann von selbst), `unten` ist `innerHeight - scrollPaddingBottom`. Am Rechner und im Querformat ab 768 px ist der Abzug 0, das Verhalten also wie heute.
  - `stehtImBild(rect, rand = 8)`: Ein Element höher als `unten - oben` gilt als sichtbar, wenn es den Bereich schneidet; sonst muss es ganz mit Rand darin stehen.
  - `fokusInsBild(el, {rand, block = 'nearest'})`: Fokus mit `preventScroll`, Rollen nur bei Bedarf, immer `instant`. Elemente in einem festen Behälter (`closest` mit fester Position, also die Leiste) gelten als sichtbar.
- **Nutzer:** `hash-route.ts:44` (oder streichen), `:61`, `:65`, `:69`, `:90`; `earth-explorer.tsx:116`; `wissenskarte.tsx:85-87`; `spiel-fokus.ts` (nur `sichtbarerBereich().unten`, das eigene `block` bleibt). Danach wahlweise `world-reader.tsx:16`.
- **Ankunft:** `nearest` statt `center` am Titel (`:69`) lässt so viel Foto wie möglich stehen. Rückt der Titel mit (d) nach oben, rollt meist gar nichts mehr. Das entscheidet der Entwurf.
- **Gegenproben je Stelle** (jeweils die Mutation „Leiste nicht abziehen“ in einer Kopie, der gemeinte Test muss rot werden):
  - `:61`, `:65`, `:69`, `:90` im Unit-Test: Ersatz für `scrollPaddingBottom` = 64 und `innerHeight` = 475; `rect {top:400, bottom:460}` muss rollen, mit Abzug 0 nicht.
  - `:69` im Browser, neuer Schritt in `wissenskarte`:
    - Ankunft über die App (Suche oder Kachel, nicht `goto`).
    - Fensterhöhe aus der Messung: Unterkante des Titels bei `scrollY 0` plus etwa 40 px. Dann liegt der Titel sicher hinter der Leiste, und der Test verlangt, dass dieser Fall eintritt.
    - Prüfen: Titel hat den Fokus und steht über der Oberkante der Leiste; die Fotooberkante ist ≥ 0 (Mutation `center` → rot).
  - `:61` im Browser: Kachel per Tastatur (`tasteAuf`) hinter der Leiste auslösen, Zurück, dann muss die Kachel über der Leiste stehen. Dazu `dazuPasstZurueck` auf die Leiste verschärfen.
  - `earth-explorer.tsx:116`: bei 390 × 664 so rollen, dass die Unterkante von „Für Eltern“ 20 px über dem Fensterrand liegt (also hinter der Leiste); mit Tastatur öffnen, mit `dialogSchliessen` schließen, dann über der Leiste.
  - `wissenskarte.tsx:85-87`: deckt `heikleKarteFragtVorher` schon ab.
  - Feste Elemente: `zurueckNachLeiste` muss grün bleiben.

## 5. Risiken

- **Pass:** nicht berührt; es geht nur um `history.state`. Wer die Lesestelle beim Neuladen sichern will (`pagehide`), braucht die Prüfung aus Fehler-Liste Zeile 66 (mit `addInitScript` aufzeichnen, was ankommt).
- **Alte Links und IDs:** unverändert; `#news` führt zur Startseite.
- **Offline:** keine neue Datei zu erwarten. `offline-cold` mitlaufen lassen.
- **Verhaltensänderung bei großem Zoom:** Bei 640 × 475 (200 %) ist die Leiste fest. Mit dem Abzug gelten Knöpfe von 411 bis 475 px Höhe neu als „zu hoch“. Das betrifft `learning-navigation` und die Unit-Fälle in `:33-37`.
- **Rennen:** Drei Herstellwege je Karte (W2, Fehler-Liste Zeile 73). Besser ein Herstellweg je Adresse, mit einer Wege-Tabelle im PR.
- **Fokus, Tastatur, Vorlesen:**
  - Den Fokus auf dem Titel (`tabIndex -1`) behalten. Ein fokussiertes Element nie unsichtbar unter der Leiste lassen.
  - Rückt der Titel nur per CSS über das Foto (`order`, Position), weicht die Lesereihenfolge von der sichtbaren ab. Ab 900 px gibt es das schon (`karte.css:216`).
  - Ob VoiceOver selbst rollt, ist nicht gemessen.
- **Firefox:** Wege mit `focus()` ohne Prüfung (K3).

## Geprüft und in Ordnung
- Gelesen: `hash-route.ts` ganz, alle Aufrufer der Herstellhilfen, `wissenskarte.tsx`, `spiel-fokus.ts`, `kern.css` (Leiste und Kopf), `dazu-passt.tsx` und `mehr-erfahren.tsx` (Merker).
- Tests: die genannten Browser-Schritte und `route-view-restore.test.mjs`.
- Suitennamen: mit `--liste` geprüft, Ausgaben in `/tmp/claude-0/s/245646116875/scratchpad/code-pruefer-titel-handy/`. (Scratchpad)

## Nicht geprüft
- Keine Messung im Browser. Die Lagen für direkten Link, Weltliste, Offline, Vorlesen und Firefox sind „Annahme, nicht gemessen“.
- Kein Unit-Lauf, weil im Hauptordner die Prüfkette läuft.
- (d) selbst (Bildunterschrift oder Titel über dem Foto) nicht entworfen.

## Ideen
1. **Ein Herstellweg je Adresse** statt drei für die Karte (`earth-explorer.tsx:98` und `:172`, `world-view.tsx:24`). Dazu ein Testschritt, der die Ankunft auf allen drei Wegen vergleicht: direkter Link, App, erste Karte aus der Liste. Dann sieht jedes Kind auf jedem Weg dasselbe, und die Rennen aus Fehler-Liste Zeile 73 verschwinden an dieser Stelle.
2. **Sperrklinke wie `browser-tasten`**, die in `app/` jedes `innerHeight` neben `getBoundingClientRect` außerhalb von `sichtbar.ts` meldet. Diese Lücke kam schon dreimal vor (Spielrunden, PR #159, jetzt `hash-route` und Dialoge). (geplant)

## Für meine Anleitung
1. Einen Satz unter Prüfliste 5: Für Ankunftswege, die lazy nachladen, je Weg ausrechnen, ob der Bild-Takt der Herstellung das Ziel schon findet (direkter Link, erster Besuch eines Bereichs, schon geladen). Tests mit `goto` sehen nur den ersten dieser Wege.
2. Einen Satz bei den Unit-Tests: Ersetzen Unit-Tests globale Objekte (`window`, `document`), prüfen, ob eine geplante Hilfe weitere globale Werte braucht (`getComputedStyle`, `documentElement`). Sonst wird der Test rot, ohne dass die Logik falsch ist.

## Was daraus wurde

Die Befunde gehen in den Entwurf des nächsten Design-PR „Titel am Handy höher, Foto rollt nicht weg“ (`BACKLOG.md`, Punkte (d) und (j)); dort entscheidet Claude je Weg nach dieser Wege-Tabelle.

- W1, W2, W3: in den Entwurf des Design-PR (geplant); W1 und W2 stehen schon im BACKLOG bei (j) mit Verweis hierher.
- K1, K2, K3: in den Entwurf des Design-PR (geplant), weil sie dieselben Stellen betreffen.
- Ideen 1, 2: in den Entwurf des Design-PR (geplant); Idee 2 (Sperrklinke gegen `innerHeight` neben `getBoundingClientRect`) nur, wenn die gemeinsame Hilfe kommt.
- Anleitung 1: übernommen in `.claude/agents/code-pruefer.md`: „Kommt eine Ansicht auf mehreren Wegen an“.
- Anleitung 2: übernommen in `.claude/agents/code-pruefer.md`: „Ersetzt ein Unit-Test globale Objekte“.
