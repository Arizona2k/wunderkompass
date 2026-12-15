# Code-Prüfung PR #160 „Kartenkopf am Handy“ (code-pruefer, 15.12.2026)

Helfer: `code-pruefer`, opus / high, im Hintergrund auf dem Stand b1d9f307. Rohtext unverändert bis auf die Überschriften; was daraus wurde, steht am Ende.

Stand der Prüfung: Kopf `b1d9f307` am Anfang (15:57 Uhr) und am Ende (16:06 Uhr), `git status` beide Male leer. Gemessen habe ich auf dem Prüfstand :4308 (b1d9f307) und auf :4301 (alter Stand). Die Unit-Tests liefen in einer `git archive`-Kopie von b1d9f307 mit echt kopiertem `public`. Im Hauptordner habe ich nichts gebaut und nichts verändert. Die Proben liegen in `/tmp/claude-0/s/245646116875/scratchpad/code-pruefer-pr160/`.

### 1. Ergebnis
Der PR braucht vorher eine Änderung. Pass, IDs, Hash-Links und Offline sind in Ordnung. Ab 900 px schneidet die Ankunft auf einer Lernroute aber das Kartenbild oben ab, und zwar in allen drei Engines.

### 2. Befunde

**Vor dem Merge beheben**

**V1: Ab 900 px schneidet die Ankunft auf `#world/route/<id>` das Bild oben um 146 bis 214 px ab**
- Stelle: `app/hash-route.ts:67` mit `karte.css:224-230`.
- Was passiert: Die Titelzeile wird mit `block:'start'` nach oben gerollt. Ab 900 px steht das Bild aber nicht darunter, sondern rechts daneben, senkrecht mittig über alle vier Rasterzeilen. Die Titelzeile liegt also tiefer als der Anfang des Kopfs. Rollt die Seite sie an den oberen Rand, wandert der obere Teil des Bilds aus dem Fenster.
- Fall: Mondphasen-Karte → „Mehr erfahren“ → Route „moon-to-sea“ per Tastatur. Gemessen in Chromium, Firefox und WebKit mit gleichen Werten (Bild oben/unten in px):

| Fenster | neu (:4308) | alt (:4301) |
|---|---|---|
| 1024×700 | −193 / 461 | 70 / 724 |
| 1180×820 | −214 | 109 |
| 1280×720 | −213 | 60 |
| 1366×768 | −213 | 84 |
| 900×600 | −146 | 42 |

  - Bei 1440×900 rollt nichts, die Lage ist in Ordnung.
  - Laut Tabelle „Alle Wege“, Zeile „Eingebettete Karte“, soll das Foto „darunter im Bild“ bleiben. Ab 900 px stimmt das nicht.
- Vorschlag:
  - `rollen: heading.closest('.wissenskarte-kopf') ?? heading` statt der Titelzeile. Unter 900 px ist der obere Rand von Kopf und Titelzeile gleich (gemessen 154 = 154), dort ändert sich also nichts. Ab 900 px kommt so der ganze Kopf ins Bild.
  - `ankunftRoute` zusätzlich bei 1024×700 laufen lassen und dort „Bild oben ≥ 0“ verlangen. Heute läuft der Schritt nur bei 390×664 und sieht den Fall nie.

**Wichtig (nicht blockierend; klären, Neuigkeit und Test versprechen es)**

**W1: Nach „Zurück“ liegt die Lesestelle 163 px tiefer (bei 1440 px 105 px), der Test misst nur `scrollY`**
- Stelle: `app/earth-explorer.tsx:340` (alter Stand, gleich auf :4301) und `tests/browser/wissenskarte.mjs`, Schritt `zurueckNachWissenslink`.
- Was passiert: Nach dem Rückweg erscheint über der Karte die Karte „Weiter entdecken“ (`.continue-card`, 139 px plus Abstand), weil die letzte Aktivität jetzt die andere Seite ist. `restoreRouteView` stellt den alten `scrollY` her, der Inhalt darüber ist aber gewachsen.
- Gemessen:
  - „Klima erkunden“ steht vorher bei 274 px, nach Zurück bei 437 px. `scrollY` bleibt 3559, in allen drei Engines.
  - „Dazu passt“: die Kachel geht von 250 auf 413 px.
