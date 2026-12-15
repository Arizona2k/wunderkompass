# Bildtexte Zeitreise Z3 und Z4: Nachprüfung, Runde 2 (15.12.2026)

Runde 2 nach `/textrunde`, Schritt 6: Nur die geänderten Texte aus den Abschnitten „Entscheidung“ in [Prüfung Z3](2026-12-15-bildtexte-zeitreise-z3-pruefung.md) und [Prüfung Z4](2026-12-15-bildtexte-zeitreise-z4-pruefung.md) gingen an das berührte Fach. Die Berichte stehen wörtlich darunter, nur ihre erste Zeile (Titel) fehlt. „Ideen“ und „Für meine Anleitung“ werden über die ganze Datei gezählt, in der Reihenfolge Fakten, Kinder, Stufen: Fakten Ideen 1 und 2 und Anleitung 1 und 2, Kinder Ideen 3 und 4 und Anleitung 3 und 4, Stufen Ideen 5 und 6 und Anleitung 5 und 6. Das war die letzte Runde (höchstens zwei); was offen blieb, entscheidet Claude unten.

## Fakten

Helfer: `fakten-pruefer` (opus / high), 15.12.2026, Stand `dd622e96`.

Vorher gelesen: `docs/fehler-nicht-wiederholen.md` bis Zeile 129 (Ende), meine Anleitung, in beiden Prüfdateien die Abschnitte „Fakten“ und „Entscheidung“. Im Repository habe ich nichts geändert. Arbeitsdateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/fakten-z34-r2/`.

**Ergebnis:** Alle elf Punkte stimmen. Nur bei Punkt 2 sollte sich der Wortlaut etwas ändern. Bei vier Karten fehlt die neue Quelle noch in `sources` (siehe „Quellenlage“).

### Z3

**1. history-holocaust, `more`:** „Die Nationalsozialisten, kurz Nazis, regierten Deutschland von 1933 bis 1945.“
- **Urteil:** stimmt.
- **Beleg:** USHMM (Kartenquelle), deutsche Fassung, https://encyclopedia.ushmm.org/content/de/article/introduction-to-the-holocaust: „Die Ära des Holocaust begann im Januar 1933, als Adolf Hitler und die NSDAP in Deutschland an die Macht kamen. Sie endete im Mai 1945 mit dem Sieg der Alliierten über Deutschland.“ Die Seite selbst nennt sie auch „Nazis“.
- Der Satz passt zu „Wann? Verfolgung 1933–1945“ auf der Karte.

**2. Stolperstein-Satz**
- **Urteil:** stimmt mit Einschränkung.
- **Wer es sagte:** stimmt, es war ein Schüler.
- **Wortlaut:** Der Satz der Entscheidung gibt das Zitat nur ungefähr wieder.
- **Beleg:** deutsche FAQ, https://www.stolpersteine.eu/wissenwertes/haufige-fragen: „Mittlerweile zitiert Gunter Demnig gern einen Schüler, der bei einer Verlegung nach der Frage eines Journalisten, ob man nicht über die Steine falle, antwortete: ‚Man fällt nicht über die STOLPERSTEINE, du stolperst mit dem Kopf und dem Herzen.‘“
- Ohne Anführungszeichen ist die Fassung als Wiedergabe ehrlich. Mit Doppelpunkt wirkt sie aber wie wörtliche Rede. Darum lieber nah am Original bleiben, ohne Anführungszeichen. Ein wörtliches Zitat mit dem Wechsel von „man“ zu „du“ würde Kinder verwirren.
- **Vorschlag:** „Ein Schüler hat einmal gesagt: Über die Steine fällt man nicht. Man stolpert mit dem Kopf und dem Herzen.“
- **Fehlende Quelle:** Die FAQ steht nicht in `sources` der Karte, dort ist nur das USHMM. Bitte die FAQ ergänzen, sonst fehlt der Satz in `more` eine Quelle.

**3. history-bronze, caption**
- **Urteil:** stimmt.
- **„Fundstücke aus Bronze“, „zusammen an einer Stelle“:** Commons nennt alle sieben Dinge im Bild als „Бронзовые предметы из Дербеденевского клада“ (Beile, Meißel, Sicheln, Beschlag, Pfeilspitze), also Bronzegegenstände aus einem einzigen Hortfund. Die Tafel im Bild sagt dasselbe.
- **„im heutigen Russland“:** Dergachev und Bochkarev 2002, Nr. 405–410: „Derbeden’/Дербедень, р-н Альметьевск, Татария. Rus.“ Aufbewahrt wird der Fund in Ufa, auch in Russland.
- **„über 3000 Jahre“:** Typ Derbeden 1400–1300 v. Chr. Auch die spätere Datierung „letztes Viertel des 2. Jahrtausends“ ergibt über 3000 Jahre.
- **„Sicheln … Gras und Getreide“:** ebenda, „для срезания травы и … злаковых растений“, also zum Schneiden von Gras und Getreide.

**4. history-ww1, caption**
- **Urteil:** stimmt.
- **„Soldat … im letzten Jahr des Krieges“:** Museumstext des Canadian War Museum (Abschrift auf Commons): „Cummings fought in France from 1916 to early 1918. He painted this work … between August and November 1918, while hospitalized with trench fever.“ Er lag also als Soldat im Lazarett (Grabenfieber, eine Krankheit aus dem Schützengraben).
- **„im November … anstecken“:** Royal Canadian Legion, https://www.legion.ca/remembrance/the-poppy: „millions of Canadians who wear the Legion’s lapel Poppy each November“ und „from October 24 until November 11“.
- **„an die Soldaten, die in Kriegen gestorben sind“:** Legion: „those who fell in battle“. Royal British Legion, https://www.britishlegion.org.uk/get-involved/remembrance/about-remembrance/the-poppy: „sacrifices of those who have served“. Die Legionen erinnern auch an die Lebenden, die gedient haben. Der Satz greift davon nur einen Teil heraus, das ist nicht falsch.

### Z4

**5. Lübeck, „Das … ist das Rathaus“**
- **Urteil:** stimmt, das Haus dient heute noch als Rathaus.
- **Beleg:** Geschäftsordnung der Bürgerschaft (Stand 27.06.2024), https://bekanntmachungen.luebeck.de/dokumente/d/1020/inline: „Die Sitzungen der Bürgerschaft finden in der Regel im Bürgerschaftssaal des Rathauses statt.“ Absender ist „Büro der Bürgerschaft, Rathaus, Breite Str. 62“.
- Wo der Bürgermeister sitzt, habe ich nicht eigens belegt. Für die caption reicht die Bürgerschaft.

**6. 1492, „Wie sie genau aussah, wissen wir nicht.“**
- **Urteil:** stimmt, ein Fachbeleg liegt vor.
- **Beleg 1:** Bericht der spanischen Marinekommission für den Nachbau von 1892 (Fernández Duro und Monleón), https://www.gutenberg.org/ebooks/24208:
  - „Reunidas las escasas referencias … se conjetura que las dimensiones de La Santa María debían de ser“: Aus wenigen Hinweisen werden die Maße nur vermutet.
  - „han tratado de reconstruir un tipo aproximado“: Sie haben versucht, einen ungefähren Schiffstyp nachzubauen.
  - Bei Schiffen sei mit dem Holz auch das Wissen über ihre Bauart verloren gegangen.
- **Beleg 2:** History.com (D. Roos, mit den Unterwasser-Archäologen J. Delgado und C. Beeker), https://www.history.com/articles/christopher-columbus-ships: „very little is known about the actual construction … of Columbus-era ships like the Niña, Pinta and Santa María beyond what’s written in Columbus’s diary and recorded in 15th-century ledgers“. Das Wrack ist nicht gefunden.
- Den Bericht von 1892 als Quelle nennen, History.com als zweite. Ein Ersatzsatz ist nicht nötig.

**7. Eisenbahn, „Die echte Lok steht heute in einem Museum.“**
- **Urteil:** stimmt.
- **Beleg:** Science Museum Group, Objekt co205767 (Abruf als JSON): `"ondisplay": "Locomotion, Main Hall"`, also im Museum Locomotion in Shildon.
- Die Kartenquelle (NRM-Blog vom Januar 2020) sagt dazu nichts Aktuelles. Darum die SMG-Seite als Quelle nehmen: https://collection.sciencemuseumgroup.org.uk/objects/co205767
- Laut Suchauszug (nicht selbst gelesen) sind bis 2030 Leihgaben nach Darlington geplant (Hopetown). „In einem Museum“ ohne Ortsnamen bleibt darum auch dann richtig. Keinen Ort nennen.

**8. Khipu, „Ausgebreitet ist es über einen Meter breit.“**
- **Urteil:** stimmt.
- **Beleg:** Cleveland Museum of Art, https://openaccess-api.clevelandart.org/api/artworks/1940.469: `overall: height 1.13, width 1.372` (Meter), „Overall: 113 x 137.2 cm“. Die Breite ist 137,2 cm.
- Auch die ältere Commons-Angabe (85 × 108 cm) liegt bei der Breite über 1 m.

**9. Rom-Hinweis**
- **Urteil:** stimmt.
- **Beleg:** pontdugard.fr, https://www.pontdugard.fr/fr/decouvrir/sentier-des-vestiges: „conduire l’eau jusqu’à Nîmes … depuis les sources d’Eure à Uzès … Sur près de 50 km“, also Wasser aus den Quellen bei Uzès, fast 50 km weit.
- **„Trinken und Waschen“:** https://www.pontdugard.fr/fr/decouvrir/histoire: „fontaines, thermes, eau courante dans les riches demeures“, also Brunnen, Bäder und fließendes Wasser in reichen Häusern.
- **„oft“:** Für Rom selbst kamen viele Leitungen aus Quellen. Das habe ich nur aus Fachwissen, Frontinus habe ich nicht selbst gelesen. Wegen „oft“ ist der Satz vorsichtig genug.
- **Fürs Wort:** In der App heißt „Quellen“ auch die Liste der Belege. Das Wort sollte die Kinder-Redaktion ansehen.

**10. Edison-Hinweis**
- **Urteil:** stimmt.
- **Belege:**
  - NPS (Kartenquelle), https://home.nps.gov/edis/learn/kidsyouth/the-electric-light-system-phonograph-motion-pictures.htm: „Light switches, electric meters, wiring – all these had to be invented too“ und „the muckers built and tested the different parts of the electric power system“. „Muckers“ war der Spitzname für Edisons Mitarbeiter.
  - NPS, https://www.nps.gov/edis/learn/historyculture/edison-biography.htm: „In September 1882, the first commercial power station, located on Pearl Street in lower Manhattan, went into operation providing light and power to customers“.
- Der Satz deckt sich fast wörtlich mit `surprise` der Karte.

**11. Rom-caption**
- **Urteil:** stimmt.
- **Beleg:** https://www.pontdugard.fr/fr/decouvrir/monument:
  - „Construit vers 50 après JC“, das sind rund 1976 Jahre, also „rund 2000“.
  - „pont-aqueduc construit par les Romains“: eine Aquäduktbrücke der Römer.
  - Laut https://www.pontdugard.fr/en/discover ist die Brücke „the most spectacular part“ einer 50 km langen Leitung. Das trägt „Teil eines Aquädukts“.
- **„weit weg von Rom“:** Luftlinie Nîmes–Rom rund 700 km, selbst nachgerechnet.

### Quellenlage
Die neuen Sätze stützen sich auf gute Quellen: USHMM, stolpersteine.eu, Dergachev und Bochkarev, die beiden Legionen, Lübecker Satzung, die Marinekommission von 1892, SMG, Cleveland, pontdugard.fr und NPS.

In `sources` der Karten fehlen diese Quellen noch:
- `history-holocaust`: stolpersteine.eu
- `history-rome`: pontdugard.fr
- `history-railway`: SMG co205767
- `history-voyages1492`: Gutenberg 24208

Die Pflicht „jede Aussage hat eine Quelle“ ist erst erfüllt, wenn sie dort oder im Bildnachweis stehen.

### Nicht geprüft
- **Met-Essay der Rom-Karte:** gab 429 (zu viele Anfragen).
- **Weitere Seiten:**
  - history.navy.mil NH-332: curl Verbindung abgebrochen, WebFetch 503.
  - ethw.org (Pearl Street): curl und WebFetch 403.
  - americanhistory.si.edu/lighting: 403.
  - Frontinus bei LacusCurtius: nur eine Teilseite geladen.
- **Sitz des Lübecker Bürgermeisters im Rathaus:** nicht eigens belegt.
- **Leihgaben der Locomotion nach Darlington 2026–2030:** nur aus einem Suchauszug.

### Ideen
1. **Aquädukt-Karte:** pontdugard.fr sagt „Il était enterré sur 90 % de son tracé“ (sentier-des-vestiges). Daraus wird ein Satz für Kinder: „Fast der ganze Weg der Leitung lag unter der Erde.“ Er belegt den Satz in `more` von `history-rome` („vieles verläuft nahe am Boden oder durch Tunnel“) mit einer Zahl und baut die Fehlvorstellung „Aquädukt = hohe Brücke“ ab.
2. **Mohn-Karte:** Laut Museumstext malte Cummings das Bild „while hospitalized with trench fever“. Ein Satz für Große wie „Er malte es, als er krank im Lazarett lag“ zeigt, dass Krieg auch Krankheit bedeutete. Die Kinder-Redaktion sollte prüfen, ob das für 5- bis 10-Jährige passt.

### Für meine Anleitung
1. **Zugänge:**
   - stolpersteine.eu hat die deutsche FAQ unter `/wissenwertes/haufige-fragen` (curl geht). Zitate einer deutschen Stelle immer im deutschen Original lesen, nicht in der englischen Übersetzung.
   - Für „steht heute in …“ geben Objekt-Datensätze den Standort: SMG mit `Accept: application/json` (Feld `ondisplay`), Cleveland-API (Felder `height` und `width` getrennt). Blogs sagen nur, was am Tag des Beitrags galt.
2. **Gesperrt oder unzuverlässig:** ethw.org und americanhistory.si.edu/lighting (403 auf beiden Wegen), history.navy.mil (Verbindung bricht ab oder 503). Ersatz für Edison: nps.gov/edis (curl geht). Alte Fachberichte (etwa zum Nachbau der Santa María 1892) gibt es oft als Volltext bei Project Gutenberg (`/cache/epub/<Nr>/pg<Nr>.txt`).

## Kinder

Helfer: `kinder-redaktion` (opus / high), 15.12.2026, Stand `dd622e96`.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` ganz (Zeilen 1 bis 129), meine Anleitung, beide Abschnitte „Entscheidung“ und meine Runde-1-Berichte. Gegengelesen habe ich die ganzen Karten in `app/world-catalog.json`, die Hinweise in `app/challenge-hints.json` und vier Fotos aus `.qa-output/foto-cache/` (Bronze, Hōkūleʻa, Khipu, Tikal).

