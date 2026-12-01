# Nachprüfung Fleisch-Paket 2, Entwurf 2: fakten

Helfer: `fakten-pruefer` (opus/high), 01.12.2026. Bericht unverändert gesichert; Entscheidungen folgen in der Entscheidungstabelle.

## Nachprüfung der Fakten: Fleisch-Paket 2, Entwurf 2 (Tierspiel `food`)

Ich habe nur das geprüft, was in Entwurf 2 neu oder anders ist: `docs/entwurf/2026-12-01-fleisch-paket-2-entwurf-2/entwurf-2.json`, abgeglichen mit dem heutigen Stand von `app/world-game-tier-fallen.json`, `app/world-catalog.json` und `app/world-game-food-data.json`. Die Quellen habe ich selbst mit curl oder WebFetch geöffnet. Meine Arbeitskopien liegen in `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fakten-fp2-nach/`. Im Projekt habe ich nichts geändert.

**Kurz:** Weg 1 hält. Birke und Ahorn sind südlich der Sahara und in Australien nicht heimisch, das ist jetzt belegt. Es gibt nichts Blockierendes. Drei Punkte haben eine Einschränkung:
- der Satz „Akazien sind Bäume mit spitzen Dornen“ in der Giraffen-Auflösung,
- die Falle „Akazienblätter“ beim Koala im Zusammenspiel mit dem neuen Pflanzen-Tipp,
- Zoo-Giraffen bekommen Birken- und Ahornzweige.

---

### 1. Neue richtige Antworten, Kartenzeilen und Auflösungen

**Biber „Rinde von Birke und Ahorn“** (Antwort und Auflösung Satz 1): **stimmt**
- ADW, https://animaldiversity.org/accounts/Castor_canadensis/: „Beavers eat bark and cambium … Their favorites include willow, maple, poplar, beech, birch, alder, and aspen trees.“
- Smithsonian (Kartenquelle), https://www.nationalzoo.si.edu/animals/beaver: „preferred foods: poplar, aspen, willow, birch and maple“.
- Am liebsten fressen Biber Pappel, Espe und Weide. Birke und Ahorn gehören aber in beiden Quellen zu den bevorzugten Bäumen. Als beste von vier Antworten passt die Antwort.

**Biber-Kartenzeile „Rinde und Zweige von Weide, Pappel, Birke und Ahorn, dazu Wasserpflanzen.“**: **stimmt**
- Smithsonian: „herbivores, eating leaves, woody stems and aquatic plants“, dazu die Baumliste oben. ADW: „water vegetation“.
- Dass „Blätter“ fehlt, ist eine Verkürzung und nicht falsch. Die Kartenquelle nennt Blätter aber zuerst (siehe Restrisiko bei Punkt 2).

**Biber-Auflösung Satz 2 „Dazu frisst er Zweige und Wasserpflanzen.“**: **stimmt** (Smithsonian „woody stems and aquatic plants“).

**Biber-Auflösung Satz 3 „Für den Winter sammelt er Äste im Teich, als Vorrat unter dem Eis.“**: **stimmt mit Einschränkung**
- Smithsonian: „In cold climates, they spend the winter inside their lodge chamber, feeding on branches they have stored on the muddy pond floor as a winter food supply.“ Und im selben Text: „in regions where ponds freeze over throughout the winter season, beavers may stay in their lodges or under the ice … feeding off the cache they have gathered.“
- „Unter dem Eis“ ist damit belegt, allerdings nur für Gegenden, in denen der Teich zufriert. Für Kinder ist das vertretbar, denn der Biber lebt überwiegend in kalten Gebieten. Eine Änderung ist nicht nötig.

**Giraffe „Akazienblätter“**: **stimmt** (wie in Runde 1)
- SDZ (Kartenquelle), https://animals.sandiegozoo.org/animals/giraffe: „Their favorite leaves are from acacia trees.“

**Giraffe-Kartenzeile „Sie fressen Blätter und junge Zweige, oft von Akazien.“**: **stimmt**
- SDZG Factsheet, https://ielc.libguides.com/sdzg/factsheets/giraffes/diet: „Browsers: eat leaves and young shoots. Acacia and Combretum spp. predominant“, „Acacia spp. are favored in all locations.“

