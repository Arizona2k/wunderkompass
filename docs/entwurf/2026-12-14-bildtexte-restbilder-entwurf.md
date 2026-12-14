# Bildtexte für vier Restbilder: Entwurf des `karten-autor` (14.12.2026, Paket 0)

Das ist ein Entwurf und noch nicht geprüft. Danach prüfen `fakten-pruefer` und `kinder-redaktion`. Am Projekt habe ich nichts geändert. Im Scratchpad liegen nur Vorschauen und Zählhilfen.

**Was ich gelesen habe:**
- `docs/fehler-nicht-wiederholen.md` bis Zeile 127 (Ende), die Pflichtsätze aus `/textrunde` und die Bildberichte `2026-11-24-bilder-offene-fragen.md` und `-mandela.md`.
- Die früheren Prüfungen `2026-11-24-bilder-texte-kinder-redaktion.md` und `-fakten-pruefer.md`.
- Alle vier Karten in `app/world-catalog.json`, ganz.
- Die Anzeige in `app/world-media.tsx`: Die caption steht direkt über der Zeile „{label ?? 'Foto'}: Urheber · Lizenz“. Im Aufklapper der Startseite stehen caption und alt_de untereinander.
- `LABEL_IM_BESTAND` in `scripts/foto-regeln.mjs`.

**Was ich selbst angesehen habe:**
- Alle vier Bilder als 960-px-Vorschau von upload.wikimedia.org.
- Ausschnitte vergrößert: Hände bei Meitner, Mitte des Flugzeugs, Kopf des Wals.
- Die Commons-Dateiseiten, die Flickr-Seite der NOAA und den Katalog der ÖNB (onb.digital, BAG_2955727).
- Die Smithsonian-Objektseite und die Besuchsliste des US-Außenministeriums.

## 1. Nelson Mandela (`person-nelson_mandela`, Foto-ID `nelson-mandela-1994`)

**Zu sehen:**
- Brustbild, Mandela allein vor einem unscharfen Hintergrund.
- Kurze graue Haare, leichtes Lächeln.
- Dunkler Anzug, hellblaues Hemd, Krawatte mit kleinem schwarz-weißem Muster.

**Texte:**
- **alt_de:** „Nelson Mandela lächelt. Er hat kurze graue Haare und trägt einen dunklen Anzug, ein hellblaues Hemd und eine gemusterte Krawatte.“
- **caption:** „Nelson Mandela bei einem Besuch in Washington, USA. Der Fotograf gibt als Datum Oktober 1994 an.“
- **label:** „Foto“ (wie die übrigen Personenfotos).

**Quellen:**
- Bild, Ort und Datum stehen nur in der Angabe des Fotografen: „From Wash D.C. Longworth building October 4, 1994“. Commons: https://commons.wikimedia.org/wiki/File:Nelson_Mandela_1994.jpg, Flickr: https://www.flickr.com/photos/kingkongphoto/5113183824/
- Darum steht das Datum als Angabe des Fotografen da, nicht als Tatsache.
- „bei einem Besuch“: Das US-Außenministerium nennt einen Staatsbesuch Mandelas vom 4. bis 7.10.1994. Der Besuch ist damit unabhängig belegt, dass er auf genau diesem Foto ist, aber nicht. Quelle: Office of the Historian, „Visits by Foreign Leaders of South Africa“, https://history.state.gov/departmenthistory/visits/south-africa
- ⚠ Die Flickr-Beschreibung sagt „Mandela's first trip to the United States“. Das ist falsch: Am 26.6.1990 sprach er vor dem US-Kongress (South African History Online, https://www.sahistory.org.za/archive/address-joint-session-houses-congress-united-states-america-washington-dc-june-26-1990). Den Satz habe ich nicht übernommen. Die Angabe des Fotografen enthält also mindestens einen Fehler. Auch deshalb bleibt das Datum vorsichtig formuliert.

**Fachwörter (bitte eigens prüfen):** „Washington“. Kinder können die Stadt mit dem Bundesstaat verwechseln. Zur Wahl steht „in Washington, der Hauptstadt der USA“ (ein paar Wörter mehr).

**Doppeltes:** Ich habe die Texte mit `node` gegen die ganze Karte verglichen (Folgen von 4 Wörtern). Kein Fund.

## 2. Lise Meitner (`person-lise_meitner`, neue Foto-ID `lise-meitner-1953`)