### 1. Gesamteindruck: gut
Die zusammengeführten Fassungen sind kurz, wahr und ruhig im Ton. Die Funde aus Runde 1 sind behoben. Sieben Punkte passen. Vier brauchen eine kleine Änderung: ein Verb, das Kinder als „krank werden“ kennen (ww1), eine verdrehte Satzstellung (Edison), ein Genitiv eines unbekannten Worts (Rom) und ein Satz ohne Bezugspunkt im Alt-Text (Maya).

### 2. Befunde je Punkt

**Z3**

1. **Bronze-Hauptfrage: passt (Ergänzung empfohlen).** Die Frage ist kindgerecht. Beide Fallen widersprechen der Frage selbst, das ist für Entdecker in Ordnung. „aus Stein“ (Stoff) steht neben „stammt aus der Bronzezeit“ (Herkunft). Das ist unbedenklich, weil das Verb „stammen“ die Herkunft eindeutig macht, und „stammen“ steht auch in Falle 3. Die Frage steht aber direkt unter einem Foto mit lauter Bronzefunden, darunter Beilköpfe, die einem Hammer ähneln. Ein Kind sucht dann den Steinhammer im Bild.
   - Vorschlag: „Stell dir vor: Forscher finden einen Hammer aus Stein. Er stammt aus der Bronzezeit. Was passt dazu?“ Der Einstieg kennzeichnet die Lage als gedacht und lädt zum Mitdenken ein.
   - Nebenbefund (Kein Bestandsschutz): Nach der neuen Frage und dem neuen Hinweis stehen `why` und `wrongReasons` jetzt allein in Erwachsenensprache da („Zeitbezeichnung“, „zeitliche Einordnung“, „Werkstoff“). „Feuerstein“ kennen Kinder vom Feuerzeug oder von „Familie Feuerstein“. Vorschläge, Quelle ist jeweils Ashmolean wie auf der Karte:
     - `why`: „Auch in der Bronzezeit benutzten Menschen weiter Werkzeuge aus Stein. Bronze war neu, aber nicht überall.“
     - `wrongReasons[1]`: „Nicht jedes Ding war aus Bronze. Museen zeigen viele Funde aus Stein aus dieser Zeit.“
     - `wrongReasons[2]`: „Doch, das geht. Werkzeuge aus Stein wurden in der Bronzezeit weiter benutzt.“