**Giraffe-Auflösung**
- „Akazien sind Bäume mit spitzen Dornen.“: **stimmt mit Einschränkung.**
  - Für Afrika ist das richtig. SDZ: „These trees have long thorns that keep most wildlife from eating them.“
  - Als allgemeiner Satz ist er zu breit. Von rund 1350 Akazienarten wachsen fast 1000 in Australien (ANBG, https://www.anbg.gov.au/acacia/: „close to 1000 of these are to be found in Australia“). Dort sind viele Arten Sträucher, und Stacheln haben nur einige („prickly leaves of some species“, https://www.anbg.gov.au/emblems/aust.emblem.html).
  - Das ist wichtig, weil „Akazienblätter“ beim Koala als Falle steht.
  - **Vorschlag:** „In Afrika haben Akazien spitze Dornen.“ oder „Akazien in Afrika sind Bäume mit spitzen Dornen.“
- „Die Giraffe zupft ihre Blätter mit der langen Zunge ab.“: **stimmt** als kindgerechte Verkürzung.
  - SDZ: „use their 18-inch … tongue and prehensile lips to reach around the thorns“.
  - SDZG: „Strip leaves between lower teeth and hardened upper dental pad“. Genau genommen helfen also Lippen und Zähne mit, die Fehlvorstellung ist aber harmlos.
- „Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.“: **stimmt.** SDZ (heute nachgelesen): „Giraffes also have thick, sticky saliva that coats any thorns they might swallow.“

**Koala-Auflösung**: **stimmt** (heute nachgelesen, SDZ https://animals.sandiegozoo.org/animals/koala)
- „Für die meisten Pflanzenfresser sind sie giftig.“: „Most herbivores can’t tolerate eucalypts because of these compounds“
- „Sein Körper ist daran angepasst.“: „coadapted to be able to ingest these toxins“
- „Ab und zu frisst er etwas Erde. Das hilft wohl beim Verdauen.“: „Koalas eat a little dirt now and then to help them digest their eucalypt leaf meal.“ Das „wohl“ ist richtig gesetzt, denn der Grund ist nicht erforscht (siehe Runde 1).

**Waschbär-Auflösung**: **stimmt**
- ADW, https://animaldiversity.org/accounts/Procyon_lotor/: „fruits to nuts“, „Crayfish, insects, rodents, frogs, fish, and bird eggs“, „trash and other food available in suburban and urban areas“.
- „Packt“ statt „greift“ ändert an den Fakten nichts.

**Blauwal „Fast nur Krill“**: **stimmt**
- NOAA (Kartenquelle), https://www.fisheries.noaa.gov/species/blue-whale: „They feed almost exclusively on krill“. Dazu der Nebensatz „fish and copepods … may occasionally be part“. „Fast nur“ trifft das genau.

### 2. Falle „Rinde von Birke und Ahorn“

**Kernfrage, ob Birke und Ahorn südlich der Sahara und in Australien heimisch sind: nein. Stimmt.**
- **Birke:** Trees and Shrubs Online (Kew-nahes Gehölzwerk), https://treesandshrubsonline.org/articles/betula/: „a genus with a circumpolar distribution throughout northern Eurasia and North America, pushing southwards as far as Southern Spain, Sicily and Morocco, and from Turkey along the Caucasus and Himalaya into southeast Asia; in North America the range extends as far south as central Florida.“ In Afrika reicht sie also nur bis Marokko, Australien kommt nicht vor.
- **Ahorn:** https://treesandshrubsonline.org/articles/acer/: „Members of the genus occur across North and Central America south to Honduras, in Europe and North Africa, and from the Middle East through the Himalaya to southeastern Asia“, „crossing the equator on Java“. In Afrika also nur der Norden, Australien nicht. Südlich des Äquators wächst nur *Acer laurinum*, auf Java.
- **Restrisiko verwildert oder gepflanzt:** Bergahorn (*Acer pseudoplatanus*) steht im Australian Plant Census (Abfrage beim Atlas of Living Australia, https://bie-ws.ala.org.au/ws/search.json?q=Acer%20pseudoplatanus, „infoSourceName: APC“), er ist dort eingeführt, nicht heimisch. Einen Beleg, dass Koalas ihn fressen, habe ich nicht gefunden. Das trägt.

**Je Tier:**

| Tier und Stufe | Urteil | Grund |
|---|---|---|
| Giraffe P | stimmt mit Einschränkung | In freier Natur sicher falsch: In Afrika gibt es keine heimische Birke und keinen Ahorn, und Rinde frisst die Giraffe von Akazien (SDZG „acacia bark“). **Aber:** Zoo-Giraffen bekommen Birken- und Ahornzweige. Zoo Schönbrunn: „Die Lieferungen werden Bäume wie Buchen, Eichen, Weiden, Birken, Eschen und Ahorn umfassen.“ (https://www.vienna.at/abwechslung-im-speiseplan-blatterschmaus-fur-giraffen-im-wiener-zoo-schonbrunn/8728021). Als Falle tragbar, wenn das Spiel nach dem Futter in der Natur fragt (siehe Ideen). |
| Koala P | stimmt (sicher falsch) | Beide Gattungen sind in Australien nicht heimisch (TSO), Rinde frisst er nur von Eukalyptus (Martin et al. 2020, Runde 1). |
| Panda: Text nicht genommen | Entscheidung des Autors richtig | Birke und Ahorn wachsen in Ostasien (TSO). SDZG, https://ielc.libguides.com/sdzg/factsheets/giantpanda/diet: „Consume leaves, stems, roots, fruits, and barks in very small amounts“, außerdem „small dead hooved animals (deer, boar)“, also zu Recht auch kein „Hirsche und Wildschweine“. |
| Waschbär E, Igel E | stimmt | Beide leben dort, wo Birke und Ahorn wachsen. Falsch ist die Falle bei ihnen nur über „Rinde“. ADW Waschbär, Pflanzenfutter: „roots and tubers; seeds, grains, and nuts; fruit“. ADW Igel: „seeds, grains, and nuts; fruit“. Rinde nennt keine der beiden Quellen. |
| Löwe E, Seeadler E/P, Walross E, Feuersalamander E/P, Orca E, Krake E, Axolotl E/P, Erdmännchen E, Papageitaucher E, Aal E/P, Delfin E, Seepferdchen P | stimmt | Alles Tierfresser. In Runde 1 habe ich die Kartenquellen ganz gelesen, Rinde kommt nirgends vor. |
| Kurzschnabeligel E, Schnabeltier E | stimmt | Australien, Tierfresser (AM: „breaks into ant and termite nests“; ADW: „ants, termites, and other invertebrates“). |

**Restrisiko beim Biber selbst** (nicht neu, Nr. 32): Smithsonian nennt „leaves“ als erstes Futter. Die Fallen „Akazienblätter“ und „Eukalyptusblätter“ beim Biber auf Profi sind darum nur über die Baumart falsch. Die Robinie (in Deutschland „Akazie“) ist im Osten Nordamerikas heimisch. Weil die Kartenzeile jetzt ohne „Blätter“ auskommt, ist das Risiko kleiner als in Runde 1. Tragbar.

### 3. Geänderte Fallen

| Nr. | Falle | Urteil | Beleg |
|---|---|---|---|
| 13 | Waschbär E „Zebras und Gnus“ | stimmt | ADW nennt Aas („carrion from roadkilled animals“), aber Zebras und Gnus leben nur in Afrika. Der Waschbär lebt in Nordamerika und ist in Europa und Japan eingeführt. Die Entscheidung gegen „Hirsche und Wildschweine“ (Aas) ist richtig. |
| 22 | Blauwal P „Vor allem Robben“ | stimmt | NOAA: „feed almost exclusively on krill, straining huge volumes of ocean water through their baleen plates“. |
| 22 | Eisvogel P „Vor allem kleine Säugetiere“ | stimmt | ADW, https://animaldiversity.org/accounts/Alcedo_atthis/: „eat mostly small fish, making up 60-67% … Crustacea consist of 5-33% … crabs and other small marine animals during the winter“. Säugetiere kommen nicht vor. |
| 22/20 | Eisvogel P „Fast nur Krill“ | stimmt | Krebstiere machen höchstens 33 % aus, „fast nur“ trifft also nie zu. Damit ist mein Fund 3 aus Runde 1 erledigt. |
| 27 | Löwe P „Akazienblätter“ | stimmt | Smithsonian, WWF und Taronga (Kartenquellen) nennen kein Pflanzenfutter. WWF: „überwältigen sie auch größere Pflanzenfresser wie Büffel oder Giraffen“. |
| 29 | Panda E „Zebras und Gnus“ | stimmt | Afrika gegen China. Der WWF schreibt zwar „kleine Huftiere“, und Zebras und Gnus sind auch Huftiere, aber groß und afrikanisch. Die Pandakarte nennt keine Huftiere, ich habe den ganzen Kartentext durchsucht. |
| – | Panda P „Fast nur Krill“, „Nektar und Pollen“ | stimmt | ADW Ailuropoda: „Bamboo, the main source … (over 99%)“. SDZG nennt keine Blüten. |
| Z2 | Walhai P „Vor allem Robben“ | stimmt | Georgia Aquarium (Kartenquelle): „Consists of zooplankton … krill, jellies, copepods … and small fishes“, „Filters food“. Hinweis: Der Walhai frisst auch Krill. „Fast nur Krill“ darf darum nie in seine Liste. |
| Z3 | Feuersalamander P Biber-Text | stimmt | NABU Euskirchen: „Regenwürmer, Schnecken, Asseln, Insekten, Spinnen, kleine Larven“ (Runde 1). Neu ist in dieser Liste auch „Fast nur Krill“: Die Larven fressen Bachflohkrebse, „fast nur Krill“ (Meereskrebse) ist trotzdem sicher falsch. |
| Z4 | Elefant E „Fisch und Meerestiere“ | stimmt | Alle Kartenquellen gelesen: SDZ, WWF DE und Tokyo Zoo per curl, WWF US per curl mit 403. Kein Tierfutter, auch kein „even eat“. |
| 23 | Biene P „Akazienblätter“ | stimmt (sicher falsch) | Zoo Frankfurt: „Die Nahrung der erwachsenen Honigbienen besteht aus Nektar und Pollen.“ Kinderlogik: Die ANBG schreibt „Acacia are a good source of pollen making some species popular with bee-keepers“, dazu kommt „Akazienhonig“. Die Falle ist nur über „-blätter“ falsch, so wie in Nr. 23 bewusst entschieden. |
| 24 | Kurzschnabeligel P „Fast nur Krill“, „Nektar und Pollen“ | stimmt | ADW: „Adult short-beaked echidnas eat ants, termites, and other invertebrates“. AM (Kartenquelle) ebenso. |
| 3 | Koala P „Ameisen und Termiten“ | stimmt | SDZG Koala: „May also include soft stems, flowers, and occasionally bark“, keine Tiere. |
| – | Giraffe P „Ameisen und Termiten“ | stimmt | SDZG Giraffe: „Rarely eat grass. Will chew on bones“, keine Insekten. |
| 20 | Blauwal E „Pflanzen“ | stimmt | NOAA, siehe oben. |

### 4. „Akazienblätter“ bei australischen Tieren

- Nach Entwurf 2 steht die Falle nur beim **Koala P**. Kurzschnabeligel und Schnabeltier haben sie nicht, ich habe alle Listen durchgesehen.
- **Koala P: stimmt mit Einschränkung (Restrisiko, größer als in Runde 1).**
  - Akazien sind die größte Pflanzengattung Australiens (ANBG: „close to 1000 of these are to be found in Australia … the largest genus of vascular plants in Australia“). Australiens Wappenblume ist eine Akazie.
  - Hindell, Handasyde & Lee 1985, https://doi.org/10.1071/wr9850137 (Zusammenfassung über Crossref gelesen): „koalas were found mainly on Eucalyptus spp. but occasionally used Acacia spp.“ Ob die Koalas dort fraßen oder nur saßen, sagt die Zusammenfassung nicht.
  - Melzer et al. 2014 (https://doi.org/10.1071/AM13032) fanden im Kot 34 Baumarten aus „three families and seven genera“, nennen in der Zusammenfassung aber keine Gattung. Einen Beleg, dass Koalas Akazienblätter fressen, habe ich nicht gefunden.
  - Neu ist: Der Pflanzen-Tipp „Wo lebt das Tier, und was wächst dort?“ führt ein Kind, das Australien und Wattle kennt, genau zu dieser Falle.
  - **Empfehlung:** Beim Koala lieber eine Falle ohne Australien-Bezug nehmen. Bleibt sie, gehört sie ausdrücklich unter die Restrisiken in Nr. 32, mit dem Tipp als Grund.

### 5. Futter-Tipps (Nr. 28)

- **„plant“: „Wo lebt das Tier, und was wächst dort? Welchen Teil der Pflanze frisst es? Lies jede Antwort bis zum Ende.“**
  - Der Tipp enthält **keine falsche Aussage**, nur Fragen.
  - Inhaltliche Grenze: Beim Koala führt „was wächst dort“ auch zur Akazie (Punkt 4).
  - Bei der Giraffe gibt es Eukalyptus in Afrika als Plantagenbaum, und in Afrika wächst sogar heimischer Bambus. Das ist bekanntes Allgemeinwissen, eine Quelle habe ich dafür nicht geöffnet. Für Kinder ist beides kaum bekannt, das Restrisiko aus Nr. 32 nimmt nur leicht zu.
  - „Welchen Teil der Pflanze“ passt beim Panda schlecht, denn „Bambus“ ist die ganze Pflanze. Das ist eine Frage der Lernhilfe, nicht der Fakten: Weitergeben an `kinder-redaktion` und `stufen-pruefer`.
- **„mixed“: „Frisst das Tier mehr Pflanzen oder mehr Tiere? Wo sucht es sein Futter …“**
  - Auch hier **keine falsche Aussage.**
  - Hinweis: Nach Entwurf 2 stehen alle Mischfresser auf „Profi vorerst nicht“, der Tipp erscheint also zurzeit nie. Das habe ich aus `app/world-game-food-data.json` mit dem Entwurf nachgerechnet.

---

### Quellenlage

- **Gut:** Biber (ADW plus Smithsonian, Nebensatz „under the ice“ vorhanden), Giraffe und Koala (SDZ plus SDZG-Factsheets), Blauwal (NOAA), Waschbär, Igel, Panda, Eisvogel und Kurzschnabeligel (ADW).
- Die Kernfrage (Birke und Ahorn) trägt jetzt ein Gehölz-Fachwerk (Trees and Shrubs Online). Im Entwurf sollte diese Quelle das ⚠ „aus allgemeinem Wissen“ ersetzen.

### Nicht geprüft

- POWO (Kew) war für curl und WebFetch gesperrt (Cloudflare, 403). Ich habe darum Trees and Shrubs Online und ALA genommen.
- Hindell 1985 und Melzer 2014 habe ich nur als Zusammenfassung gelesen. publish.csiro.au hat abgebrochen (curl) bzw. 503 geliefert (WebFetch), das CQU-Repositorium lieferte nichts.
- Ob Giraffen Eukalyptus fressen (in Plantagen oder im Zoo), habe ich nicht weiter belegt. Es bleibt ein Restrisiko nach Nr. 32.
- Längen, Formen, R3 bis R7 und der Code des Tipps sind Sache von Stufen- und Code-Prüfung.
- Seiten mit 403 habe ich nicht über den anderen Weg nachgeprüft: WWF US beim Elefanten und POWO (nur über curl bzw. die POWO-Suche per WebFetch). Die übrigen Elefanten-Quellen reichen aus.

### Ideen

1. **Ortsgebundene Fallen gegen den Kontinent des Tieres testen.** Das Feld `animal.continent` steht schon auf jeder Karte, zum Beispiel „Afrika“ bei der Giraffe. Dazu eine kleine Liste: Falle → Heimat-Kontinente mit Quelle („Rinde von Birke und Ahorn“: Nordhalbkugel; „Akazienblätter“: Afrika und Australien; „Eukalyptusblätter“: Australien; „Zebras und Gnus“: Afrika; „Bambus“: Asien, Amerika, Afrika). Ein Unit-Test schlägt an, wenn eine Pflanzen-Falle beim Pflanzenfresser auf dessen Kontinent heimisch ist. Anlass: Der neue Tipp „Wo lebt das Tier, und was wächst dort?“ macht genau diesen Bezug zur Lösung, und der Koala hätte so von selbst auffallen müssen.
2. **„In der Natur“ in die Spielfrage oder die Auflösung.** Kinder sehen im Zoo, dass Giraffen Birken- und Ahornzweige bekommen (Schönbrunn, Quelle oben). Wenn die Frage „Was frisst es in der Natur?“ lautet oder die Giraffen-Auflösung mit „In Afrika …“ beginnt, entsteht keine Verwirrung, und die Biber-Falle bei der Giraffe bleibt eindeutig.

### Für meine Anleitung

1. **Verbreitung von Pflanzen:** POWO (Kew) sperrt curl und WebFetch. Stattdessen gehen Trees and Shrubs Online (treesandshrubsonline.org, curl geht), ANBG für Akazien und die ALA-Schnittstelle `bie-ws.ala.org.au/ws/search.json?q=<Art>` für den Status in Australien. Zusammenfassungen bei CSIRO Publishing über `api.crossref.org/works/<DOI>` lesen, wenn publish.csiro.au abbricht.
2. **„Nicht heimisch“ ist bei Tieren, die Kinder aus dem Zoo kennen, nur die halbe Prüfung:** Auch Zoo-Fütterung (Laub und Zweige) prüfen und als Einschränkung melden. Zusatzregel: Prüft ein Entwurf einen neuen Tipp, jede Falle der betroffenen Tiere gegen den Tipp lesen.