**Zu sehen:**
- Schwarz-Weiß, Hochformat, Meitner allein vor heller Wand.
- Dunkle, randlose Mütze aus Filz, dunkle Jacke mit Brosche am Kragen.
- Sie lacht und schaut knapp an der Kamera vorbei, darum steht „in die Kamera“ nicht im Text.
- Die linke Hand steckt in einem Lederhandschuh, mit der bloßen rechten zupft sie daran.
- Rechts am Rand ein angeschnittener Blumenstrauß.

**Texte:**
- **alt_de:** „Schwarz-Weiß-Foto: Lise Meitner mit dunkler Mütze und dunkler Jacke lacht und zupft an ihrem Lederhandschuh.“
- **caption:** „Lise Meitner 1953 am Flughafen Wien. In Wien ist sie auch geboren.“
- **label:** „Foto“

**Quellen:**
- Jahr und Ort: ÖNB, Titel „Bildnis Lise Meitner (1878-1968)“, Beschreibung „Am Flughafen Wien-Schwechat.“, Datierung 1953, Sammlung USIS (https://onb.digital/result/BAG_2955727). Commons sagt dasselbe: https://commons.wikimedia.org/wiki/File:Lise_Meitner_(1878%E2%80%931968)_1953_OeNB_USIS_2955727.jpg
- Geburtsort Wien (7.11.1878): Wien Geschichte Wiki, ein Dienst der Stadt Wien, https://www.geschichtewiki.wien.gv.at/Lise_Meitner. Die Karte nennt Wien nicht, der Satz ist also neu und wiederholt nichts. Er passt zum ersten Absatz der Karte (Flucht 1938, Exil in Schweden).
- ⚠ Ob sie ankam oder abflog, ist nicht belegt. Darum steht nur „am Flughafen“ da. Die Blumen deuten auf eine Begrüßung hin, das schreibe ich aber nicht.
- ⚠ Der Flughafen liegt in Schwechat, außerhalb der Stadt. „Flughafen Wien“ ist sein Name und darum richtig. „in Wien“ steht nur beim Geburtsort.

**Fachwörter (bitte eigens prüfen):** „Mütze“. Es ist eine randlose Filzmütze, Kinder denken vielleicht an eine Strickmütze. Die frühere kinder-redaktion war bei „Mütze oder Hut“ unsicher. Ich habe das Bild gesehen und rate zu „Mütze“, weil sie keine Krempe hat.

**Zur alten Unterschrift:** Sie ersetzt „Lise Meitner ist die Frau mit der Mütze. 1963 kam sie …“. Der erste Satz entfällt, weil sie jetzt allein im Bild ist.

## 3. Blauwal (`animal-blue-whale`, neue Foto-ID `blue-whale-aerial`)

**Zu sehen:**
- Ganzer Wal schräg von oben im dunkelblauen Meer, um den Rücken weißer Schaum.
- Hinten oben rechts die Schwanzflosse.
- Vorn unten links liegt der Kopf knapp unter Wasser und schimmert türkis, darüber eine Nebelwolke (der Blas).
- Eine helle Brustflosse unter Wasser.

**Texte:**
- **alt_de:** „Ein Blauwal von oben im dunkelblauen Meer. Um seinen langen, blaugrauen Rücken schäumt weißes Wasser. Vorn steigt feiner Nebel auf, hinten sieht man die Schwanzflosse.“
- **caption:** „Ein Blauwal, von oben aus der Luft fotografiert. Die Nebelwolke entsteht, wenn er ausatmet.“
- **label:** null (wie die übrigen Tierfotos; die Karte zeigt dann „Foto“).

**Warum eine Unterschrift?**
1. Die Sicht von oben ist ungewohnt. Ein schräg liegender Wal ohne Horizont ist ohne Hinweis schwer zu lesen.
2. Die Nebelwolke ist der auffälligste Fleck im Bild, und keine Karte erklärt sie. Ich habe in `app/*.json` nach „Blasloch“ und „atmen Luft“ gesucht: 0 Treffer. Der Satz zeigt, dass der Wal Luft atmet, und passt zur Zeile „Tiergruppe: Säugetiere“, ohne sie zu wiederholen.

**Quellen:**
- Art: NOAA Photo Library, anim1754, „Blue whale“ (https://www.flickr.com/photos/noaaphotolib/5187320081/) und Commons „A blue whale (Balaenoptera musculus)“ (https://commons.wikimedia.org/wiki/File:Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg).
- Blas: GREMM, Baleines en Direct, „What is spout?“ (https://baleinesendirect.org/en/discover/life-of-whales/behaviour/spout/). Wörtlich: „Air is expelled from their lungs at high speed“ und „The hot (37°C) air condenses … and forms a cloud.“ Zum Blauwal: „column … 6 metres high or more“.
- ⚠ „aus der Luft“ zeigt das Bild selbst (ganzer Wal, senkrechte Sicht, kein Horizont). Flugzeug, Hubschrauber oder Drohne und der Ort sind nirgends belegt. Weder Commons noch Flickr nennen das „Southwest Fisheries Science Center“, darum steht es nicht im Text. Der frühere Bericht nannte es wohl für eine andere Datei. Die Commons-Kategorien „Aerial photographs of whales“ und „Whales spouting“ stützen den Text, sind aber nur Einordnungen von Nutzern.
- ⚠ Die Seite der NOAA Fisheries zum Blauwal sagt nichts zum Blas. Darum ist GREMM die Quelle. Pflichtsatz: Soll GREMM eine Kartenquelle werden, muss sie auch in `app/animal-inquiries.json` stehen (`sourceUrls`, Test `animal-learning`). Ich rate davon ab, sie ist nur eine Quelle für die Bildunterschrift.

**Fachwörter (bitte eigens prüfen):** „Nebelwolke“ und „feiner Nebel“ stehen bewusst statt „Blas“ oder „Fontäne aus Wasserdampf“. „Fontäne“ wäre ungenau, denn es sind ausgeatmete Luft und Tröpfchen. „Schwanzflosse“ steht statt „Fluke“.

## 4. Wright Flyer (`invention-airplane`, Foto-ID `wright-flyer-1903`)

**Zu sehen:**
- Doppeldecker vor schwarzem Hintergrund, zwei lange, helle Stoffflügel übereinander.
- Holzstangen, viele Drähte, in der Mitte ein kleiner dunkler Motor, zwei lange, schmale graue Propeller.
- Am Ende ein doppeltes Ruder aus Stoff, vorne zwei kleine Flügel übereinander, unten Holzkufen.
- Keine Pilotenfigur.

**Texte:**
- **alt_de:** „Ein altes Flugzeug vor schwarzem Hintergrund. Es hat zwei lange, helle Flügel aus Stoff übereinander, dazwischen Holzstangen und Drähte. Dazu kommen ein kleiner Motor und zwei lange, schmale Propeller.“
- **caption:** „Mit diesem Flugzeug flogen die Wright-Brüder 1903. Das Foto entstand 2022 in einem Museum in Washington, USA.“
- **label:** null (wie die übrigen Fotos von Gegenständen: Kompass, Fahrrad, Feuerzeug aus Stein).

**Abweichung vom Vorschlag „Das echte Flugzeug von 1903 im Museum“:**
- Laut Smithsonian bekam der Flyer schon 1927/28 neuen Stoff. 1985 wurde „all new fabric covering applied“.
- Das Gerüst ist das von 1903, der Stoff, den man sieht, nicht.
- „Mit diesem Flugzeug flogen …“ stimmt ohne Einschränkung, „das echte“ nur zum Teil.

**Quellen:**
- Objekt, Ort und Datum: Commons „Photography for a condition report on the 1903 Wright Flyer A19610048000 in the Wright Brothers Gallery 209 … at the Smithsonian's National Air and Space Museum in Washington, DC, January 5, 2022. (Smithsonian photo by Jim Preston)“, https://commons.wikimedia.org/wiki/File:NASM-NASM2022-00100A-000001_I_1903_Wright_Flyer.jpg
- Stoff (Muslin), Holz, Motor mit zwei Propellern, Erneuerung des Stoffs: Smithsonian NASM, 1903 Wright Flyer, https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000. Die Karte nennt diese Seite schon als Quelle.
- ⚠ „flogen die Wright-Brüder“ (beide): Am 17.12.1903 flogen Orville und Wilbur abwechselnd. Auf der Smithsonian-Seite habe ich nur „Orville at the controls“ beim ersten Flug gelesen. Bitte den Wechsel belegen, sonst lautet der Satz: „Mit diesem Flugzeug flog Orville Wright 1903.“
- ⚠ Der schwarze Hintergrund ist vermutlich nachbearbeitet (Herkunft „Smithsonian 3D Digitization“). Der alt_de beschreibt nur, was zu sehen ist. Die caption sagt „Das Foto entstand … in einem Museum“, und das steht so in der Beschreibung.

**Fachwörter (bitte eigens prüfen):**
- „Propeller“ steht schon auf der Karte („Früher“: „hatten Propeller“).
- „Wright-Brüder“ ist die Schreibweise der Karte.
- „Washington“: siehe Mandela.

## JSON-Schnipsel (Form wie `docs/bilder/texte-2026-11-24.json`)

```json
[
 {"karte":"person-nelson_mandela","foto_id":"nelson-mandela-1994","alt_de":"Nelson Mandela lächelt. Er hat kurze graue Haare und trägt einen dunklen Anzug, ein hellblaues Hemd und eine gemusterte Krawatte.","caption":"Nelson Mandela bei einem Besuch in Washington, USA. Der Fotograf gibt als Datum Oktober 1994 an.","label":"Foto","quellen":["Commons: File:Nelson Mandela 1994.jpg (Angabe des Fotografen: „From Wash D.C. Longworth building October 4, 1994“) – https://commons.wikimedia.org/wiki/File:Nelson_Mandela_1994.jpg","Flickr kingkongphoto 5113183824 – https://www.flickr.com/photos/kingkongphoto/5113183824/","Office of the Historian, US-Außenministerium: Staatsbesuch Mandelas 4.–7.10.1994 – https://history.state.gov/departmenthistory/visits/south-africa"],"hinweis":"Datum und Ort nur durch den Fotografen belegt, darum als seine Angabe formuliert. „Mandela's first trip to the United States“ aus der Flickr-Beschreibung ist falsch (Rede vor dem Kongress 26.6.1990, https://www.sahistory.org.za/archive/address-joint-session-houses-congress-united-states-america-washington-dc-june-26-1990) und nicht übernommen."},
 {"karte":"person-lise_meitner","foto_id":"lise-meitner-1953","alt_de":"Schwarz-Weiß-Foto: Lise Meitner mit dunkler Mütze und dunkler Jacke lacht und zupft an ihrem Lederhandschuh.","caption":"Lise Meitner 1953 am Flughafen Wien. In Wien ist sie auch geboren.","label":"Foto","quellen":["ÖNB Bildarchiv: „Bildnis Lise Meitner (1878-1968)“, „Am Flughafen Wien-Schwechat.“, 1953, Sammlung USIS – https://onb.digital/result/BAG_2955727","Commons: File:Lise Meitner (1878–1968) 1953 OeNB USIS 2955727.jpg – https://commons.wikimedia.org/wiki/File:Lise_Meitner_(1878%E2%80%931968)_1953_OeNB_USIS_2955727.jpg","Wien Geschichte Wiki (Stadt Wien): geboren 7.11.1878 in Wien – https://www.geschichtewiki.wien.gv.at/Lise_Meitner"],"hinweis":"Ankunft oder Abflug nicht belegt, darum nur „am Flughafen“. „Mütze“: randlose Filzmütze, kein Hut mit Krempe."},
 {"karte":"animal-blue-whale","foto_id":"blue-whale-aerial","alt_de":"Ein Blauwal von oben im dunkelblauen Meer. Um seinen langen, blaugrauen Rücken schäumt weißes Wasser. Vorn steigt feiner Nebel auf, hinten sieht man die Schwanzflosse.","caption":"Ein Blauwal, von oben aus der Luft fotografiert. Die Nebelwolke entsteht, wenn er ausatmet.","label":null,"quellen":["Commons: File:Anim1754 - Flickr - NOAA Photo Library.jpg („A blue whale (Balaenoptera musculus)“) – https://commons.wikimedia.org/wiki/File:Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg","NOAA Photo Library anim1754 „Blue whale“ – https://www.flickr.com/photos/noaaphotolib/5187320081/","GREMM, Baleines en Direct: What is spout? (ausgeatmete warme Luft bildet eine Wolke) – https://baleinesendirect.org/en/discover/life-of-whales/behaviour/spout/"],"hinweis":"Sicht von oben aus dem Bild selbst; Luftfahrzeug, Ort und Aufnahmedatum nicht belegt. Keine neue Kartenquelle vorgesehen (sonst auch in app/animal-inquiries.json)."},
 {"karte":"invention-airplane","foto_id":"wright-flyer-1903","alt_de":"Ein altes Flugzeug vor schwarzem Hintergrund. Es hat zwei lange, helle Flügel aus Stoff übereinander, dazwischen Holzstangen und Drähte. Dazu kommen ein kleiner Motor und zwei lange, schmale Propeller.","caption":"Mit diesem Flugzeug flogen die Wright-Brüder 1903. Das Foto entstand 2022 in einem Museum in Washington, USA.","label":null,"quellen":["Commons: File:NASM-NASM2022-00100A-000001 I 1903 Wright Flyer.jpg (Zustandsbericht, Wright Brothers Gallery 209, National Air and Space Museum, Washington, 5.1.2022, Jim Preston) – https://commons.wikimedia.org/wiki/File:NASM-NASM2022-00100A-000001_I_1903_Wright_Flyer.jpg","Smithsonian NASM: 1903 Wright Flyer (Holz, Muslin, ein Motor, zwei Propeller; Stoff 1927/28 und 1985 erneuert) – https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000"],"hinweis":"Statt „Das echte Flugzeug“: Der Stoff ist nicht von 1903. ⚠ Dass beide Brüder 1903 damit flogen, bitte belegen; sonst „flog Orville Wright“."}
]
```

## Pflichtsätze

- **Quelle je Aussage:** Jede Aussage hat eine Quelle (oben). Was nur das Bild zeigt, steht im alt_de und ist als „zu sehen“ gekennzeichnet.
- **Verbindungssätze, Hinweise, Fallen, Antworten:** Gibt es in diesem Auftrag nicht. Die Unterschriften nennen keine Antwort einer Hauptfrage der vier Karten. Gegengelesen: Mandela (Abfolge 1990/1994), Meitner (Befund und Erklärung), Blauwal (Krill), Flugzeug (Problem).
- **Neue Tierquelle:** Keine vorgesehen, siehe Blauwal.
- **Fachwörter:** Sind je Bild markiert.
- **IDs:** Keine bestehende ID geändert. `lise-meitner-1953` und `blue-whale-aerial` sind neu, `nelson-mandela-1994` und `wright-flyer-1903` kommen aus den Bildberichten und sind im Bestand noch frei. Die alten Fotos `lise-meitner` und `blue-whale` bleiben unangetastet.

## Zahlen

Gezählt mit `node -e`, Satzgrenze bei „. ! ?“.

| Text | Zeichen | Sätze | Wörter je Satz |
|---|---|---|---|
| Mandela alt | 129 | 2 | 3, 17 |
| Mandela caption | 96 | 2 | 8, 8 |
| Meitner alt | 108 | 1 | 15 |
| Meitner caption | 66 | 2 | 6, 6 |
| Blauwal alt | 167 | 3 | 7, 8, 10 |
| Blauwal caption | 91 | 2 | 8, 6 |
| Flyer alt | 201 | 3 | 6, 13, 10 |
| Flyer caption | 109 | 2 | 7, 10 |

- Alle captions haben höchstens 10 Wörter je Satz.
- Zwei Sätze liegen über 12 Wörtern: Mandela alt (17) und Meitner alt (15). Das liegt im Rahmen von 9 bis 20 Wörtern für Alt-Texte, den die kinder-redaktion am 24.11. gesetzt hat. Bei Mandela kann der Satz nach „Haare“ geteilt werden.
- Längste oder kürzeste Antwort: entfällt, es gibt keine Fragen.

## Umformuliert

Keine. Gespeicherte Antworten sind nicht betroffen. Die alte caption von `lise-meitner` bleibt im alten Eintrag stehen, bis Claude über den Eintrag entscheidet.

## Offen

1. **Mandela:** Eine Fassung mit „Da war er schon Präsident von Südafrika.“ habe ich nicht genommen. Sie stützt sich auf das Datum, das nur der Fotograf nennt. Wenn der `fakten-pruefer` das Datum durch den belegten Staatsbesuch für gesichert genug hält, kann der Satz als dritter dazu.
2. **Meitner:**
   - Auch möglich ist eine Fassung mit Alter, wie bei der alten Unterschrift: „Lise Meitner 1953 am Flughafen Wien, mit über 70 Jahren. In Wien ist sie auch geboren.“ Ich habe den Geburtsort gewählt, weil er mit dem Exil auf der Karte zusammenhängt.
   - Was mit dem alten Eintrag `lise-meitner` passiert, entscheidet Claude. Er steht in `world-photos.json`, `world-photo-ids.json` und zweimal in `world-index.json`.
3. **Flyer:** Siehe ⚠ „beide Brüder“. Ob der schwarze Hintergrund bei 320 px als Bild noch klar wirkt, prüft der `design-pruefer`.
4. **Blauwal:** Bei einem Querstreifen mit `focus` kann die Nebelwolke links abgeschnitten werden. Dann passt der Satz in der caption nicht mehr zum Bild. Bitte den `design-pruefer` bei 320 px darauf ansetzen.

## Ideen

1. **„Stimmt das?“ zur Echtheit im Museum (`invention-airplane:stimmt-1`, die Karte hat noch keine `claims`):**
   - Satz: „Am Flugzeug der Wright-Brüder im Museum ist alles noch von 1903.“, `isTrue: false`.
   - Erklärung: „Das Holzgerüst ist von 1903, den Stoff auf den Flügeln haben Fachleute später erneuert.“
   - Quelle: Smithsonian (oben). Nutzen: Kinder lernen, was „echt“ bei einem Museumsstück heißt.
   - Anlass: Wegen genau dieser Frage weicht die caption vom Vorschlag ab.
2. **Wie Wale atmen, fehlt auf allen Karten:**
   - Ich habe in `app/*.json` nach „Blasloch“ und „atmen Luft“ gesucht: 0 Treffer.
   - Vorschlag: ein Häppchen oder ein „Stimmt das?“ auf Blauwal, Orca oder Großem Tümmler. Zum Beispiel: „Wale atmen Luft durch ein Loch oben am Kopf. Die Wolke beim Ausatmen sieht man von weit weg.“
   - Das passt zu „Tiergruppe: Säugetiere“ und zum neuen Foto. Quelle: GREMM (oben). Neue Kartenquellen dann auch in `app/animal-inquiries.json`.

## Für meine Anleitung

1. **Bildtexte fehlen in der Liste „Wo die Inhalte liegen“.** Vorschlag für eine Zeile:
   - Bildtexte stehen in `app/world-photos.json` (`alt_de`, `caption`, `label`).
   - Erlaubte Labels: `LABEL_IM_BESTAND` in `scripts/foto-regeln.mjs`. `null` heißt auf der Karte „Foto“. Personenfotos tragen „Foto“, Tiere und Gegenstände `null`.
   - Anzeige: `app/world-media.tsx`. Die caption steht direkt über der Nachweiszeile, im Aufklapper der Startseite stehen alt_de und caption untereinander, also nichts doppeln.
   - Vorbild-Format: `docs/bilder/texte-2026-11-24.json`.
2. **Die Commons-API bremste sofort (HTTP 429).** Tipp für die Anleitung:
   - Was ging: Vorschauen direkt von `upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<Datei>/960px-<Datei>` mit 20 s Pause bei 429 und die Dateiseite über WebFetch.
   - ÖNB-Links (`bildarchivaustria.at`) leiten nach `onb.digital/result/BAG_<ID>` um. curl über den Proxy brach ab, WebFetch ging.

## Quellen und Arbeitsdateien (Überschrift von Claude eingefügt)

Gesichtete Quellen der Websuche: [Baleines en Direct: What is spout?](https://baleinesendirect.org/en/discover/life-of-whales/behaviour/spout/), [Wien Geschichte Wiki: Lise Meitner](https://www.geschichtewiki.wien.gv.at/Lise_Meitner), [SAHO: Rede vor dem Kongress 1990](https://www.sahistory.org.za/archive/address-joint-session-houses-congress-united-states-america-washington-dc-june-26-1990).

Dateien im Scratchpad, nur Arbeitskopien:
- /tmp/claude-0/s/544560271512/scratchpad/bilder/mandela.jpg
- /tmp/claude-0/s/544560271512/scratchpad/bilder/meitner.jpg
- /tmp/claude-0/s/544560271512/scratchpad/bilder/wal.jpg
- /tmp/claude-0/s/544560271512/scratchpad/bilder/flyer.jpg
- /tmp/claude-0/s/544560271512/scratchpad/texte.json

## Nachtrag: Eintrag für „Was ist neu?“ (karten-autor, 14.12.2026, wörtlich)

Entwurf für den Eintrag in „Was ist neu?“. Er ist noch nicht geprüft, am Projekt habe ich nichts geändert.

```ts
{id: 'vier-neue-fotos', datum: '2026-12-14', symbol: 'lupe', titel: 'Vier neue Fotos', text: 'Lise Meitner, Nelson Mandela, der Blauwal und das Flugzeug haben neue Fotos. Den Blauwal siehst du von oben, mit der Nebelwolke vom Ausatmen.'},
```

**Wie ich gewählt habe:**
- Die ID `vier-neue-fotos` gibt es in `app/kern/neuigkeiten.ts` noch nicht. Die Datei habe ich danach durchsucht.
- Das Symbol `lupe` nehme ich wie beim Eintrag `echte-fotos`.
- Gezählt mit `node -e`: Der Titel hat 15 Zeichen (erlaubt sind 40). Der Text hat 141 Zeichen und 2 Sätze (erlaubt sind 160 und 2). Die Sätze haben 12 und 11 Wörter.
- Der erste Satz liegt mit 12 Wörtern genau an der Grenze, weil die zwei Namen je zwei Wörter zählen. Eine kürzere Fassung mit 11 Wörtern wäre: „Vier Karten haben neue Fotos, zum Beispiel Nelson Mandela und das Flugzeug.“ Dann fehlen Meitner und der Blauwal in der Aufzählung.
- „Neu sind …“ habe ich bewusst nicht geschrieben. Die kinder-redaktion hatte am 24.11. bemängelt, dass das „Was ist neu?“ doppelt.
- Die Kartennamen stehen so wie die Kartentitel in `app/world-catalog.json`: „Lise Meitner“, „Nelson Mandela“, „Blauwal“, „Das Flugzeug“.

**Quellen:**
- „haben neue Fotos“: Mandela und das Flugzeug haben heute kein Foto, im Katalog fehlt bei beiden `image`. Blauwal und Meitner bekommen ein anderes Foto: `blue-whale` wird durch `blue-whale-aerial` ersetzt, `lise-meitner` durch `lise-meitner-1953`. Das gilt erst nach dem Einbau.
- „von oben“: Das zeigt das Bild anim1754 selbst (https://commons.wikimedia.org/wiki/File:Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg).
- „Nebelwolke vom Ausatmen“: GREMM, Baleines en Direct, „What is spout?“ (https://baleinesendirect.org/en/discover/life-of-whales/behaviour/spout/).
- Das Datum von Mandela und die Frage, ob beide Wright-Brüder flogen, kommen im Text nicht vor.

**Offen:**
1. Der Eintrag gilt nur, wenn alle vier Fotos eingebaut werden. Fällt ein Bild weg, zum Beispiel Mandela wegen der Herkunft, muss der erste Satz angepasst werden.
2. Der Satz zum Blauwal hängt an zwei Dingen. Erstens muss die Bildunterschrift mit der Nebelwolke durch die Prüfung kommen. Zweitens muss die Wolke im Kartenausschnitt bei 320 px zu sehen sein (Punkt 4 unter „Offen“ im Bildtext-Entwurf).
3. **Was nach „Früher“ rutscht:** Oben stehen höchstens `OBEN_HOECHSTENS = 6` Einträge. Mit dem neuen Eintrag ganz oben rutscht `pflanzenfresser-profi` vom 01.12.2026 („Mehr Tiere bei „Wer frisst was?““) nach „Früher“. Oben stehen dann:
   - `vier-neue-fotos`
   - `leiste-frei`
   - `memory-namen`
   - `kompass-marke`
   - `nichts-springt`
   - `zurueck-im-spiel`
4. Alle drei Einträge vom 14.12. haben dasselbe Datum. Wo der neue Eintrag unter ihnen steht, entscheidet Claude. Ich schlage ganz oben vor.

## Was daraus wurde (Claude, 14.12.2026)

- Idee 1 (Echtheit im Museum): übernommen in `BACKLOG.md` (Phase 1, Punkt 23, „Vorgemerkt aus der Restbilder-Runde“: „Echtheit im Museum“), mit der Erklärung aus der Faktenprüfung (Reparatur nach dem Unfall, Stoff 1927 und 1985 erneuert; dass das Gerüst noch von 1903 ist, belegt keine Quelle).
- Idee 2 (wie Wale atmen): übernommen in `BACKLOG.md` (dieselbe Zeile: „Springbrunnen-Irrtum“), berichtigt: Bartenwale wie der Blauwal haben zwei Blaslöcher, nicht nur eines.
- „Für meine Anleitung“ 1 und 2: übernommen in `.claude/agents/karten-autor.md` („Bildtexte:“, „429“).