2. **Bronze-caption: passt.** Das Foto bestätigt die Aussage: Vier lange, gebogene Klingen liegen gut sichtbar da. „Fundstücke aus Bronze“ liest sich eindeutig als Stoff, „im heutigen Russland“ eindeutig als Ort. Kein Satz hat mehr als 10 Wörter, kein „alle“ und kein „Stein“.

3. **Polynesien-caption: passt (kleine Verbesserung empfohlen).** „Dabei“ bindet Satz 3 an die Fahrt, und Satz 4 macht wahr, was das Foto zeigt. Das Foto passt dazu: Begleitboote, Berge, die Flagge Hawaiis. Bisher sagt erst Satz 4 mit „zurückkam“, wo die Fahrt begann.
   - Vorschlag, Satz 2: „Vor über 50 Jahren segelte es von Hawaii nach Tahiti.“ (10 Wörter). Satz 4 bleibt. So ist „zurück“ sofort klar, und das Kind lernt beim Blick auf die Berge: „Das ist Hawaii.“
   - Die Doppelung mit „Ganz einfach“ („keine Karte und keinen Kompass“) ist in Ordnung. Dort geht es um die alten Seefahrer, hier um den Nachbau.

4. **Titel „Über den Pazifik ohne Navi“: passt.** „Navi“ kennen schon Fünfjährige aus dem Auto („Das Navi sagt: links“). Es ist ein deutsches Alltagswort, und die Nachbarkarte `science-gps` nutzt es schon („Ein Handy oder Navi …“).
   - Die Alternative „ohne Kompass“ wäre schlechter: Der Kompass stünde dann dreimal oben (Titel, caption, „Ganz einfach“).
   - „Navi“ und „Navigation“ in der Frage teilen einen Wortstamm. Das schadet nicht, weil es Frage und Titel verbindet und in keiner Antwort steht.
   - Beim Einbau: „ohne GPS“ steht auch in `app/world-index.json`, `exports/content/world-index.json`, `exports/content/world-topics.json` und im Erzeuger `content/extend_world.py`.