- Folgen:
  - `zurueckNachWissenslink` prüft „Lesestelle ±8 px“ über `scrollY`. Der Schritt bleibt grün, obwohl der Inhalt um 163 px springt.
  - Die Neuigkeit verspricht: „Gehst du zurück, bist du wieder dort, wo du gelesen hast.“
  - Lag der Knopf vorher tiefer als etwa 437 px, rutscht er hinter die Leiste und wird in die Mitte gerollt.
- Vorschlag (zu entscheiden):
  - (a) Beim Wegnavigieren `wunderFocusTop` (die Oberkante des Öffners) merken und nach `scrollTo` um die Abweichung nachrollen.
  - (b) Oder die Karte „Weiter entdecken“ auf Wissenskarten, die man mit Zurück erreicht, nicht einblenden.
  - In beiden Fällen misst der Test die Lage des Links (`lageVon(link)` vorher und nachher, ±8). Gegen den heutigen Stand wäre er damit rot.

**Klein**

- **K1: `dazuPasstZurueck` erreicht seinen verschärften Fall nicht** (`wissenskarte.mjs:342-344`).
  - Gemessen bei 390×844: Nach Zurück steht die Kachel bei 413–694, die Leiste beginnt bei 780. Auf :4301 (alter Code) ist es genauso, die neue Bedingung „über der Leiste“ kann dort also nicht rot werden.
  - Den Weg „Öffner hinter der Leiste → Zurück → über der Leiste“ prüft nur der Unit-Test, nicht der Browser. Der im Entwurf geplante Schritt (Kachel per Tastatur hinter der Leiste auslösen) fehlt.
  - Vorschlag: Kachel so rollen, dass ihre Unterkante zwischen `frei` und `innerHeight − 8` liegt (Lage nach Zurück, also die Verschiebung aus W1 eingerechnet), dann `tasteAuf`, `goBack` und messen. Dazu die Testvoraussetzung festhalten, dass der Fall eingetreten ist.
- **K2: Die Titelzeile klebt nach dem Rollen am oberen Rand** (gemessen: Oberkante 0 in allen Engines).
  - Der Entwurf sagt „oben (`start`, mit Abstand)“, es gibt aber kein `scroll-margin-top`.
  - Vorschlag: `scroll-margin-top: 16px` an `.wissenskarte-titelzeile`, bzw. nach V1 an `.wissenskarte-kopf`. Das passt noch in die Grenze 0–16 von `ankunftRoute`.
- **K3: Die Ortsknöpfe in „Mehr erfahren“ haben keinen Merker** (`app/topic-map.tsx`, `onClick={()=>onPlace(i)}`).
  - Zurück vom Globus: Die Lesestelle bleibt jetzt dank W1-Zweig, der Fokus geht aber auf `#learning-main` statt auf den Knopf.
  - Alle anderen Links in „Mehr erfahren“ haben `data-route-focus`.
  - Aus dem Code gelesen, nicht gemessen.
- **K4: Die Neuigkeit stimmt am Rechner nicht ganz.** „Der Name steht jetzt ganz oben“ gilt nur unter 900 px. Bei 1440×900 steht der Titel bei 423 px links neben dem Bild, das bei 173 px beginnt.
- **K5: Gleiche Karte aus dem Pass** (`earth-explorer.tsx:118`, Annahme, nicht gemessen).
  - Ist die offene Karte schon einmal mit Zurück erreicht worden, trägt ihr Eintrag ein altes `wunderScroll`. Wählt das Kind dieselbe Karte im Pass, rollt die Seite an diese alte Stelle und nicht mehr zum Titel (W1-Zweig).
  - Ist der Eintrag noch frisch, kommt die Seite wie bei einer normalen Ankunft oben an.
  - Seltener Fall. Wenn gewollt, `scheduleRouteRestore` dort ohne `wunderScroll` aufrufen.

