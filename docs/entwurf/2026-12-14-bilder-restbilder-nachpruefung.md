# Nachprüfung vor dem Einbau: Restbilder aus dem Bilder-Strang (14.12.2026)

Helfer: `bild-recherche`. Im Repository habe ich nichts geändert (`git status` sauber). Ablage für Claude: `docs/entwurf/2026-12-14-bilder-restbilder-nachpruefung.md`. Zwischendateien liegen in `/tmp/claude-0/s/544560271512/scratchpad/` (JSON aller vier Vorschläge: `vorschlaege.json`, Bilder in `img/`).

## Ergebnis auf einen Blick

| Karte | Foto-ID | Ergebnis |
|---|---|---|
| `invention-airplane` | `wright-flyer-1903` | **Einbauen** (mit Hinweis zum Hintergrund und zur Bildunterschrift) |
| `animal-blue-whale` | `blue-whale-aerial` | **Einbauen** |
| `person-lise_meitner` | `lise-meitner-1953` | **Einbauen mit Auflage** (Nachweis-Wortlaut, siehe unten) |
| `person-nelson_mandela` | `nelson-mandela-1994` | **Einbauen mit Auflage** (Nachweis, Bildqualität des Hintergrunds ansehen, anderer `focus` als im Bericht vom 24.11.2026) |

Zu a) für alle vier: Seit dem 24.11.2026 gibt es keine neue Dateiversion, keinen Löschantrag (Ausnahme Mandela, siehe unten), keine Diskussionsseite und keinen Warnbaustein. Die jüngsten Seitenbearbeitungen sind älter als 24.11.2026 (Mandela 27.10.2026, Meitner 27.05.2026, Blauwal 26.04.2026, Flyer 24.04.2026). Sie betrafen Kategorien und Metadaten, keine Lizenz.

Die `--nur-pruefen`-Läufe des Einbauskripts sind für alle vier grün. Das Skript schreibt dabei nichts außer einem leeren Ordner in `.qa-output/foto-cache` (laut Skriptkopf). Auflage: Der Urheber im Vorschlag muss den Commons-Wortlaut enthalten (Meitner und Mandela mussten deshalb angepasst werden). Die JSON-Blöcke unten sind schon so gebaut.

## 1. Mandela: `person-nelson_mandela`

**Ergebnis: einbauen mit Auflage.** Die Herkunft ist ordentlich belegt. Zwei Dinge sind neu und wichtig: die Commons-Fassung ist von anderen Nutzern retuschiert, und der `focus` im alten Bericht war falsch.