5. **ww1-caption: ändern (Satz 2).** „stecken sich viele … an“ hören Kinder seit Corona als „sich mit einer Krankheit anstecken“. Im Satz neben „gestorben“ liegt diese Lesart nahe.
   - Neu: „In Kanada und Großbritannien tragen viele im November eine Mohnblume als Anstecker.“ (11 Wörter)
   - „Anstecker“ kennen Kinder als Button. Das Hauptwort sagt eindeutig, dass es keine echte Blume ist, und deckt „lapel poppy“ der Legion. Die Sätze 1 und 3 passen, der Ton ist ruhig und ohne Einzelheiten.

6. **Stolperstein-Satz in `more`: passt, mit Anführungszeichen.** Ohne Zeichen weiß ein Kind, das allein liest, nicht, ob der zweite Satz noch der Schüler sagt.
   - Neu: „Ein Schüler hat einmal gesagt: „Über einen Stolperstein fällt man nicht hin. Man stolpert mit dem Kopf und mit dem Herzen.““
   - Der Satz greift die caption auf („heißen Stolpersteine“) und passt in „Mehr erfahren“ für Große.
   - Ich empfehle, ihn als letzten Eintrag zu setzen, nach dem Satz zu den Nazis.

**Z4**

7. **Rom-caption: ändern (Satz 2, Grammatik).** Dass „Aquädukt“ hier nicht erklärt wird, passt. Der Titel „Wasserwege“ bereitet vor, und gleich danach fragt „Rate mal!“: „Wozu diente ein Aquädukt?“ Das unbekannte Wort macht neugierig. Im Genitiv „Teil eines Aquädukts“ ist es aber schwer zu lesen und hat eine andere Form als in Frage und Hinweis.
   - Neu: „Sie gehört zu einem Aquädukt und ist rund 2000 Jahre alt.“ (11 Wörter)
   - Inhaltlich gleich, und es passt weiter zu `more[0]` („Nicht jeder Abschnitt ist eine hohe Brücke“). Die Sätze 1 und 3 passen.

8. **Rom-Hinweis: passt.** Er nennt „Wasser“ nicht, teilt keinen Wortstamm mit „Nachrichten“, „senden“, „Raketen“ oder „starten“ und wiederholt die Frage nicht („Wozu diente“ gegen „Was brachte“). Satz 1 hat 13 Wörter, für einen Hinweis vertretbar.
   - Eigens markiert: „Quellen“ heißt in der App auch die Quellenliste der Karte. Neben „Trinken“ lesen Kinder aber sicher „Wasserquelle“, und das ist hier richtig.

9. **Edison-Hinweis: ändern (Satzstellung).** „Schafft so viel Arbeit ein Mensch“ stellt das Objekt vor das Subjekt. Kinder lesen das als „Schafft die Arbeit einen Menschen?“.
   - Neu: „Für helles Licht im Haus braucht es Lampen, Kabel, Schalter und Kraftwerke. Schafft ein Mensch so viel Arbeit, oder braucht es eine große Gruppe?“
   - Kein „allein“ oder „alles“ (alter Köder) und kein „Person“. „Mensch“ teilt den Wortstamm nur mit der richtigen Antwort, die dort aber nicht wörtlich steht.

10. **Khipu-caption: passt.** Das Foto zeigt den Khipu ausgebreitet wie einen Fächer, „ausgebreitet“ stimmt also. „Über einen Meter“ ist ein greifbares Maß. Satz 2 wiederholt den Inhalt von „Kurz erklärt“ teilweise („Hauptschnur“, „Schnüre“, „Knoten“). Er sagt es aber kindgerecht zum Bild, während der Absatz Erwachsenensprache nutzt („daran befestigte“). Das ist vertretbar. „Knoten“ steht auch in Falle 3. Ich stimme der Stufen-Prüfung zu, dass das nicht lockt: „geknotet“ steht schon in der Einleitung.

11. **Maya-alt: ändern (Satz 2).** „Von hier aus“ hat im Screenreader keinen Bezugspunkt: Wo ist „hier“? Wer das Bild sieht (Foto & Quelle), sieht die beiden Tempel dicht nebeneinander und halb überlappend. „Einer hinter dem anderen“ widerspricht dann dem Eindruck.
   - Vorschlag A, ohne neue Quelle: Satz 2 streichen. Der Alt-Text beginnt dann: „Zu sehen sind zwei hohe Tempel aus hellem Stein. Sie sind oben schmal und kantig. …“ Er ist wahr, und das falsche „nah beieinander“ ist trotzdem weg.
   - Vorschlag B, erklärt die Täuschung, braucht die Bestätigung des `fakten-pruefer` (Tempel I und II an den Seiten der Großen Plaza): „Im Bild wirken sie nah beieinander. Doch zwischen ihnen liegt ein großer Platz.“