### 3. Geprüft und in Ordnung

**Code**
- Gelesen: `sichtbar.ts` ganz, `hash-route.ts` ganz, `returnGuideFocus`, `spiel-fokus.ts`, die Zustimmung in `wissenskarte.tsx`, `kartenbild.tsx`, `mehr-erfahren.tsx`, `karte.css`, Fuß in `kern.css`.
- Kaskade: `.kartenbild-gross .kartenbild-motiv` schlägt die 200 px bei 560 px durch die höhere Spezifität. Ab 900 px gilt 260 px, weil die Regel später steht.
- `Kartenbild groesse="gross"` gibt es nur im Kartenkopf. Niemand liest `.kartenbild-motiv-titel` oder `data-focus-at-heading`.
- Merker der Wissenslinks: Präfix eindeutig (kein Treffer bei `world-topic-` und nicht in der Spiel-Regex in `earth-explorer.tsx:167`).

**Messungen in Chromium, Firefox und WebKit**
- `scrollPaddingBottom` ist unter 768 px `64px`, darüber `auto` (wird zu 0).
- `scrollIntoView` mit `block:'start'` liefert in allen drei Engines dieselbe Lage (Titelzeile bei 0), ebenso `focus({preventScroll})`.

**Wege aus der Tabelle „Alle Wege“** (gemessen in drei Engines, wo nicht anders vermerkt)

| Weg | Ergebnis |
|---|---|
| Direkter Link | oben, Titel 190–259 px bei 390×664, Fokus auf `learning-main` |
| Neuladen nach Ankunft aus der App | `y` = 0, Titel mit Fokus |
| Aus der App („Dazu passt“) | nichts rollt, Titel mit Fokus, Panda-Foto 241–607 px |
| Erste und zweite Karte aus der Weltliste | `y` = 0, Titel mit Fokus |
| Zurück mit Merker (Wissenslink) | Fokus auf dem Link; aber W1 (Sprung um 163 px) |
| Eingebettete Route bei 390, 320 und 844 px | in Ordnung |
| Eingebettete Route ab 900 px | V1 |
| Stufenwechsel, `#news/...` | unverändert, aus dem Code gelesen |
| Offline | neues Foto über `build/learning-assets.mjs` (geht durch ganz `dist/`) im Paket, keine neue Datei nötig |

**Unit-Tests**
- Ganzer Satz in der Kopie: 823 bestanden, 0 rot, 78,6 s.
- Mutationen am Unit-Test `route-view-restore`: alle sechs machen den gemeinten Test rot.
  - Leiste nicht abziehen: 2 Tests rot.
  - Ohne festen Behälter: 1 Test rot.
  - `center` statt `start`: rot.
  - Ohne Titelzeile: rot.
  - Titel im W1-Zweig immer fokussieren: rot.
  - `hoeherAlsBereich` ohne Leiste: rot.
- `--liste`: Exit 0 für `wissenskarte`, `kontrast` und `umbruch` (ci) und für eure Liste im Satz full.

### 4. Nicht geprüft
- „Zurück ohne Merker“ aus Pass oder „Für Eltern“ im Browser: nur der Unit-Test und der Code.
- Heikle Karte nach Zustimmung im Browser (deckt `heikleKarteFragtVorher` ab, die Suite läuft bei euch).
- Echte Geräte: VoiceOver, iOS im Standalone-Modus.
- Fuß und Motivkachel optisch (Sache des `design-pruefer`).
- Die neuen Rundgang-Ansichten `#layers` und `#day` in `kontrast` und `umbruch`: Das zeigt erst `pnpm run check`.
- Die laufenden Suiten bei euch habe ich nicht angefasst.

