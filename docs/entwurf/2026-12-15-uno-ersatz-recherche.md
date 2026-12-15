# UNO-Ersatz: Bildsuche für `history-un` („Länder gründen die Vereinten Nationen“)

Stand: 15.12.2026. Helfer: `bild-recherche` (sonnet / medium). Anlass: Das Foto der Flaggenreihe kam aus PR #159 (Iran und Israel groß in der Mitte). Die Pfade im Scratchpad gehen mit dem Chat verloren.

**Kurz:** Ich empfehle die Briefmarke von 1945, `fit: "contain"`, mit Zuschnitt auf das Markenbild. Sie ist neutral und wird nie angeschnitten. Als echtes Foto ist der leere Saal der Generalversammlung die zweite Wahl. Ein freies Foto der Gründungskonferenz oder der Charta-Unterzeichnung in brauchbarer Größe habe ich nicht gefunden.

Die Commons-API sperrte am Anfang mit 429, auch die Suche (`cirrussearch-too-busy-error`). Ich habe dann Kategorieseiten, HTML-Suche und `action=raw` benutzt, was durchging. Später lief die API wieder, und `foto-einbau.mjs --nur-pruefen` ging für beide Vorschläge durch. Das Löschprotokoll habe ich nur für den Saal gelesen, nicht für die Briefmarke.

### Kandidat 1 (empfohlen): Briefmarke „Toward United Nations, April 25, 1945“
- **Datei:** https://commons.wikimedia.org/wiki/File:United_Nations_Conference_5c_1945_issue_U.S._stamp.jpg, **1322×854**.
- **Urheber und Lizenz:**
  - Bureau of Engraving and Printing, Baustein `PD-USGov` (gemeinfrei). Quelle ist die U.S. Postal Service / National Postal Museum.
  - Keine Namensnennung nötig, wir nennen sie trotzdem.
  - `license_url`: https://commons.wikimedia.org/wiki/Template:PD-USGov
- **Bild:**
  - Blaue 5-Cent-Marke mit dem Text „Toward United Nations, April 25, 1945“, dem Namen Franklin D. Roosevelt und einem Olivenzweig. Keine Personen, keine Flagge, kein UNO-Emblem.
  - Die Schrift ist Englisch. Der Olivenzweig als Friedenszeichen trägt das Bild auch ohne Lesen.
- **Thema:** 25.04.1945 ist der Beginn der Konferenz in San Francisco. Das passt zu „gegründet in San Francisco“. Es ist nicht der 24. Oktober 1945. Die Bildunterschrift darf also nicht „Gründungsurkunde“ oder „in Kraft“ behaupten.
- **Mittelpunkt:**
  - Der Text füllt das ganze Bild. Mit `contain` bleibt die Marke in Kopf und Kachel ganz sichtbar (Vorschau mit `foto-einbau.mjs` geprüft, Handy 292×260, Tablet, Rechner).
  - Ein `focus` ist mit `contain` nicht nötig.
  - Zuschnitt auf das Markenbild, damit der schwarze Hintergrund und die Zacken wegfallen. In der Vorschau bleibt am Rand nur etwas Cremepapier.
- **Alt-Text:** Eine blaue Briefmarke von 1945 mit dem Satz „Toward United Nations“, dem Datum 25. April 1945 und einem Olivenzweig als Zeichen für Frieden.
- **Risiken:**
  - Englischer Text, den 5- bis 10-Jährige nicht lesen.
  - Auf der Karte zum 11. September wirkt sie als Kachel harmlos. Dort würde sie zu klein und ganz sichtbar erscheinen, ohne Personen oder Flaggen.
  - Eine Briefmarke ist kein Foto der Gründung. Das Label „Historischer Druck“ sagt das ehrlich.

### Kandidat 2: Saal der Generalversammlung (echtes Foto)
- **Datei:** https://commons.wikimedia.org/wiki/File:UN_General_Assembly_hall.jpg, **1920 px breit** (laut Skript und Dateiseite, Höhe 1191 aus der Dateiseite).
- **Urheber und Lizenz:**
  - Patrick Gruban (Flickr 2006), auf Commons zugeschnitten und verkleinert von User:Pine.
  - CC BY-SA 2.0, https://creativecommons.org/licenses/by-sa/2.0/
  - Namensnennung und Weitergabe unter gleichen Bedingungen sind nötig.