### 3. Vorschlag für `more` („Mehr erfahren“)
Nur Punkt 6: den Stolperstein-Satz als letzten Eintrag bei `history-holocaust`, mit Anführungszeichen.

### 4. Unsicher
- Ob Kinder den Steinhammer wirklich im Bronzefoto suchen (Punkt 1). Das zeigt nur ein echter Test, darum ist „Stell dir vor:“ eine Empfehlung, kein Muss.
- Bei ww1 nennt die Nachweiszeile „Vivian Cummings“, und Vivian kennen Kinder als Mädchennamen, während die caption „Ein Soldat“ sagt. Das ist harmlos, ein Elternteil stolpert vielleicht beim Vorlesen. Ich ändere nichts.
- Die Wortstämme der Punkte 1, 5, 7 und 9 habe ich nur von Hand abgeglichen, nicht mit `koederFunde` gemessen.

### Ideen
1. **`science-gps` erklärt „GPS“ nicht.** Anlass: Der Titel „Wie findet GPS einen Ort?“ und die Einleitung („Satelliten senden ihre Position …“, Katalogzeile 8927 f.) nennen die Abkürzung nie mit einem Alltagswort. Erst „Ganz einfach“ sagt „Handy oder Navi“. Nutzen: Die Karte hängt in `related` an der Polynesien-Karte, die jetzt „Navi“ sagt. Ein Satz am Anfang der Einleitung, etwa „GPS hilft deinem Handy oder Navi, den Weg zu finden.“, verbindet beide Karten. Eine Quelle braucht der `fakten-pruefer`.
2. **Erklärungstexte nach Frage-Umbau mitziehen.** Anlass: Bei Bronze wurden Frage und Hinweis kindgerecht, `why` und `wrongReasons` blieben in Erwachsenensprache (Punkt 1). Nutzen: Was das Kind nach dem Tippen liest, passt im Ton zur Frage. Wird künftig eine Hauptfrage umgeschrieben, kommen `why` und `wrongReasons` derselben Karte in denselben Auftrag.

### Für meine Anleitung
1. Bei den Bildtexten ergänzen: „Die Mini-Frage (‚Rate mal!‘) steht direkt unter der caption. Nennt sie ein Ding, das das Foto nicht zeigt, sucht das Kind es im Bild. Dann die Lage als gedacht kennzeichnen (‚Stell dir vor:‘) oder das Ding vom Bild abgrenzen (Bronze, Z3).“
2. Beim Alt-Text ergänzen: „Blickwörter wie ‚von hier aus‘ oder ‚hier‘ haben im Screenreader keinen Bezugspunkt. Eine Aussage über Tiefe (‚hinter‘) gegen den sichtbaren Eindruck lesen, weil Foto & Quelle den Alt-Text auch Sehenden zeigt (Maya, Z4).“

## Stufen

