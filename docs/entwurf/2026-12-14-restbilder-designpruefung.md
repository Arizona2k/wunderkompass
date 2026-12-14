# Design-Prüfung „Vier neue Fotos“ (PR #156, 14.12.2026)

Bericht des `design-pruefer` (opus / high) zum Stand 3d1bbc8b, wörtlich. Die Bilder lagen nur im Scratchpad des Chats.

## Design-Prüfung PR #156 „Vier neue Fotos“ (Commit 3d1bbc8b, Build `dist-pr`)

Ich habe Chromium in 320, 390, 768, 1280 und 1440 px geprüft, bis 1024 px mit Touch. Dazu kamen Firefox 320 px und WebKit mit dem Profil „iPhone 13“ (390×664), je normal und mit „Größerer Schrift“. Verglichen habe ich mit der Test-Seite (alter Stand, erreichbar). Die eigene Vorschau lief auf Port 4480 und ist beendet. Im Projekt habe ich nichts geändert, `git status` ist leer.
Ablage: `/tmp/claude-0/s/544560271512/scratchpad/restbilder/design/`, im Folgenden **D**. Messwerte stehen in `D/neu/chromium/messung.jsonl`, `D/orte/chromium/messung.jsonl` und `D/gross/messung.jsonl`.

### 1. Gesamteindruck
- **320 px:** Alle vier Fotos sind im Rahmen ganz zu sehen, nichts läuft über. Der Kartentitel rutscht aber unter den ersten Bildschirm.
- **390 px:** Die Kartenköpfe sind stimmig. Auf der Startseite verdrängt die neue Mandela-Frage über sieben Zeilen das Foto weit nach unten.
- **768 px:** Die Hochformate wirken genau wie Curie und Einstein (Bild nimmt rund ein Drittel der Rahmenfläche ein). Einheitlich, nicht verloren.
- **1280 und 1440 px:** Die Köpfe neben dem Text sind gut. Die Querformate (Wal, Flugzeug) füllen den Rahmen zu 67 bis 86 %.

### 2. Befunde

**Vor dem Merge beheben**

1. **Mandela ist neu ein Startmotiv, mit einer Frage für Erwachsene.**
   - Bilder: `D/orte/chromium/start-person-nelson_mandela-320-erster.png`, `-390-erster.png`, `-390-motiv.png`.
   - Ursache: `HOME_MOTIFS` in `app/discovery-selection.ts` nimmt jede Karte mit `homeQuestion` und `image`. Mit dem neuen Foto kommen Mandela und das Flugzeug dazu (vorher 92 Motive, jetzt 94).
   - Mandelas Frage hat 126 Zeichen: „Mandela wurde 1990 freigelassen; 1994 fanden die ersten demokratischen Wahlen statt. Welche Erklärung passt zu dieser Abfolge?“
   - Folge: Bei 320 px stehen 9 Zeilen Überschrift und kein Foto im ersten Bildschirm (Prüfliste 1). Bei 390 px sind es 7 Zeilen.
   - Die Flugzeug-Frage passt („Bei welchem Problem half das Flugzeug?“).
   - Vorschlag: In `HOME_MOTIFS` eine Längengrenze setzen, etwa höchstens 80 Zeichen. Dann fallen 13 von 94 Motive heraus, Mandela darunter. Sonst eine eigene kurze Startfrage.
   - Altbestand gleicher Art: Meitner (114 Zeichen, `D/orte/chromium/start-person-lise_meitner-320-erster.png`, Foto ragt nur knapp ins Bild) und 11 weitere Personenkarten. Die Grenze behebt sie mit.

**Ins BACKLOG (wichtig, Muster schon vorher da, dieser PR verschärft es)**

2. **Auf dem Handy steht der Kartentitel nicht mehr im ersten Bildschirm.**
   - Ich habe am Profil iPhone 13 (Fenster 664 px, Leiste unten etwa 80 px) gemessen, wo der Titel unten endet, alt gegen neu:

     | Karte | alt | neu |
     |---|---|---|
     | Flugzeug | 441 | 741 |
     | Mandela | 611 | 767 |
     | Meitner | 690 | 767 |
     | Blauwal | 633 | 691 |

   - Grund: Bildunterschrift und Nachweiszeile (bei Mandela drei Zeilen) stehen zwischen Foto und Titel. Das Kind sieht Foto und Nachweis, aber keinen Namen und keinen Knopf.
   - Bild: `D/gross/webkit-normal-person-nelson_mandela-erster.png`.
   - Altbestand mit demselben Muster: Jane Goodall 743, Walhai 715.
   - Vorschlag: Unter 600 px die Nachweiszeile wie auf der Startseite als „Foto & Quelle“ zuklappen und die Bildunterschrift stehen lassen. Oder den Titel auf dem Handy über das Foto setzen.