- **Versionsgeschichte:** Pine lud am 05.05.2012 eine neue Version „Cropped and downsampled“ hoch. Der Vorschlag trägt `commons_bearbeitung`.
- **Bild:**
  - Leerer Saal mit Pulten für die Länder, vorn die goldene Wand.
  - Keine Menschen. Keine Nationalflaggen.
  - Am unteren Rand stehen vier Namensschilder (Peru, New Zealand, Nicaragua, Philippines), sehr klein.
  - Passt zu „Staaten beraten dort gemeinsam“ und „Haus in New York“. Er zeigt aber nicht die Gründung 1945.
- **UNO-Emblem:** Das Emblem steht mittig auf der goldenen Wand, etwa 7 % der Bildbreite. Im Kartenkopf ist es Nebensache. In der Kachel (120 px hoch bei 320 bis 430 px Breite, 150 px ab 561 px) rückt es in die Mitte. Es gilt dort als Hauptmotiv, und der Saal wird zum bloßen Hintergrund. Das Emblem ist als Zeichen geschützt, hier nur als Teil des Raums fotografiert. Das ist ein Restrisiko, das ihr bewerten solltet.
- **Panoramafreiheit:** US-Innenraum eines Gebäudes, Raumgestaltung kein Problem. Ob das große Emblem an der Wand ein eigenes Kunstwerk ist, habe ich nicht geklärt.
- **Zuschnitt und Mittelpunkt:**
  - Kein Zuschnitt nötig. Bei 16:9 und im Kartenkopf (Vorschau) bleibt alles Wichtige im Bild.
  - Die Kachel zeigt je nach Breite nur 43 bis 60 % der Höhe. Bei `focus 50% 55%` (auf 320, 430, 560 und 700 px Breite gerechnet) sind Emblem, goldene Wand und Pult drin, die Sitzreihen fast nicht.
- **Alt-Text:** Der große Saal der Vereinten Nationen in New York, leer: Reihen von Pulten für die Länder, vorn eine goldene Wand mit dem Zeichen der UNO.
- **Risiken:** Das Emblem wird in der Kachel zum Mittelpunkt, und das Foto stammt von 2006.

### Kandidat 3: Plakat „Charter of the United Nations 1945“ (NARA)
- **Datei:** https://commons.wikimedia.org/wiki/File:%22Charter_of_the_United_Nations%22_-_NARA_-_514049.jpg, **2072×3000**, Hochformat.
- **Lizenz:**
  - Auf Commons als `PD-USGov-Treasury` und `NARA-cooperation` markiert (Office of War Information, Record Group 44).
  - Auf dem Plakat steht „Issued by United Nations“. Dass das Plakat gemeinfrei ist, stützt sich nur auf die NARA-Zuordnung. Ich habe das nicht weiter belegt.
  - Skript-Prüfung (`--nur-pruefen`) nicht gelaufen. Die Lizenz stammt aus dem Rohtext.
- **Bild:**
  - Reproduktion der ersten Charta-Seite mit Unterschriften (China, UdSSR, USA, Großbritannien, Frankreich), darüber das UNO-Emblem, unten der Satz „signed in San Francisco on June 26th, 1945“.
  - Das passt am besten zu „Gründungsurkunde“. Es enthält handgeschriebene Namen echter Personen und chinesische Schrift.
  - Das UNO-Emblem steht deutlich in der Mitte oben.
- **Zuschnitt:** Ein 16:9-Ausschnitt oder ein fast quadratischer Ausschnitt aus der Mitte wäre nötig. Das habe ich nicht berechnet.
- **Empfehlung:** Nur als Zweitwahl. Es braucht eine Klärung der UN-Urheberschaft, bevor ihr es einbaut.