Helfer: `stufen-pruefer` (opus / high), 15.12.2026, Stand `dd622e96`.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` ganz (128 Zeilen), dazu Stufen und Entscheidung in beiden Prüfdateien. Gemessen ist auf dem Stand `dd622e96`; dort ist noch nichts eingebaut. Für `koederFunde` habe ich den Block nach der Anleitung kopiert, mit `diff` als gleich belegt und mit `test-runtime` gestartet. Die neuen Texte habe ich nur im Speicher eingesetzt, an beiden Orten. Skripte: /tmp/claude-0/s/245646116875/scratchpad/n2/

**Ergebnis der Messung:** Vorher gibt es bei den 5 Karten 2 Köder (`history-bronze: gegenstands ~ gegenstand`, `history-electric_light: alles ~ alles`). Mit allen fünf neuen Texten sind es 0, in der Fassung der Karte und in der Fassung der Bank. Beide Einträge müssen aus `tests/fixtures/hinweis-koeder-bestand.json`, sonst schlägt die Prüfung „Eintrag trifft nicht mehr“ an.

Berichtigung zu meinem Runde-1-Bericht (Z3-2): Der Test verlangt nur `size >= BESTAND_HOECHSTENS - 5`. Den Wert um 2 zu senken folgt also der Regel im Kopf der Datei, der Test erzwingt es nicht.

Keine der fünf Karten hat eine Experten-Frage. Die Hinweise wirken nur auf Entdecker. Auf Profi und Experte spielen die Karten auch nur die Hauptfrage, und der Hinweis kommt dort nur auf Wunsch. Nur Bronze hat zusätzlich zwei Profi-Fragen, die nicht geändert wurden.

### 1. history-bronze

**Hauptfrage „Forscher finden einen Hammer aus Stein. Er stammt aus der Bronzezeit. Was passt dazu?“ (85 Zeichen): passt.**
- Die richtige Antwort bleibt richtig. Beide Fallen widersprechen jetzt der Tatsache in der Frage („Er stammt aus der Bronzezeit“). Damit ist die Frage für Entdecker gut machbar: Man muss nur erkennen, was zur Frage passt. Der Abstand zu den Profi-Fragen :material und :limits wird größer, das ist gut.
- **Ratemuster (alter Stand, nicht neu):**
  - Die richtige Antwort ist die einzige ohne Absolutwort („Jeder“, „grundsätzlich“).
  - Sie ist die kürzeste: 58 Zeichen gegen 60 und 65 bei den Fallen. Das ist knapp, also kein starkes Muster.
- **Muss eine Antwort angepasst werden?** Nein, weder für die Richtigkeit noch für einen Test.
- **Empfohlen später (BACKLOG, zusammen mit Z3-5):** Die Antworten sind beim Vorlesen jetzt schwerer als die Frage („bronzezeitliche Gegenstand“, „grundsätzlich“, „nebeneinander verwenden“). Vorschlag, gleiche Bedeutung:
  - richtig: „Man benutzte Bronze und daneben auch Stein.“ (43)
  - falsch: „Damals war jedes Ding aus Bronze.“ (33)
  - falsch: „Der Hammer kann nicht aus dieser Zeit sein.“ (43)
  - Wirkung: Nur noch die Falle 1 hat ein Absolutwort, und die richtige Antwort ist nicht mehr allein am kürzesten oder längsten. Gemessen 0 Köder zusammen mit dem Hinweis unten.
  - Bedingung: Das geht nur mit Alias. `tests/gespeicherte-antworten.test.mjs` prüft „Hauptfragen bleiben wörtlich“, darum braucht es einen Eintrag wie die Feinschliff-Aliase. Den Wortlaut prüft die `kinder-redaktion`.

**Hinweis „Bronzezeit ist nur der Name einer langen Zeit. Er sagt nicht, woraus jedes einzelne Ding gemacht war.“ (101 Zeichen): ändern.** Er verrät nicht zu viel, aber er passt schlecht zur neuen Frage:
- **„Er“ ist doppeldeutig.** Die neue Frage sagt direkt davor „Er stammt aus der Bronzezeit“, und dort meint „Er“ den Hammer. Im Hinweis soll „Er“ den Namen meinen. Ein Kind, dem vorgelesen wird, hört eher den Hammer. Das ist erst durch die neue Frage entstanden.
- **Die Wörter führen zu den Fallen.** Die Wörter des Hinweises stehen nur in den Fallen: „jedes … Bronze(zeit)“ in Falle 1, „nicht … Zeit“ in Falle 2. Den Widerspruch trägt nur das „nicht“, und kleine Kinder überhören es leicht. In der richtigen Antwort steht keines dieser Wörter. `koederFunde` sieht das nicht: „jedes“ und „jeder“ haben keinen gleichen Stamm aus 5 Buchstaben, und „bronzezeit“ steht in der Frage.
- **Zu abstrakt für Entdecker.** Name und Werkstoff zu trennen ist schon ein Gedanke für Profi. Der Hinweis sagt nur, was nicht gilt.

Vorschlag, an beiden Orten (`questionFeedback.hint` und `history-bronze:mini` `steps[0]`): **„Bronze war neu. Viele benutzten ihre Werkzeuge aus Stein trotzdem weiter. Was passt also zu dem Hammer?“** (103 Zeichen)
- Gemessen 0 Köder, mit den alten und mit den vorgeschlagenen Antworten. Nach Sinn gegen beide Fallen gelesen: Er bestätigt keine.
- Er nennt die richtige Antwort nicht wörtlich. Das Kind muss „neu“ und „weiter benutzt“ selbst zu „nebeneinander“ verbinden.
- „Damals“ habe ich mit Absicht weggelassen: Mit der vorgeschlagenen Falle „Damals war …“ wäre es ein Köder (gemessen).
- Quelle: Ashmolean, Absatz 3 der Karte („weiterhin viele Gegenstände aus Stein und Feuerstein benutzt“). Den `fakten-pruefer` kurz fragen, ob „Bronze war neu“ für den Anfang der Zeit als Vereinfachung trägt.

### 2. history-reunification:mini „Früher war Deutschland in Ost und West geteilt. Was geschah am 3. Oktober mit den beiden Teilen?“ (96 Zeichen): passt.
- 0 Köder. Kein gemeinsames Wort mit den Fallen „Kompass“ und „Mondlandung“, auch nach Sinn nicht.
- Er nennt „Wiedervereinigung“ nicht. Der Schritt „geteilt, dann zusammen“ hilft Entdeckern wirklich.
- Das Datum trägt auch in Kreuz und quer. Zur neuen Bildunterschrift („in der Nacht zum 3. Oktober“) gibt es keinen Widerspruch mehr.
- Die Karte hat kein `questionFeedback`, der Hinweis steht also nur an einem Ort.

### 3. history-polynesia:mini „Auf den Kanus gab es kein Gerät mit Strom. Wohin konnte man nachts und am Tag schauen?“ (86 Zeichen): passt.
- 0 Köder. Die Falle „Smartphone“ fällt weg. Bei „Zufall“ stützt der Hinweis nichts, weil „schauen“ auf Beobachten zielt.
- „Nachts“ führt zu den Sternen. „Am Tag“ lässt Sonne oder Wellen offen. Die Sonne ist keine Antwort, das stört also nicht.
- Er nennt die richtige Antwort nicht wörtlich: „schauen“ statt „beobachten“, keine Sterne, keine Wellen.
- Offen für die `kinder-redaktion` (schon in Runde 1): „Strom“ auf See als Meeresströmung. Ob Kinder ein Handy mit Akku als „Gerät mit Strom“ sehen, ist für die Antwort harmlos.

### 4. history-rome:mini (167 Zeichen): passt.
- 0 Köder. Er nennt „Wasser“ nicht wörtlich: „Trinken und Waschen“ und „Quellen“ führen dorthin, ein Denkschritt bleibt.
- Nach Sinn gegen „Elektrische Nachrichten senden“ gelesen: „Was brachte … in die Stadt“ könnte allein auch Nachrichten meinen, aber „also“ bindet es an „Trinken und Waschen“. Das Wort „Leitung“ von früher ist weg.
- „Raketen starten“ berührt er nicht.
- Er steht nur an einem Ort (kein `questionFeedback`).
- Nebenbei: „weit weg“ steht in der Bildunterschrift („weit weg von Rom“) und im Hinweis („Quellen weit weg“) mit anderem Bezug. Das ist harmlos und führt zu keiner Falle.

### 5. history-electric_light:mini (145 Zeichen): passt.
- 0 Köder. Der alte Köder `alles ~ alles` ist weg.
- Er nennt „Viele Menschen“ nicht wörtlich, sondern „große Gruppe“. Ein Wort teilt er mit der richtigen Antwort nicht.
- Fallen nach Sinn gelesen:
  - „Ein Mensch“ ruft die Falle „Eine einzige Person …“ auf, aber als Gegenteil. „So viel Arbeit“ macht die Wahl eindeutig, und das zuletzt gehörte „große Gruppe“ zeigt auf die richtige Antwort.
  - Für Entdecker ist das stark, aber erlaubt. Der alte Hinweis fragte genauso.
  - „Erst nach dem Internet“ berührt er nicht.
- Sinngemäß wiederholt er die `surprise` der Karte, das ist für einen Hinweis in Ordnung. „Kraftwerke“ prüft der `fakten-pruefer` (die Lampe 1879, das Kraftwerk Pearl Street erst 1882; „braucht es“ in der Gegenwart trägt das).

### Unsicher
- Ob Kinder bei Bronze über das „Er“ stolpern und ob sie Ost und West als „Teile“ verstehen, zeigen nur echte Kinder.

### Ideen
1. **Gleiches Absolutwort in Hinweis und Falle.** Ein Hinweis, der einer Verallgemeinerung widerspricht, wiederholt oft ihr Absolutwort („jedes“, „alle“, „nur“). Für Kinder, die das „nicht“ überhören, ist das eine Brücke zur Falle. `koederFunde` sieht solche kurzen Wörter nie.
   - Messung mit einem groben regulären Ausdruck über alle 287 Fragen aus `kartenFragen`: In 17 Fällen hat ein Hinweis ein Absolutwort, das in einer Falle steht, aber nicht in der richtigen Antwort. Beispiele: electric_light (alt), greece „alle“, okapi „allein“, mary_anning „jedes“, diffusion „alle“. Die Fälle sind noch nicht gesichtet.
   - Vorschlag: als Zusatzregel in die geplante Sichtung „Hinweis-Köder im Bestand“, mit einer Ausnahmenliste, die nur schrumpft.
2. Keine weitere.

### Für meine Anleitung
1. Bei Vorschlägen, den Wortlaut einer Hauptfrage-Antwort zu ändern, gleich dazuschreiben: Das geht nur mit Alias (`tests/gespeicherte-antworten.test.mjs`, „Hauptfragen bleiben wörtlich“), sonst ist es kein umsetzbarer Vorschlag. Anlass: Bronze, Runde 2.
2. Ändert sich eine Frage, den Hinweis neu gegen die neue Frage lesen, auch auf Fürwörter („Er“, „Sie“, „Es“), die sich auf die Frage beziehen können. `koederFunde` rechnet zudem die Wörter der Frage heraus, darum nach jedem Frage-Wechsel neu messen. Anlass: Bronze, „Er stammt“ in der Frage und „Er sagt“ im Hinweis.

## Entscheidung Runde 2 (Claude, 15.12.2026)

Richtig geht vor einfach. Diese Fassungen gelten für den Einbau Z3/Z4; was hier nicht steht, gilt wie in den Abschnitten „Entscheidung“ der beiden Prüfdateien.

| Text | Fakten | Kinder | Stufen | Entscheidung und Grund |
|---|---|---|---|---|
| bronze, Hauptfrage | – | passt; „Stell dir vor:“ empfohlen, sonst sucht das Kind den Steinhammer im Bronzefoto | passt, beide Fallen widersprechen der Frage | **Neu:** „Stell dir vor: Forscher finden einen Hammer aus Stein. Er stammt aus der Bronzezeit. Was passt dazu?“ Die Antworten bleiben wörtlich (gespeicherte Antworten). |
| bronze, Hinweis an beiden Orten | – | – | ändern: „Er“ ist nach der neuen Frage doppeldeutig, die Wörter führen zu den Fallen, zu abstrakt | **Neu an beiden Orten** (`questionFeedback.hint` und `history-bronze:mini`): „Bronze kam dazu. Viele benutzten ihre Werkzeuge aus Stein trotzdem weiter. Was passt also zu dem Hammer?“ „Kam dazu“ statt „war neu“: Die Stufen-Prüfung fragte selbst, ob „neu“ für die ganze lange Zeit trägt; „kam dazu“ sagt nur, was die Quelle belegt (Ashmolean, Absatz 3 der Karte). Gemessen mit dem Block der Stufen-Prüfung: 0 Köder mit den alten und mit den vorgeschlagenen Antworten. |
| bronze, `why` und `wrongReasons` | – | Erwachsenensprache („Zeitbezeichnung“, „Werkstoff“, „Feuerstein“) | – | **Neu:** `why` „Auch in der Bronzezeit benutzten Menschen weiter Werkzeuge aus Stein. Bronze kam dazu, aber Stein blieb.“ (statt „nicht überall“, das nach Orten klingt); `wrongReasons[1]` „Nicht jedes Ding war aus Bronze. Museen zeigen viele Funde aus Stein aus dieser Zeit.“; `wrongReasons[2]` „Doch, das geht. Werkzeuge aus Stein wurden in der Bronzezeit weiter benutzt.“ Quelle Ashmolean wie auf der Karte. |
| bronze, Antworten | – | – | später, nur mit Alias | Ins BACKLOG („Bronze-Antworten kindgerecht“), nicht in diesen Einbau. |
| bronze, caption | stimmt (Hortfund, Russland, über 3000 Jahre, Sicheln) | passt | – | Bleibt wie entschieden. |
| polynesia, caption | – | passt; Satz 2 besser mit Start | – | **Satz 2 neu:** „Vor über 50 Jahren segelte es von Hawaii nach Tahiti.“ So ist „zurück“ in Satz 4 sofort klar. |
| polynesia, Titel | – | „Navi“ passt | – | **Neu:** „Über den Pazifik ohne Navi“, auch in `app/world-index.json`, `exports/content/world-index.json`, `exports/content/world-topics.json` und im Erzeuger `content/extend_world.py`. |
| polynesia:mini, reunification:mini | – | – | passen, 0 Köder | Bleiben wie entschieden. |
| ww1, caption | stimmt | „stecken sich … an“ klingt nach Krankheit | – | **Satz 2 neu:** „In Kanada und Großbritannien tragen viele im November eine Mohnblume als Anstecker.“ „Anstecker“ deckt „lapel Poppy“ der Legion. |
| holocaust, `more` (Nazis) | stimmt (USHMM) | – | – | Kommt wie entschieden. |
| holocaust, `more` (Stolperstein) | stimmt mit Einschränkung: ohne Anführungszeichen, nah am Original | mit Anführungszeichen, sonst weiß das Kind nicht, wer spricht | – | **Ein Satz, als letzter Eintrag:** „Ein Schüler hat es einmal so gesagt: Über die Steine fällt man nicht, man stolpert mit dem Kopf und dem Herzen.“ „Es so gesagt“ kennzeichnet die Wiedergabe (keine Anführungszeichen, also kein falsches wörtliches Zitat), und weil es nur ein Satz ist, gehört alles zum Schüler. Quelle: FAQ von stolpersteine.eu. |
| rome, caption | stimmt | Genitiv „eines Aquädukts“ schwer | – | **Satz 2 neu:** „Sie gehört zu einem Aquädukt und ist rund 2000 Jahre alt.“ |
| rome:mini | stimmt; „Quellen“ an die Kinder-Redaktion | passt, „Quellen“ neben „Trinken“ eindeutig | passt, 0 Köder | Bleibt wie entschieden. |
| rome, `more` (Fakten, Idee 1) | „Fast der ganze Weg der Leitung lag unter der Erde.“ (pontdugard.fr: „enterré sur 90 %“) | – | – | **Kommt mit dem Einbau** als Satz in `more` von `history-rome`; er belegt den vorhandenen Satz zu Tunneln mit einer Zahl und baut „Aquädukt = hohe Brücke“ ab. Kurz, ohne Fachwort; eine dritte Prüfrunde wäre über der Grenze. |
| electric_light:mini | stimmt (NPS, Pearl Street 1882) | Satzstellung verdreht | passt, 0 Köder | **Neu:** „Für helles Licht im Haus braucht es Lampen, Kabel, Schalter und Kraftwerke. Schafft ein Mensch so viel Arbeit, oder braucht es eine große Gruppe?“ |
| khipu, caption | stimmt (Cleveland, 137,2 cm breit) | passt | – | Bleibt wie entschieden. |
| maya, alt_de | – | „Von hier aus … hinter“ ohne Bezugspunkt und gegen den Eindruck im Bild | – | **Vorschlag A:** Satz 2 fällt weg. Der Alt-Text beginnt „Zu sehen sind zwei hohe Tempel aus hellem Stein. Sie sind oben schmal und kantig.“ Wahr ohne neue Quelle. |
| medieval_cities, caption | Rathaus heute noch Rathaus (Geschäftsordnung der Bürgerschaft) | – | – | Fassung der Kinder-Redaktion bleibt. |
| voyages1492, caption | Fachbeleg liegt vor (Marinekommission 1892, History.com) | – | – | „Wie sie genau aussah, wissen wir nicht.“ bleibt; kein Ersatzsatz. |
| railway, caption | „steht heute in einem Museum“ stimmt (SMG, `ondisplay`) | – | – | **Endgültig** die Fassung der Kinder-Redaktion: „Die echte Lok steht heute in einem Museum.“ Ohne Ortsnamen, weil Leihgaben geplant sind. |
| Quellen in `sources` | fehlen bei vier Karten | – | – | Mit dem Einbau ergänzen: `history-holocaust` stolpersteine.eu (FAQ `/wissenwertes/haufige-fragen`), `history-rome` pontdugard.fr, `history-railway` SMG co205767, `history-voyages1492` Gutenberg 24208 und History.com. |
| Köder-Bestand | – | – | beide alten Einträge treffen nicht mehr | Mit dem Einbau aus `tests/fixtures/hinweis-koeder-bestand.json` streichen: `history-bronze: gegenstands ~ gegenstand` und `history-electric_light: alles ~ alles`; `BESTAND_HOECHSTENS` um 2 senken (Regel im Kopf der Datei). |

Offen nach zwei Runden, mit Absicht nicht nachgeprüft: der Bronze-Hinweis in der Fassung „kam dazu“ (gemessen, Sinn gegen beide Fallen gelesen), `why` und `wrongReasons` bei Bronze, der Aquädukt-Satz und der Stolperstein-Satz in einem Satz. Der `schluss-pruefer` liest sie im PR des Einbaus mit.


## Was daraus wurde (Claude, 15.12.2026)

- Idee 1 (Fakten, Aquädukt unter der Erde): kommt mit dem Einbau Z3/Z4, siehe Entscheidung.
- Idee 2 (Fakten, Cummings im Lazarett): nicht übernommen. Krankheit im Krieg ist für die Kleinen schwer, die caption ist schon bei drei Sätzen, und die Karte handelt vom Erinnern.
- Idee 3 (Kinder, GPS erklären): übernommen in `BACKLOG.md`: „GPS hilft deinem Handy oder Navi“
- Idee 4 (Kinder, Erklärungstexte mitziehen): übernommen in `.claude/skills/textrunde/SKILL.md`: „in denselben Auftrag, damit die Auflösung im Ton zur Frage passt“
- Idee 5 (Stufen, Absolutwort in Hinweis und Falle): übernommen in `BACKLOG.md`: „17 von 287“
- Idee 6 (Stufen): „Keine weitere“, nichts zu übernehmen.
- Anleitung 1 und 2 (Fakten): übernommen in `.claude/agents/fakten-pruefer.md`: „im deutschen Original“, „Objekt-Datensatz lesen“, „ethw.org“
- Anleitung 3 und 4 (Kinder): übernommen in `.claude/agents/kinder-redaktion.md`: „sucht das Kind es im Bild“, „keinen Bezugspunkt“
- Anleitung 5 und 6 (Stufen): übernommen in `.claude/agents/stufen-pruefer.md`: „dass das nur mit Alias geht“, „auch auf Fürwörter“