### Ideen
1. **Gemerkte Lesestelle am Element statt an `scrollY`.** `navigateHash` speichert die Oberkante des Öffners mit, `restoreRouteView` rollt nach. Das behebt W1 und jeden künftigen Inhalt, der über der Karte erscheint (Hinweise, Meldungen, nachgeladene Teile). Ein Testschritt misst dann die Lage des Elements, nicht `scrollY`.
2. **`ankunftRoute` und `ankunftFotokarte` über eine Liste von Fenstern laufen lassen** (390×664, 1024×700, 844×390). Der Kopf hat ab 900 px ein anderes Raster, und V1 zeigt, dass eine Regel für „oben“ dort anders wirkt.

### Für meine Anleitung
1. Unter Prüfliste 5 einen Satz: Rollt ein PR ein Element mit `block:'start'` oder `'center'` an seinen Platz, und hängt die Lage der Nachbarn von einem Raster mit Flächen ab (Bild neben dem Titel), dann jede Rasterstufe messen (hier unter und ab 900 px). Ein Testschritt nur am Handy sieht das nicht (PR #160, V1).
2. Unter Prüfliste 4 einen Satz: „Lesestelle ±N px“ misst die Lage eines Elements im Fenster vorher und nachher, nicht `scrollY`. Wächst über der Stelle Inhalt nach (hier „Weiter entdecken“), bleibt `scrollY` gleich, während der Text springt (PR #160, W1).

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| V1 Ankunft ab 900 px schneidet das Bild ab | Behoben: `kartenTitelZeigen` in `app/hash-route.ts` rollt den ganzen Kartenkopf nach oben (auf einer Route die Zeile „Station 1 von 7“), unter 900 px ändert sich nichts. `ankunftRoute` läuft zusätzlich bei 1024 × 700 und verlangt den Kopf ganz im Bild. |
| W1 Lesestelle nach „Zurück“ 163 px tiefer | Behoben: `navigateHash` merkt die Lage des Öffners im Fenster, `restoreRouteView` gleicht die Abweichung aus. `zurueckNachWissenslink` misst jetzt die Lage des Links (±8 px), nicht `scrollY`. |
| K1 `dazuPasstZurueck` erreicht seinen Fall nicht | Behoben: Der Schritt legt die Kachel zum Teil hinter die Leiste, prüft das als Testvoraussetzung und tippt auf ihren sichtbaren Teil. Gegenprobe mit einem Build, dessen Hilfe die Leiste übersieht: rot (Kachel 552 bis 832 px, Leiste ab 780 px); `tap()` hatte die Kachel vorher selbst über die Leiste gerollt. Lehre in `tests/browser/harness.mjs`, Regel 3. |
| K2 Titelzeile klebt am oberen Rand | Behoben: `scroll-margin-top: 16px` am Kartenkopf (`app/kern/karte/karte.css`). |
| K3 Ortsknöpfe in „Mehr erfahren“ ohne Merker | BACKLOG (Phase 1, Punkt 26, Prüfungen von PR #160). |
| K4 Neuigkeit stimmt am Rechner nicht | Behoben: „Am Handy steht auf jeder Wissenskarte der Name jetzt ganz oben …“ (`app/kern/neuigkeiten.ts`). |
| K5 Gleiche Karte aus dem Pass mit altem Merker | BACKLOG (ebenda); seltener Fall, nicht gemessen. |
| Idee 1 Lesestelle am Element | übernommen in `app/hash-route.ts`: „wunderLage“ (zugleich W1). |
| Idee 2 Ankunftsschritte über mehrere Fenster | übernommen in `tests/browser/wissenskarte.mjs`: „RECHNER_KURZ“, „QUER_GROSS“. |
| Anleitung 1 Rasterstufen messen | übernommen in `.claude/agents/code-pruefer.md`: „jede Rasterstufe“ |
| Anleitung 2 Lesestelle als Lage eines Elements | übernommen in `.claude/agents/code-pruefer.md`: „Lesestelle (±N px)“ |