### Kandidat 4 (nicht empfohlen): UNO-Sekretariatsgebäude von außen
- **Datei:** https://commons.wikimedia.org/wiki/File:United_Nations_Secretariat_Building.jpg, 3344×5016, **Hochformat**.
- **Urheber und Lizenz:** Choinowski, CC BY-SA 4.0. Keine Flagge im Bild.
- **Mittelpunkt:** Wegen des Hochformats ist ein 16:9-Ausschnitt nur Glasfassade. Eine ganze Ansicht ist in der Kachel winzig.
- Die anderen Gebäudefotos, die ich gesehen habe (`The_United_Nations_Secretariat_Building.jpg`, Steve Cadman, CC BY-SA 2.0), zeigen Länderflaggen groß im Vordergrund. Die sind aus demselben Grund wie in PR #159 nicht geeignet.

### Verworfen
- `File:UnitedNationsconference.jpg` (Truman bei der Konferenz, PD-USGov): nur 300×216, nicht nutzbar.
- `File:UN San Francisco Delegates 1945.jpg` (UN-Foto, PD): Abendessen von Delegierten, viele erkennbare Personen, wenig Aussage.
- `File:Frank Forde signing the UN Charter.jpg` (Australian Government, PD): zeigt nur eine einzelne Person und ein einzelnes Land (Australien). Das ist dasselbe Neutralitätsproblem wie die Flaggen, und ich habe seine Größe nicht geprüft.
- `File:The San Francisco Conference United Nations.jpg`: Delegation Ecuador, einzelnes Land.
- Plakat „We the Peoples of the United Nations“ (NARA 516086): viele Gesichter, auch junge Menschen (Kinder nicht ausgeschlossen).
- Weitere nicht geprüft: `Aklilu Habte-Wold signing UN Charter.jpg` (Einzelperson), `Chiang Kai-shek ratified…` (Einzelperson), die KITLV-Fotos von Alexander Loudon (nicht geöffnet).

### Kein freies Foto der Gründung?
Auf Commons gibt es freie Fotos der Konferenz (Kategorie `United Nations Conference on International Organization`). Sie zeigen aber Einzelpersonen oder Einzeldelegationen, sind unter 960 px, oder die Flaggen und Delegierten eines einzelnen Landes stehen im Mittelpunkt. Das passt nicht zur Neutralregel. Ein Gruppenfoto der Charta-Unterzeichnung in brauchbarer Größe habe ich nicht gefunden. Das einzige Kandidat-Bild in der Größe, die dem Thema entspricht, ist die Briefmarke.

### Vorschlagszeile (geprüft mit `--nur-pruefen`: Lizenz Public domain, 1322 px, Urheber passt)
```json
{"karte":"history-un","foto_id":"un-briefmarke-1945","commons_datei":"File:United Nations Conference 5c 1945 issue U.S. stamp.jpg","author":"Bureau of Engraving and Printing","license":"Public domain (PD-USGov)","license_url":"https://commons.wikimedia.org/wiki/Template:PD-USGov","source_page_url":"https://commons.wikimedia.org/wiki/File:United_Nations_Conference_5c_1945_issue_U.S._stamp.jpg","alt_de":"Eine blaue Briefmarke von 1945 mit dem Satz „Toward United Nations“, dem Datum 25. April 1945 und einem Olivenzweig als Zeichen für Frieden.","caption":"Briefmarke der USA zur Konferenz in San Francisco, 1945.","label":"Historischer Druck","fit":"contain","zuschnitt":{"links":0.05,"oben":0.065,"breite":0.9,"hoehe":0.855,"grund":"Schwarzer Hintergrund und gezackter Rand der Marke weg"}}
```
- `foto_id` `un-briefmarke-1945` ist frei (nicht in `app/`, `tests/fixtures/` und `docs/bilder/` gefunden).
- Kein `focus`, weil `contain`.
- `alt_de` und `caption` sind von mir geschrieben. Die Textrunde (`kinder-redaktion`) steht noch aus.

