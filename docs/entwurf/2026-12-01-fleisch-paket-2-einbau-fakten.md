# Fleisch-Paket 2: Fakten-Prüfung beim Einbau (Paarliste E10, „Nie als Falle“ G9), 01.12.2026

Bericht des `fakten-pruefer`, unverändert übernommen (Arbeitskopien im Scratchpad gingen mit dem Chat verloren). Darunter die Entscheidung.

`fakten-pruefer`, 01.12.2026, Stand 93ffb19 auf claude/sleepy-ritchie-amr4s8. Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, meine Anleitung, Nachprüfung 3 Fakten (Abschnitte 6–8), Nachprüfung Fakten (Biber), die Prüfung (Nr. 32) und Entscheidungen 3 (E10, G9). Alle unten genannten Quellen habe ich heute selbst geöffnet, mit curl oder WebFetch. Arbeitskopien liegen unter `/tmp/claude-0/-home-user-wunderkompass/29c901d1-367d-57e5-bb1b-831023e5629d/scratchpad/fp-e10g9/`. Im Repository habe ich nichts geändert.

**Kurz:**
- **Vier Sätze in E10 sind falsch oder zu eng:** Giraffe × Bambus, Koala × Bambus, Panda × Akazie, Biber × Akazie. Bei Biber × Eukalyptus trägt die genannte Quelle den Satz nicht.
- **Giraffe × Bambus geht nicht als `lebensraum`:** Savannen-Bambus wächst im Giraffengebiet. Das Paar ist nur als Restrisiko tragbar, und Nr. 32 nennt es bisher nicht.
- **G9:** Alle Belege, die ich nachgelesen habe, stimmen sinngemäß. Drei Belege sind schwach (Löwe „robben“, „antilope“, Gepard „zebra“); dafür gibt es bessere Zitate aus den Kartenquellen. Es fehlen Einträge, die frühere Berichte als „nie“ nennen: Walhai, Schleiereule, Igel, Hummer, Krake, Panda, Waschbär.
- **Neu:** Die deutsche Kartenquelle des Löwen (WWF DE) nennt Insekten, Fische, Mäuse, Vögel, Aas, Krokodile und Seebären. Beim Gorilla nennt WWF DE Ameisen und Termiten.

---

### 1. Paarliste E10 (`tests/tier-futter-profi.test.mjs`, `PAARE`)