**Geprüft:**
- **Lizenz heute:** Commons-Baustein `cc-by-sa-2.0`. Flickr zeigt weiterhin „Some rights reserved“ mit CC BY-SA 2.0 (https://www.flickr.com/photos/kingkongphoto/5113183824/). Die FlickreviewR-Bestätigung vom 30.11.2018 steht auf der Dateiseite.
- **Urheber (Commons-Artist):** „Kingkongphoto & www.celebrity-photos.com from Laurel“. Credit-Zeile im Wikitext: „© copyright John Mathew Smith 2001“. Aufnahme laut Beschreibung 4.10.1994, Longworth-Gebäude, Washington.
- **Versionsgeschichte:** 14 Versionen, die letzte vom 25.03.2024. Seit dem 24.11.2026 hat sich nichts geändert.
  - Die erste Version vom 30.11.2018 (Flickr-Import) war schon 1500×1940. Flickr liefert als Original ebenfalls 1500×1940 (Größen `o` und `k`). Die Commons-Fassung ist also **nicht hochskaliert**.
  - Danach haben andere Nutzer das Bild bearbeitet: „lightened, noise reduced“, „Reworked“, „dialled down flash reflections; softened background“, mehrere Farbkorrekturen (zuletzt 05.08.2023). Eine Version mit 3000×3880 (Joelphotofix, „Higher resolution“) wurde 2021 zurückgenommen.
  - **Folge:** Die Datei ist ein von Commons-Nutzern retuschiertes Derivat. Das ist unter CC BY-SA erlaubt. Der Bearbeitungshinweis im Bildnachweis wird dadurch wichtiger.
- **Löschanträge:** `Commons:Deletion requests/File:Nelson Mandela 1994.jpg` existiert (14.11.2020). Es ist ein Vandalismus-Antrag einer IP mit Buchstabensalat, „Kept: Vandalism“ (Achim55). Das ist kein Rechtsproblem. Die Diskussionsseite der Datei gibt es nicht.
- **Konto des Fotografen (zu b):** Die Suche nach „John Mathew Smith“ in den Commons-Diskussionen lief diesmal (14 Treffer). Sie bestätigt den früheren Verdacht gegen das Konto und seine Auflösung:
  - `User talk:Elcobbola/Archive 13`: Die Sperre der Konten „John Mathew Smith“ und „… photographer“ als Sockenpuppen wurde als Fehlalarm anerkannt. Es sind die Konten des Flickr-Fotografen selbst.
  - `Commons:Deletion requests/File:Robin Williams 2.jpg` (09/2022): Auf den Vorwurf „Dubious Flickr account“ antwortete Surtsicna, das Konto sei „confirmed years ago“ (hunderte Fotos). Ergebnis: „Kept“.
  - `Commons:Undeletion requests/Archive/2018-12`: Der Vorwurf „Flickr-Waschen“ fiel, die Fotos stehen auch auf seiner eigenen Webseite.
  - Es gibt keine Treffer, die gegen das Mandela-Bild sprechen.
- **Rückwärtssuche (zu b):** Ein Bild-Upload-Rückwärtssuchwerkzeug hatte ich nicht. Ich habe zwei Textsuchen im Netz gemacht (Datum, Ort und Name sowie „John Mathew Smith“ mit Mandela). Es gab keinen Treffer bei Getty, AP oder Alamy mit anderem Rechteinhaber. Eine Uni-Datenbank (castinstone.exeter.ac.uk) nennt ihn als Rechteinhaber, sie hat das Bild aber selbst von Commons. Das ist also kein unabhängiger Beleg.
- **Bild in voller Größe angesehen (zu f), 1500×1940:**
  - Scharf im Gesicht. Kein Wasserzeichen, kein Text, keine Marken, Mandela allein.
  - Er lächelt leicht und schaut ruhig in die Kamera, eher ernst-freundlich als „breit freundlich“.
  - **Die Retusche sieht man.** Der unscharfe Hintergrund hat fleckige, abgestufte Dunkelflecken (links neben dem Kopf) und das Haar wirkt körnig-fleckig. Der Hintergrund ist stark geglättet.
  - Bei kleiner Anzeige (Kachel, 640 px) fällt das kaum auf. Bei 960 px und großen Bildschirmen ist es sichtbar, aber nicht verstörend.
- **Schluss:** Rechtlich tragfähig. Die Auflage: `design-pruefer` soll die Hintergrundflecken bei 960 px ansehen. Fällt es unangenehm auf, bleibt das gemeinfreie Clinton-Foto die Rückfalloption.

**Wichtige Korrektur zu `focus`:** Im Bericht vom 24.11.2026 stand `50% 22%` bis `50% 30%`. Gemessen im Bild: Haarspitze bei etwa 8 % der Höhe, Augen bei etwa 46 %, Mund bei etwa 64 %, Krawatte ab etwa 75 %. Der Kartenkopf ist 260 px hoch bei 700 px Breite. Das Foto wird dort 905 px hoch, sichtbar sind etwa 29 % der Höhe. Mit `50% 22%` sähe ein Kind nur Haar und Stirn. Mit **`50% 50%`** sind es etwa 36 bis 65 % der Höhe: Augen und Mund sind im Bild. Auf dem Handy (320×260) ist das Gesicht bei jedem Wert zu sehen. Gegenprobe bitte mit `--vorschau` (ich habe sie nicht gebaut, siehe „Nicht prüfen konnte ich“).

```json
{
  "karte": "person-nelson_mandela",
  "foto_id": "nelson-mandela-1994",
  "commons_datei": "File:Nelson Mandela 1994.jpg",
  "source_page_url": "https://commons.wikimedia.org/wiki/File:Nelson_Mandela_1994.jpg",
  "author": "Kingkongphoto & www.celebrity-photos.com from Laurel (John Mathew Smith, Flickr: kingkongphoto)",
  "license": "CC BY-SA 2.0",
  "license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
  "label": "Foto",
  "focus": "50% 50%"
}
```
`label`: optional, 21 von 97 Bestandsfotos tragen „Foto“. `alt_de` und `caption` fehlen absichtlich (Auftrag). Das Skript verlangt `alt_de` und lehnt sonst ab, bitte beim Zusammenbauen ergänzen.

**Auflagen für den Einbau:**
1. Bildnachweis nennt Urheber, CC BY-SA 2.0 mit Link, Quelle Commons, Bearbeitungshinweis: „Auf Commons von mehreren Nutzern farblich und in der Schärfe bearbeitet; von uns verkleinert und als WebP gespeichert“. Die Datei steht unter CC BY-SA 2.0 (Weitergabe unter gleichen Bedingungen; gilt für die Bilddatei, nicht für die Seite). Den Hinweis auf die Retusche in `transformations_de` ergänzen (der Standardtext des Skripts nennt ihn nicht).
2. Alt-Text: Er schaut ruhig, mit leichtem Lächeln, nicht „freundlich lachend“.
3. Bild bei 960 px ansehen (`design-pruefer`).

**Restrisiko (ein Satz):** Die Urheberschaft beruht auf dem Eigenvermerk und dem seit 2018 mehrfach bestätigten Konto; ein unabhängiger Beleg für 1994 fehlt.

## 2. Meitner: `person-lise_meitner`

**Ergebnis: einbauen mit Auflage (Nachweis-Wortlaut).** Es ersetzt `lise-meitner` (IAEA 1963, Gruppenbild, 960×720, `fit` „contain“). Die alte Foto-ID bleibt als Nachweis stehen (macht das Skript über `ersetzte-fotos.json`).

**Geprüft:**
- **Lizenz heute:** `{{PD-USGov-USIA}}` im Feld Permission. Der Baustein sagt: Werk der ehemaligen United States Information Agency, gemeinfrei nach 17 U.S.C. § 105 (Werk der Bundesregierung).
- **Urheber (Commons):** „Fotograf im Auftrag der United States Information Agency (Pictorial Section der Information Services Branch (ISB))“.
- **Versionen:** zwei. 800×800 (03.12.2018, Walter Anton) und **2058×2502 (03.07.2024, Hawkeye7, „Larger image from IAEA“)**. Die große Fassung stammt laut Kommentar vom IAEA, die Quellenangabe auf der Seite bleibt aber das Bildarchiv Austria. Das ändert den Rechtsstatus des Bildes nicht (es ist dasselbe Foto), steht aber nicht auf der Dateiseite.
- **Bildarchiv Austria (zu c), jetzt geöffnet** (die alte Adresse leitet auf https://onb.digital/result/BAG_2955727 um): Titel „Bildnis Lise Meitner (1878–1968)“, Datierung **1953**, Beschreibung „Am Flughafen Wien-Schwechat“, Digitale Sammlung „**USIS – United States Information Services**“. **Datum 1953 und Ort Flughafen Wien: bestätigt.** Als Fotograf und Rechte-Hinweis stehen dort keine Angaben (jedenfalls nicht in dem, was die Seite ausgab). **Die Signatur „US 11.031 C“ konnte ich dort nicht sehen**; sie stammt aus dem Commons-Wikitext.
- **Gegenprüfung der USIA-Einstufung:** Die Seite des Universitätsarchivs Wien führt eine Meitner-Aufnahme von 1953 mit dem Urheber „**ISB Staff Photo**“ (Signatur 106.I.1538): https://geschichte.univie.ac.at/en/images/lise-meitner-1878-1968-physics. Es ist nicht belegt, dass es dieselbe Aufnahme ist. „ISB“ ist aber genau die Stelle, die Commons nennt. „Staff Photo“ spricht für Angestellte der Behörde, also für ein Regierungswerk nach § 105. **Beleg stärker als am 24.11.2026, aber nicht lückenlos:** Das Wort „im Auftrag“ im Commons-Urheber lässt offen, ob angestellt oder beauftragt (bei beauftragten Fotografen wäre die Lage unsicherer). Rechtlich nicht abschließend bewertet.
- **Löschanträge, Diskussionsseite, Warnbausteine:** keine.
- **Bild in voller Größe (zu f), 1920 px Vorschau aus 2058×2502 angesehen (die Originaldatei lieferte 429):** sehr scharf, Schwarz-Weiß-Porträt, sie lacht herzlich, Mütze mit Schleier, dunkler Mantel, Brosche, Handschuhe in den Händen, einfarbiger Hintergrund mit etwas Filmstaub oben. Unten rechts ragt ein Blumenstrauß-Rand hinein. Kein Text, kein Wasserzeichen, keine Marken, keine weiteren Personen. Der Befund „Meitner Retina“ aus der Design-Prüfung erledigt sich: Sie ist allein und im Zentrum.
- **`focus`:** Gesicht liegt bei etwa 2 % (Hutoberkante) bis 37 % (Kinn) der Höhe, Augen bei etwa 23 %, Mund bei etwa 36 %. Im Kartenkopf (700×260) sind nur etwa 30 % der Höhe sichtbar. `50% 20%` zeigt Augen und Mund und schneidet nur die Hutoberkante, auf dem Handy ist alles im Bild.

```json
{
  "karte": "person-lise_meitner",
  "foto_id": "lise-meitner-1953",
  "commons_datei": "File:Lise Meitner (1878–1968) 1953 OeNB USIS 2955727.jpg",
  "source_page_url": "https://commons.wikimedia.org/wiki/File:Lise_Meitner_(1878%E2%80%931968)_1953_OeNB_USIS_2955727.jpg",
  "author": "Fotograf im Auftrag der United States Information Agency (Pictorial Section der Information Services Branch (ISB)); Archiv: Österreichische Nationalbibliothek, Bildarchiv Austria (Sammlung USIS, Signatur US 11.031 C)",
  "license": "Public domain (US-Regierungswerk, Commons-Baustein PD-USGov-USIA)",
  "license_url": "https://commons.wikimedia.org/wiki/Template:PD-USGov-USIA",
  "label": "Foto",
  "focus": "50% 20%"
}
```
Wichtig: Der Urheber-Anfang muss genau so stehen (Commons-Wortlaut), sonst lehnt das Skript ab (das ist mir beim ersten Lauf passiert). Das Feld `fit` entfällt: `cover` ist richtig, das alte Foto hatte „contain“.

**Auflagen:** Im Bildnachweis „Fotograf unbekannt, im Auftrag der USIA (ISB)“ und „Archiv: ÖNB Bildarchiv Austria“ schreiben, nicht mehr. Die Bildunterschrift soll „1953 am Flughafen Wien“ nennen (nicht „1963“ wie beim alten Foto, `karten-autor` schreibt sie unabhängig).

## 3. Blauwal: `animal-blue-whale`

**Ergebnis: einbauen.** Es ersetzt `blue-whale`.

**Korrektur zum Bericht vom 24.11.2026:** Das heutige Foto ist **1200×788** (`identify`, stimmt mit `world-photos.json`), nicht 800. Es zeigt nur den Rücken von der Seite („Bluewhale_300“). Das neue Foto ist trotzdem klar besser: 2600 statt 1200 px und der ganze Wal mit Fluke und Blas von oben.

**Geprüft:**
- **Lizenz heute:** `{{PD-USGov-NOAA}}` plus FlickreviewR-Bestätigung (2013-01-02) mit `cc-by-2.0`. Beides ist erlaubt. Nebenbei: Auf der Flickr-Seite steht die Lizenz „Attribution 2.0“ (Flickr-Lizenz 4). Falls jemand die Gemeinfreiheit anzweifelt, bliebe CC BY 2.0 mit denselben Angaben, die wir ohnehin machen. Doppelte Absicherung.
- **Urheber:** NOAA Photo Library (Flickr-Konto noaaphotolib). Einen einzelnen Fotografen nennt weder Flickr noch die NOAA-Bibliothek (https://noaa.gov/media/digital-library-photo/pl23anim1754jpg: Beschreibung „Blue whale“, Sammlung „NOAA's Ark“, keine Credit-Zeile). Kleines Restrisiko: Bei einem unbekannten Fotografen ist nicht belegt, dass er NOAA-Angestellter war.
- **Art (zu e):** Flickr-Beschreibung „Blue whale, Image ID: anim1754, NOAA's Ark – Animals Collection, Category: Great Whales“. Commons: „Balaenoptera musculus“, Kategorien „Balaenoptera musculus“ und „Aerial photographs of whales“. **Art bestätigt.** Der Wal ist von oben zu sehen.
- **Aufnahmedatum (zu e): nicht belegt.** Flickr zeigt „Taken on November 18, 2010“, das ist derselbe Tag wie „Uploaded on November 18, 2010“, also das Upload-Datum. Das Aufnahmedatum kennt keine Quelle. Auf der Karte darf keine Jahreszahl oder Ort zur Aufnahme stehen.
- **Version:** Die Commons-Datei ist ein Ausschnitt (WolfmanSF, 08.08.2014, „Crop image“) aus dem Flickr-Original 3072×2048 (Flickr `o`). 2600×1800 ist also nicht hochskaliert. Seit 2014 keine neue Version, keine Löschanträge, keine Diskussion.
- **Bild in voller Größe (zu f), 2600×1800:** Ein blauer Wal schwimmt dunkelblauem Meer entgegen, von oben fotografiert. Kopf unten links, Fluke oben rechts, weiße Gischt und ein Dunstschleier (Blas) links. Ausreichend scharf, kontrastarm, aber gut erkennbar. Kein Wasserzeichen, kein Text, keine Marken. Nichts Verstörendes.
- **`focus`:** Der Wal läuft diagonal fast über das ganze Bild (x etwa 13 bis 91 %, y etwa 6 bis 86 %). Der Kartenkopf (700×260) schneidet ihn waagerecht auf etwa 54 % der Höhe zu: Man sieht dann die Mitte des Körpers, Kopf und Fluke teils nicht. Auf dem Handy ist fast alles im Bild. `50% 45%` ist ein vernünftiger Mittelweg; `fit` „contain“ würde den ganzen Wal zeigen, aber eine dunkle Fläche auf hellem Rahmen. Das entscheiden `design-pruefer` und Claude am Bild.

```json
{
  "karte": "animal-blue-whale",
  "foto_id": "blue-whale-aerial",
  "commons_datei": "File:Anim1754 - Flickr - NOAA Photo Library.jpg",
  "source_page_url": "https://commons.wikimedia.org/wiki/File:Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg",
  "author": "NOAA Photo Library (US-Behörde NOAA, Flickr-Konto noaaphotolib)",
  "license": "Public domain (US-Regierungswerk, Commons-Baustein PD-USGov-NOAA)",
  "license_url": "https://commons.wikimedia.org/wiki/Template:PD-USGov-NOAA",
  "label": "Foto",
  "focus": "50% 45%"
}
```
Auflage: In `transformations_de` ergänzen: „Ausschnitt aus dem Original, auf Commons zugeschnitten“. Alt-Text und Bildunterschrift ohne Aufnahmejahr.

## 4. Wright Flyer: `invention-airplane`

**Ergebnis: einbauen.** Die Karte hat heute kein Bild (kein `image` im Katalog, kein Foto-Eintrag).

**Geprüft:**
- **Lizenz (zu d):** Commons-Baustein `{{cc-zero}}`. Bestätigt auf der Seite des Museums: https://airandspace.si.edu/collection-media/NASM-NASM2022-00100A-000001 nennt „CC0“, „Created by Jim Preston“, Datum 05.01.2022. Die Objektseite (https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000) nennt „Open Access (CCO)“ (Tippfehler im Original), Objekt A19610048000 („Estate of Orville Wright“). Die 3d.si.edu-Seite lieferte 403, ich konnte sie nicht öffnen. Hinweis auf der Objektseite: Einzelne Galeriebilder tragen „Usage conditions may apply“; für dieses Bild nennt die Mediaseite CC0.
- **Urheber (Commons-Artist):** „Smithsonian 3d Digitization“. Beschreibung: „Photography for a condition report on the 1903 Wright Flyer A19610048000 … with Lauren Gottschlich …, January 5, 2022. (Smithsonian photo by Jim Preston)“. Commons markiert „Copyrighted: True“ bei gleichzeitiger CC0-Erklärung (üblich bei CC0-Werken).
- **Version, Löschanträge:** Eine Version (19.02.2026, Anonymsiy), keine neue seitdem. Keine Löschanträge, keine Diskussion.
- **Schwarzer Hintergrund (zu d):** Ob Studioaufnahme oder freigestellt, ist **nicht belegt**. Beschreibung und Mediaseite sagen „Photography“. Im Bild sieht es freigestellt aus: einfarbig tiefschwarz, kein Boden, keine Schatten, saubere Kanten. Das beeinträchtigt die CC0-Nutzung nicht. Es heißt nur, dass das Bild möglicherweise schon bearbeitet ist. Im Bildnachweis sage ich „Fotografie des Smithsonian, Hintergrund schwarz“, ohne Ursache zu behaupten.
- **Personen:** Die Beschreibung nennt eine Konservatorin („with Lauren Gottschlich“). **Im Bild ist niemand zu sehen** (1920 px Vorschau aus 8451×4532 angesehen). Der frühere Bericht hatte nur die 960-px-Vorschau, der Befund wird bestätigt.
- **Bild (zu f):** Das echte Flugzeug von 1903 im Museum: zwei helle Stoff-Tragflächen übereinander, Holzstützen und viele Drähte, Motor, zwei Propeller, hinten das Seitenruder, vorn die kleinen Höhenruder-Flächen. Scharf, hochwertig. Kein Text, keine Marken, kein Wasserzeichen. Es ist ein Museumsfoto von 2022, **nicht** eine Aufnahme von 1903. Bildunterschrift: „Das echte Flugzeug von 1903 im Museum.“ (nicht „fliegt“, nicht „1903 fotografiert“).
- **`focus`:** Seitenverhältnis 1,86:1, der Kartenkopf hat 2,7:1. Die Flugzeug-Fläche nimmt etwa die oberen 60 % der Höhe ein, darunter ist Schwarz. `50% 35%` hält die Tragflächen im Bild. Auf dem Handy (1,23:1, etwa zwei Drittel der Breite sichtbar) werden die Flügelenden abgeschnitten. `fit` „contain“ würde ein schwarzes Rechteck auf hellem Rahmen mit 14 px Rand zeigen. Auch das entscheiden `design-pruefer` und Claude.

```json
{
  "karte": "invention-airplane",
  "foto_id": "wright-flyer-1903",
  "commons_datei": "File:NASM-NASM2022-00100A-000001 I 1903 Wright Flyer.jpg",
  "source_page_url": "https://commons.wikimedia.org/wiki/File:NASM-NASM2022-00100A-000001_I_1903_Wright_Flyer.jpg",
  "author": "Smithsonian 3D Digitization (Smithsonian photo by Jim Preston), National Air and Space Museum",
  "license": "CC0 1.0",
  "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
  "label": "Foto",
  "focus": "50% 35%"
}
```
Bei einer Tierkarte schaltet ein Foto den Kartenkopf um (Hinweis aus dem Plan, `bildArt`); `invention-airplane` ist eine Erfindung, dort ist mir nichts bekannt, aber `wissenskarte`-Test vor dem Commit laufen lassen.

## Prüftiefe (ehrlich)

- **Direkt geprüft (heute, 14.12.2026):** Commons-API für alle vier Dateien (Lizenz, Urheber, Größen, vollständige Versionsgeschichte, Wikitext), Löschanträge und Diskussionsseiten (alle vier), Flickr-Seiten Mandela und NOAA (Lizenz, Größen, Beschreibung, Datum), ONB-Seite (`onb.digital`), Universitätsarchiv-Seite Wien, NOAA-Digital-Library-Seite, Smithsonian-Mediaseite und Objektseite, Commons-Diskussionssuche „John Mathew Smith“.
- **Bilder angesehen:** Mandela (1500×1940) und Blauwal (2600×1800) in Originalgröße, Meitner (1920×2334) und Flyer (1920×1030) als Commons-Vorschau über `iiurlwidth`. Die Originaldateien von `upload.wikimedia.org` lieferten wiederholt 429.
- **`foto-einbau.mjs --nur-pruefen`:** je Datei grün (Lizenz, Breite, Urheber passen) für die oben stehenden JSON-Blöcke. Gebaut, vorschaut oder eingebaut wurde nichts.
- **Foto-IDs frei:** Alle vier IDs kommen in `app/`, `tests/fixtures/` und `docs/bilder/` nicht vor.

## Nicht prüfen konnte ich

- Eine echte **Bild-Rückwärtssuche** (Bild hochladen); nur Textsuchen. Bildagenturen (Getty, AP, Alamy) habe ich nicht direkt durchsucht.
- **3d.si.edu** (403) und **Flickr-Original** des Flyers (gibt es dort nicht).
- Ob das **Meitner-Bild** und die „ISB Staff Photo“ der Uni Wien dieselbe Aufnahme sind; die Signatur US 11.031 C auf der ÖNB-Seite; wer das Bild bei IAEA hochgeladen hat und ob dort eine eigene Rechteangabe steht (Commons-Suche nach IAEA-Kopie lief in die Bremse). Rechtlich ist das keine Beratung.
- Ob der **schwarze Hintergrund** des Flyers freigestellt ist.
- Das **Aufnahmedatum** des Blauwals und den Namen des NOAA-Fotografen.
- **`--vorschau`** (Kartenköpfe auf 320 und 700 px) habe ich nicht gebaut; die `focus`-Werte sind gerechnet aus dem Bild, nicht an einer Vorschau bestätigt.
- Wie die Bilder bei 320 px aussehen (Aufgabe des `design-pruefer`).

## Für meine Anleitung

1. Das Skript `foto-einbau.mjs` lehnt Vorschläge ab, deren Urheber den Commons-Wortlaut nicht enthält. Die Anleitung sollte sagen: Den Urheber-Anfang genau wie im Commons-Feld „Artist“ schreiben (ohne HTML), Zusätze danach anhängen, und vor der Abgabe `node scripts/foto-einbau.mjs <datei> --nur-pruefen` laufen lassen. Ebenso: `alt_de` ist Pflicht im Skript, auch wenn ein anderer Helfer es schreibt (Platzhalter angeben).
2. `upload.wikimedia.org` liefert Originale oft mit 429, aber `iiurlwidth` in der API gibt Vorschau-Adressen auf `thumb.wikimedia.org`, die durchgingen. Außerdem öffnet `curl` Flickr-Seiten direkt und liefert Lizenz, Größen und Datum im eingebetteten JSON. Beides in die Anleitung. Und: Die alte ÖNB-Adresse `bildarchivaustria.at` leitet auf `onb.digital/result/BAG_<Nummer>` um.

## Ideen

1. **Hochformat-Porträts im Kartenkopf prüfen:** Nur 2 von 97 Fotos in `app/world-photos.json` haben ein `focus` (Erdmännchen, Walross). Der Kartenkopf ist 260 px hoch und schneidet Hochformat-Fotos auf etwa 30 % der Höhe. Bei Mandela hätte der alte Wert `50% 22%` nur Haar gezeigt. Vorschlag: `scripts/foto-einbau.mjs --vorschau` einmal über alle Personenkarten mit Hochformat laufen lassen und fehlende `focus`-Werte nachtragen.
2. Keine weitere.

## Was daraus wurde (Claude, 14.12.2026)

Eingebaut sind alle vier Fotos. Abweichend vom Bericht:

- **Darstellung:** Alle vier werden ganz gezeigt (`fit: contain`), wie alle Personenfotos außer der Handschrift bei Ibn Sina; die Vorschau mit `scripts/foto-einbau.mjs --vorschau` zeigte vorher, dass der breite Kartenkopf Mandela sonst auf Stirn und Augen und Wal und Flugzeug an den Enden beschneidet. `focus` entfällt damit. Ob die dunklen Flächen von Wal und Flugzeug im hellen Rahmen gut wirken und wie Mandelas retuschierter Hintergrund bei 960 px aussieht, prüft der `design-pruefer`.
- **Urheber und Lizenz** kürzer als in den JSON-Blöcken, im Stil des Bestands und mit den Wörtern des Commons-Felds, damit die Nachweiszeile am Handy lesbar bleibt: Mandela „John Mathew Smith (Kingkongphoto & www.celebrity-photos.com from Laurel)“; Meitner „Fotograf im Auftrag der United States Information Agency (ISB); Archiv: ÖNB Bildarchiv Austria“ (mit `autor_abweichung_ok` und Grund), „Public domain — US-Regierungswerk (USIA)“; Blauwal „NOAA Photo Library“, „Public domain — NOAA“, beide mit dem Commons-Baustein als Lizenz-Link; Flugzeug „Jim Preston (Smithsonian 3D Digitization), National Air and Space Museum“. `--nur-pruefen` danach für alle vier grün.
- **Bearbeitungshinweise:** Mandela „Auf Commons von mehreren Nutzern in Helligkeit, Farbe und Schärfe nachbearbeitet“, Blauwal „Auf Commons aus dem Original der NOAA zugeschnitten“, je vor dem Standardtext des Skripts.
- **Bildunterschriften** kommen aus der Textrunde ([Prüfbericht](2026-12-14-bildtexte-restbilder-pruefung.md)): Meitner „1953 am Flughafen Wien“, Blauwal ohne Jahr, Flugzeug „Mit diesem Flugzeug flogen die Wright-Brüder 1903.“ (sagt nicht, dass das Foto von 1903 ist).
- „Für meine Anleitung“ 1 und 2: übernommen in `.claude/agents/bild-recherche.md` („Vor der Abgabe“, „onb.digital/result/BAG_“).
- Idee 1: nicht übernommen. Personenfotos werden bis auf eines ganz gezeigt (`fit: contain`; das übrige ist die Handschrift bei Ibn Sina im Querformat), dort schneidet der Kartenkopf nichts ab. Neue Hochformat-Fotos laufen ohnehin durch `--vorschau`.
- Idee 2: keine (der Helfer meldet „Keine weitere“).