### Alternativzeile (Saal, geprüft: CC BY-SA 2.0, 1920 px, Urheber passt)
```json
{"karte":"history-un","foto_id":"un-generalversammlung-saal","commons_datei":"File:UN General Assembly hall.jpg","author":"Patrick Gruban","license":"CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:UN_General_Assembly_hall.jpg","alt_de":"Der große Saal der Vereinten Nationen in New York, leer: Reihen von Pulten für die Länder, vorn eine goldene Wand mit dem Zeichen der UNO.","caption":"Der Saal der Generalversammlung in New York.","commons_bearbeitung":"Auf Wikimedia Commons wurde das Bild 2012 zugeschnitten und verkleinert.","label":"Foto","focus":"50% 55%"}
```
Vorschaubilder (Kopf Handy, Tablet, Rechner für beide Vorschläge): `/tmp/claude-0/s/245646116875/scratchpad/v/out/tafel.jpg`. Meine Probe der Saal-Kachel bei 320, 430, 560 und 700 px: `/tmp/claude-0/s/245646116875/scratchpad/v/kachel.jpg`. Im Repository habe ich nichts geändert. Die Änderungen an `BACKLOG.md` und `.claude/agents/spieltester.md` sowie die zwei untracked Dateien in `docs/entwurf/` stammen nicht von mir.

### Ideen
1. **Bildnachweis zu „Issued by United Nations“-Plakaten:** Die NARA-Plakate der Office of War Information (Record Group 44, „World War II Posters“, Commons-Kategorie `United Nations posters`) wären für mehrere Geschichtskarten als frei nutzbare Originale brauchbar. Für jede UN-Plakat-Datei müsste die Urheberlage einmal geklärt werden. Anlass: Kandidat 3 trägt `PD-USGov-Treasury`, obwohl das Plakat von der UN herausgegeben wurde.
2. **Vorschau-Hilfsskript für „Dazu passt“-Kachel:** `foto-einbau.mjs --vorschau` baut nur Kartenköpfe. Eine zusätzliche Kachel-Vorschau bei 320, 430 und 560 px würde die Rechnung ersparen, die ich von Hand machen musste. Das ist ein Werkzeug-Vorschlag, den ich nicht gebaut habe.

### Für meine Anleitung
1. **HTML-Wege bei Sperre:** Wenn API und Suche sperren, gehen Kategorieseiten (`/wiki/Category:…`), die HTML-Suche (`index.php?search=…&profile=images&fulltext=1`, kurze Suchwörter, lange liefern nichts), `index.php?action=raw` und Dateiseiten (Größen, `og:image` mit `thumb.wikimedia.org`) meist durch, solange die API 429 gibt. Die Dateiseite zeigt die „Version history“ nicht gut lesbar; das Protokoll liefert `Special:Log?page=File:…`. Das fehlte unter „Lange Sperre“.
2. **Kachel-Vorschau:** Der Hinweis auf `foto-einbau.mjs --vorschau` erwähnt nur Kartenköpfe; für die Kachel braucht es eine eigene Rechnung (sichtbarer Höhenanteil = Kachelhöhe geteilt durch Bildhöhe bei Kachelbreite). Ein Satz mit dieser Formel in der Anleitung würde die Handrechnung ersetzen.

## Was daraus wurde

- Empfehlung: die Briefmarke von 1945. Sie kommt mit Z3/Z4; vorher gehen `alt_de` und `caption` in die Textrunde. Vermerkt in `BACKLOG.md`, Aus den Prüfungen von PR #159, (a), mit dem Saal als zweiter Wahl.
- Idee 1 (NARA-Plakate): kein eigener Auftrag, weil zurzeit keine Karte ein Plakat braucht; die Warnung zur Urheberlage ist übernommen in `.claude/agents/bild-recherche.md`: „Urheberlage je Datei klären, nicht der Vorlage glauben“.
- Idee 2 (Kachel-Vorschau in `foto-einbau.mjs --vorschau`): BACKLOG (h).
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/bild-recherche.md`: „Solange die API 429 gibt, gehen meist noch HTML-Seiten“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/bild-recherche.md`: „Rechnung für die Kachel“.
