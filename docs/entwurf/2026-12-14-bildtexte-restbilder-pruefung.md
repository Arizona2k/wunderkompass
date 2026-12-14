# Bildtexte für vier Restbilder: Prüfberichte (14.12.2026)

Geprüft wird der [Entwurf des `karten-autor`](2026-12-14-bildtexte-restbilder-entwurf.md) (Mandela, Lise Meitner, Blauwal, Wright Flyer; `alt_de`, `caption` und der Eintrag für „Was ist neu?“). Die Berichte stehen wörtlich darunter, ohne den Rahmen der Übergabe; im Faktenbericht sind die Überschriften eine Ebene tiefer gesetzt. Die Ideen und Anleitungs-Vorschläge zählt „Was daraus wurde“ der Reihe nach durch: zuerst die der Faktenprüfung (1 und 2), dann die der Kinder-Redaktion (3 und 4).

## Fakten

### Fakten: Bildtexte für vier Restbilder (Prüfung des Entwurfs `docs/entwurf/2026-12-14-bildtexte-restbilder-entwurf.md`, 14.12.2026)

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` bis Zeile 127 (Ende), den ganzen Entwurf, alle vier Karten vollständig (`app/world-catalog.json`), die alten Fotoeinträge `blue-whale` und `lise-meitner` (`app/world-photos.json`) und die Bildberichte vom 24.11. (`-mandela.md`, `-offene-fragen.md`, `-texte-fakten-pruefer.md`). Die vier Arbeitskopien unter /tmp/claude-0/s/544560271512/scratchpad/bilder/ habe ich angesehen, dazu die Ausschnitte (Hände bei Meitner, Kopf des Wals, Mitte des Flyers). Geändert habe ich nichts. Arbeitsdateien liegen in /tmp/claude-0/s/544560271512/scratchpad/fakten/.

#### 1. Nelson Mandela (`person-nelson_mandela`, `nelson-mandela-1994`)

- **alt_de** „Nelson Mandela lächelt. Er hat kurze graue Haare und trägt einen dunklen Anzug, ein hellblaues Hemd und eine gemusterte Krawatte.“
  - **Urteil:** stimmt. Das Bild zeigt ein leichtes Lächeln, kurze, grau melierte Haare, einen dunklen Anzug, ein hellblaues Hemd und eine Krawatte mit kleinem schwarz-weißem Karomuster.
- **caption** „Nelson Mandela bei einem Besuch in Washington, USA. Der Fotograf gibt als Datum Oktober 1994 an.“
  - **Urteil:** stimmt mit Einschränkung. In sich ist der Text nicht stimmig: Der Ort steht als Tatsache da, das Datum als Angabe des Fotografen. Beide stammen aber aus demselben Satz des Fotografen („From Wash D.C. Longworth building October 4, 1994“).
  - **Beleg, dass das Datum trägt (zwei unabhängige amtliche Quellen für genau diesen Tag und Ort):**
    - Office of the Historian, US-Außenministerium, https://history.state.gov/departmenthistory/visits/south-africa: „President Nelson Mandela – State visit. Arrived in the U.S. October 2; also visited New York City and addressed the U.N. General Assembly. Addressed joint meeting of Congress. – October 4–7, 1994“.
    - Library of Congress Information Bulletin vom 9.1.1995 (Wayback: http://web.archive.org/web/20250421212143/https://www.loc.gov/loc/lcib/9501/mandela.html): „On Oct. 4 President Nelson Mandela of South Africa visited the Library during a reception sponsored by the Congressional Black Caucus“. Die Kongressbibliothek steht am Capitol Hill, wie das Longworth-Gebäude.
    - Dieselbe Seite nennt den Amtsantritt: „on May 10, 1994 … sworn in as president“.
  - **Mein Urteil:** Der Fotograf nennt das Datum auf den Tag genau, und an genau diesem Tag ist Mandela amtlich am Capitol Hill belegt. Das reicht, um „1994“ als Tatsache zu schreiben. Dann stimmt auch „Da war er schon Präsident von Südafrika“: Er war seit dem 10.5.1994 im Amt, und es war ein Staatsbesuch als Präsident. „Bei einem Besuch“ stimmt ebenfalls, denn das Außenministerium nennt ihn „State visit“. Restrisiko: Die Aufnahme selbst könnte falsch datiert sein. Denkbar wäre etwa der Besuch im Juni 1990, und dann wäre der Präsidenten-Satz falsch. Dafür fand ich keinen Hinweis.
  - **Vorschlag:** „Nelson Mandela 1994 bei einem Besuch in Washington, USA. Da war er schon Präsident von Südafrika.“ Das passt zur Karte („wurde 1994 Präsident“, „im Mai übernahm … mit Mandela als Präsidenten“). Ob Claude „Washington, der Hauptstadt der USA“ schreibt, entscheidet die `kinder-redaktion`.
- **Hinweis im Entwurf zu „Mandela's first trip to the United States“ (ungenau):**
  - Der Satz steht in der Commons-Beschreibung („From Wash D.C. Longworth building October 4, 1994. Mandela's first trip to the United States.“). Auf der Flickr-Seite des Fotografen steht er heute nicht; dort steht nur „From Wash D.C. Longworth building October 4, 1994 © copyright John Mathew Smith 2001“. Das habe ich über WebFetch gelesen, und der Bericht vom 24.11. zitiert es genauso.
  - Als „erste Reise als Präsident“ gelesen stimmt der Satz sogar (laut Außenministerium Ankunft am 2.10.1994).
  - Nicht übernehmen ist richtig. Der Satz taugt aber nicht als Beleg dafür, dass sich der Fotograf irrt. Im JSON-`hinweis` steht „aus der Flickr-Beschreibung“; das sollte „aus der Commons-Beschreibung“ heißen.

#### 2. Lise Meitner (`person-lise_meitner`, `lise-meitner-1953`)

- **alt_de** „Schwarz-Weiß-Foto: Lise Meitner mit dunkler Mütze und dunkler Jacke lacht und zupft an ihrem Lederhandschuh.“
  - **Urteil:** stimmt. Ausschnitt geprüft: Ihre linke Hand steckt im Lederhandschuh, die Finger der bloßen rechten Hand ziehen an dessen Rand. Die Kopfbedeckung ist dunkel und hat keine Krempe; „Mütze“ passt zum üblichen Wortsinn (Kopfbedeckung ohne Krempe). Ob Kinder dabei an eine Strickmütze denken, entscheidet die `kinder-redaktion`. Sachlich falsch ist das Wort nicht.
- **caption** „Lise Meitner 1953 am Flughafen Wien. In Wien ist sie auch geboren.“
  - **Jahr und Ort:** stimmen nach der Quelle. Die ÖNB (https://onb.digital/result/BAG_2955727, per WebFetch) nennt: Titel „Bildnis Lise Meitner (1878-1968)“, Beschreibung „Am Flughafen Wien-Schwechat.“, Datierung „1953“, Sammlung „USIS - United States Information Services“. Einen unabhängigen Beleg für eine Wienreise 1953 fand ich nicht (Websuche ohne Treffer, die ANNO-Zeitungssuche war über den Proxy nicht erreichbar). Die Datierung beruht also auf der ÖNB, einer starken Archivquelle.
  - **Name des Flughafens 1953:** „Flughafen Wien“ ist als heutiger Name des Ortes für Kinder richtig genug, aber genau genommen nicht zeitgenau. 1953 war der Platz die britische „Royal-Air-Force-Station“ Schwechat. Ab März 1953 fertigte die österreichische „Austrian Handling Unit“ ab, die Wiener Flughafenbetriebsgesellschaft entstand im Dezember 1953 und übernahm im Januar 1954. BEA flog Wien-Schwechat schon 1946 an. Beleg: Austria-Forum, https://austria-forum.org/af/AEIOU/Flughafen_Wien_AG („installierte eine ‚Royal-Air-Force-Station‘“, „Ab März 1953 erfolgte die Abfertigung durch die österreichischen ‚Austrian Handling Unit‘“, „bereits 1946 flogen die BEA Wien-Schwechat an“).
  - **„In Wien ist sie auch geboren“:** Der Geburtsort stimmt. Wien Geschichte Wiki (Stadt Wien), https://www.geschichtewiki.wien.gv.at/Lise_Meitner: „* 7. November 1878 Wien“. Das „auch“ legt aber nahe, dass das Foto in Wien entstand; der Flughafen liegt in Schwechat in Niederösterreich (Austria-Forum: „befindet sich in der niederösterreichischen Gemeinde Schwechat“). Das ist klein, aber vermeidbar.
  - **Vorschlag:** „Lise Meitner 1953 am Flughafen von Wien. Geboren ist sie in Wien.“ Oder ohne Bezug auf den Ort des Fotos: „… am Flughafen Wien. Geboren wurde sie in Wien.“ Beides stimmt für 1953 und für heute.
  - **Karte:** Kein Widerspruch. Sie lebte 1953 in Schweden (Karte: „schwedisches Exil“).

#### 3. Blauwal (`animal-blue-whale`, `blue-whale-aerial`)

- **alt_de** „Ein Blauwal von oben im dunkelblauen Meer. Um seinen langen, blaugrauen Rücken schäumt weißes Wasser. Vorn steigt feiner Nebel auf, hinten sieht man die Schwanzflosse.“
  - **Urteil:** stimmt. Die Nebelwolke liegt am Kopfende und treibt nach links; die Schwanzflosse liegt oben rechts an der Oberfläche.
- **caption, Satz 2** „Die Nebelwolke entsteht, wenn er ausatmet.“
  - **Urteil:** stimmt. Es gibt eine stärkere Quelle als GREMM: NOAA Office of National Marine Sanctuaries, Stellwagen Bank, https://stellwagen.noaa.gov/visit/whalewatching/whale-behaviors.html. Dort steht: „A spout (or blow) is the cloud of air and condensed water vapor that forms when a whale exhales.“ Per curl vollständig gelesen.
  - Der Satz behauptet nicht, dass nur Atemluft in der Wolke steckt. Das ist gut, denn National Geographic nennt zusätzlich Schleim und Meerwassertröpfchen vom Blasloch.
  - Die Seite der Smithsonian (ocean.si.edu) war per curl und per WebFetch gesperrt (403).
  - **Vorschlag:** In `quellen` NOAA Stellwagen statt GREMM oder zusätzlich nennen.
- **caption, Satz 1** „Ein Blauwal, von oben aus der Luft fotografiert.“
  - **Urteil:** stimmt mit Einschränkung; vertretbar. Weder die NOAA Digital Library (https://www.noaa.gov/media/digital-library-photo/pl23anim1754jpg, per WebFetch: nur „Blue whale“, „NOAA's Ark“, keine Angaben zu Fotograf, Ort, Datum oder Flugzeug) noch Flickr noch Commons nennen ein Luftfahrzeug. Das Bild zeigt aber einen ganzen, etwa 25 m langen Wal steil von oben ohne Horizont, und das geht praktisch nur aus der Luft. Commons ordnet die Datei in „Aerial photographs of whales“ und „Whales spouting“ ein, das sind nur Einordnungen von Nutzern. Gegen Ort und Gerät hält sich der Satz richtig zurück.
- **Fund in der Nähe (Kein Bestandsschutz):** Der alte Eintrag `blue-whale` hat als alt_de „…; eine Wasserfontäne steigt über ihm auf.“ (`app/world-photos.json` Zeile 143, auch `app/world-index.json` Zeile 383). „Wasserfontäne“ bedient die typische Fehlvorstellung, dass Wale Wasser spritzen; nach NOAA ist es eine Wolke aus Luft und kondensiertem Wasserdampf. Bleibt der Eintrag in der Fotoliste oder im Index, sollte er heißen: „…; eine Wolke aus ausgeatmeter Luft steigt über ihm auf.“
- **Fund in Idee 2 des Entwurfs (falsch):** „Wale atmen Luft durch ein Loch oben am Kopf“ stimmt beim Blauwal nicht. NOAA Ocean Today, https://oceantoday.noaa.gov/whaleanatomy/, sagt: „all baleen whales have two blowholes“. Orca und Großer Tümmler haben eines. Kommt der Satz, dann so: „Wale atmen Luft durch Nasenlöcher oben am Kopf. Der Blauwal hat zwei davon.“

#### 4. Wright Flyer (`invention-airplane`, `wright-flyer-1903`)

- **alt_de** „Ein altes Flugzeug vor schwarzem Hintergrund. Es hat zwei lange, helle Flügel aus Stoff übereinander, dazwischen Holzstangen und Drähte. Dazu kommen ein kleiner Motor und zwei lange, schmale Propeller.“
  - **Urteil:** stimmt. Ich sehe Stoffflügel, Holzstreben, viele Drähte, einen dunklen Motor in der Mitte und zwei schmale graue Propeller; eine Pilotenfigur ist nicht zu sehen.
  - Die Smithsonian (s. u.) bestätigt: „one 12-horsepower Wright … engine driving two pusher propellers“, „Airframe: Wood“, „Fabric Covering: Muslin“.
- **caption** „Mit diesem Flugzeug flogen die Wright-Brüder 1903.“
  - **Urteil:** stimmt; beide Brüder flogen. Smithsonian NASM, https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000 (Kartenquelle, per curl gelesen): „At 10:35 a.m. the Flyer lifted off … Three more flights were made that morning, the brothers alternating as pilot. … With Wilbur at the controls, the fourth and last flight covered 255.6 m (852 ft) in 59 seconds.“
  - Der neue Stoff ändert daran nichts. Es ist dasselbe Objekt (A19610048000), und „mit diesem Flugzeug“ sagt nicht, dass jedes Teil von 1903 ist. Eine Ersatzfassung mit „flog Orville Wright“ ist nicht nötig.
- **caption** „Das Foto entstand 2022 in einem Museum in Washington, USA.“
  - **Urteil:** stimmt. Commons, https://commons.wikimedia.org/wiki/File:NASM-NASM2022-00100A-000001_I_1903_Wright_Flyer.jpg (per WebFetch): „Photography for a condition report on the 1903 Wright Flyer A19610048000 in the Wright Brothers Gallery 209 …“, Datum 5. Januar 2022, Smithsonian's National Air and Space Museum, Washington, DC, Foto Jim Preston, Herkunft 3d.si.edu.
  - Der schwarze Hintergrund ist wohl nachbearbeitet. Commons sagt dazu nichts; der Satz bleibt trotzdem richtig.
- **Kleine Ungenauigkeiten nur in den Hinweisen des Entwurfs (nicht in den Kindertexten):**
  - „Stoff 1927/28 erneuert“: Die Smithsonian schreibt „When the fabric was replaced in 1927“ und „preparing it for loan … in late 1926 and early 1927“; die Ausleihe nach London folgte 1928. Besser „1927 und 1985“.
  - „Das Gerüst ist das von 1903“ (Entwurf Zeile 104 und Idee 1, „Das Holzgerüst ist von 1903“) sagt mehr, als die Quelle trägt. Die Smithsonian nennt den Flyer nach dem 17.12.1903 „severely damaged“, nach dem Hochwasser von 1913 „submerged in water and mud for eleven days“, und 1916 „Orville repaired and reassembled the airplane“. Wie viel Holz ersetzt wurde, steht dort nicht. Für das „Stimmt das?“ aus Idee 1 schlage ich als Erklärung vor: „Nach einem Unfall wurde das Flugzeug repariert, und den Stoff auf den Flügeln haben Fachleute später erneuert.“

#### Karten gegen Texte

Bei keiner der vier Karten widerspricht ein Bildtext der Karte. Die Unterschriften nennen keine Antwort einer Hauptfrage.

#### Quellenlage

- Die Kartenquellen der Flugzeugkarte (Smithsonian NASM) tragen alle Aussagen zum Flyer direkt und sind die beste mögliche Quelle.
- Beim Blauwal sind die Kartenquellen (NOAA Fisheries, WWF) zum Blas stumm. NOAA Stellwagen ist als Beleg für die Unterschrift stärker als GREMM. Eine neue Kartenquelle ist nicht nötig; käme eine, gehört sie auch in `app/animal-inquiries.json`.
- Mandela: Die Bildangabe beruht auf dem Fotografen, ist aber durch Außenministerium und Library of Congress für diesen Tag und Ort gestützt.
- Meitner: ÖNB-Archivangabe, ohne zweite Quelle für 1953.

#### Nicht geprüft

- Eine zweite Quelle für Meitners Wienreise 1953: Die ANNO-Zeitungssuche brach über den Proxy ab, die Websuche fand nichts.
- Ob der Mandela-Scan gegenüber dem Original verändert ist und wer genau beim Empfang am 4.10.1994 dabei war.
- Smithsonian Ocean (ocean.si.edu) und die AMNH-Seite zu Blaslöchern: per curl und WebFetch 403. Ersatz waren NOAA Stellwagen und NOAA Ocean Today.
- Die Commons-API bremste mit 429; Dateiseiten habe ich per WebFetch gelesen.

#### Ideen

1. **„Stimmt das?“ beim Blauwal gegen die Fontänen-Fehlvorstellung:** „Wale spritzen beim Auftauchen Wasser aus dem Kopf.“, `isTrue: false`. Erklärung: „Die Wolke ist warme Atemluft. Draußen wird sie zu feinem Nebel.“ Quelle NOAA Stellwagen (oben). Nutzen: Das neue Foto zeigt genau diese Wolke, und die Fehlvorstellung ist verbreitet (sie stand sogar im alten alt_de).
2. **Konkrete Zahl auf der Flugzeugkarte:** Die Karte nennt nur „1903“. Die Kartenquelle selbst gibt kindgerechte Zahlen: erster Flug „12-second flight, traveling 36 m“, längster Flug am selben Tag 59 Sekunden und 255,6 m. Etwa: „Der erste Flug dauerte 12 Sekunden und ging 36 Meter weit.“ Nutzen: Kinder können sich 12 Sekunden und 36 Meter vorstellen (zum Beispiel eine Turnhallenlänge) und merken, wie klein der Anfang war.

#### Für meine Anleitung

1. **Bildtexte mit Datum oder Ort:** Prüfe die Angabe des Fotografen gegen amtliche Tagesbelege (Besuchslisten des Außenministeriums, Bulletins der Library of Congress, Archivkataloge). Lies Flickr-Original und Commons-Beschreibung getrennt und ordne jede Aussage der richtigen Stelle zu; Commons fügt oft Sätze hinzu, die beim Fotografen nicht stehen (Mandela, 14.12.2026).
2. **Zugänge, die hier gingen oder nicht gingen:**
   - Commons-API: 429, die Dateiseite per WebFetch ging.
   - NOAA Digital Library: curl bekommt ein Captcha (405), WebFetch geht.
   - stellwagen.noaa.gov, oceantoday.noaa.gov, airandspace.si.edu und history.state.gov: curl geht.
   - Alte loc.gov-Seiten: über `archive.org/wayback/available?url=…` oder webarchive.library.unt.edu per curl.
   - Gesperrt waren ocean.si.edu und amnh.org (beide Wege) sowie anno.onb.ac.at (Proxy bricht ab).

## Kinder

**Gesamteindruck: gut.** Die acht Texte sind kurz, genau und ehrlich. Sie beschreiben, was auf dem Foto wirklich zu sehen ist. Sechs Stellen sollten wir ändern:
- Ein Satz liest sich wie ein Amtstext (Mandela).
- Ein Wort kennen Kinder mit anderer Bedeutung: „angeben“ heißt für sie „prahlen“.
- Beim Blauwal steht „von oben“ doppelt.
- In der Wal-Unterschrift steht ein abstrakter Nebensatz.
- Ein Alt-Text endet auf einen Komma-Doppelsatz. Nach der Regel vom 24.11. sollen solche Sätze geteilt werden.
- Der Flyer-Alt-Text ist zu lang.

Ich habe alle vier Vorschauen im Scratchpad angesehen und die vier Karten ganz gelesen.

### Befunde je Text

**1. Mandela, caption** (`nelson-mandela-1994`)
- **Befund:** „Der Fotograf gibt als Datum Oktober 1994 an.“ hat zwei Probleme:
  - Es klingt nach Amtsdeutsch.
  - Kinder kennen „angeben“ als „prahlen“. Wenn man vorliest, ist „Der Fotograf gibt … an“ darum doppeldeutig.
- **Ist die Vorsicht nötig?** Ja, aber ein Wort reicht. Im Bestand steht dafür schon „wohl“ (Merian: „Gemalt hat es wohl ihr Stiefvater“).
- **Zu „Washington“:** Für 5- bis 10-Jährige ist das Wort ohne Inhalt. Dass sie es mit dem Bundesstaat verwechseln, kommt kaum vor; das ist eher ein Problem für Erwachsene. Bleibt die Stadt im Text, ist „der Hauptstadt der USA“ besser als nur „USA“. Dann versteht ein Kind auch, warum ein Präsident dorthin reist.
- **Vorschlag A (bevorzugt, ein Satz, 12 Wörter, Muster wie bei Goodall):** „Nelson Mandela bei einem Besuch in den USA, wohl im Oktober 1994.“
- **Vorschlag B (mit Stadt):** „Nelson Mandela bei einem Besuch in Washington, der Hauptstadt der USA. Das Foto ist wohl vom Oktober 1994.“ Die Sätze haben 11 und 7 Wörter.
- **Nicht nehmen:** „laut dem Fotografen“, denn Kinder hören „laut“ als „nicht leise“.
- **Nur möglich, wenn der `fakten-pruefer` das Datum für sicher genug hält:** „Da war er schon Präsident von Südafrika.“ als zweiter Satz. Für Kinder ist das spannender als der Monat. Es verbindet das Foto mit der Karte: Intro „wurde 1994 Präsident“, Tatsache „Präsidentschaft 1994–1999“. Wiederholt wird dabei nichts, denn die Aussage betrifft das Foto.

**2. Mandela, alt_de**
- **Befund:** passt. Der zweite Satz hat 17 Wörter und ist eine Aufzählung. Das liegt im Rahmen von 9 bis 20 Wörtern für Alt-Texte.
- **Vorschlag:** keine Änderung nötig. Wer kürzer will: „Nelson Mandela lächelt. Er hat kurze graue Haare. Er trägt einen dunklen Anzug, ein hellblaues Hemd und eine gemusterte Krawatte.“

**3. Meitner, alt_de** (`lise-meitner-1953`)
- **Befund:**
  - Das Subjekt steht weit vom Verb: „Lise Meitner *mit dunkler Mütze und dunkler Jacke* lacht“. Wer vorliest, muss den Satz zweimal ansetzen.
  - „dunkler … dunkler“ wiederholt sich.
- **Vorschlag:** „Schwarz-Weiß-Foto: Lise Meitner lacht und zupft an ihrem Lederhandschuh. Sie trägt eine dunkle Mütze und Jacke.“ Das sind 9 und 7 Wörter, rund 110 Zeichen.
- **Grund:** Was sie tut, kommt zuerst. Das ist das Lebendige am Bild. „Brosche“ habe ich bewusst weggelassen, das Wort ist für Fünfjährige unbekannt.
- **„Mütze“ oder „Hut“:** „Mütze“ bleibt. Ich habe das Bild angesehen: Es ist ein weicher, runder Filzhut ohne Krempe, mit Schleife und feinem Netz. Für Kinder hat ein „Hut“ eine Krempe (Sonnenhut, Zauberhut). Etwas Rundes, Weiches auf dem Kopf nennen sie „Mütze“. Die alte Unterschrift sagte auch „Mütze“. Erwachsene würden „Hut“ sagen, aber „Mütze“ ist nicht falsch.

**4. Meitner, caption**
- **Befund:** passt. „Flughafen Wien. In Wien …“ hängt Satzende und Satzanfang aneinander, das liest sich beim Vorlesen flüssig. Darum würde ich die Reihenfolge nicht auf das Bestandsmuster „…, 1953“ umstellen.
- **Zum Satz „In Wien ist sie auch geboren.“:** Er passt gut. Die Karte nennt nur Berlin und Schweden. Ein Kind hält Meitner sonst für eine Deutsche. Der Satz zeigt ihm, dass die Flucht 1938 von einer Österreicherin erzählt.
- **Vorschlag:** unverändert.

**5. Blauwal, alt_de** (`blue-whale-aerial`)
- **Befund:** „Vorn steigt feiner Nebel auf, hinten sieht man die Schwanzflosse.“ ist ein Komma-Doppelsatz. Nach der Regel vom 24.11. wird er geteilt. „Vorn“ allein ist von oben schwer einzuordnen: Wo ist beim Wal vorn?
- **Vorschlag:** „Ein Blauwal von oben im dunkelblauen Meer. Um seinen blaugrauen Rücken schäumt weißes Wasser. Vorn am Kopf steigt feiner Nebel auf. Hinten sieht man die Schwanzflosse.“
- **Grund:** „am Kopf“ zeigt die Richtung. Ohne „langen“ wird der Text kürzer. „blau“ steht dann noch dreimal, in Blauwal, dunkelblau und blaugrau. Das ist Beschreibung und darf bleiben.

**6. Blauwal, caption**
- **Befund:**
  - „von oben aus der Luft“ sagt dasselbe zweimal. Im Aufklapper der Startseite steht direkt darunter der Alt-Text mit „von oben“, dann steht es dreimal da.
  - „Die Nebelwolke entsteht, wenn er ausatmet.“ ist ein abstrakter Nebensatz. Er sagt nicht, wo die Wolke ist.
  - „Nebelwolke“ und „Nebel“ sind gut verständlich und besser als „Blas“. Beim Vorlesen hören Kinder „Blas“ als „blass“ oder denken an „Blase“.
- **Vorschlag:** „Ein Blauwal, aus der Luft fotografiert. Die Nebelwolke vorn macht er beim Ausatmen.“ Das sind 6 und 7 Wörter.
- **Grund:** Das Kind soll hinschauen, und „vorn“ schickt es zur Wolke. Mit dem aktiven Verb macht der Wal die Wolke selbst. Außerdem räumt der Satz nebenbei das Bilderbuch-Bild vom Wal auf, der Wasser spritzt.

**7. Wright Flyer, alt_de** (`wright-flyer-1903`)
- **Befund:** zu lang, mit 201 Zeichen und drei Sätzen. Die meisten Alt-Texte im Bestand haben einen Satz.
  - „vor schwarzem Hintergrund“ hilft niemandem, der das Bild nicht sieht.
  - „Dazu kommen“ ist ein Füllwort.
  - „lange“ steht zweimal.
- **Vorschlag:** „Ein altes Flugzeug: Zwei lange Flügel aus hellem Stoff liegen übereinander. Dazwischen sieht man Holzstangen, Drähte, einen kleinen Motor und zwei schmale Propeller.“ Das sind 11 und 12 Wörter, rund 165 Zeichen.
- **Zu „Propeller“:** passt. Kinder kennen das Wort von Hubschrauber und Spielzeug, und die Karte nennt es unter „Früher“.

**8. Wright Flyer, caption**
- **Befund:** „Das Foto entstand 2022 …“ bringt eine zweite Jahreszahl neben 1903. Kleine Kinder fragen sich dann: Welches Jahr gehört zum Bild? Für Kinder ist der Satz auch der langweiligste im ganzen Paket.
- **Zu „Wright-Brüder“:** passt, so schreibt es auch die Karte.
- **Vorschlag (bevorzugt):** „Mit diesem Flugzeug flogen die Wright-Brüder 1903. Der Pilot lag dabei auf dem unteren Flügel.“ Das sind 7 und 8 Wörter.
- **Grund:**
  - Kinder schauen danach selbst nach dem Platz, an dem der Pilot lag. Auf dem Foto sieht man in der Mitte des unteren Flügels die Holzschale.
  - Die Karte zeigt beim Bauplan „Cockpit“. Der Satz zeigt, dass es so etwas 1903 nicht gab.
  - Die Kinder-Redaktion hat diese Aussage am 24.11. schon gebilligt („Der Pilot flog im Liegen“).
  - Den Beleg prüft der `fakten-pruefer`. Ist nur Orville belegt: „Mit diesem Flugzeug flog Orville Wright 1903.“, der zweite Satz bleibt gleich.
- **Soll das Museum bleiben:** „Fotografiert wurde es 2022 in einem Museum in den USA.“ Lieber ohne „Washington“, wie bei Mandela A. „Heute steht es in einem Museum …“ nur, wenn der `fakten-pruefer` den heutigen Ort belegt.

**9. Passen die vier im Ton zueinander und zum Bestand?** Ja, mit den Änderungen oben.
- Bei Personen steht Name, Ort und Jahr (wie Goodall, Einstein, Darwin).
- Bei Tier und Gegenstand erklärt der Text etwas, das man auf dem Bild sieht (wie bei Mary Annings Hund Tray oder beim Kettenblatt am Fahrrad).
- Aus dem Ton fiel nur der Datums-Satz bei Mandela.
- Doppeltes mit den Karten gibt es nicht, außer beim Flugzeug: „Wright-Brüder 1903“ steht auf der Karte schon dreimal (Tatsache, `more[0]`, `why`). In der Unterschrift ist das trotzdem nötig, denn sonst weiß niemand, welches Flugzeug das ist.
- „Kurzfassung vorlesen“ liest die Bildtexte nicht mit. Hören kann man darum nichts doppelt.

### Nebenbefunde am alten Stand
- **`app/world-photos.json`, `blue-whale`, alt_de:** „eine Wasserfontäne steigt über ihm auf“. Das ist genau das falsche Bild aus dem Bilderbuch und widerspricht der neuen Unterschrift. Der Eintrag steht weiter in `world-photo-ids.json` und `world-index.json`. Bleibt er, dann besser so: „Der dunkle Rücken eines Blauwals taucht an der Meeresoberfläche auf. Über ihm steigt eine Wolke aus seinem Atem auf.“
- **Einstein, alt_de:** schreibt „Schwarzweißfoto“, alle anderen schreiben „Schwarz-Weiß-Foto“ (Meitner, Tagore). Das ist klein, aber uneinheitlich.
- **`invention-airplane`, `question.why`:** besteht wörtlich aus `paragraphs[0]` und `more[0]`. Das gehört zum bekannten Muster in BACKLOG Zeile 324, das bisher nur `more[0]`/`stages[2]` nennt. Bitte `why` dort mit aufnehmen.
- Mandela- und Meitner-Karte sind insgesamt weit über der Altersgruppe. Das steht schon im BACKLOG (Personenkarten, Phase 3), darum hier nicht einzeln.

### Vorschlag für `more` („Mehr erfahren“)
Nichts. Bildtexte haben kein `more`. Die Vorsicht beim Mandela-Datum und die Angaben zur Herkunft (Longworth Building, ÖNB, neuer Stoff 1985) gehören in `quellen` und `hinweis`, nicht in die Unterschrift.

### Unsicher
- Ich prüfe keine Fakten. Das betrifft „wohl Oktober 1994“ (Mandela), ob beide Brüder geflogen sind, die Lage des Piloten, „Heute im Museum“ und meinen Satz zum Wal, „macht er beim Ausatmen“. Der Blas enthält auch Tröpfchen vom Kopf, „beim Ausatmen“ bleibt trotzdem richtig.
- Ob die Nebelwolke bei 320 px im Ausschnitt bleibt (`focus`), weiß ich nicht. Ohne Wolke passt „vorn“ in Unterschrift und Alt-Text nicht mehr. Das prüft der `design-pruefer`.

### Ideen
1. **„Stimmt das?“ gegen den Spritz-Irrtum am Blauwal.** Satz: „Ein Wal spritzt Wasser aus dem Kopf wie ein Springbrunnen.“ (`isTrue: false`). Erklärung: „Die Wolke kommt vor allem aus seinem warmen Atem. Dabei fliegen auch einige Tropfen mit.“
   - **Anlass:** Das neue Foto zeigt die Wolke. Der alte Alt-Text sagt „Fontäne“. Im Bestand erklärt nichts das Atmen der Wale (der `karten-autor` hat 0 Treffer gefunden, ich habe nach „Fontäne“ gesucht).
   - **Nutzen:** Kinder vermuten etwas, prüfen es und sehen dann das Foto als Beweis.
   - Das schärft Idee 2 des `karten-autor`. Als Quelle reicht GREMM, und eine neue Kartenquelle muss dann auch in `animal-inquiries.json` stehen.
2. **Foto als Suchbild auf der Flugzeug-Karte:** Unter „Früher“ steht: „Frühe Flugzeuge waren leicht, offen und hatten Propeller.“ Dazu passt: „Schau aufs Foto: Wo ist das Cockpit?“, mit der Auflösung, dass der Pilot auf dem Flügel lag.
   - **Nutzen:** Hinschauen und vergleichen statt lesen. Der Bauplan der Karte zeigt nur ein modernes Flugzeug mit Cockpit und Triebwerk.

### Für meine Anleitung
1. **Unter „Wo die Texte liegen“ fehlen die Bildtexte.** Vorschlag für eine Zeile: „Bildtexte: `app/world-photos.json` (`alt_de`, `caption`, `label`). Anzeige in `app/world-media.tsx`: Die caption steht über der Nachweiszeile. Im Aufklapper der Startseite stehen caption und alt_de untereinander, darum nichts doppeln. Rahmen: Alt-Text 9 bis 20 Wörter je Satz, Komma-Doppelsätze teilen. Personen-captions nach dem Muster Name, Ort, Jahr. ‚Kurzfassung vorlesen‘ liest sie nicht.“ Diese Regeln standen bisher nur im Bericht vom 24.11.
2. **Bei „Wörter, die Kinder anders kennen“ auch trennbare Verben und Präpositionen nennen,** die Kinder mit Alltagsbedeutung hören: „angeben“ (prahlen), „laut“ (nicht leise), „wohl“ ist dagegen unproblematisch. Fund dieser Prüfung, Mandela-caption.

Dateien: /home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-restbilder-entwurf.md (geprüft), /home/user/wunderkompass/app/world-photos.json (Bestand, Nebenbefund `blue-whale`), /home/user/wunderkompass/app/world-catalog.json (Karten).

## Nachprüfung (Runde 2, 14.12.2026)

Beide Berichte stehen hier wörtlich; ihre Überschriften hat Claude eine Ebene tiefer gesetzt.

### Fakten, Runde 2 (Nachprüfung der geänderten Texte, 14.12.2026)

Kurzfassung: Alle zehn Texte stimmen. Für Text 7 habe ich einen freiwilligen Vorschlag („auf dem Bauch“). Geändert habe ich nichts.

1. **Mandela, caption** „Nelson Mandela 1994 bei einem Besuch in Washington, der Hauptstadt der USA. Da war er schon Präsident von Südafrika.“
   - **Urteil:** stimmt.
   - **Beleg Besuch:** Das US-Außenministerium nennt einen Staatsbesuch vom 4. bis 7.10.1994 (https://history.state.gov/departmenthistory/visits/south-africa).
   - **Beleg Tag und Ort:** Laut Library of Congress war Mandela am 4.10. am Capitol Hill: „On Oct. 4 President Nelson Mandela … visited the Library during a reception sponsored by the Congressional Black Caucus“ (http://web.archive.org/web/20250421212143/https://www.loc.gov/loc/lcib/9501/mandela.html).
   - **Beleg Präsident:** Dieselbe LOC-Seite nennt den Amtsantritt „May 10, 1994 … sworn in as president“.
   - Washington, D.C. ist die Hauptstadt der USA.
   - Restrisiko wie in Runde 1: Das genaue Aufnahmedatum steht nur beim Fotografen.

2. **Meitner, alt_de** „Schwarz-Weiß-Foto: Lise Meitner lacht und zupft an ihrem Lederhandschuh. Sie trägt eine dunkle Mütze und Jacke.“
   - **Urteil:** stimmt, am Bild und am Ausschnitt der Hände geprüft (linke Hand im Lederhandschuh, die bloße rechte zieht daran; dunkle Kopfbedeckung ohne Krempe, dunkle Jacke).

3. **Meitner, caption** „Lise Meitner 1953 am Flughafen Wien. Geboren wurde sie in Wien.“
   - **Urteil:** stimmt.
   - **Beleg Foto:** ÖNB, „Am Flughafen Wien-Schwechat.“, 1953, Sammlung USIS (https://onb.digital/result/BAG_2955727).
   - **Beleg Geburtsort:** „* 7. November 1878 Wien“ (https://www.geschichtewiki.wien.gv.at/Lise_Meitner).
   - „Flughafen Wien“ ist der heutige Name. Für Kinder ist das richtig genug, und das „auch“ ist weg.

4. **Blauwal, alt_de** „Ein Blauwal von oben im dunkelblauen Meer. Um seinen blaugrauen Rücken schäumt weißes Wasser. Vorn am Kopf steigt feiner Nebel auf. Hinten sieht man die Schwanzflosse.“
   - **Urteil:** stimmt, am Bild und am Ausschnitt des Kopfes geprüft. Der Nebel liegt am Kopfende, die Schwanzflosse oben rechts.

5. **Blauwal, caption** „Ein Blauwal, aus der Luft fotografiert. Die Nebelwolke vorn macht er beim Ausatmen.“
   - **Urteil:** stimmt.
   - **Beleg:** NOAA Stellwagen Bank: „A spout (or blow) is the cloud of air and condensed water vapor that forms when a whale exhales.“ (https://stellwagen.noaa.gov/visit/whalewatching/whale-behaviors.html).
   - „Aus der Luft“ zeigt nur das Bild, und das ist vertretbar (ganzer Wal steil von oben, kein Horizont). NOAA nennt kein Luftfahrzeug (https://www.noaa.gov/media/digital-library-photo/pl23anim1754jpg).

6. **Flyer, alt_de** „Ein altes Flugzeug: Zwei lange Flügel aus hellem Stoff liegen übereinander. Dazwischen sieht man Holzstangen, Drähte, einen kleinen Motor und zwei schmale Propeller.“
   - **Urteil:** stimmt (Bild geprüft).
   - **Beleg:** Smithsonian NASM: „Airframe: Wood“, „Fabric Covering: Muslin“, „one 12-horsepower … engine driving two pusher propellers“ (https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000).

7. **Flyer, caption** „Mit diesem Flugzeug flogen die Wright-Brüder 1903. Der Pilot lag dabei auf dem unteren Flügel.“
   - **Satz 1:** stimmt. NASM: „Three more flights were made that morning, the brothers alternating as pilot“ (URL wie bei 6).
   - **Satz 2:** stimmt.
     - National Park Service (Wright Brothers National Memorial), https://www.nps.gov/articles/wrightflyer.htm: „you would lie prone in a hip cradle designed to warp the wings and control the rudder“, außerdem „The engine was mounted to the right of the pilot's cradle“.
     - U.S. Centennial of Flight Commission, https://centennialofflight.net/wbh/wr_experience/controls/control/WBstory.htm: „The Wrights' controls of 1900-1905 were essentially the same design: the pilot lay down on the lower wing, facing the front of the aircraft. With his left hand he controlled the elevator in front, and, with a hip cradle, used his body to warp the wings.“
   - „Auf dem unteren Flügel“ ist genau der Wortlaut der Quelle und damit genau genug. Die Smithsonian-Objektseite selbst sagt nichts zur Lage des Piloten. Die Quelle für Satz 2 ist darum NPS oder Centennial of Flight, nicht die Kartenquelle.
   - **Vorschlag (freiwillig):** „Der Pilot lag dabei auf dem Bauch auf dem unteren Flügel.“ „Prone“ heißt bäuchlings, und so stellen sich Kinder nicht vor, dass er auf dem Rücken lag. Die Hüftschale muss nicht in den Text.

8. **Alter Eintrag `blue-whale`, alt_de** „Der dunkle Rücken eines Blauwals taucht an der Meeresoberfläche auf. Über ihm steigt eine Wolke aus seinem Atem auf.“
   - **Urteil:** stimmt. Ich habe `public/world/blue-whale.webp` angesehen: Rücken mit Blaslochwulst, darüber eine senkrechte Blassäule.
   - **Beleg:** NOAA Stellwagen wie bei 5. Die Fehlvorstellung von der „Wasserfontäne“ ist damit weg.

9. **„Was ist neu?“** Titel „Vier neue Fotos“, Text „Lise Meitner, Nelson Mandela, der Blauwal und das Flugzeug haben neue Fotos. Den Blauwal siehst du von oben, mit der Nebelwolke vom Ausatmen.“
   - **Urteil:** stimmt. Beleg für die Nebelwolke: NOAA wie bei 5. „Neue Fotos“ passt auch für Mandela und das Flugzeug, die bisher keines hatten.

10. **Einstein, alt_de** „Schwarz-Weiß-Foto“ statt „Schwarzweißfoto“
    - **Urteil:** stimmt. Beide Schreibweisen sind nach Duden zulässig, die neue ist die mit Bindestrich wie bei Meitner.
    - Geprüft habe ich wie erbeten nur die Schreibweise. Das Einstein-Bild selbst habe ich nicht angesehen.

**Nicht geprüft:** der Artikel der Smithsonian-Zeitschrift zur Hüftschale (smithsonianmag.com: 403 per curl). NPS und Centennial of Flight tragen den Satz auch ohne ihn.

Arbeitsdateien liegen unter /tmp/claude-0/s/544560271512/scratchpad/fakten/.

### Kinder, Nachprüfung Runde 2

Acht der zehn Texte passen. Zwei brauchen noch eine kleine Änderung: Nr. 8 und Satz 2 im Eintrag für „Was ist neu?“ (Nr. 9). Ich habe nur die geänderten Texte geprüft.

1. **Mandela, caption: passt.** „Lise Meitner 1953 am Flughafen Wien“ hat dieselbe Form, die beiden Unterschriften passen also zueinander. „schon“ verbindet das Foto sauber mit der Karte (Intro: „wurde 1994 Präsident“). Neues Doppeltes entsteht dadurch nicht.

2. **Meitner, alt_de: passt.**

3. **Meitner, caption: passt.** Ohne „auch“ behauptet der Text nicht mehr, dass das Foto in Wien entstand. „Geboren wurde sie in Wien.“ lässt sich gut vorlesen, weil der Satz mit „Wien“ endet und damit Satz 1 aufgreift.

4. **Blauwal, alt_de: passt.**

5. **Blauwal, caption: passt.** Das Bild wird ganz gezeigt, die Wolke ist darum immer zu sehen und „vorn“ stimmt.

6. **Flyer, alt_de: passt.**

7. **Flyer, caption: passt.** Das gilt, sobald Satz 2 belegt ist. „Der Pilot“ in der Einzahl ist richtig, weil bei jedem Flug nur einer flog.

8. **Alter Eintrag `blue-whale`: kleiner Vorschlag.**
   - **Problem:** Beide Sätze enden auf „auf“ („taucht … auf“, „steigt … auf“). Beim Vorlesen klingt das holprig. Außerdem ist „Meeresoberfläche“ ein langes Wort, und es geht auch ohne.
   - **Wortlaut:** „Der dunkle Rücken eines Blauwals taucht aus dem Meer auf. Darüber steigt eine Wolke aus seinem Atem hoch.“

9. **„Was ist neu?“**
   - **Titel „Vier neue Fotos“: passt** (15 Zeichen).
     - Unschön ist nur, dass „neu“ dann zweimal untereinander steht: unter der Seitenüberschrift „Was ist neu?“ und direkt neben „Unser neues Zeichen: ein Kompass“. Die Bedeutung ist dieselbe, es ist also kein Verstoß.
     - Wer es ändern will: „Frische Fotos für vier Karten“ (29 Zeichen).
   - **Satz 1: passt.**
     - Er sagt, was neu ist, und nennt die vier Karten. Damit grenzt er sich klar vom Eintrag „Neue Fotos und alte Bilder“ unter „Früher“ ab.
     - Mit 12 Wörtern liegt er an der Grenze, das geht für eine Aufzählung in Ordnung.
   - **Satz 2: bitte ändern.**
     - **Problem:** „Den Blauwal siehst du von oben, mit der Nebelwolke vom Ausatmen.“ fordert zum Hinschauen auf. Auf „Was ist neu?“ ist der Wal aber nicht zu sehen, dort steht nur das Lupen-Symbol aus `SYMBOLE`. Das verstößt gegen Punkt 10 meiner Prüfliste (Lehre „Kompass-Marke“).
     - Dazu kommt „Nebelwolke vom Ausatmen“: Das ist schwerfälliges Nominaldeutsch, und es verrät schon die Antwort, die auf der Karte erst das Foto zeigt.
     - **Wortlaut:** „Beim Blauwal erfährst du, woher die Nebelwolke über dem Wasser kommt.“
     - Der neue Satz hat 11 Wörter. Der ganze Text hat dann etwa 148 Zeichen und 2 Sätze.
     - **Grund:** Der Satz macht neugierig und schickt das Kind zur Karte. Er verspricht nichts, was auf dieser Seite zu sehen sein müsste.
     - Keine Lösung wird verraten. Tierdetektiv und Mini-Frage zum Walhai trennen Wal und Walhai zwar über das Atmen, ihre Hinweise sagen aber schon „größter lebender Fisch“ und „Kiemen“.
   - **Was nach „Früher“ rutscht:** Ich habe nachgezählt. Mit dem neuen Eintrag ganz oben rutscht `pflanzenfresser-profi` nach „Früher“, die übrigen fünf bleiben oben. Die Titel, die oben nebeneinander stehen, verwenden kein Schlüsselwort in anderer Bedeutung.

10. **Einstein, alt_de: passt.**

Dateien:
- `/home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-restbilder-entwurf.md` (Nachtrag ab Zeile 203)
- `/home/user/wunderkompass/app/kern/neuigkeiten.ts`
- `/home/user/wunderkompass/app/kern/neuigkeiten-ansicht.tsx`

## Nachprüfung (Runde 3, 14.12.2026)

Anlass: Die Design-Prüfung ([Bericht](2026-12-14-restbilder-designpruefung.md), Befund 5) fand „vorn“ in der Blauwal-Bildunterschrift mehrdeutig. Bericht der `kinder-redaktion`, wörtlich:

### Kinder, Nachprüfung Runde 3

**Urteil: kleines, aber echtes Problem. Bitte ändern.** Mein „passt“ aus Runde 2 (Nr. 5) hat nur geprüft, ob die Wolke zu sehen ist, nicht die zweite Lesart von „vorn“.

- **Warum:** Ein Kind hört „vorn“ und schaut zuerst nach vorn im Bild, also unten oder zu sich hin. Bei einem Luftbild gibt es kein klares Vorn, und der Wal liegt schräg. Wird „vorn“ an den Wal gebunden („am Kopf“), sucht das Kind dort und lernt nebenbei, dass der Wal oben am Kopf ausatmet.
- **Satz 2 neu:** „Die Nebelwolke am Kopf macht er beim Ausatmen.“
  - Der Satz hat 8 Wörter und lässt sich gut vorlesen.
  - Er spricht von Atem, nicht von einem Wasserstrahl, und passt damit zu den Blaslöchern oben auf dem Kopf.
- **Doppeltes mit dem Alt-Text:** Der Alt-Text sagt „Vorn am Kopf steigt feiner Nebel auf.“ Im Aufklapper „Foto & Quelle“ stehen beide Texte untereinander, und beide nennen dann die Wolke am Kopf. Neu ist in der Bildunterschrift das Ausatmen, darum lässt sich die Überschneidung vertreten. Den Alt-Text würde ich so lassen: „Vorn am Kopf“ und „Hinten … die Schwanzflosse“ beziehen sich dort klar auf den Wal.

**Für meine Anleitung:** Ortswörter in Bildtexten (vorn, hinten, oben, links) in zwei Lesarten prüfen: im Bild und am Tier oder Ding. Besonders bei Luft- und Schrägbildern sollen sie an ein Körperteil gebunden werden („am Kopf“ statt „vorn“). Anlass: Blauwal-Bildunterschrift, Restbilder-PR #156, 14.12.2026.

## Entscheidung (Claude, 14.12.2026)

Darstellung: alle vier Bilder ganz (`fit: contain`), wie 33 von 34 Personenfotos; sonst wäre Mandela im breiten Kartenkopf nur Stirn und Augen, und Wal und Flugzeug wären an den Enden abgeschnitten (Vorschau mit `scripts/foto-einbau.mjs --vorschau`). Label: „Foto“ bei Personen, bei Tier und Gegenstand keins (die Karte zeigt dann „Foto“), wie im Bestand.

| Text | Entwurf | Befund | Entscheidung |
|---|---|---|---|
| Mandela `alt_de` | 2 Sätze | Fakten: stimmt; Kinder: passt | unverändert |
| Mandela `caption` | „… Der Fotograf gibt als Datum Oktober 1994 an.“ | Fakten: 1994 amtlich belegt (Außenministerium, Library of Congress), Präsidenten-Satz richtig; Kinder: Amtsdeutsch, „angeben“ = prahlen, „der Hauptstadt der USA“ besser als nur „USA“ | „Nelson Mandela 1994 bei einem Besuch in Washington, der Hauptstadt der USA. Da war er schon Präsident von Südafrika.“ (Nachprüfung) |
| Meitner `alt_de` | 1 Satz, 15 Wörter | Fakten: stimmt; Kinder: Subjekt weit vom Verb, „dunkler“ doppelt | Vorschlag der Kinder-Redaktion (Nachprüfung) |
| Meitner `caption` | „… In Wien ist sie auch geboren.“ | Fakten: „auch“ legt Wien als Ort des Fotos nahe, der Flughafen liegt in Schwechat; Kinder: passt | „Lise Meitner 1953 am Flughafen Wien. Geboren wurde sie in Wien.“ (Nachprüfung) |
| Blauwal `alt_de` | 3 Sätze | Fakten: stimmt; Kinder: Komma-Doppelsatz teilen, „vorn“ ohne Bezug | Vorschlag der Kinder-Redaktion mit „Vorn am Kopf“ (Nachprüfung) |
| Blauwal `caption` | „… von oben aus der Luft … Die Nebelwolke entsteht, wenn er ausatmet.“ | Fakten: stimmt, Quelle NOAA Stellwagen statt GREMM; Kinder: „von oben aus der Luft“ doppelt, Nebensatz abstrakt | „Ein Blauwal, aus der Luft fotografiert. Die Nebelwolke am Kopf macht er beim Ausatmen.“ (Nachprüfung; „am Kopf“ statt „vorn“ aus Runde 3) |
| Flyer `alt_de` | 3 Sätze, 201 Zeichen | Fakten: stimmt; Kinder: zu lang, Hintergrund und Füllwort weg | Vorschlag der Kinder-Redaktion (Nachprüfung) |
| Flyer `caption` | „… Das Foto entstand 2022 in einem Museum in Washington, USA.“ | Fakten: beide Brüder flogen (Smithsonian); Kinder: zweite Jahreszahl verwirrt, Satz zum liegenden Piloten lädt zum Hinschauen ein | „Mit diesem Flugzeug flogen die Wright-Brüder 1903. Der Pilot lag dabei auf dem unteren Flügel.“ Satz 2 belegt (NPS, Centennial of Flight); „auf dem Bauch“ (freiwilliger Vorschlag der Faktenprüfung) nicht übernommen, weil „auf dem … auf dem“ beim Vorlesen holpert und die Kinder-Redaktion den Satz so freigab. Das Museum steht weiter in der Nachweiszeile |
| alter Eintrag `blue-whale` `alt_de` | „… eine Wasserfontäne steigt über ihm auf.“ | Fakten und Kinder: Fehlvorstellung, steht weiter im öffentlichen Bildnachweis | Nachprüfung: Fakten stimmt; Kinder: zweimal „auf“ am Satzende, „Meeresoberfläche“ lang. Übernommen: „Der dunkle Rücken eines Blauwals taucht aus dem Meer auf. Darüber steigt eine Wolke aus seinem Atem hoch.“ (gleicher Inhalt, keine dritte Runde) |
| Einstein `alt_de` | „Schwarzweißfoto“ | Kinder: uneinheitlich | „Schwarz-Weiß-Foto“ |
| „Was ist neu?“ | Entwurf des `karten-autor` (Nachtrag) | Fakten: stimmt; Kinder: Satz 2 fordert zum Hinschauen auf, obwohl dort kein Wal zu sehen ist, und verrät die Auflösung | Titel „Vier neue Fotos“; Text „Lise Meitner, Nelson Mandela, der Blauwal und das Flugzeug haben neue Fotos. Beim Blauwal erfährst du, woher die Nebelwolke über dem Wasser kommt.“ |
| Quellen in den Hinweisen | „Flickr-Beschreibung“, „1927/28“, „Gerüst von 1903“ | Fakten: „Commons-Beschreibung“, „1927 und 1985“, Gerüst nicht belegt | nur Hinweise, nicht in Kindertexten; in Idee 1 des `karten-autor` berücksichtigt (BACKLOG) |

## Was daraus wurde (Claude, 14.12.2026)

- Ideen 1 und 3 (Faktenprüfung, dort Idee 1; Kinder-Redaktion, dort Idee 1): übernommen in `BACKLOG.md` (Phase 1, Punkt 23, „Vorgemerkt aus der Restbilder-Runde“: „Springbrunnen-Irrtum“, „zwei Blaslöcher“), zusammen mit Idee 2 des `karten-autor`. Die Karte bekommt „Stimmt das?“ erst beim Ausrollen der Tierwelt, nicht in diesem Bilder-PR.
- Ideen 2 und 4 (Faktenprüfung, dort Idee 2; Kinder-Redaktion, dort Idee 2): übernommen in `BACKLOG.md` (dieselbe Zeile: „12 Sekunden, 36 Meter“, „Wo ist das Cockpit?“).
- „Für meine Anleitung“ 1 und 2 (Faktenprüfung): übernommen in `.claude/agents/fakten-pruefer.md` („Bildtexte mit Datum oder Ort“, „archive.org/wayback/available“).
- „Für meine Anleitung“ 3 (Kinder-Redaktion, dort 1): übernommen in `.claude/agents/kinder-redaktion.md` („Foto & Quelle“, „Name, Ort, Jahr“).
- „Für meine Anleitung“ 4 (Kinder-Redaktion, dort 2): übernommen in `.claude/agents/kinder-redaktion.md` („angeben“, „laut“).
- Nebenbefund `question.why` beim Flugzeug: in `BACKLOG.md` zum bekannten Muster der Erfindungskarten („`question.why` besteht beim Flugzeug wörtlich“).
- Runde 3, Vorschlag der Kinder-Redaktion für ihre Anleitung (Ortswörter): eingetragen in `.claude/agents/kinder-redaktion.md` („Ortswörter (vorn, hinten, oben, links)“).