3. **„Dazu passt“ schneidet Porträts oben ab.**
   - Dort gilt `object-fit: cover`, obwohl das Foto `contain` hat (`app/kern/karte/karte.css:261`).
   - Mandela verliert den Haaransatz: `D/orte/chromium/dazu-person-wangari_maathai-390.png` und `-1280.png`. Bei Meitner ist die Mütze angeschnitten: `D/orte/chromium/dazu-person-albert_einstein-1280.png`.
   - Altbestand betrifft alle Hochformat-Porträts.
   - Vorschlag: Für Hochformate in diesen Kacheln `object-position: 50% 15%`.

**Feinschliff (Altbestand)**

4. **Die Bildunterschrift ist kleiner als der Nachweis.**
   - `.photo-caption` hat 15 px (`app/globals.css:120`), die Nachweiszeile 16 px. Das ist auf allen 4 Karten und in 3 Engines gemessen.
   - Damit steht der Satz fürs Kind unter 16 px und optisch unter der Metazeile.
   - Mit „Größerer Schrift“ sind beide 18,4 px, dann passt es.
   - Vorschlag: `.kartenbild-gross .photo-caption { font-size: inherit; }`.

**Nur Hinweis**

5. **Nebelwolke beim Wal:** In jeder Breite und Engine zu sehen.
   - Die Wolke ist im Mittel 70,6 hell gegen 29 bis 32 im Wasser (Graustufen, 960-px-Bild).
   - Bei 320 px ist sie klein, aber erkennbar: `D/neu/chromium/animal-blue-whale-320-kopf.png`, `-390-kopf.png`, `-1280-erster.png`.
   - Im Text ist „vorn“ mehrdeutig: vorn im Bild oder vorn am Wal? Der Alt-Text sagt klarer „Vorn am Kopf“. Das ist eine Frage für die `kinder-redaktion`.
6. **Mandela-Retusche:** Im 960-px-Bild lesen sich die dunklen Stellen links als unscharfer Raum. Am Haarrand rechts ist ein leichter Hof zu sehen. Das stört nicht.
   - Bilder: `D/mandela-links-oben.png`, `D/mandela-rechts-oben.png`, `D/orig-nelson-mandela-1994.png`.
7. **Flugzeug:** Der schwarze Block auf dem cremefarbenen Rahmen wirkt wie ein Museumsfoto. `contain` ist richtig, denn `cover` schnitte bei 320 px die Flügelspitzen ab (Rahmen 292×260, Bild 1,86:1). Bild: `D/neu/chromium/invention-airplane-1280-erster.png`.
8. **Mandela: Erklärzeichnung gegen Foto.** Die Zeichnung verschwindet aus dem Kopf. Dieselbe Stimmzettel-Abbildung bleibt bedienbar unter „Ausprobieren“, alt wie neu gemessen. Es geht nichts verloren, und beides steht sich nicht im Weg. Bild alt: `D/vergleich/alt-person-nelson_mandela-kopf.png`.
9. **Nachweiszeilen:** Kein Überlauf in Chromium, Firefox und WebKit, normal und groß.
   - Wörter brechen nur an Trennstellen oder Bindestrichen: „Haupt-stadt“, „King-kongphoto“, „celebrity-/photos.com“, „US-Regierungs-werk“, „Informa-tion“ (groß).
   - Mandela braucht bei 320 px drei Zeilen. Lesbar, aber lang, und es trägt zu Befund 2 bei.
   - Bilder: `D/neu/chromium/person-nelson_mandela-320-kopf.png`, `person-lise_meitner-320-kopf.png`, `D/gross/chromium-gross-person-lise_meitner.png`.
10. **Weitere Stellen mit den Fotos:**
    - Welt-Kacheln: `D/orte/chromium/kachel-*-390/1280.png`, `kacheln-invention-airplane-1280.png`.
    - Tagesentdeckung: `D/orte/chromium/start-*-tag.png`.
    - Startmotiv Wal und Flugzeug: `D/orte/chromium/start-invention-airplane-1280-erster.png`.
    - Alles ganz sichtbar und ohne Überlauf.
    - Altbestand: Bei `contain` steht „Foto & Quelle“ im Startmotiv bei 1280 px rund 70 px unter dem Foto. In der Welt „Erfindungen“ sind Kacheln mit Foto deutlich höher als die ohne, die Reihen werden ungleich.
11. **„Was ist neu?“:** Der neue Eintrag steht oben, das Layout stimmt, kein Überlauf in allen drei Engines bei 320, 390, 768 und 1280 px. Bilder: `D/neuigkeiten/chromium-320.png`, `D/neuigkeiten/webkit-1280.png`.

### 3. Was gut ist
- Die neuen Porträts passen in Größe, Rahmen und Wirkung zu Curie und Einstein: `D/neu/chromium/person-marie_curie-768-kopf.png` und `person-albert_einstein-1280-kopf.png` gegen `person-lise_meitner-1280-kopf.png`.
- Das Meitner-Foto ist viel besser als das alte Gruppenbild: Sie ist sofort zu erkennen. Vergleich: `D/vergleich/alt-person-lise_meitner-kopf.png`.
- Der Wal von oben zeigt endlich das ganze Tier und die Wolke.
- Das Flugzeug hat jetzt ein echtes Bild statt der Motivkachel.
- Die Bilder sind scharf, und je Breite wird die passende Datei geladen (320/640/960).

