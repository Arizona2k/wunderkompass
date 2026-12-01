<!-- Bericht des Helfers (Fakten-Prüfer) wie geliefert, 01.12.2026; Pfade im Scratchpad gelten nur in diesem Chat. -->

## Nachprüfung der Fakten: Fleisch-Paket 2, Entwurf 3 (Runde 2, nur das Geänderte)

`fakten-pruefer` (opus/high), 01.12.2026. Ich habe alle Quellen selbst mit curl, WebFetch oder Europe PMC geöffnet. Arbeitskopien liegen in `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fakten-fp2-r3/`. Im Repository habe ich nichts geändert.

**Kurz:**
- **F3 „Fast nur Krill“ ersetzen.** Die Falle ist nicht sicher falsch. Der Rückfall „Vor allem Insekten“ stimmt fachlich, ist aber in dieser Liste eine Obermenge von „Ameisen und Termiten“ (R4).
- F1, F4, F5, F6, E1, E2 und E6 passen.
- F2 ist tragbar, aber nur als ausdrückliches Restrisiko.
- **E10 geht als Erdteil-Regel nur für Eukalyptus und für Birke/Ahorn auf.** Bambus und Akazie sind auf fast allen Erdteilen heimisch.

---

### 1. F1 Waschbär (Entdecker) „Eukalyptusblätter“: passt
- ADW, die Kartenquelle (https://animaldiversity.org/accounts/Procyon_lotor/), nennt im ganzen Futterabsatz: „Plant foods vary from fruits to nuts, including wild grapes, cherries, apples, persimmons, berries, and acorns … peaches, plums, figs, citrus fruits, watermelons, beech nuts, and walnuts … corn“. Bei den Kategorien steht „Plant Foods: roots and tubers; seeds, grains, and nuts; fruit“. Blätter kommen nicht vor.
- Kalifornien: Eukalyptus ist dort gepflanzt, nicht heimisch. PROSEA (https://uses.plantnet-project.org/en/Eucalyptus_(PROSEA)) schreibt: „many species are being cultivated outside their natural distribution area, … continental Asia, tropical and subtropical Africa, southern Europe and South and Central America“.
- Einen Beleg, dass Waschbären Eukalyptusblätter fressen, habe ich nicht gefunden (Websuche, ohne Treffer). Das passt zur Koala-Quelle SDZ: „Most herbivores can't tolerate eucalypts“.
- Falsch ist die Falle also über „…blätter“ und über das Gift, nicht über den Ort. Das trägt.
- Hinweis zum alten Stand: Dieselbe Falle steht beim Waschbär auf Entdecker schon heute in `app/world-game-tier-fallen.json`.

### 2. F3 Papageitaucher (Profi) „Fast nur Krill“: ersetzen
- **Audubon (Kartenquelle):** „The diet of Atlantic Puffin adults (especially in winter) is poorly known; in addition to fish, it may include many crustaceans (such as euphausiid shrimp, mysids, copepods)“ (https://www.audubon.org/field-guide/bird/atlantic-puffin).
- **Neu und entscheidend:** Hedd et al. 2010, Aquatic Biology 9:13–22 (https://int-res.com/abstracts/ab/v9/n1/p13-22). Die Studie misst Isotope bei Papageitauchern vor Neufundland: „adult diets were composed largely of zooplankton during winter with a switch to capelin … in summer“.
  - „Fast nur Krill“ ist damit für erwachsene Tiere im Winter nicht widerlegt. Krill gehört zum Zooplankton.
  - Gegenbeispiel Färöer, Harris et al. 2015 (Zusammenfassung über `api.crossref.org/works/10.1111/ibi.12272`): „nereids (41%), large sandeel (23%) and other large fish (17%)“, Krebstiere in 35 % der Mägen. Die Winterkost ist also je nach Gebiet verschieden.
- Dazu kommt: `2026-11-30-fleisch-paket-pruefung-1.md`, Zeile 115, hat „Krill“ beim Papageitaucher schon als „Nie als Falle“ geführt. Die Falle kam also ein zweites Mal wieder (siehe Ideen).
- **Rückfall „Vor allem Insekten“: fachlich sicher falsch.**
  - ADW (https://animaldiversity.org/accounts/Fratercula_arctica/): „Animal Foods: fish, aquatic crustaceans“.
  - Audubon nennt Fische, Krebstiere, Weichtiere und Meereswürmer, keine Insekten.
  - **Aber:** In der Liste steht schon „Ameisen und Termiten“. Das ist eine Teilmenge von „Vor allem Insekten“, also R4. So hat es die Entscheidung H1 bei der Schleiereule selbst festgehalten. Das muss die Stufen-Prüfung klären.
  - Fachlich sicher falsche Alternativen ohne Wasserbezug wären zum Beispiel „Gräser und andere Pflanzen“ (Audubon und ADW nennen nur Tiere). „Hirsche und Wildschweine“ wäre Größen-Quatsch.

### 3. F4, F5, F6: passen
- **F4 Panda (Profi) „Vor allem Robben“** (die Falle gehört dem Eisbären): sicher falsch.
  - ADW *Ailuropoda* (https://animaldiversity.org/accounts/Ailuropoda_melanoleuca/): „Bamboo, the main source of pandas' diet (over 99%)“.
  - Smithsonian (Kartenquelle, https://www.nationalzoo.si.edu/animals/giant-panda): „70 to 100 pounds of bamboo each day“, Lebensraum in Bergwäldern in „Sichuan, Shaanxi and Gansu“, also weit weg vom Meer.
- **F5 Walhai (Profi) „Kaimane und Gürteltiere“** (die Falle gehört dem Jaguar): sicher falsch.
  - Georgia Aquarium (Kartenquelle, https://www.georgiaaquarium.org/animal/whale-shark/): „zooplankton, specifically sergestid shrimps and fish eggs, as well as krill, jellies, copepods … and small fishes“ und „Can only swallow small prey because its throat is very narrow“.
- **F6 Chamäleon (Entdecker) „Vorwiegend Pflanzen“** (die Falle gehört Gorilla und Orang-Utan): sicher falsch.
  - ADW (Kartenquelle, https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/): „insectivores, with a diet consisting of 88 to 100% arthropods“.
  - Der Rest von höchstens 12 % schließt „vorwiegend“ aus.

### 4. E1 Giraffe `futter` und E6 Kartensatz: passen
- „In Afrika haben Akazien spitze Dornen.“
  - SDZ (Kartenquelle, https://animals.sandiegozoo.org/animals/giraffe): „Their favorite leaves are from acacia trees. These trees have long thorns“.
  - Wikipedia (*Vachellia*, nur als Einstieg): „The genus in Africa has developed thorns to defend against being eaten“.
  - ⚠ **Fachwort:** Botanisch hat *Vachellia* Dornen (umgewandelte Nebenblätter), *Senegalia* hat hakige Stacheln. Für Kinder ist „Dornen“ richtig. Die Primärquelle (Kyalangalilwa 2013) war nicht abrufbar (core.ac.uk 403 über beide Wege).
- „Die Giraffe zupft die Blätter mit ihrer langen Zunge ab.“: stimmt als Verkürzung.
  - SDZ: „use their 18-inch (46-centimeter) tongue and prehensile lips to reach around the thorns“.
  - Die bisherige Auflösung („mit Zunge und beweglichen Lippen“) war genauer. **Vorschlag, falls die Länge es erlaubt:** „… mit Zunge und Lippen ab.“ (rund 163 Zeichen).
- „Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.“: stimmt. SDZ: „Giraffes also have thick, sticky saliva that coats any thorns they might swallow.“
- E6 „Mit der langen Zunge erreichen sie Blätter zwischen spitzen Dornen.“: stimmt (SDZ „reach around the thorns“).
  - Nebenstelle `app/animal-inquiries.json` (Giraffe): Die Antwort „Die lange bewegliche Zunge“ bleibt richtig.
  - Der Tausch „Zweigen“ → „Dornen“ in Frage, Feedback und Hinweis ist fachlich unbedenklich.

### 5. E2 Biber, Satz 3: passt
- Smithsonian (Kartenquelle, https://www.nationalzoo.si.edu/animals/beaver): „In cold climates, they spend the winter inside their lodge chamber, feeding on branches they have stored on the muddy pond floor as a winter food supply.“ Und: „in regions where ponds freeze over … under the ice … feeding off the cache they have gathered“.
- ADW (https://animaldiversity.org/accounts/Castor_canadensis/): „Logs and twigs are often stored underwater for winter feeding.“
- „Versenkt“ trifft „stored underwater / on the muddy pond floor“. Wie in Runde 1 gilt das Eis nur für kalte Gegenden; für Kinder vertretbar.

### 6. F2 Koala (Profi) „Akazienblätter“: tragbar nur als Restrisiko (Nr. 32), fachlich sicherer wäre Weg (b)
- Dass Koalas Akazienblätter fressen, ist nicht belegt. Ausgeschlossen ist es aber auch nicht. Eine Menge nennt keine Quelle.
  - Hindell et al. 1985 (Zusammenfassung über Crossref, doi 10.1071/wr9850137): „found mainly on Eucalyptus spp. but occasionally used Acacia spp.“ Das heißt: Koalas saßen in Akazien. Ob sie dort fraßen, steht nicht da.
  - Melzer et al. 2014 (doi 10.1071/AM13032): 34 Baumarten aus „three families and seven genera“, „most species were present in minor or trace dietary elements“. Die Gattungen werden in der Zusammenfassung nicht genannt; WebFetch auf den Volltext brachte sie auch nicht.
  - Sullivan et al. 2003 (doi 10.1071/WR00032), Mulga-Gebiet in Queensland, also mitten im Akazienland: „more than 90% of koala diet within the region consists of five eucalypt species“.
  - Übersicht „The role of Acacia in the diets of Australian marsupials“ (doi 10.1071/AM03121): Als Akazienfresser nennt sie Possums und Kängurus, keine Koalas.
  - NSW-Regierung (https://www.environment.nsw.gov.au/topics/animals-and-plants/native-animals/native-animal-facts/koala/koala-habitat): „Koalas feed primarily on the leaves of eucalyptus trees“, andere Arten „seasonal or supplementary food“, ohne Akazie zu nennen.
  - Ein Faltblatt der NSW Local Land Services soll Akazie unter „shade trees“ nennen, an denen Koalas auch fressen. **Nicht nachgelesen:** Der Link leitet auf eine tote Seite um.
- **Urteil:** Als Hauptfutter sicher falsch, als Spurenfutter möglich. Der Tipp „Was wächst dort?“ führt genau zur Akazie, denn sie ist die größte Pflanzengattung Australiens (ANBG, https://www.anbg.gov.au/acacia/: „close to 1000 of these are to be found in Australia“).
  - Bleibt die Falle, dann ausdrücklich in Nr. 32, mit dem Tipp als Grund.
  - Neu: Auch „Bambus“ in derselben Liste ist in Australien heimisch (Punkt 7). Den Bambus frisst der Koala laut SDZ nicht.

### 7. Für den geplanten Test E10: Heimatgebiete
- **Bambus:** heimisch in Asien, Afrika, Australien und Amerika.
  - Afrika: PROTA, *Oxytenanthera abyssinica* (https://uses.plantnet-project.org/en/Oxytenanthera_abyssinica_(PROTA)): „throughout tropical Africa outside the humid forest zone, from Senegal east to Eritrea, and south to Angola, Mozambique and northern South Africa“. Das liegt in der Savanne, also im Giraffengebiet. Dazu *Yushania alpina* (PROTA): „on mountains from southern Sudan and Ethiopia southwards to Malawi“.
  - Australien: *Bambusa arnhemica* ist im Australian Plant Census als Name angenommen (ALA, `bie-ws.ala.org.au/ws/species/Bambusa%20arnhemica.json`: „nameAuthority: APC“, nach Flora of Australia 44A, Erstbeschreibung 1886 „On the Daly-River“). Wikipedia (Einstieg): „one of three bamboo species native to Australia … Northern Territory“. **Den Heimatstatus selbst habe ich nicht in einer Primärquelle nachgelesen** (APC-Seite mit Captcha). Ob er im Koala-Gebiet wächst: nicht nachgelesen.
  - Nordamerika: USDA PLANTS, *Arundinaria gigantea*: „L48 … Native“.
  - Südamerika: Canavan et al. 2017 (PMC5499700): „South America has a rich native bamboo flora“.
  - Europa ohne heimischen Bambus: Eine Primärquelle habe ich nicht gefunden, nur Händlerseiten. Antarktis: BAS (https://www.bas.ac.uk/about/antarctica/wildlife/plants/) nennt nur „two species of flowering plant“, kein Bambus.
- **Eukalyptus:** heimisch in Australien und nahen Inseln.
  - PROSEA: „most of them endemic to Australia. Only 2 species are confined to the Malesian area (New Guinea, the Moluccas, Sulawesi, the Lesser Sunda Islands and the Philippines). Several species extend from northern Australia towards eastern Malesia.“
  - Heimisch also in Australien, Neuguinea, Ost-Indonesien und auf den Philippinen. Gepflanzt fast überall (Zitat bei Punkt 1).
- **Akazie im weiten Sinn** (*Acacia*, *Vachellia*, *Senegalia* und andere): heimisch in Afrika, Asien, Amerika und Australien–Pazifik.
  - WorldWideWattle (https://worldwidewattle.com/infogallery/distribution/): „distributed in tropical, subtropical and warm temperate parts of the world, namely, Africa, Asia, the Americas and the Australia – Pacific region“.
  - Tabelle (https://worldwidewattle.com/infogallery/species/): *Vachellia* Amerika 61, Afrika 75, Asien 33, Australien & Pazifik 9; *Acacia* im engen Sinn 1081 in Australien & Pazifik, 12 in Asien. Die Tabelle hat keine Spalte für Europa.
  - ⚠ **Fachwort:** In Deutschland heißt im Volksmund die Robinie „Akazie“ (NABU, https://www.nabu.de/natur-und-artenwissen/pflanzen-und-moose/pflanzenportraets/die-robinie-im-portraet: „Aus Nordamerika stammend“, „deshalb auch ‚Scheinakazie‘“). Laut USDA PLANTS ist sie in den USA „Native“, in Europa ist sie eingebürgert.
- **Birke und Ahorn** (Runde 1, Trees and Shrubs Online): Nordhalbkugel, Birke südlich bis Marokko und Florida, Ahorn bis Honduras und Nordafrika und „crossing the equator on Java“.
  - Nicht heimisch in Afrika südlich der Sahara, Australien/Ozeanien, Südamerika und der Antarktis.
  - ⚠ Das Dromedar („Afrika und Asien“) lebt auch in Nordafrika, wo Ahorn heimisch ist.
- **Nektar und Pollen:** überall, sogar in der Antarktis (zwei Blütenpflanzen, BAS). Als Ortsfalle taugt das nicht.

**Welche Erdteil-Regel sicher ableitbar ist:**
- Eukalyptus: nur bei „Australien / Ozeanien“ heimisch. „Asien“ gilt nur für die Inseln Südostasiens, nicht für China. Mit Erdteil „Asien“ würde der Panda fälschlich anschlagen.
- Birke/Ahorn: Sperre für Australien, Südamerika und Afrika südlich der Sahara. Felder wie „Afrika und Asien“ brauchen eine Ausnahme.
- Bambus: nur Europa und Antarktis sind auszuschließen. Die Giraffe auf Profi mit „Bambus“ und der Koala mit „Bambus“ schlagen zu Recht an. Fressen tun beide ihn laut Quellen nicht.
- Akazie: nur die Antarktis ist sicher auszuschließen, Europa nur botanisch (Robinie). Auch der Panda auf Profi und der Biber auf Profi mit „Akazienblätter“ würden anschlagen.
- **Fazit:** Der Erdteil ist für Bambus und Akazie zu grob. E10 sollte Paare (Tier und Pflanzen-Falle) gegen eine geprüfte Liste mit Quelle testen (Idee 1).

---

### Quellenlage
- Die Kartenquellen sind für alle geprüften Punkte gut: ADW, SDZ, Smithsonian, Georgia Aquarium und Audubon.
- Beim Papageitaucher reicht Audubon allein nicht. Die Winterkost steht erst in Hedd 2010 und Harris 2015.
- Für Pflanzenverbreitung haben PROTA/PROSEA, WorldWideWattle und USDA PLANTS getragen.

### Nicht geprüft
- Den Volltext von Melzer 2014 (welche sieben Gattungen) habe ich nicht gelesen. Das LLS-Faltblatt (Umleitung) und Kyalangalilwa 2013 sowie den UNEP-Bambusbericht (beide 403 über curl und WebFetch) auch nicht.
- Nicht belegt sind:
  - der Heimatstatus von *Bambusa arnhemica* in einer Primärquelle (APC mit Captcha),
  - ob Bambus im Koala-Gebiet wächst,
  - dass Europa keinen heimischen Bambus hat.
- Ob Zoo-Giraffen Bambus bekommen: Die Suche fand nur allgemeine Futterlisten, nichts zu Giraffen. Nicht belegt.
- Längen, Formen und R4 bei „Vor allem Insekten“ gehören zur Stufen-Prüfung.

### Ideen
1. **E10 als Paar-Liste statt Erdteil-Regel:** Der Test sammelt jedes Paar aus Pflanzenfresser und Pflanzen-Falle auf Entdecker und Profi. Jedes Paar muss in einer kleinen Liste mit Quelle und Urteil stehen („nicht heimisch“ oder „heimisch, frisst es nicht: Quelle“). Ein neues Paar wird rot, bis es geprüft ist. Anlass: Bambus und Akazie sind auf vier Erdteilen heimisch, eine Erdteil-Regel schlägt falsch an oder übersieht Fälle.
2. **„Nie als Falle“ wird zum dritten Mal verletzt:** „Krill“ beim Papageitaucher stand seit 30.11. auf der Liste und kam über einen Prüfervorschlag wieder. Die BACKLOG-Idee „Nie als Falle“-Liste mit Test (`docs/fehler-nicht-wiederholen.md`, „Abgelehnte Falle kam wieder“) sollte vorgezogen werden. Die Lehre gilt auch für Prüfer, nicht nur für den `karten-autor`.

### Für meine Anleitung
1. **Quellen für Pflanzenverbreitung, die gehen:**
   - PROTA/PROSEA über `uses.plantnet-project.org/en/<Art>_(PROTA)` (curl geht)
   - WorldWideWattle für Akazien (Artenzahlen je Erdteil)
   - USDA PLANTS über `plantsservices.sc.egov.usda.gov/api/PlantProfile?symbol=<Code>`
   - ALA `bie-ws.ala.org.au/ws/species/<Art>.json`

   Gesperrt sind APC (`id.biodiversity.org.au`, Captcha), core.ac.uk und wedocs.unep.org (403 über beide Wege).
2. **„Fast nur“ und „vor allem“ bei Tieren mit wechselnder Kost:** Jahreszeit und Alter getrennt prüfen (Winterkost der Erwachsenen, Kükenfutter). Isotopen- oder Mageninhalts-Studien suchen. Ein „poorly known“ in der Kartenquelle heißt „nicht sicher falsch“, nicht „frei für Fallen“. Vor jedem Urteil die „Nie als Falle“-Listen der Vorrunden durchsuchen.