**Giraffe × Bambus (`lebensraum`): stimmt nicht**
- **Beleg:** Der Satz „Bambus wächst in Afrika vor allem in Bergwäldern“ ist falsch. PROTA, *Oxytenanthera abyssinica* (https://uses.plantnet-project.org/en/Oxytenanthera_abyssinica_(PROTA)): „distributed throughout tropical Africa outside the humid forest zone, from Senegal east to Eritrea, and south to Angola, Mozambique and northern South Africa“, „occurs in savanna woodland … extends little into semi-arid wooded grassland“. Dazu: „the fresh or dried leaves are used as fodder“ (Vieh).
- Das deckt sich mit dem Gebiet mehrerer Giraffen-Unterarten in der Baumsavanne.
- Was die Falle trotzdem falsch macht: SDZG Factsheet (https://ielc.libguides.com/sdzg/factsheets/giraffes/diet): „Acacia and Combretum spp. predominant“, „Rarely eat grass“, „Diet includes more than 100 plants“. Bambus ist ein Gras (PROTA: „Family: Poaceae“).
- Einen Beleg, dass Giraffen Bambus fressen (auch im Zoo), habe ich nicht gefunden (drei Suchen).
- **Urteil:** Sicher falsch ist die Falle nicht, nur ohne Beleg. Nr. 32 nennt das Paar nicht.
- **Vorschlag:** Grund `ausnahme`, Quelle „PROTA; SDZG ‚Rarely eat grass‘“, Nr. 32 ausdrücklich um Giraffe × Bambus erweitern (Claude entscheidet). Sonst die Falle ersetzen. Satz (179 Zeichen): „Savannen-Bambus wächst auch in Afrikas feuchten Baumsavannen (PROTA). Die Giraffe frisst laut SDZ vor allem Akazienblätter; Bambus ist ein Gras, und Gras frisst sie selten (SDZG).“

**Giraffe × Eukalyptusblätter (`erdteil`): stimmt**
- PROSEA (https://uses.plantnet-project.org/en/Eucalyptus_(PROSEA)): „most of them endemic to Australia. Only 2 species are confined to the Malesian area“; angebaut „in … tropical and subtropical Africa“.
- PROTA nennt sogar Plantagen von *Eucalyptus microtheca* im Sudan. Das Restrisiko steht schon in Nr. 32.

**Giraffe × Rinde von Birke und Ahorn (`erdteil`): stimmt mit Einschränkung**
- Für die freie Natur stimmt der Satz. Trees and Shrubs Online, *Betula*: „as far as Southern Spain, Sicily and Morocco“; *Acer*: „in Europe and North Africa“.
- **Einschränkung (nicht in Nr. 32):** Zoo-Giraffen bekommen Birken- und Ahornzweige (Zoo Schönbrunn, siehe Nachprüfung Fakten, Tabelle Giraffe P). Die Spielfrage lautet „Welche Beschreibung passt zur Nahrung? Tier: …“ (`app/world-game-bank.ts:63`), ohne „in der Natur“.
- **Vorschlag:** Den Zoo-Fall in Nr. 32 aufnehmen, oder „in der Natur“ in Frage oder Auflösung (siehe Ideen).

**Panda × Akazienblätter (`lebensraum`): stimmt mit Einschränkung (Satz zu grob)**
- Es gibt wilde Akazien im Pandagebiet von Sichuan, aber in heißen, trockenen Tälern unterhalb der Bambuswälder.
- Herbarbelege bei GBIF (api.gbif.org, Abfrage Senegalia/Acacia mit stateProvince=Sichuan):
  - *Acacia teniana* „Between the cities of Luding and Kangding along the Dadu River“, 1090 m, „xeric vegetation“
  - *Acacia oxyphylla* bei „O-pien Hsien“ (Ebian) und „Tung valley … arid region“
- WWF DE (https://www.wwf.de/themen-projekte/artenlexikon/grosser-panda/): „meist in einer Höhe von 1.500 bis 3.000 Metern“, „zu 99 Prozent von Bambus“.
- Die Flora of China war nicht abrufbar (eFloras: Cloudflare über curl, 403 über WebFetch; HUH-PDF: 503).
- **Vorschlag** (191 Zeichen, „vor allem“ statt „nur“, weil ich nur Herbarbelege gesehen habe): „Wilde Akazien wachsen in Westchina vor allem in heißen, trockenen Flusstälern (GBIF); der Panda lebt höher in kühlen Bambuswäldern und frisst zu 99 % Bambus (WWF). Restrisiko: Nr. 32.“ Grund `lebensraum` passt dann.

**Panda × Eukalyptusblätter (`erdteil`): stimmt**
- PROSEA: heimisch nur in Australien und Malesien, angebaut „in continental Asia“. Nr. 32 deckt das ab.

**Panda × Nektar und Pollen (`pflanzenteil`): stimmt mit Einschränkung**
- WWF DE: „nur gelegentlich … Blätter, Zweige und Wurzeln anderer Pflanzen oder Nagetiere und kleine Huftiere“. SDZG (Nachprüfung Fakten): „leaves, stems, roots, fruits, and barks in very small amounts“. Keine Quelle nennt Blüten, Nektar oder Pollen.
- „keine Blüten“ ist absoluter, als die Quellen es tragen.
- **Vorschlag** (137 Zeichen): „Der Panda frisst Halme, Blätter und Sprosse vom Bambus, selten andere Pflanzenteile, aber keinen Nektar und keinen Pollen (WWF DE, SDZG).“

**Koala × Bambus (`lebensraum`): stimmt mit Einschränkung (Satz trennt nicht)**
- Die heimischen Bambusarten wachsen tatsächlich im tropischen Norden:
  - *Bambusa arnhemica* nur im Northern Territory, 11–14° S (ALA, 93 Funde mit Koordinaten).
  - *Mullerochloa moreheadiana*: „Endemic to NEQ … lowland rain forest“ (RFK, https://apps.lucidcentral.org/rainforest/text/entities/mullerochloa_moreheadiana.htm).
  - *Neololeba atra*: „CYP and NEQ … understory plant in gallery forest and other types of rain forest“ (RFK, …/neololeba_atra.htm).
- **Aber:** Koalas leben auch im tropischen Norden. ALA-Funde reichen bis 16,5° S (Mareeba/Atherton, 145,4° O), also in dieselbe Gegend wie Bambusfunde bei 17,2° S/145,5° O. Was beide trennt, ist der Lebensraum (Regenwald gegen Eukalyptuswald).
- SDZ (https://animals.sandiegozoo.org/animals/koala): „living in forests of eucalypt trees“, „Koalas eat only eucalypt leaves.“
- **Vorschlag** (162 Zeichen): „Australiens wenige heimische Bambusarten wachsen im Norden im Regenwald (RFK, ALA); der Koala lebt in Eukalyptuswäldern und frisst laut SDZ nur Eukalyptusblätter.“ Damit ist die Falle tragbar. Nr. 32 nennt das Paar nicht; mit diesem Satz ist das auch nicht nötig.

**Koala × Rinde von Birke und Ahorn (`erdteil`): stimmt**
- Trees and Shrubs Online (siehe oben). Bergahorn ist in Australien nur eingeführt (ALA, Nachprüfung Fakten).

**Koala × Akazienblätter (`ausnahme`, Nr. 32): stimmt**
- Sullivan et al. 2003 (Crossref, doi 10.1071/WR00032, Mulga-Gebiet): „more than 90% of koala diet within the region consists of five eucalypt species“.
- Melzer et al. 2014 (doi 10.1071/AM13032): „three families and seven genera … most species were present in minor or trace dietary elements“.
- Die Quellenangabe im Test trifft das.

**Honigbiene × Bambus (`pflanzenteil`): stimmt mit Einschränkung**
- Der Satz stimmt.
- Nebenbefund: Honigbienen besuchen blühenden Bambus. Ruiz-Sánchez et al. 2017, Plant Syst. Evol. 303:51–59, doi 10.1007/s00606-016-1351-1 (Zusammenfassung über AGRIS, https://agris.fao.org/search/en/records/65df39444c5aef494fe0f4be): Besucher „one from tribe Apini (Apis mellifera)“.
- Bambus blüht selten. Das Restrisiko ist sehr klein, eine Änderung ist nicht nötig.

**Honigbiene × Eukalyptusblätter (`pflanzenteil`): stimmt.**

**Honigbiene × Akazienblätter (`pflanzenteil`): stimmt mit Einschränkung**
- PlantNET NSW (https://plantnet.rbgsyd.nsw.gov.au/PlantNet/wattle/nectar.html): „Acacia flowers do not produce any nectar. However, the leaf and phyllode glands do secrete a nectar … ants, bees, butterflies and other insects have been observed feeding on these secretions.“
- Bienen holen also Nektar an Akazienblättern. Die Blätter fressen sie nicht; die Falle bleibt falsch.
- **Vorschlag** (genauer): „Bienen holen an Akazien Pollen und etwas Nektar, die Blätter selbst fressen sie nicht.“

**Biber × Nektar und Pollen (`pflanzenteil`): stimmt**
- ADW (https://animaldiversity.org/accounts/Castor_canadensis/) und Smithsonian: Rinde, Zweige, Blätter, Wasserpflanzen.

**Biber × Eukalyptusblätter (`erdteil`): stimmt mit Einschränkung (Quelle)**
- Der Satz stimmt, aber PROSEA nennt weder Kalifornien noch Nordamerika („continental Asia, … Africa, southern Europe and South and Central America“).
- Richtige Quelle: USDA PLANTS, Gattung *Eucalyptus* (Symbol EUCAL): „L48 … Introduced“.
- **Vorschlag:** Quelle im Satz „(USDA PLANTS)“ statt „(PROSEA)“.

**Biber × Akazienblätter (`lebensraum`): stimmt nicht im Wortlaut, als Restrisiko tragbar**
- „nur im trockenen Süden“ ist zu eng. Nach GBIF-Fundorten in den USA:
  - *Vachellia farnesiana*: Texas, Florida, Louisiana
  - *Acaciella angustissima*: Texas, Arizona, Oklahoma, Arkansas, Louisiana, Missouri, Kansas
  - *Senegalia greggii*: Kalifornien, Arizona, Nevada, Texas
- USDA PLANTS: *Acaciella angustissima* und *Senegalia greggii* „L48 Native“, *Robinia pseudoacacia* „L48 Native“.
- Biber leben auch in Texas, Arizona und Florida. Der Lebensraum trennt also nicht sauber.
- Einen Beleg, dass Biber Akazien oder Robinien fressen, habe ich nicht gefunden (zwei Suchen).
- **Vorschlag:** Grund `ausnahme`, Quelle „GBIF/USDA PLANTS; kein Fraßbeleg“, Nr. 32. Satz (187 Zeichen): „Akazien wachsen in Nordamerika nur im Süden (GBIF, USDA); der Biber frisst laut Kartenquellen vor allem Pappel, Espe, Weide, Birke und Ahorn. Die Robinie („Akazie“) ist im Osten heimisch.“

**Hinweis zu Nr. 32:** Nr. 32 nennt: Giraffe P Eukalyptus, Koala P Akazie, Panda P Akazie/Eukalyptus, Chamäleon Akazie, Biber P Akazie/Eukalyptus. Nicht genannt sind Giraffe × Bambus und Giraffe × Birke/Ahorn (Zoo). Diese zwei sollten hinein, wenn sie bleiben.

---

### 2. „Nie als Falle“ G9 (`tests/fixtures/nie-als-falle.json`)

**Papageitaucher: alle Einträge stimmen**
- **würmer / wurm / plankton / wirbellos:** Audubon (https://www.audubon.org/field-guide/bird/atlantic-puffin), heute gelesen: „in addition to fish, it may include many crustaceans (such as euphausiid shrimp, mysids, copepods) as well as mollusks and marine worms“.
- **krill:** Hedd et al. 2010 (https://int-res.com/abstracts/ab/v9/n1/p13-22): „adult diets were composed largely of zooplankton during winter“.
- **krebs / tintenfisch:** Harris u. a. 2015 (Crossref, doi 10.1111/ibi.12272): „20 species of fish, six species of crustacea and single species of polychaete, chaetognathid and squid“.
- **weichtier:** Audubon „mollusks“.
- Das neu abgeleitete „krebs“ ist richtig gewählt. Die Teilwörter treffen „Krebse“ und „Krebstiere“.

**Eisbär: alle Einträge stimmen**
- WWF DE (https://www.wwf.de/themen-projekte/artenlexikon/eisbaer/), heute gelesen: „An Land umfasst das Beutespektrum der Eisbären selten auch Moschusochsen, Rentiere, kleine Nagetiere, Seevögel, Schalentiere und Fisch. Zudem … von Eiern, Seetang, Beeren und andere Pflanzenteile“. Dazu: „Walrosse, Narwale und Belugawale“ und „Aas, beispielsweise Walkadaver“.
- Russell 1975 und Gormezano 2013 habe ich nicht neu gelesen. Die Zitate stimmen mit Nachprüfung 1, Nr. 4b und 5/6, überein.
- „ausser: vor allem“ bei fisch, pflanz und insekten entspricht Nachprüfung 1.
- **Lücken:**
  - „walross“: „wale“ trifft „Walrosse“ nicht.
  - „nagetier“: WWF „kleine Nagetiere“.
  - „moschusochse“.

**Dromedar „fisch“: stimmt**
- SDZ (https://animals.sandiegozoo.org/animals/camel): „they even eat fish“.

**Dromedar „pflanz“ ohne `ausser`: stimmt**
- Nachprüfung 2 schrieb „alles mit Pflanzen ohne ‚vor allem‘“. Die strengere Fassung ist fachlich richtig, denn ADW (https://animaldiversity.org/accounts/Camelus_dromedarius/) schreibt: „Dromedary camels are herbivorous … they will eat most anything that grows in the desert“. Auch „vor allem Pflanzen“ stimmt also.

**Orang-Utan „rinde“, „insekten“: stimmen**
- WWF DE (https://www.wwf.de/themen-projekte/artenlexikon/borneo-orang-utan): „vor allem Früchte, daneben aber auch Blätter, Rinde und Insekten“ und „regelmäßig Wirbellose wie Ameisen, Termiten und Raupen“.
- SDZ (https://animals.sandiegozoo.org/animals/orangutan): „bark, honey, termites, ants and other insects, and even bird eggs“.
- „insekten“ ohne `ausser` sperrt auch „Vor allem Insekten“. Das ist streng, aber unschädlich. Wegen der Einheitlichkeit mit dem Eisbär ist `ausser: vor allem` möglich, aber nicht nötig.
- **Lücken:** „ameise“, „termit“, „raupe“, „wirbellos“, „eier“, „honig“. „Ameisen und Termiten“ ist ein lebender Fallentext.

**Gorilla „wasserpflanzen“, „wirbellos“: stimmen**
- WWF DE (https://www.wwf.de/themen-projekte/artenlexikon/westlicher-gorilla): „besuchen gerne die sumpfigen Bais, wo sie mineralreiche Wasserpflanzen zum Fressen finden“.
- Smithsonian (https://www.nationalzoo.si.edu/animals/western-lowland-gorilla): „Gorillas get some protein from invertebrates found on leaves and fruits.“
- **Lücken:**
  - WWF DE: „gelegentlich auch Weberameisen und Termiten“, also „ameise“, „termit“ und „insekt“ (mit `ausser: vor allem`).
  - „Kräutern, Blättern und Baumrinde“, also „rinde“, wie bei Orang-Utan und Elefant.

**Elefant „rinde“: stimmt**
- SDZ (https://animals.sandiegozoo.org/animals/elephant): „from grass and fruit to leaves, roots and bark“. WWF DE: „Gräsern, Blättern, Wurzeln, Rinde“.

**Löwe**
- **„robben“: stimmt, besserer Beleg vorhanden.** Die Kartenquelle WWF DE (https://www.wwf.de/themen-projekte/artenlexikon/loewe/) schreibt: „an der Küste Namibias auf Südafrikanische Seebären“. Das ersetzt die „nur über Suchzusammenfassung gelesene“ Quelle Stander 2019.
- **„hirsch“, „wildschwein“: stimmen, Beleg trägt bisher nicht.** Smithsonian nennt nur den Gir-Wald, keine Beute. Besser:
  - Ram et al. 2023, J. Vertebr. Biol. 72:22065 (Crossref, doi 10.25225/jvb.22065): „Sambar contributed most (38%) to the diet in PAs“ (Sambar ist ein Hirsch).
  - MDPI 2025 (https://www.mdpi.com/2673-7159/5/1/11): Löwen an der Küste von Saurashtra „predominantly consumed wild prey, such as Boselaphus tragocamelus, Sus scrofa, and Axis axis“.
- **„antilope“: stimmt, besserer Beleg vorhanden.** Taronga (Kartenquelle, https://www.taronga.org.au/wildlife-and-conservation/animals/detail/african-lion): „Lions hunt and eat animals including buffalo, zebra, antelope, and wildebeest.“ WWF DE: „Gnus, Zebras, Wasserböcke und Große Kudus“.
- **Wichtige Lücke:** WWF DE schreibt „Insgesamt reicht das Beutespektrum von Insekten und Fischen über Mäuse und Vögel bis zu jungen Nashörnern und Elefanten“, dazu „das Aasfressen“ und am Rufiji „auf Krokodile“.
  - Fehlende Wörter: „fisch“ und „insekt“ (mit `ausser: vor allem`), „maus“/„mäuse“, „vögel“/„vogel“, „aas“, „tote tiere“, „krokodil“, „büffel“, „giraffe“.
  - Die lebende Falle „Fische, Vögel und auch tote Tiere“ stimmt beim Löwen laut seiner eigenen deutschen Quelle sogar ganz.

**Gepard**
- **„gnu“: stimmt, besserer Beleg vorhanden.** WWF DE (https://www.wwf.de/themen-projekte/artenlexikon/gepard/): „männliche Jagdverbände erlegen auch große Beutetiere wie Gnus“. SDZG (https://ielc.libguides.com/sdzg/factsheets/cheetah/diet, nach Caro 1994): Gnu im Masai Mara 12,5 %, in der Serengeti 9–26 %.
- **„zebra“: stimmt mit Einschränkung.** Smithsonian zählt die Jungtiere großer Tiere einzeln auf („warthog, kudu, hartebeest, oryx, roan and sable“), Zebras nicht. Zebrafohlen als Beute habe ich nur anekdotisch gefunden (Safari-Berichte). Der Eintrag ist harmlos und streng, aber der Beleg trägt ihn nicht. „Zebras und Gnus“ wird schon durch „gnu“ gesperrt.
- **Lücken:** WWF DE: „Jungtiere von Giraffen, Büffel und Warzenschweinen; gelegentlich auch Hasen und Bodenvögel“, „Strauße“.

**Fehlende Einträge aus früheren Berichten (grep „nie als Falle“, „darf nie“, „nie in“):**
- **Walhai „krill“:** Nachprüfung Fakten, Z2: „,Fast nur Krill‘ darf darum nie in seine Liste“. Georgia Aquarium (https://www.georgiaaquarium.org/animal/whale-shark/): „as well as krill, jellies, copepods“.
- **Schleiereule „maus“/„mäuse“, Igel „würmer“/„wurm“, Hummer und Krake „krebs“:** `2026-11-30-tier-fallen-ueberarbeitung-pruefung.md`, Zeile 170: „,Mäuse, Würmer und Beeren‘ nie in die Liste der Schleiereule … oder des Igels …, ‚Früchte, Nüsse und Krebse‘ nie zu Hummer oder Krake“. Die Igelkarte sagt „Käfer, Raupen, Regenwürmer“, die Krakenkarte „Krebse, Muscheln, Schnecken und Fische“. Bei Krake und Hummer passt auch „muschel“.
- **Panda „fisch“, „hirsch“, „wildschwein“, „aas“, „nagetier“:**
  - Prüfung Nr. 29: „ADW nennt Fisch als seltenes Futter“.
  - Nachprüfung Fakten, Tabelle Panda: SDZG „small dead hooved animals (deer, boar)“, „zu Recht auch kein ‚Hirsche und Wildschweine‘“.
  - WWF DE Panda: „Nagetiere und kleine Huftiere, selbst gejagt oder als Aas“.
- **Waschbär „hirsch“/„wildschwein“:** Nachprüfung Fakten Nr. 13: Aas, ADW „carrion from roadkilled animals“.
- Die Algen-Regel (R2) und die Tierdetektiv-Ausschlüsse fehlen wie beauftragt bewusst. Richtig so.

---

### 3. Stichprobe in den heutigen Fallen (`app/world-game-tier-fallen.json`, `nahrung`)

Kein Wort der Liste wird heute getroffen. Ganz oder halb stimmen könnten aber:
- **Waschbär P „Ameisen und Termiten“** („Profi vorerst nicht“): **halb richtig.** ADW: „Raccoons consume more invertebrates than vertebrates. Crayfish, insects …“ und „where they eat mainly one type of prey, such as crayfish, clams, or insects“. Ersetzen, wenn der Waschbär auf Profi zurückkommt. Dazu „insekt“, „ameise“, „termit“ und „muschel“ beim Waschbär in G9.
- **Löwe P „Kaimane und Gürteltiere“: bleibt falsch.** Kaimane gibt es nur in Amerika (ADW, Nachprüfung 1, Nr. 1c). Aber WWF DE: Löwen am Rufiji „auf Krokodile“ spezialisiert. Keine Auflösung darf sagen, Löwen fräßen nie Krokodile.
- **Dromedar P „Eukalyptusblätter“, „Bambus“** („Profi vorerst nicht“): Restrisiko.
  - ADW: „will eat most anything that grows in the desert“. Verwilderte Kamele in Australien fressen über 80 % der Pflanzenarten dort (NT-Regierung, nur über die Suchzusammenfassung gelesen; Seite mit Cloudflare). Savannen-Bambus wächst im Sudan und in Eritrea (PROTA).
  - Einen Beleg für Eukalyptus- oder Bambusfraß habe ich nicht gefunden. Beim Zurückholen prüfen.
- **Orang-Utan, Gorilla, Elefant P „Eukalyptusblätter“** („Profi vorerst nicht“): In Borneo und Westafrika gibt es keinen heimischen Eukalyptus (PROSEA), aber Plantagen. Kein Fraßbeleg gefunden. Gleiches Restrisiko wie Nr. 32.
- **Papageitaucher P „Muscheln vom Meeresboden“:** wie in Nachprüfung 1, Nr. 8: kein Beleg für Muscheln. Harris 2015 nennt als Weichtier nur „squid“. Bleibt.
- **Außerhalb meines Fachs, zur Weitergabe:** „Algen und Zooplankton“ steht bei Dromedar, Orang-Utan, Gorilla und Elefant (alle „Profi vorerst nicht“) neben einer Pflanzen-Antwort. Das berührt die Kinderlogik-Regel R2 und gehört zur Stufen- und Kinderprüfung.

---

### Quellenlage
- Die Kartenquellen tragen G9 gut: Audubon, WWF DE, SDZ, Smithsonian, Taronga, ADW und Georgia Aquarium.
- Die deutschen WWF-Seiten nennen beim Löwen, Gepard, Gorilla und Panda deutlich mehr Nebenfutter als die englischen Zooseiten. Genau dort stehen die fehlenden Einträge.
- Für E10 haben PROTA/PROSEA, RFK (Lucid), ALA, GBIF, USDA PLANTS und PlantNET NSW getragen.

### Nicht geprüft
- Flora of China zu *Acacia* (eFloras: curl Cloudflare, WebFetch 403; HUH-PDF 503). Die Panda-Aussage stützt sich nur auf Herbarbelege bei GBIF.
- Der Volltext von Ruiz-Sánchez 2017 (Springer leer, Crossref ohne Zusammenfassung). Ob Honigbienen dort Pollen sammelten, steht nicht in der AGRIS-Zusammenfassung.
- iNaturalist-Beitrag und NT-Regierung zu Kamelen (403 bzw. Cloudflare über beide Wege).
- Russell 1975 und Gormezano 2013 nicht neu gelesen; ich habe mich auf Nachprüfung 1 gestützt.
- Fraßbelege Giraffe/Bambus, Biber/Akazie oder Robinie, Biber/Eukalyptus und Elefant/Eukalyptus: gesucht, nichts gefunden (je ein bis drei Suchen). Das ist kein Beweis, dass es sie nicht gibt.
- Längen, Formen und R2 sind Sache von Stufen- und Kinderprüfung.

### Ideen
1. **G9 aus den Kartenquellen vorfüllen statt nur aus Berichten.** Die Sätze „An Land … selten auch …“ (Eisbär), „Beutespektrum von Insekten und Fischen über Mäuse und Vögel“ (Löwe) und „gelegentlich Weberameisen und Termiten“ (Gorilla) liefern je Tier fünf bis zehn Wörter auf einmal. Vorschlag: je Tier einmal den Futterabsatz aller Kartenquellen in Wörter zerlegen (Prüfauftrag in Paketen). Anlass: Beim Löwen fehlte „fisch“, obwohl die eigene deutsche Quelle es nennt.
2. **„In der Natur“ in die Spielfrage oder die Auflösungen.** Das ist schon in der Nachprüfung Fakten vorgeschlagen und noch offen. Es würde den Zoo-Fall Giraffe × Birke/Ahorn schließen, ohne Nr. 32 zu erweitern.

### Für meine Anleitung
1. **Paarlisten mit Lebensraum-Grund:** Neben dem Erdteil auch die Breitengrade bzw. Fundorte der Pflanze gegen das Tiergebiet legen (ALA-Schnittstelle `api.ala.org.au/occurrences/occurrences/search?q=taxa:"<Art>"&pageSize=100`, bei mehr kommt 503; GBIF `api.gbif.org/v1/occurrence/search?country=<CC>&taxonKey=<k>&facet=stateProvince`). Der Rainforest Key (`apps.lucidcentral.org/rainforest/text/entities/<gattung_art>.htm`) liefert für Nord-Queensland den Lebensraum im Wortlaut. eFloras (Flora of China) ist über beide Wege gesperrt.
2. **Eine Quelle muss den Ort tragen, den der Satz nennt:** PROSEA nennt Nordamerika und China nicht, also nicht „Kalifornien (PROSEA)“ schreiben. Für die USA trägt USDA PLANTS den Status „Introduced/Native“.

## Entscheidung (Claude)

| Punkt | Entscheidung | Grund |
|---|---|---|
| Giraffe × Bambus | `ausnahme`, Satz und Quelle wie vorgeschlagen, Nr. 32 ergänzt | Falle tragbar, aber nicht sicher falsch |
| Giraffe × Birke/Ahorn | „wild“ im Satz, Zoo-Futter als Restrisiko Nr. 32 | „in der Natur“ in der Spielfrage ist eine größere Änderung (BACKLOG, zusammen mit „Löwe: Was frisst es?“) |
| Panda × Akazie, Panda × Nektar, Koala × Bambus, Honigbiene × Akazie | Sätze wie vorgeschlagen | genauer, Grund bleibt |
| Biber × Eukalyptus | Quelle „USDA PLANTS“ | PROSEA trägt den Ort nicht |
| Biber × Akazie | `ausnahme`, Quelle „GBIF, USDA PLANTS; kein Fraßbeleg gefunden“, Nr. 32 | Lebensraum trennt nicht sauber |
| G9 Belege Löwe, Gepard | bessere Zitate eingesetzt; „zebra“ bleibt als strenge Sperre mit ehrlichem Beleg | die Liste wächst nur |
| G9 Lücken | ergänzt: Eisbär, Orang-Utan, Gorilla, Löwe, Gepard; neu Walhai, Schleiereule, Igel, Hummer, Krake, Panda, Waschbär (15 Tiere) | aus Kartenquellen und früheren Berichten |
| Waschbär P „Ameisen und Termiten“ | ersetzt durch „Eukalyptusblätter“ (Waschbär spielt Profi vorerst nicht; Liste behält vier Fallen für gespeicherte Runden) | halb richtig laut ADW |
| Löwe P „Kaimane und Gürteltiere“, Papageitaucher P „Muscheln vom Meeresboden“ | bleiben | Kaimane nur in Amerika; kein Muschelbeleg |
| Dromedar, Orang-Utan, Gorilla, Elefant P Eukalyptus/Bambus | bleiben (alle Profi vorerst nicht), beim Zurückholen prüfen | BACKLOG |
| „Algen und Zooplankton“ neben Pflanzen-Antwort (R2) | BACKLOG, Prüfung beim Zurückholen | außerhalb des Fachs |
| Ideen 1 und 2 | BACKLOG (Ideen-Sammlung) | eigener Prüfauftrag |
| Für die Anleitung 1 und 2 | in `.claude/agents/fakten-pruefer.md` übernommen | |