### 4. Nicht geprüft
- Echte Geräte und Bildschirmleser.
- Die Tierspiele „food“ und „habitats“, die das Walfoto klein zeigen (die Runden werden zufällig gezogen).
- Die Suche: Sie zeigt laut Code keine Bilder.
- Das 960-px-Bild nur als Datei angesehen, nicht im Browser mit doppelter Pixeldichte.
- 1440 px nur gemessen; die Werte gleichen 1280 px.
- Tastaturfokus und „Bewegung reduzieren“: Der PR ändert dafür nichts.

### Ideen
1. **„Was ist neu?“ mit Sprung zur Karte:** Der Typ `Neuigkeit` (`app/kern/neuigkeiten.ts`) kennt keinen Link. Bei „Vier neue Fotos“ wollen Kinder die Fotos sehen, müssen die Karten aber selbst suchen. Ein optionales Feld `ziele: topicId[]` mit kleinen Bildkacheln würde direkt hinführen.
2. **Längengrenze für Startfragen als Test:** Ein Unit-Test über `HOME_MOTIFS`, etwa höchstens 80 Zeichen. So rutscht die nächste Personenkarte mit Frage auf Erwachsenen-Niveau nicht mehr still auf die Startseite, nur weil sie ein Foto bekommt (Befund 1).

### Für meine Anleitung
1. **Neues Foto heißt neuer Startseiten-Kandidat.** Bekommt eine Karte ohne Foto eines, kommt sie in `HOME_MOTIFS` und damit ins Startmotiv. So stellt man ein Motiv fest ein: `sessionStorage['wunderkompass-discovery-visit']` setzen (mit `heroId` und `lastInputAt: Date.now()`), dazu `history.replaceState({...history.state, wunderHero: id})`, dann `page.reload()`. Die Tagesentdeckung stellt man mit `festeTagesentdeckung(context, 'world:<id>')` ein.
2. **Orte für ein Kartenfoto:** Kartenkopf, Welt-Kachel, Startmotiv, Tagesentdeckung und die „Dazu passt“-Kachel. Verweisende Karten findet man über `related` im Katalog. Wichtig: `#world/people` zeigt nur 12 Kacheln; andere findet man über das Suchfeld `[data-route-focus="world-filter-search"]`.

Skripte zum Nachfahren liegen in `D/skripte/`: `karten.mjs`, `orte.mjs`, `gross.mjs`, `h1.mjs`, `dazu.mjs`, `neu.mjs`, `vergleich.mjs`, `mandela.mjs`.

## Was daraus wurde (Claude, 14.12.2026)

- **Befund 1 (vor dem Merge):** behoben. Startbilder nehmen nur noch Karten, deren Startfrage höchstens 80 Zeichen hat (`STARTFRAGE_HOECHSTENS` in `app/discovery-selection.ts`); 81 von 94 bleiben, heraus fallen Mandela, Meitner und elf weitere Personenkarten mit Fragen für Große. Die Karten bleiben überall erreichbar; ein gespeichertes oder verlinktes Startbild, das herausfällt, ersetzt `discoveryVisit` durch ein anderes (alle Wege: Öffnen, Neuladen, Zurück, gespeicherter Besuch). Test in `tests/discovery.test.mjs`, gegen den alten Stand rot.
- **Befund 5:** behoben. Die `kinder-redaktion` bestätigte die zweite Lesart von „vorn“; Satz 2 der Bildunterschrift heißt jetzt „Die Nebelwolke am Kopf macht er beim Ausatmen.“ ([Prüfbericht](2026-12-14-bildtexte-restbilder-pruefung.md), Runde 3).
- **Befunde 2, 3, 4 und 10 (Altbestand, 2 von diesem PR verschärft):** in `BACKLOG.md`, Punkt 26, für Umbau-Schritt 5 (Karte) und 4 (Start und Welten). Befund 2 gehört zur Frage, wie der Kartenkopf am Handy gebaut ist, und betrifft alle Karten mit Foto; eine Einzelkorrektur hier wäre uneinheitlich.
- **Befunde 6 bis 9 und 11:** nur Hinweise, nichts zu tun.
- Idee 1: übernommen in `BACKLOG.md` (Punkt 26, „Sprung zur Karte“).
- Idee 2: übernommen in `tests/discovery.test.mjs` („Startbilder haben eine kurze Startfrage“).
- „Für meine Anleitung“ 1 und 2: übernommen in `.claude/agents/design-pruefer.md` („Neues Foto heißt neuer Startseiten-Kandidat“, „world-filter-search“).
