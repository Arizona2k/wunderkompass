# Fleisch-Paket 2 „Zurück auf Profi“: Prüfberichte

Geprüft wird genau [der Entwurf](2026-12-01-fleisch-paket-2-entwurf.md) (karten-autor, 01.12.2026). Die drei Prüfer arbeiten
gleichzeitig und unabhängig; jeder Bericht kommt als eigener Abschnitt hierher, sobald er da ist. Am Ende folgt die
Entscheidungstabelle von Claude.

## Fakten

Bericht des `fakten-pruefer` (opus/high), unverändert:

### Faktenprüfung „Fleisch-Paket 2 – Zurück auf Profi“ (`food`)

Gelesen habe ich nur den Entwurf `/home/user/wunderkompass/docs/entwurf/2026-12-01-fleisch-paket-2-entwurf.md`, dazu `docs/fehler-nicht-wiederholen.md` und die heutigen Daten. Die Kartenquellen habe ich selbst geöffnet, per curl oder bei Wildlife Trusts per WebFetch. Meine Arbeitskopien liegen in `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fakten-fp2/`. Dateien im Projekt habe ich nicht geändert.

#### Das Wichtigste in Kürze (blockierend)

1. **Giraffe Profi „Rinde und Wasserpflanzen“ ist halb richtig.** Giraffen fressen Rinde. Das steht beim selben Zoo wie die Kartenquelle und in einer Monografie.
2. **Koala Profi „Rinde und Wasserpflanzen“ ist halb richtig.** Koalas kauen belegt Rinde, um an Salz zu kommen (PLoS One 2020, SDZ-Factsheet).
3. **Eisvogel Profi „Krill“ ist halb richtig.** Es ist derselbe Grund, aus dem der Entwurf „Krill“ beim Schnabeltier streicht: Krebstiere machen 5 bis 33 % des Futters aus, im Winter kommen kleine Meerestiere dazu.
4. **Biber „Rinde“ (richtige Antwort, Kartenzeile, Auflösung) ist mit der Kartenquelle nicht belegt.** Es braucht eine neue Kartenquelle (ADW) und damit auch einen Eintrag in `app/animal-inquiries.json`. Der Entwurf sagt „keine neue Quelle“, das hält so nicht.
5. **Der Entwurf misst mit zweierlei Maß.** Beim Känguru reicht ihm die ADW-Kategorie „wood, bark, or stems“, um „Rinde …“ auszuschließen. Bei der Giraffe steht dieselbe Kategorie, die Falle bleibt trotzdem.

---

#### 1. Neue richtige Antworten

**Giraffe „Akazienblätter“** (`app/world-catalog.json`, `animal-giraffe`, `animal.diet`)
- **Urteil:** stimmt mit Einschränkung
- **Beleg:**
  - SDZ (Kartenquelle), https://animals.sandiegozoo.org/animals/giraffe: „Their favorite leaves are from acacia trees.“
  - Columbus Zoo (Kartenquelle): „Their favorite leaves are from thorny acacia trees.“
  - Einschränkung, SDZ Global Library, https://ielc.libguides.com/sdzg/factsheets/giraffes/diet: „Diet includes more than 100 plants … but bulk of diet usually made up of only a few species“.
- **Bewertung:** Als beste von vier Antworten passt sie. Zusammen mit der Kartenzeile „Blätter und Triebe, oft von Akazien“ entsteht keine Fehlvorstellung. Die Kartenzeile sollte darum bleiben, wie der Entwurf es vorsieht.

**Biber „Rinde und Wasserpflanzen“ / Kartenzeile „Rinde, Blätter und Wasserpflanzen.“** (`animal-north-american-beaver`)
- **Urteil:** In der Sache stimmt es, mit der Kartenquelle ist es nicht belegt.
- **Beleg:**
  - Smithsonian (einzige Kartenquelle), https://www.nationalzoo.si.edu/animals/beaver: „herbivores, eating leaves, woody stems and aquatic plants“. Rinde steht dort nicht, das ⚠ des Entwurfs stimmt.
  - Beleg für Rinde: ADW, https://animaldiversity.org/accounts/Castor_canadensis/: „Beavers eat bark and cambium (the softer growing tissue under the bark of trees) … They also eat water vegetation“.
- **Vorschlag:**
  - ADW Castor canadensis als zweite Kartenquelle in `sources` aufnehmen und ebenso in `app/animal-inquiries.json` (`sourceUrls`). Sonst wird der Unit-Test `animal-learning` rot.
  - Die alte Zeile „Pflanzen und Rinde.“ war genauso unbelegt (Regel „Kein Bestandsschutz“).

#### 2. Auflösungen Satz für Satz (`app/world-game-tier-aufloesung.json`, `futter`)

**Giraffe**
- „Mit der langen Zunge zupft die Giraffe Akazienblätter zwischen Dornen.“ **Stimmt.** SDZ: „use their 18-inch … tongue and prehensile lips to reach around the thorns“.
- „Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.“ **Stimmt.** SDZ: „thick, sticky saliva that coats any thorns they might swallow“.
- „Wie eine Kuh kaut sie ihr Futter später noch einmal.“ **Stimmt.** SDZ: „ruminants … When giraffes aren't eating, they're chewing their cud“.
- Gemessen: 180 Zeichen, genau an der Grenze.

**Biber**
- „Mit seinen scharfen Zähnen nagt der Biber Rinde von Ästen ab.“ Die Zähne **stimmen** (Smithsonian: „These teeth are self-sharpening“). Rinde ist nur mit ADW belegt, siehe oben.
- „Dazu frisst er Blätter und Wasserpflanzen.“ **Stimmt.** Smithsonian: „leaves … and aquatic plants“.
- „Für den Winter legt er Äste am Grund seines Teichs ab.“ **Stimmt mit Einschränkung.** Smithsonian: „In cold climates, they … feed on branches they have stored on the muddy pond floor as a winter food supply.“ Gilt nur in kalten Gegenden; für Kinder ist die Verkürzung vertretbar.

**Koala**
- „Der Koala frisst Eukalyptusblätter, die für die meisten Pflanzenfresser giftig sind.“ **Stimmt.** SDZ: „Most herbivores can’t tolerate eucalypts because of these compounds“.
- „Sein Körper verträgt das Gift.“ **Stimmt mit Einschränkung**, der Satz ist zu absolut.
  - SDZ: „coadapted to be able to ingest these toxins—at least in certain kinds of eucalypts. But koalas seem to know their limits … avoided certain plants seasonally“.
  - „Verträgt das Gift“ klingt nach Immunität. Der alte Wortlaut „ist an dieses Gift angepasst“ war genauer.
- „Ab und zu frisst er etwas Erde, das hilft beim Verdauen.“ **Stimmt mit Einschränkung.**
  - Die Kartenquelle trägt den Satz wörtlich (SDZ: „Koalas eat a little dirt now and then to help them digest their eucalypt leaf meal.“).
  - Der Grund ist aber nicht erforscht. Genannt werden auch Spurenelemente und Entgiftung; eine Studie, die das beim Koala prüft, habe ich nicht gefunden (Suche ohne Treffer).
- **Vorschlag** (gemessen 179 Zeichen): „Der Koala frisst Eukalyptusblätter, die für die meisten Pflanzenfresser giftig sind. Sein Körper ist daran angepasst. Ab und zu frisst er etwas Erde, das hilft wohl beim Verdauen.“

**Waschbär** (ADW, einzige Kartenquelle, https://animaldiversity.org/accounts/Procyon_lotor/)
- „geschickte Vorderpfoten … greift Früchte, Nüsse und Krebse“: **stimmt.** „forepaws … make the raccoon unusually dexterous“, „pick up food with their front paws“, „fruits to nuts“, „Crayfish“.
- „Insekten, Fische und Vogeleier“: **stimmt.** „Crayfish, insects, rodents, frogs, fish, and bird eggs“.
- „In Städten wühlt er sogar im Müll“: **stimmt.** „adapted to include trash and other food available in suburban and urban areas“.
- „Krebse“ meint hier Flusskrebse. Das Fachwort hat der Entwurf richtig für die Kinder-Redaktion markiert.

#### 3. Fallen

##### Halb richtig, ersetzen

**Giraffe P „Rinde und Wasserpflanzen“: halb richtig**
- SDZ Global Library (Giraffe): „Eat seeds, pods, acacia bark, flowers when available“.
- Dagg, *Giraffe: Biology, Behaviour and Conservation*, Kap. „Feeding in the wild“, https://www.cambridge.org/core/books/giraffe/feeding-in-the-wild/A5C2D711781C8E73D70D3910C82AF25B: „They eat bark too – along the Chobe River in Botswana they were stripping the bark from Natal mahogany trees“.
- ADW Giraffa, Plant Foods: „wood, bark, or stems“. Das ist genau das Kriterium, mit dem der Entwurf das Känguru ausschließt.
- **Vorschlag:** ersetzen, zum Beispiel durch „Hirsche und Wildschweine“ oder „Krill“ (sicher falsch). Ob Längen und Formen dann noch passen, prüft der `stufen-pruefer`.

**Koala P „Rinde und Wasserpflanzen“: halb richtig**
- Martin et al., PLoS One 2020, https://pubmed.ncbi.nlm.nih.gov/32525918/: „subalpine koalas obtain this much needed resource by eating the bark from some Eucalyptus mannifera trees … Bark chewing by koalas is widespread in the area“.
- SDZ Global Library (Koala), https://ielc.libguides.com/sdzg/factsheets/koala/diet: „May also include soft stems, flowers, and occasionally bark“.
- Port Macquarie-Hastings Council, https://connected.pmhc.nsw.gov.au/kids/the-leaves-koalas-eat/: „Koalas may at times eat bark, stems and the buds of trees“.
- **Vorschlag:** ersetzen, zum Beispiel durch den gemessenen Ersatz des Autors „Hirsche und Wildschweine“.

**Koala P „Nektar und Pollen“: halb richtig, schwach**
- Dieselbe SDZ-Stelle nennt „flowers“. Wer Eukalyptusblüten frisst, frisst Nektar und Pollen mit.
- Der Entwurf hat „Nektar und Pollen“ bei der Giraffe genau wegen der Blüten gestrichen. Beim Koala sind Blüten seltener, die Regel ist aber dieselbe.
- **Vorschlag:** gleich behandeln wie bei der Giraffe, also ersetzen oder bewusst begründen.

**Eisvogel P „Krill“ (alter Stand, ⚠): halb richtig**
- ADW Alcedo atthis, https://animaldiversity.org/accounts/Alcedo_atthis/: „Crustacea consist of 5-33% of their diet. Common kingfishers have also been known to eat crabs and other small marine animals during the winter.“
- BTO (Kartenquelle): Eisvögel ziehen im Winter „to more coastal sites“.
- Beim Besitzer der Falle, dem Blauwal, heißt Krill „kleine garnelenähnliche Krebstiere im Meer“. Das trifft im Kern auch auf den Eisvogel zu. Für das Schnabeltier zieht der Entwurf daraus schon die Folgerung.
- **Vorschlag:** ersetzen, zum Beispiel durch „Kaimane und Gürteltiere“ oder „Hirsche und Wildschweine“.

##### Stimmt mit Einschränkung (Restrisiko, prüfen)

**Biber P „Akazienblätter“ und „Eukalyptusblätter“**
- Für Eukalyptus fand ich keinen Beleg (Suche ohne Treffer). Er ist in Nordamerika nicht heimisch.
- Für Akazie fand ich keinen Beleg, dass Biber sie fressen. Aber:
  - Die Robinie (in Deutschland „Akazie“) ist im Osten Nordamerikas heimisch, also im Gebiet des Bibers.
  - Grand Canyon Trust, Literaturbericht 2009, https://www.grandcanyontrust.org/resources/what-do-beaver-eat: „Beaver will sample just about any herbaceous or woody plant found in their habitats.“
  - Eine mitteleuropäische Studie (Juhász et al., nur als Zusammenfassung bei botany.one gelesen, Eurasischer Biber) meldet, dass Biber die Robinie meiden.
- **Kinderlogik:** Die neue Kartenzeile sagt „Rinde, **Blätter** und Wasserpflanzen“. Damit wirken beide „…blätter“-Fallen nach R2 sinngemäß halb wahr (Oberbegriff auf der Karte, Unterbegriff in der Falle).
- **Vorschlag:** Entweder „Blätter“ aus der Kartenzeile lassen („Rinde, Zweige und Wasserpflanzen.“; „woody stems“ trägt das) oder höchstens eine Blätter-Falle behalten. Nicht als Ersatz nehmen: „Algen und Zooplankton“ (GCT: „Algae … may also be eaten“), „Gräser …“ (GCT: „grasses (particularly Arundinaria tecta)“) und „Bambus“. Den Bambus hat der Autor zu Recht gestrichen, es ist dieselbe Fundstelle.

**Giraffe P „Eukalyptusblätter“:** In Fachquellen und Zooangaben fand ich keinen Beleg (Suche ohne Treffer). Die Giraffe frisst aber über 100 Pflanzenarten (SDZ Global Library). Ein geringes Restrisiko bleibt, als Falle tragbar.

**Koala P „Akazienblätter“:** Ich fand keinen Beleg für Akazien. ADW sagt „both eucalypt and non-eucalypt species“. Genannt werden aber nur Casuarina, Zylinderputzer, Melaleuca und Kiefer (PMHC, SDZ Global Library, Studie über Koalas im Teebaum-Gebiet). Bleibt tragbar.

**Panda P „Akazienblätter“ und „Eukalyptusblätter“:** WWF (Kartenquelle): „nur gelegentlich … Blätter, Zweige und Wurzeln anderer Pflanzen“. Belege für Akazie oder Eukalyptus fand ich nicht. Tragbar.

**Blauwal P „Vor allem kleine Fische“:** stimmt über das „vor allem“, wie im Fleisch-Paket 1 entschieden.
- NOAA (Kartenquelle) ist per curl lesbar, anders als der Entwurf sagt: „The primary diet of blue whales is krill … but fish and copepods (tiny crustaceans) may occasionally be part of the blue whale’s diet“.
- Kartenzeile „fast nur Krill“. Die Falle ist also nur über das „vor allem“ falsch. Bitte bewusst so entscheiden.

**Igel E „Blätter und andere Pflanzenteile“ (alter Stand):** Die Kartenquellen nennen keine Pflanzen.
- Wildlife Trusts: „beetles, worms and other invertebrates … amphibians, birds' eggs“.
- BHPS: „mostly eat a wide range of invertebrates“.
- ADW Erinaceus europaeus: „Plant Foods: seeds, grains, and nuts; fruit“. Früchte sind „andere Pflanzenteile“.
- Geringes Risiko. Wo es geht, eine reine Fremdpflanze nehmen.

**Chamäleon E/P „Akazienblätter“:** ADW (Kartenquelle): „88 to 100% arthropods“. Woraus der Rest bis 12 % besteht, sagt die Quelle nicht. Tragbar.

**Biene P „Eukalyptusblätter“:** Bienen fressen keine Blätter, die Falle ist sicher falsch (Zoo Frankfurt: „Die Nahrung der erwachsenen Honigbienen besteht aus Nektar und Pollen.“). Der Autor schließt „Akazienblätter“ aber wegen „Akazienhonig“ aus, und Eukalyptushonig gibt es genauso. Die Begründung sollte einheitlich sein.

##### Sicher falsch (ok)

- **Giraffe:** „Bambus“ (keine Quelle; Zoo-Futterlisten ohne Bambus), „Ameisen und Termiten“ (SDZ Global Library nennt nur Knochenkauen, keine Insekten).
- **Panda:** „Nektar und Pollen“ und „Krill“ (WWF: 99 % Bambus).
  - Nebenfund, alter Stand, Panda E „Fisch und Meerestiere“: ADW Ailuropoda nennt „small mammals, fish and insects“. Die Kartenquellen nennen keinen Fisch (WWF: „Nagetiere und kleine Huftiere“). Bitte gegen das „R2 sinngemäß“ prüfen.
- **Koala:** „Bambus“.
- **Biene:** „Bambus“, „Rinde und Wasserpflanzen“ (Harz und Wasser sammeln ist kein Fressen), „Ameisen und Termiten“, E „Kleine Tiere“ und die übrigen Tiertexte.
- **Biber:** „Nektar und Pollen“, „Fische, Vögel und auch tote Tiere“, E „Kleine Beutetiere“, „Meerestiere“, „Käfer, Raupen und Würmer“. Smithsonian: „herbivores“.
- **Gepard P „Kleine wirbellose Tiere“:**
  - Smithsonian: „small antelope … game birds and rabbits“; WWF DE: „gelegentlich auch Hasen und Bodenvögel“; ADW: „Animal Foods: birds, mammals“.
  - Hinweis: Smithsonian schreibt „eat a variety of small animals“. Ohne das Wort „wirbellose“ wäre die Falle halb richtig. Wer „wirbellos“ nicht kennt, liest „kleine Tiere“. Das Fachwort ist richtig markiert.
- **Waschbär E:** „Vor allem kleine Antilopen“ (sicher über das „vor allem“) und „Akazienblätter“ (ADW: Pflanzenfutter nur „roots and tubers, seeds, grains, and nuts, fruit“).
  - „Nektar und Pollen“ ist in der Quelle nicht belegt, ok.
- **Schnabeltier P:** „Ameisen und Termiten“, „Vor allem Robben“, „Kaimane und Gürteltiere“, „Eukalyptusblätter“. SDZ: „insect larvae, freshwater shrimp, … yabbies … worms“.
- **„Rinde und Wasserpflanzen“ bei Axolotl, Aal, Schnabeltier, Krake:** alle ok.
  - Axolotl, SDZ: „worms, mollusks, crustaceans, insect larvae, and even small fish“. Die „aquatic vegetation“ dort ist nur ein Versteck.
  - Aal, WWT: „fish, molluscs and crustaceans … slugs and worms“.
  - Schnabeltier: SDZ wie oben.
  - Krake, Aquarium La Rochelle: „flatfish, sea snails and bivalves“.
- **Erdmännchen E:** ok. SDZ, ganzer Futterabsatz: „insects …, spiders, snails, rodents, birds, eggs, lizards, and scorpions“, keine Pflanzen. ADW nennt nur „chewing fruits or other plant materials“ für Flüssigkeit in Dürrezeiten. Das trifft weder Rinde, Nektar noch „vor allem Pflanzen“.
- **Walross:** ok, alle Fallen über „vor allem“ oder Pflanzentexte. Die ADF&G-Futterseite war als Text nicht lesbar.
- **Seeadler:** NABU: „Fische … Säugetiere, Vögel und Aas“.
- **Schleiereule:** BTO: Kleinsäuger, „brown rats … most important prey“.
- **Feuersalamander:** NABU Euskirchen: „Regenwürmer, Schnecken, Asseln, Insekten, Spinnen, kleine Larven“. Die Larven fressen laut LfU „Kleinlebewesen, vor allem … Insektenlarven“.
- **Katta:** Smithsonian: „leaves, flowers and insects … fruit, herbs and small vertebrates“.
- **Rotfuchs:** Wildlife Trusts: „small mammals, birds, frogs, worms as well as berries and fruit“; ADW: „mostly eat rodents … insects, and fruit“. Kein Nektar, keine großen Tiere.
- **Papageitaucher:** Audubon: „Fish, crustaceans … mollusks and marine worms“, keine Pflanzen.
- **Grasfrosch:** Wildlife Trusts: „slugs and snails … invertebrates“. Nektar, Bambus und Akazie passen auch nicht zu Kaulquappen.
- **Tümmler, Clownfisch:** AM: „algae and zooplankton“, keine Landpflanzen und kein Nektar.
- **Hummer:** Wildlife Trusts: „molluscs, sea urchins and other smaller crustaceans“. Fisch und Pflanzen nur über „vor allem“ ausgeschlossen.
- **Seepferdchen:** Wildlife Trusts: „small shrimp and plankton“; MarLIN: „Organic debris, plankton, brine shrimp, small crustaceans and small fish“.
- **Löwe, Orca, Kurzschnabeligel** mit den neuen Pflanzentexten: ok. AM Kurzschnabeligel: „breaks into ant and termite nests“.

#### 4. Gründe gegen die anderen Tiere (Stichprobe)

- **Känguru:** stimmt. ADW: „Plant Foods: leaves; wood, bark, or stems“. Die Kategorie ist aber ein schwacher Beleg (Text: „green herbage including grasses“). Wer sie gelten lässt, muss sie auch bei der Giraffe gelten lassen, siehe oben.
- **Dromedar:** stimmt. ADW: „they will eat most anything that grows in the desert … thorny plants, dry grasses and saltbush“; SDZ: „they even eat fish“.
- **Okapi:** stimmt. SDZ: „leaves, twigs, fruits, and fungi“. Jede Blätter-Falle stößt auf den Oberbegriff.
- **Elefant, Kaiserpinguin, Tümmler:** nur gegen die Kartenzeilen gelesen; die Begründung ist schlüssig.

#### Pflichtsätze

- **Jede Aussage hat eine Quelle:** Verstoß bei Biber „Rinde“ (Antwort, Kartenzeile, Auflösung), siehe 1. Sonst erfüllt.
- **Neue Quelle auch in `app/animal-inquiries.json`:** wird nötig, sobald ADW beim Biber dazukommt.
- **Hinweis:** Der Entwurf bringt keinen neuen. Beim Panda kann der allgemeine Futter-Tipp (`app/world-game-support.mjs`, Zeile 148: „Große Tiere fressen nicht immer großes Futter“) zur Falle „Krill“ hinführen statt zu „Bambus“. Gering, gehört zur Idee „Tipp je Tiergruppe“.
- **Verbindungssätze:** keine im Entwurf.
- **Falle in der richtigen Antwort:** wörtlich keine. Sinngemäß die Biber-Kartenzeile „Blätter“ gegen die beiden Blätter-Fallen, siehe 3.
- **Fachwörter** (zusätzlich zur Liste des Autors):
  - „Akazie“: Die Robinie ist ausgerechnet in Nordamerika heimisch, wo Biber und Waschbär leben.
  - „Krill“ beim Panda: Für Kleine ist das ein unbekanntes Wort.
- **IDs:** nicht umbenannt. Die alten Antworten bleiben über den Alias richtig (Teil 1d des Entwurfs). Den Code dazu habe ich nicht geprüft.

#### Quellenlage

- **Giraffe, Koala, Panda, Biene, Waschbär:** gut. Zoo-Seiten, WWF und ADW tragen fast alles.
- **Biber:** schwach, nur eine Kartenquelle, und die nennt keine Rinde. ADW Castor canadensis ergänzen.
- Die Fehler, die die Zoo-Seiten nicht zeigen (Rinde bei Giraffe und Koala, Krebstiere beim Eisvogel), stecken in Factsheets (SDZ Global Library) und bei ADW. Die Lehre des Autors trägt: ADW „Food Habits“ immer mitlesen.

#### Nicht geprüft

- Längen, Formen und Quoten (R3, R7, 80 %): Das ist Stufen-Arbeit. Ich habe nur die vier Auflösungen nachgezählt.
- Code und Alias (`compatibleLegacy`), gespeicherte Runden.
- Walross-Futter auf der ADF&G-Seite (lädt per Skript), Juhász et al. im Original (nur Zusammenfassung), die Kruger-Blütenstudie des Autors (nicht geöffnet).
- Kaiserpinguin und Tümmler nur gegen die Kartenzeile.
- „Waschbären fressen Alligatoreier“ (Grund des Autors gegen „Kaimane und Gürteltiere“): nicht geprüft.

#### Ideen

1. **„Vor allem“-Fallen kennzeichnen und zählen.** Blauwal, Walross, Hummer, Gepard, Löwe: Mehrere Fallen sind nur über „vor allem“ falsch, obwohl die Kartenquelle das Futter als Nebenfutter nennt (NOAA beim Blauwal: „fish … may occasionally be part“). Ein Kind, das die Karte liest, lernt „frisst auch Fisch“ und bekommt dann „falsch“. Vorschlag: im Messskript zählen, wie oft eine richtige Runde nur am „vor allem“ hängt, und das je Liste auf eine Falle begrenzen.
2. **SDZ Global Library als festen Gegenleser nehmen** (ielc.libguides.com/sdzg/factsheets/…). Dort stehen Nebenfutter mit Literatur, die auf den Zoo-Seiten fehlen („acacia bark, flowers when available“, „occasionally bark“). Für viele Tiere des Spiels gibt es das Factsheet. Eine Pflichtzeile im Auftrag des `karten-autor` würde Funde wie Giraffe und Koala Rinde vor der Prüfung abfangen.

#### Für meine Anleitung

1. **Fallen auch untereinander abgleichen:** Begründet ein Entwurf bei einem Tier einen Ausschluss mit einer Quellen-Kategorie (ADW „wood, bark, or stems“), prüfe ich dieselbe Kategorie bei allen Tieren, die diese Falle behalten. Hier kam so die Giraffe heraus.
2. **„Quelle als Text nicht lesbar“ nicht ungeprüft übernehmen:** NOAA lädt per curl vollständig, die Nebensätze standen im HTML. Satz für die Anleitung: Meldet ein Entwurf eine Quelle als unlesbar, zuerst curl und WebFetch selbst versuchen.

**Quellen**
- [SDZ Giraffe](https://animals.sandiegozoo.org/animals/giraffe) · [Columbus Zoo Giraffe](https://www.columbuszoo.org/animals/giraffe) · [SDZ Global Library Giraffe](https://ielc.libguides.com/sdzg/factsheets/giraffes/diet) · [Dagg, Cambridge](https://www.cambridge.org/core/books/giraffe/feeding-in-the-wild/A5C2D711781C8E73D70D3910C82AF25B) · [ADW Giraffe](https://animaldiversity.org/accounts/Giraffa_camelopardalis/)
- [Smithsonian Biber](https://www.nationalzoo.si.edu/animals/beaver) · [ADW Castor canadensis](https://animaldiversity.org/accounts/Castor_canadensis/) · [Grand Canyon Trust Biberbericht](https://www.grandcanyontrust.org/resources/what-do-beaver-eat) · [botany.one Robinie](https://www.botany.one/beavers-have-a-taste-for-forest-management-in-central-europe/)
- [SDZ Koala](https://animals.sandiegozoo.org/animals/koala) · [SDZ Global Library Koala](https://ielc.libguides.com/sdzg/factsheets/koala/diet) · [PMHC Koala](https://connected.pmhc.nsw.gov.au/kids/the-leaves-koalas-eat/) · [Martin et al. 2020, PubMed](https://pubmed.ncbi.nlm.nih.gov/32525918/) · [Au et al. 2017](https://ro.uow.edu.au/eispapers1/1464) · [ADW Koala](https://animaldiversity.org/accounts/Phascolarctos_cinereus/)
- [ADW Waschbär](https://animaldiversity.org/accounts/Procyon_lotor/) · [WWF Panda](https://www.wwf.de/themen-projekte/artenlexikon/grosser-panda/) · [ADW Panda](https://animaldiversity.org/accounts/Ailuropoda_melanoleuca/) · [Zoo Frankfurt Biene](https://www.zoo-frankfurt.de/de/tiere-von-a-z-detailansicht/animal/tiere-von-a-z-detailansicht/honigbiene-europaeische-westliche)
- [NOAA Blauwal](https://www.fisheries.noaa.gov/species/blue-whale) · [ADW Eisvogel](https://animaldiversity.org/accounts/Alcedo_atthis/) · [BTO Eisvogel](https://www.bto.org/learn/about-birds/birdfacts/kingfisher) · [SDZ Schnabeltier](https://animals.sandiegozoo.org/animals/platypus) · [ADW Schnabeltier](https://animaldiversity.org/accounts/Ornithorhynchus_anatinus/)
- [Smithsonian Gepard](https://nationalzoo.si.edu/animals/cheetah) · [WWF Gepard](https://www.wwf.de/themen-projekte/artenlexikon/gepard/) · [SDZ Erdmännchen](https://animals.sandiegozoo.org/animals/meerkat) · [ADW Erdmännchen](https://animaldiversity.org/accounts/Suricata_suricatta/) · [Wildlife Trusts Igel](https://www.wildlifetrusts.org/wildlife-explorer/mammals/european-hedgehog) · [ADW Igel](https://animaldiversity.org/accounts/Erinaceus_europaeus/)
- [ADW Chamäleon](https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/) · [NABU Euskirchen Feuersalamander](https://www.nabu-euskirchen.de/2026/06/03/feuersalamander-ein-portrait/) · [Audubon Papageitaucher](https://www.audubon.org/field-guide/bird/atlantic-puffin) · [Wildlife Trusts Hummer](https://www.wildlifetrusts.org/wildlife-explorer/marine/crustaceans/lobster) · [Wildlife Trusts Seepferdchen](https://www.wildlifetrusts.org/wildlife-explorer/marine/fish-including-sharks-skates-and-rays/short-snouted-seahorse) · [MarLIN Seepferdchen](https://www.marlin.ac.uk/species/detail/1788)
- [ADW Känguru](https://animaldiversity.org/accounts/Macropus_rufus/) · [ADW Dromedar](https://animaldiversity.org/accounts/Camelus_dromedarius/) · [SDZ Kamel](https://animals.sandiegozoo.org/animals/camel) · [SDZ Okapi](https://animals.sandiegozoo.org/animals/okapi)

## Kinder

Bericht der `kinder-redaktion` (opus/high), unverändert:

### Kinder-Redaktion: Fleisch-Paket 2 „Zurück auf Profi“ (`food`)

Gelesen habe ich nur `/home/user/wunderkompass/docs/entwurf/2026-12-01-fleisch-paket-2-entwurf.md` als Entwurf, die Prüfdatei nicht. Vorher habe ich `docs/fehler-nicht-wiederholen.md` gelesen. Zum Vergleich habe ich mir angesehen:
- die heutigen Listen und Auflösungen (`app/world-game-tier-fallen.json`, `app/world-game-tier-aufloesung.json`)
- Tipp und Denkfrage (`app/world-game-support.mjs`)
- die Karten von Giraffe, Koala, Biber, Waschbär und Schnabeltier
- Bericht Paket 1 (`docs/entwurf/2026-11-30-fleisch-paket-pruefung-1.md`)

Geändert habe ich nichts. Die Zeichenzahlen habe ich von Hand gezählt; mein Zählweg ergibt bei allen vier Entwurfstexten genau die Werte des Autors.

#### 1. Gesamteindruck: Auflösungen **gut**, Fallenlisten **geht so**

Die vier Auflösungen sind kurz und warm, keine hat mehr als 11 Wörter je Satz. Jede beginnt mit einem Merkmal, das erklärt, *wie* das Tier an sein Futter kommt. Die genaueren Antworten „Akazienblätter“ und „Rinde und Wasserpflanzen“ sind für Kinder ein echter Gewinn gegenüber „Pflanzen“.

In den Listen machen aber mehrere Fallen eine Antwort für Kinder halb richtig. Das hat drei Gründe:
- Ein Wort steht auch auf der eigenen Karte („Blätter“ beim Biber, „kleine Tiere“ beim Waschbär).
- Ein Wort ist unbekannt und fällt beim Lesen weg (Gepard Profi).
- Eine Falle ist wörtlich Teil einer anderen (Igel Entdecker).

#### 2. Befunde

**A. Die vier Auflösungen (1c)**

**A1 · Giraffe (180 Zeichen, nicht blockierend, empfohlen)**
- Das Kind erfährt nicht, was eine Akazie ist. Das ist wichtig, weil „Akazienblätter“ jetzt auch auf **Entdecker** die richtige Antwort ist. 5- bis 7-Jährige kennen das Wort kaum, Kinder in Deutschland höchstens als Robinie im Park oder vom Akazienhonig.
- Satz 1 sagt fast dasselbe wie der Kartenabsatz („Mit der langen Zunge erreichen sie Blätter zwischen dornigen Zweigen“). Das ist im Spiel unschädlich, weil die Auflösung dort statt des Kartentexts steht.
- Vorschlag (151 Zeichen, Wörter je Satz 6/10/6): „Akazien sind Bäume mit spitzen Dornen. Die Giraffe zupft ihre Blätter mit der langen Zunge ab. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.“
  - Quellen: Columbus Zoo („thorny acacia trees“) und SDZ (Zunge, Dornen, Spucke).
  - Der Satz mit der Kuh fällt dafür weg.
  - Dass eine Auflösung mit dem Futter beginnt, gibt es schon beim Gepard („Kleine Antilopen sind flink …“).

**A2 · Biber (159 Zeichen, nicht blockierend)**
- Satz 3 sagt nicht, *wozu* der Biber die Äste ablegt. Die alte Auflösung hatte den Grund noch („So hat er Futter, auch wenn Eis den Teich bedeckt“).
- Vorschlag für Satz 3: „Für den Winter sammelt er Äste im Teich, als Vorrat unter dem Eis.“
  - Gesamt 172 Zeichen, 12 Wörter.
  - „Vorrat“ kennen Kinder vom Eichhörnchen.
  - Die Aussage stand schon in der geprüften alten Fassung; den Teil „unter dem Eis“ bitte der `fakten-pruefer`.
- **Pflichtsatz Quelle:** „Rinde“ steht bei Smithsonian nicht wörtlich, dort steht nur „woody stems“. Der Autor hat das selbst markiert; ein Beleg muss nachgetragen werden.

**A3 · Koala (172 Zeichen)**
- Satz 1 ist ein Schachtelsatz mit dem langen Wort „Pflanzenfresser“. Satz 3 hängt „das hilft“ an ein Komma.
- Vorschlag (172 Zeichen, fünf kurze Sätze mit 4/7/5/7/4 Wörtern, gut zum Vorlesen): „Der Koala frisst Eukalyptusblätter. Für die meisten Pflanzenfresser sind sie giftig. Sein Körper verträgt das Gift. Ab und zu frisst er etwas Erde. Das hilft beim Verdauen.“
- **Pflichtsatz Quelle:** Für „Erde hilft beim Verdauen“ nennt der Entwurf in Abschnitt 2 keine Quelle; zitiert ist nur SDZ zu Eukalyptus. Der Satz stammt aus der alten Auflösung. Die Quelle bitte in den Entwurf übernehmen.

**A4 · Waschbär (169 Zeichen, nicht blockierend)**
- „greift Früchte“ klingt holprig (meist sagt man „greift nach“). Das „aber“ in Satz 2 setzt einen Gegensatz, den es nicht gibt.
- Vorschlag (163 Zeichen, Wörter je Satz 11/7/7): „Mit seinen geschickten Vorderpfoten packt der Waschbär Früchte, Nüsse und Krebse. Er frisst auch Insekten, Fische und Vogeleier. In Städten wühlt er sogar im Müll.“
- „Krebse“ (auch eine Krankheit): In einer Liste aus Früchten und Nüssen liest kein Kind das als Krankheit. Kinder denken eher an Krebse am Strand; der Waschbär frisst Flusskrebse. Das ist kein Fehler, eine Änderung ist nicht nötig.

**B. Neue richtige Antworten und Kartenzeile (1a)**

- **B1 · Giraffe „Akazienblätter“:** gut. Die Karte („oft von Akazien“) trägt die Antwort, auf Profi ist sie also von der Karte aus lösbar. Auf Entdecker macht das bekannte Wort „Blätter“ die Antwort für Kleine erkennbar.
  - Nebenfund in der Nähe (kein Bestandsschutz): „Triebe“ in der Kartenzeile kennen Kinder kaum oder anders. Besser: „Sie fressen Blätter und junge Zweige, oft von Akazien.“
  - Das wäre eine Kartenänderung, dann laufen `core` und `offline-cold-full`.
- **B2 · Biber „Rinde und Wasserpflanzen“ und die Kartenzeile „Rinde, Blätter und Wasserpflanzen.“:** verständlich. Antwort, Kartenzeile und Auflösung widersprechen sich nicht.
  - **Aber:** Mit „Blätter“ auf der eigenen Karte werden zwei Profi-Fallen halb richtig, siehe C1.

**C. Fallenlisten (1b), nach Gewicht geordnet**

**C1 · Biber Profi: „Akazienblätter“ (wichtig, aus Kindersicht halb richtig)**
- Die neue Kartenzeile und die Auflösung sagen „frisst … Blätter“. Ein Kind liest: „Der Biber frisst Blätter und nagt an Bäumen. Akazien sind Bäume, also stimmt das.“ Das ist genau das Muster von Orang-Utan und Gorilla.
- Dazu kommt: Die „Akazie“ deutscher Kinder ist die Robinie, und die stammt aus Nordamerika. Der ⚠ des Autors bleibt also wichtig.
- „Eukalyptusblätter“ hat dasselbe Muster, wiegt aber weniger, weil fast jedes Kind Eukalyptus mit dem Koala verbindet.
- Einen sauberen dritten Pflanzentext gibt es im Vorrat nicht:
  - „Algen und Zooplankton“: Algen sind für Kinder Wasserpflanzen.
  - „Bambus“: Rohrbambus.
  - Alle übrigen Pflanzentexte stimmen beim Biber halb.
- **Vorschlag:**
  - entweder den Biber auf „Profi vorerst nicht“ lassen
  - oder „Akazienblätter“ gegen „Vor allem Robben“ tauschen (Tier, das im Wasser lebt, für Kinder denkbar, sicher falsch, keine Teilmenge einer anderen Falle der Liste). Dann sind nur noch 2 von 4 Fallen Pflanzen; das misst der `stufen-pruefer`.

**C2 · Waschbär Entdecker: „Vor allem kleine Antilopen“ (wichtig)**
- Die eigene Karte sagt „dazu Krebse, Insekten und andere **kleine Tiere**“. Wer „Antilopen“ als Tiere kennt, liest „kleine Antilopen = kleine Tiere“, und die Falle ist halb richtig.
- Wer das Wort nicht kennt (Paket 1, Känguru), hat drei Fallen mit unbekannten Wörtern gegen eine richtige Antwort mit lauter bekannten Wörtern. Das ist ein eigenes Ratemuster.
- **Vorschlag:** Tausch gegen „Hirsche und Wildschweine“, wie in Paket 1 beim Känguru.
  - Danach ist die richtige Antwort (25 Zeichen) um ein Zeichen die längste. Das sieht kein Kind; die Entscheidung trifft der `stufen-pruefer`.
  - ⚠ an den `fakten-pruefer`: Frisst der Waschbär Aas von Hirschen? ADW nennt ihn „opportunistic“.

**C3 · Igel Entdecker: „Akazienblätter“ neben „Blätter und andere Pflanzenteile“ (wichtig, R4 wörtlich)**
- „Akazienblätter“ ist wörtlich ein Teil der anderen Falle (R4).
- **Vorschlag:** „Akazienblätter“ → „Bambus“. Die Liste wird dann `["Nektar und Pollen","Bambus","Blätter und andere Pflanzenteile"]`.
- Bitte nachmessen; der Oberbegriff bleibt dabei ein schwächeres R4 nach Kinderlogik.

**C4 · Gepard Profi: „Kleine wirbellose Tiere“ (wichtig, nicht blockierend)**
- Lesart „Wort unbekannt“: Viele 8-Jährige kennen „wirbellos“ noch nicht. Dann steht „Kleine Tiere“ neben der richtigen Antwort „Vor allem **kleine** Antilopen“.
- Die richtige Antwort wird so für das Kind zur Teilmenge der Falle. Das ist schlimmer als das „klein“-Muster, das der Tausch beheben sollte: Das eine führt in die Irre, das andere macht es nur leichter.
- Zwei Fallen derselben Liste tragen außerdem „wirbellose“, so fallen beide gemeinsam weg.
- Der Tipp („größer als du … wie ein Krümel“) trennt die beiden zum Glück über die Größe.
- **Vorschlag:** „Ameisen und Termiten“ statt „Kleine wirbellose Tiere“ und das „klein“-Muster hinnehmen.
- Einen Tausch, der Länge, Form und R4 zugleich hält, habe ich im Vorrat nicht gefunden. An den `stufen-pruefer` mit Messung.

**C5 · Biber Entdecker: „Käfer, Raupen und Würmer“ neben „Kleine Beutetiere“ (mittel, R4 nach Kinderlogik)**
- Käfer sind für Kinder kleine Beutetiere.
- **Vorschlag:** „Käfer, Raupen und Würmer“ → „Hirsche und Wildschweine“ (genau 24 Zeichen wie die richtige Antwort, keine Teilmenge).
- „Fische, Vögel und auch tote Tiere“ ist hier eine gute Falle: Viele denken, Biber fressen Fisch.

**C6 · Biene Entdecker: „Kleine Tiere“ (mittel)**
- Die Karte nennt als Tiergruppe „Insekten“, und für Kinder sind Insekten kleine Tiere.
- Dazu verwechseln Kinder Bienen oft mit Wespen, die Insekten fangen.
- „Nektar und Pollen“ kennen viele 5-Jährige nicht. Dann bleibt „Kleine Tiere“ als einzige denkbare Antwort übrig.
- **Vorschlag:** zurück zu „Zebras und Gnus“ (15 Zeichen; die richtige Antwort ist dann weder die kürzeste noch die längste).

**C7 · Walross Entdecker (mittel, R4 nach Kinderlogik, neu entstanden)**
- Die neuen Texte „Akazienblätter“ und „Gräser und andere Pflanzen“ stehen neben „Eukalyptusblätter“ und „Früchte, **Blätter** und auch Insekten“.
- Drei Fallen sind damit für Kinder Teil einer anderen.
- Vorschlag: höchstens einen Oberbegriff; „Gräser und andere Pflanzen“ wieder herausnehmen.

**C8 · Muster: Oberbegriff neben Unterbegriff auf Entdecker (niedrig, wie Paket 1, B10)**
- Betroffene Listen:
  - Löwe: „Pflanzen“ neben „Akazienblätter“
  - Feuersalamander: „Blätter und andere Pflanzenteile“ neben „Eukalyptusblätter“ und neu „Rinde …“
  - Aal: „Vorwiegend Pflanzen“ neben „Rinde und Wasser**pflanzen**“
  - Delfin: „Pflanzliches Material“
- Die Kennzahl des Autors „mehr als ein Pflanzen-Oberbegriff: 0“ erfasst einen Oberbegriff neben Unterbegriffen nicht.
- „Vorwiegend“ (Aal) kennen 5- bis 7-Jährige nicht (Paket 1).

**C9 · Blauwal Profi: „Vor allem kleine Säugetiere“ (mittel, alter Stand)**
- „Der Wal ist ein Säugetier“ ist Lieblingswissen von Kindern, und auch die Karte nennt „Säugetiere“. Das ist das Muster „Wort der eigenen Tiergruppe“.
- **Vorschlag:** → „Vor allem Robben“. Kinder denken bei großen Walen an große Beute; die Falle ist sicher falsch, keine Teilmenge einer anderen, und „Krill“ bleibt die kürzeste Antwort.

**C10 · Altfunde, die mit diesem Paket auf Profi gespielt werden (mittel)**
- Schnabeltier Profi, „Ameisen und Termiten“: Die eigene Auflösung sagt „wühlt … nach Würmern und **jungen Insekten**“. Für Kinder sind Ameisen Insekten, die Falle stimmt also halb.
- Walross Profi und Seeadler Profi, Lesart „Wort unbekannt“:
  - „Kleine Tiere im Plankton“ wird zu „Kleine Tiere“, beim Walross umfasst das die Muscheln.
  - „Verschiedene wirbellose Meerestiere“ wird zu „Verschiedene Meerestiere“. Das umfasst die Fische des Seeadlers an der Ostsee.
- Hummer Profi, neu „Insekten“: Das Spiel lehrt in vier Auflösungen „Insekten … nennt man wirbellos“ (Feuersalamander, Igel). Das Kind sieht dann „Insekten“ neben „wirbellose Meerestiere“. Durch „Meer“ bleibt die Falle falsch, die Gefahr ist gering.

**C11 · „Rinde und Wasserpflanzen“ und Wörter aus den anderen Tierspielen (niedrig)**
- Axolotl Entdecker: Die eigene Zuhause-Auflösung sagt „versteckt er sich zwischen Wasserpflanzen“.
- Koala Profi: Die Zuhause-Auflösung sagt „Krallen greifen fest in die Rinde“.
- Beides steht nur in anderen Spielen, ist also schwach. Bitte merken.
- **Nie als Falle:** „Rinde und Wasserpflanzen“ beim Orang-Utan (Karte: „Blätter, Rinde und Insekten“), beim Gorilla (Auflösung: „frisst er Wasserpflanzen“) und beim Elefanten (Karte: „… Früchte und Rinde“).

**D. Fachwörter (Auftrag Punkt 3)**

| Wort | Urteil |
|---|---|
| **Akazie** | Kinder kennen sie anders (Robinie, Akazienhonig). Auf Entdecker unschädlich, weil „-blätter“ das Wort als Pflanze kennzeichnet; gefährlich nur beim Biber (C1). Auflösung Giraffe erklären (A1). |
| **Rinde** | Bekannt (Baum); Brot- oder Käserinde ist nach dem Sinn möglich, führt aber nicht zu „Tier“. In Ordnung. |
| **Wasserpflanzen** | Bekannt. Zieht bei Wassertieren als denkbare Falle; beim Schnabeltier („Kleine Wassertiere“) ein schöner Gegensatz Pflanze und Tier. |
| **Antilopen** (Entdecker Waschbär) | Abraten (C2). |
| **Kaimane** | Nur Profi; „Gürteltiere“ daneben macht den Text als Tier erkennbar. In Ordnung. |
| **Termiten** | Nur Profi; „Ameisen“ daneben hilft. In Ordnung, außer beim Schnabeltier (C10). |
| **wirbellose** | Nur Profi. Das Spiel erklärt das Wort in vier Auflösungen, aber in der Lesart „Wort unbekannt“ entstehen Teilmengen (C4, C10). |
| **Krill** | Unbekannt, manche hören „Grill“. Beim Panda unschädlich, weil Bambus berühmt ist. |
| **Krebse** | Siehe A4, unschädlich. |
| **Pollen / Nektar** | Kinder kennen sie **anders**: Pollen vom Heuschnupfen, Nektar als Saft im Tetrapak. Beide Lesarten führen zu „nicht Tier“, darum unschädlich. Die Bienen-Auflösung erklärt beide schön. |
| **Plankton** | Siehe C10. |

Lesbarkeit auf Entdecker für 5- bis 7-Jährige: meist gut. Schwer bleiben die langen Texte „Als erwachsenes Tier vor allem Pflanzen“ (unklar, wessen „erwachsen“) und „Krebse, Fische und andere kleine Meerestiere“. Beim Vorlesen geht das, allein lesend kaum.

**E. Pflichtsätze im Überblick**
- **Quelle:** Verstöße bei Koala Satz 3 und beim Biber „Rinde“ (A2, A3).
- **Verbindungssätze, Hinweise:** keine neuen. Der Futter-Tipp nennt keine Antwort. Bei den Profi-Pflanzenfressern hilft er kaum, führt aber auch nicht falsch. „Krümel“ passt bei der Biene zu Pollen; weil der Tipp drei Größen nennt, verrät er nichts.
- **Falle steckt halb in der richtigen Antwort:** wörtlich keine. Nach Kinderlogik C2 und C4; eine Falle in einer anderen bei C3 und C5.
- **80-%-Regel:** nicht nachgerechnet (`stufen-pruefer`).
- **`animal-inquiries.json`:** keine neue Kartenquelle (ADW ist beim Waschbär schon Kartenquelle). Das passt.
- **IDs:** keine umbenannt. Das passt.

#### 3. Vorschlag für `more` („Mehr erfahren“)
Entfällt. Der Entwurf ändert nur die Nahrungszeile des Bibers, und die ist kurz. Unabhängig davon bleibt die Biberkarte sehr erwachsen („Maß und Messrichtung“, „Einzelrekordgewicht“, Hinweis mit „Barriere … Aufenthaltsraum“). Das steht schon im BACKLOG (Tierkarten aus `enrich_world.py`).

#### 4. Unsicher
- Ob Entdecker bei Listen mit 4 oder 5 Fallen alle oder zufällig drei zeigt. Davon hängt ab, wie schwer die Längen-Einwände bei C2 und C6 wiegen.
- Alle Fakten-Fragen: ob Giraffen Rinde fressen, Biber und Robinie, Waschbär und Aas, Erde beim Koala, „unter dem Eis“ beim Biber.
- Ob 8-Jährige „wirbellos“ schon kennen. Das hängt vom Bundesland ab, meist kommt es in Klasse 3 oder 4.
- Die Messwerte nach meinen Tauschvorschlägen habe ich nicht gerechnet. „Hirsche und Wildschweine“ stünde danach in mehr Listen.

#### Ideen
1. **Unit-Test „Wort der eigenen Futterzeile in der Falle“**, als Erweiterung der Idee aus Paket 1 („Wort der eigenen Tiergruppe“).
   - So geht er vor: Er liest die Karten-Zeile „Was frisst es?“ oder „Nahrung“ und die `futter`-Auflösung. Er meldet Fallen, die ein Inhaltswort daraus enthalten („Blätter“, „klein“, „Insekten“), außer sie stehen auf einer geprüften Ausnahmeliste.
   - Dazu die Lesart „Wort unbekannt“: Eine kurze Liste schwerer Wörter (wirbellose, Plankton, Zooplankton, Vorwiegend, Krill, Kaimane, Antilopen) wird gestrichen und danach auf Teilmengen geprüft.
   - Anlass: C1, C2, C4 und C10 fand ich nur durch Lesen von Karte und Auflösung.
2. **„Wort-Erklärer“ im Tierspiel:** Ein Tipp auf ein schweres Wort in einer Antwort zeigt einen Satz und ein kleines Bild (Akazie, Krill, Termiten, Plankton).
   - Anlass: Viele Fallen leben von Wörtern, die Kleine nicht kennen. Die Rückmeldung „passt zu: Koala“ lehrt das Tier, nicht das Wort.
   - So würde aus Raten ein Lernen, ohne die Auflösungen zu verlängern (180-Zeichen-Grenze).

#### Für meine Anleitung
1. **Fallen auch gegen die Auflösungen der beiden anderen Tierspiele (`detektiv`, `zuhause`) und gegen die eigene `futter`-Auflösung lesen**, nicht nur gegen die Karte. Hier steckten so „Rinde“ beim Koala, „Wasserpflanzen“ beim Axolotl und „jungen Insekten“ beim Schnabeltier.
2. **Werkzeughinweis:** Den Besitzer einer Falle findet man über `animal.diet` in `app/world-catalog.json`. Auf Profi gespielt werden alle Tiere außer denen in `profiVorerstNicht.nahrung` (`app/world-game-tier-fallen.json`). Entwürfe zeigen nur geänderte Listen. Das musste ich mir erst zusammensuchen.

## Stufen

Bericht des `stufen-pruefer` (opus/high), unverändert:

### Stufenprüfung „Fleisch-Paket 2 – Zurück auf Profi“ (`food`)

Im Projekt habe ich nichts geändert. Gelesen habe ich den Entwurf, `docs/fehler-nicht-wiederholen.md`, die Regeln R1 bis R8 und die Prüfung zu Paket 1. Die Datei `…-pruefung.md` zu Paket 2 habe ich nicht gelesen. Gemessen habe ich auf `fleisch-2/basis` und `fleisch-2/neu`, mit den Skripten aus `docs/entwurf/2026-12-01-fleisch-paket-2-skripte/mess/` und eigenen Skripten. Die eigenen Skripte liegen unter `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/`: `heur.cjs`, `mitte.cjs`, `tot.cjs`, `wortq.cjs`, `kinderlogik.cjs`, `diff-wort.cjs`. Die Varianten liegen in `…/fleisch-2/sp-var/` (va bis ve, gebaut mit `bau.cjs` und `bau-d.cjs`; sie verlinken auf `neu`). Unit-Tests habe ich nur teilweise laufen lassen: `ratemuster`, `tier-fallen-muster`, `world-game-runde` und `welt-spiel-antworten` in `neu`, 41 von 41 grün. Den ganzen Lauf mit 583 Tests habe ich nicht wiederholt.

#### 1. Gesamteindruck
Der Entwurf bringt Profi einen großen Schritt voran. Es gibt wieder zwei Futterarten. Der Anteil der Profi-Aufgaben mit einer Falle, die auf Profi nie richtig ist, fällt von 57,4 % auf 21,6 %. Kein Text ist ab 60 % richtig, wenn er dasteht, und Entdecker bleibt kindgerecht. Vor dem Einbau sollte sich aber zweierlei ändern:
- **Biber:** Karte und Auflösung sagen „Blätter“, und gerade daneben stehen zwei Blätter-Fallen (B1).
- **Schnabeltier:** Die neue Profi-Liste ist in Kinderlogik ohne Profi-Wissen lösbar (B2).

Dazu kommen kleinere Fallen-Tausche (Gepard, Eisvogel, Löwe) und eine bessere Lösung für den Blauwal (B4).

#### 2. Nachgerechnet (selbst gemessen)
| Wert | Entwurf | gemessen |
|---|---|---|
| Profi (22 Tiere): einzige längste / kürzeste / Form | 9,1 / 11,4 / 11,4 % | **bestätigt** (Basis, 17 Tiere: 5,9 / 11,8 / 26,5 %) |
| Entdecker (48 Tiere) | 22,2 / 15,5 / 22,4 % | **bestätigt** |
| Profi je Pflanzenfresser, L/K/Form | Giraffe 0/25/0, Panda 0/25/0, Koala 0/0/0, Biene 0/0/0, Biber 25/0/0 | **bestätigt**; alle 3 oder 4 von 4 Fallen gleiche Futterart |
| Fälle über der Grenze (Tier × Stufe) | 24 → 5 | **bestätigt**: Panda E K100, Blauwal E K100, Blauwal P K100, Meeresschildkröte E L100, Sepia E L100. Je Kennzahl gezählt waren es vorher 29. |
| R6, höchste Nutzung eines Fallentexts | 7 | bestätigt („Vor allem kleine Säugetiere“) |
| Bambus/Eukalyptus auf Entdecker | 56,0 → 36,3 % | bestätigt; häufigste Entdecker-Falle ist jetzt „Nektar und Pollen“ mit 24,9 % der Aufgaben |
| **Wort-Quote ab 70 %, Entdecker** | „keine“ | **falsch.** Laut `messen-mit-r7.cjs` und der eigenen Datei `nachher-r7.txt`: wirbellose 100 %, raupen 80 %, fisch 75 %, **vorwiegend 75 % (neu)**. Alle liegen unter 5 % Anteil, darum bleibt `ratemuster` grün. Die Zeile in Abschnitt 4 berichtigen. |
| Kinderlogik Wasser, Profi | 12,5 → 7,5 % | Zahl stimmt, aber es ist nur **Verdünnung**: Der Zähler bleibt gleich (Löwe, Gepard und Kurzschnabeligel je 25 %), nur der Nenner wächst von 6 auf 10 Landtiere. |

#### 3. Einstufung (Profi, 22 Tiere)
- **Echte Profi-Aufgabe:**
  - Tiger, Jaguar, Eisbär, Walross, Seeadler, Koala.
  - Giraffe: Erdteil verbinden, Bambus gehört zum Panda, Eukalyptus zum Koala.
  - Biber: gute Falle gegen den Irrtum „Biber frisst Fisch“, aber nur mit B1.
  - Blauwal: jetzt 2 echte Fallen.
  - Chamäleon: „Akazienblätter“ fängt den Irrtum „sitzt auf Blättern, also frisst es Blätter“.
- **Fair, aber so leicht wie Entdecker:** Panda und Biene (das Futter kennt fast jedes Kind) und Löwe (alter Stand, Offen 2). Die beiden ersten hinnehmen: Sie halten die Pflanzentexte auf Profi lebendig.
- **Profi nur knapp:**
  - Gepard (B3), Eisvogel (B5), Schleiereule (B6).
  - Hummer (B7): eine echte Falle.
  - Walhai: eine echte Falle, alter Stand.
  - Kurzschnabeligel: alter Stand.
- **Nicht Profi-tauglich:** Schnabeltier (B2).
- **Entdecker, alle 48 Tiere:** passt. Siehe Abschnitt 5.

#### 4. Befunde
**B1. Biber, Kartenzeile und Auflösung gegen die Profi-Fallen. Aus Stufensicht blockierend.**
- Die neue Kartenzeile lautet „Rinde, **Blätter** und Wasserpflanzen.“, die neue Auflösung „Dazu frisst er **Blätter** und Wasserpflanzen.“
- Daneben stehen auf Profi „Akazienblätter“ und „Eukalyptusblätter“. In 50 % der Runden stehen beide da, in 100 % mindestens eine.
- Ein Kind, das die Karte gelesen hat, hält sie für halb richtig (R2 in Gegenrichtung, über die Karte). Wählt es eine Blätter-Falle, liest es danach „Dazu frisst er Blätter“.
- Für R3 gibt es keine andere saubere Pflanzenfalle (nur „Nektar und Pollen“). Darum Karte und Auflösung ändern, nicht die Fallen:
  - Kartenzeile: „Rinde, Zweige und Wasserpflanzen.“ (Smithsonian: „woody stems“)
  - Auflösung: „Mit seinen scharfen Zähnen nagt der Biber Rinde von Ästen ab. Dazu frisst er Zweige und Wasserpflanzen. Für den Winter legt er Äste am Grund seines Teichs ab.“ (rund 158 Zeichen)
- Der `fakten-pruefer` klärt, ob das Weglassen der Blätter vertretbar ist und ob „Akazie“ als Robinie bei Bibern halb stimmt.

**B2. Schnabeltier, Profi-Liste. Gegen R7.**
- Fallen: „Ameisen und Termiten“, „Vor allem Robben“, „Kaimane und Gürteltiere“, „Eukalyptusblätter“. In Kinderlogik fallen alle mit Entdecker-Wissen weg:
  - Ameisen leben an Land.
  - Robben und Kaimane sind viel größer als das Schnabeltier; der Tipp fragt genau nach der Größe.
  - Eukalyptus ist eine Pflanze.
- Dazu ist die richtige Antwort „Kleine **Wasser**tiere“ die einzige mit „Wasser“. Gemessen: 100 % der Runden in meiner groben Kinderlogik-Einteilung, Wasser-Abkürzung nach Projektdaten 100 %.
- Vorher stand dort „Krill“. Das war halb richtig, aber eine echte Falle. Der Tausch ist fachlich richtig, für die Stufe aber schlechter.
- Vorschlag: Schnabeltier jetzt auf „Profi vorerst nicht“. Gemessen (Variante va): Profi 21 Tiere, L/K/Form 9,5 / 11,9 / 10,7 %, Wasser-Abkürzung 8,0 → 3,6 %. Preis: „Kleine Wassertiere“ wird beim Kurzschnabeligel zur toten Falle; Aufgaben mit toter Falle 21,6 → 23,8 %.
- Zurück auf Profi mit genauerer Antwort aus dem BACKLOG („Würmer und Larven vom Flussgrund“).

**B3. Gepard Profi, R4: „Kleine wirbellose Tiere“ neben „Verschiedene wirbellose Meerestiere“.**
- Gleiches Kernwort, und Meerestiere sind in Kinderlogik eine Teilmenge. In 50 % der Runden stehen beide da. „wirbellose“ ist für viele 10-Jährige ein unbekanntes Wort, und es steht zweimal da.
- Der Gewinn beim Wort „kleine“ ist klein: Das Muster gilt nur innerhalb der Gepard-Frage. Über alle Profi-Aufgaben ist eine Antwort, die als einzige „kleine“ enthält, nur zu 35 % richtig (vorher 34 %).
- Eine andere „kleine“-Falle geht nicht: Alle sind halb richtig oder klingen nach Wasser, und die lange Falle (35 Zeichen) braucht die Liste gegen L 100 %.
- Vorschlag: zurück zu `["Kaimane und Gürteltiere","Vor allem Robben","Vor allem Insekten","Verschiedene wirbellose Meerestiere"]`, wie in Paket 1 entschieden und geprüft. Gemessen (vb): Gepard P L 25 / K 0 / Form 0 % (Entwurf: Form 25 %). „kleine“ als einziges Wort über alle Profi-Aufgaben: 40 % richtig.

**B4. Panda und Blauwal (B6): Es gibt eine bessere Lösung als die Rangfolge.**
- Mit vorhandenen Texten schließen sich beide wirklich aus: Kürzer als „Bambus“ (6 Zeichen) ist nur „Krill“ (5).
- Für die Stufe ist aber „Blauwal immer kürzeste“ der schlimmere Fall. „Krill“ ist Profi-Wissen (R5-Wort), die Länge verrät es. „Panda frisst Bambus“ weiß dagegen jedes Kind; dort verrät die Länge nichts Neues.
- Vorschlag (vd): Blauwal-Antwort „Fast nur Krill“, so steht es in der Kartenzeile („Sie fressen fast nur Krill …“), mit Alias. Jede Falle „Krill“ wird „Fast nur Krill“ (Panda P, Eisbär P, Eisvogel P und PVN-Listen). Beim Blauwal auf Entdecker „Pflanzliches Material“ durch „Pflanzen“ ersetzen.
- Gemessen:
  - Blauwal E 100 → 17 % kürzeste, Blauwal P 100 → 25 %.
  - Panda P wird immer kürzeste (harmlos, siehe oben).
  - Über der Grenze 5 → 4 Fälle, Profi gesamt unverändert 9,1 / 11,4 / 11,4 %.
- Nebengewinn: Beim Eisvogel ist „Fast nur Krill“ sicher falsch. Die Sorge „Krill = Krebschen“ aus dem Entwurf fällt weg.

**B5. Eisvogel Profi: „Vor allem Robben“ ist über die Größe fast Quatsch** (Robben neben einem Vogel von 17 cm; Quatsch-Antworten sind auf Profi verboten).
- Vorschlag: „Vor allem kleine Säugetiere“. Gemessen (vc): Eisvogel P L 25 → 0 / K 0 / Form 25 %, Profi längste 9,1 → 8,0 %.
- Preis: R6 genau 8 (Grenze), und der Eisvogel hat dann zwei Landfallen statt einer.
- Der `fakten-pruefer` prüft: Eisvögel fressen keine Säugetiere.

**B6. Schleiereule Profi: „Verschiedene wirbellose Meerestiere“ bringt eine Meeresfalle zurück.**
- Paket 1 (Stufen B3, Entscheidung Nr. 7) hatte Meeresfallen bei der Eule gezielt gestrichen. Jetzt sind wieder 2 von 4 Fallen nass (Fische und Meerestiere), in 25 % der Runden ist jede Falle mit Entdecker-Wissen weg (vorher genauso).
- Einen besseren lebenden Text gibt es nicht: Länger als 27 Zeichen sind nur „Fische, Vögel und auch tote Tiere“ (bei der Eule halb richtig) und dieser Text.
- Hinnehmen und in der Entscheidung begründen, damit es nicht wie „abgelehnte Falle kam wieder“ aussieht.

**B7. Hummer Profi** (alter Stand, Liste geändert):
- Zwei tote Fallen („Insekten“ neu, „Als erwachsenes Tier vor allem Pflanzen“) und eine Landfalle; echt ist nur „Vor allem kleine Fische“.
- Jede Hummer-Runde zeigt mindestens eine tote Falle, die Hälfte zwei; in 25 % der Runden reicht „lebt im Meer und frisst Tiere“.
- Auf „Profi vorerst nicht“ würde seinen Text in 4 Listen tot machen, darum vorerst behalten. Eine genauere Antwort kommt ins BACKLOG.

**B8. Löwe Profi, „Insekten“ (tot) → „Akazienblätter“** (lebt, Kinderlogik gleich). Gemessen (ve): Löwe L/K/Form 0/25/25 wie vorher, Aufgaben mit toter Falle 21,6 → 18,2 %. Klein, gratis.

**B9. Tipp `food` gegen Pflanzenfresser (Pflichtsatz „passt nicht zu einer falschen Antwort“).**
- „… oder wie ein Krümel? Große Tiere fressen nicht immer großes Futter.“ schiebt bei Panda, Koala und Biber (große Tiere) zu kleinem Futter, also zu „Nektar und Pollen“ (Falle in 3 der 5 Pflanzenfresser-Listen).
- Der Tipp ist bei Profi freiwillig, darum nicht blockierend.
- Vorschlag: Tipp je Futterart aus `world-game-food-data.json` (`comparison`). Für Pflanzenfresser etwa: „Überlege: In welchem Erdteil lebt das Tier? Welche Pflanzen wachsen dort? Lies jede Antwort bis zum Ende.“ (nennt keine Antwort, rund 95 Zeichen; Wortlaut prüft die `kinder-redaktion`).

**B10. Überkorrektur der Längen und Formen** (gilt seit Paket 1 für alle Futter-Listen, hier stärker):
- Auf Profi ist die einzige längste Antwort nur zu 10,1 % richtig, die einzige kürzeste zu 11,9 %; Zufall wäre 25 %.
- Ein Kind, das „nie die längste, nie die kürzeste“ nimmt, trifft auf Profi zu **37,5 %** (Zufall 25 %, Basis 39,0 %), auf Entdecker zu **57,1 %** (Zufall 33,3 %, Basis 52,7 %).
- Dazu: Die einzige Antwort mit „und“ ist auf Profi nur zu 8 % richtig (Basis 18 %), in 43 % der Aufgaben. Die einzige Antwort mit eigener Form ist nur zu 3,8 % richtig.
- Nicht blockierend, siehe Idee 1.

**B11. Abwechslung bei den Pflanzenfressern.**
- Die Profi-Pflanzenfallen sind genau die fünf Antworten der fünf Rückkehrer. Jede Liste nimmt 3 bis 4 der anderen 4. Das ist ein geschlossenes 5-mal-5-Zuordnungsrätsel.
- 62,0 % der Profi-Runden haben mindestens zwei Pflanzenfresser. Weil die Rückmeldung das Tier nennt („passt zu einem anderen Tier: Großer Panda“), schließt ein Kind schon in derselben Runde aus.
- Das ist erwünschtes Lernen, nach 2 bis 3 Runden aber Auswendigwissen. Abhilfe bringen nur weitere Pflanzenfresser auf Profi (Känguru, Dromedar, Okapi mit genaueren Antworten).

**B12. Biene: „Eukalyptusblätter“ bleibt, „Akazienblätter“ fällt „wegen Akazienhonig“.** Eukalyptushonig gibt es auch. Beides ist wegen „-blätter“ vertretbar; die Begründung bitte einheitlich machen.

**B13. Paare „Akazienblätter“ und „Eukalyptusblätter“ (Panda P, Biber P):** kein Ratemuster. Stehen beide da, ist in 60 % der Fälle eine davon richtig (Giraffe, Koala).

#### 5. Entdecker (Frage 2)
- Ja, Entdecker ist ein „Pflanze, Tier oder beides?“-Spiel: In 93,1 % der Aufgaben gehören alle Fallen zu einer anderen Futterart (Basis 94,1 %). Für 5 bis 7 Jahre ist das richtig. Es passt zur Entdecker-Denkfrage („Frisst dieses Tier Pflanzen, andere Tiere oder beides?“) und lehrt Echtes (Biber frisst keine Fische). Der Abstand zu Profi, wo immer dieselbe Futterart steht, ist deutlich.
- Einschränkung: Das klappt nur, wenn die Pflanzentexte als Pflanzen erkennbar sind.
  - „Akazienblätter“, „Eukalyptusblätter“, „Rinde und Wasserpflanzen“ und „Bambus“ sind es.
  - **„Nektar und Pollen“** (häufigste Entdecker-Falle, 24,9 % der Aufgaben) kennt ein Fünfjähriger oft nicht. Für die `kinder-redaktion` als Fachwort auf Entdecker markieren; beim Vorlesen geht es.
- Tote Fallen gibt es auf Entdecker keine, alle Besitzer spielen mit. Texte mit R5-Wörtern (Krill, Plankton, wirbellose …) sind auf Entdecker immer richtig, aber nur in der eigenen Frage. Das ist alter Stand. Strenggenommen verstößt es gegen den Pflichtsatz zur 80-%-Grenze; der Test erfasst es nicht, weil der Anteil unter 5 % liegt.
- Auf Profi nie richtig bleiben „Insekten“ (4 Listen), „Früchte, Nüsse und Krebse“, „Meerestiere“ und „Als erwachsenes Tier vor allem Pflanzen“. Sichtbar in 21,6 % der Profi-Aufgaben (Basis 57,4 %), mit B8 18,2 %. Das Lernen „ist immer falsch“ wird viel schwächer, ist aber nicht weg.

#### 6. Frage 3 kurz
- B6/Panda: Vertretbar nach der Rangfolge, besser ist B4 („Fast nur Krill“).
- Löwe: Keine Lösung mit vorhandenen Texten; die umgekehrte Frage oder Experte (Abschnitt 8) bleibt richtig. B8 räumt wenigstens die tote Falle ab.
- Gepard „kleine“: zurück zu Paket 1 (B3).

#### 7. Frage 4: Tests (in `tests/world-game-runde.test.mjs`)
1. **Mindestzahl:** `bank.length − aus.length ≥ 2 * RUNDEN_GROESSE.profi` (heute nur `≥ RUNDEN_GROESSE.profi`). Die 16 sind heute schon nötig, weil der Test „vorige Runde kommt nicht gleich wieder“ zwei getrennte Runden zieht. So steht es ausdrücklich da.
2. **Futterarten:** Gespielte Profi-Tiere nach `world-game-food-data.json` (`comparison`) zählen. Verlangt: mindestens 2 Klassen mit **je mindestens 4 Tieren**.
   - Begründung: R3 (3 Fallen gleicher Art) plus Weg A plus „keine tote Falle“ brauchen je Klasse das Tier selbst und 3 andere.
   - Heute: animal 17, plant 5 (1 Tier Reserve), mixed 0.
   - Daten aus `app/`, nicht `kat.json` aus `docs/`.
3. **Sperrklinke „Profi vorerst nicht“:** keine reine Zahl (26), sondern die feste Liste der IDs im Test, wie `AUSNAHMEN` in `ratemuster`.
   - Ein neuer Eintrag macht den Test rot; die Entscheidung wird im Diff sichtbar.
   - Ein Tier, das zurückkommt, macht ihn rot, bis es aus der Liste gestrichen ist.
   - Eine Zahl ließe einen Tausch (eins rein, eins raus) still durch.
4. **Tote Falle auf Profi** (Idee 1 des Autors): Jeder Fallentext einer gespielten Profi-Liste hat mindestens einen Besitzer, der Profi spielt. Ausnahmen je `tier:text`, nur schrumpfend: heute 7 Einträge, mit B8 6.

#### 8. Lücken (Experte)
Experte spielt in den Tierspielen weiter Profi. Mit den Pflanzenfressern gehen jetzt Aufgaben nach S5 ohne neue Tierantworten:
- **Verbinden:** „Eukalyptus wächst fast nur in Australien. Welches dieser Tiere könnte ihn fressen?“ Antworten: Koala, Giraffe, Panda, Biber.
- **Fehler finden:** „Ein Zoo will den Koala mit Bambus füttern. Was stimmt daran nicht?“

Bei beidem steht die Lösung nicht in einem einzigen Kartensatz.

#### 9. Pflichtsätze
- **Quelle:** Beim Biber steht „Rinde“ (neue Antwort und Auflösung) nicht in der Kartenquelle. In `quellen/beaver-si.txt` findet die Suche nach „bark“ nichts, dort steht nur „woody stems“. Es braucht eine Quelle mit Rinde, und die muss dann auch in `app/animal-inquiries.json`. Die Koala-Erde ist belegt (SDZ: „eat a little dirt now and then to help them digest“).
- **Hinweis:** siehe B9.
- **Halb in der richtigen Antwort:** siehe B1 (über die Karte). Bei Giraffe und Koala stehen Akazie und Eukalyptus ausdrücklich auf der Karte; das ist vertretbar als „beste Antwort“.
- **80 %:** Profi sauber; Entdecker siehe Abschnitt 5.
- **Fachwörter:** zusätzlich „Nektar und Pollen“ auf Entdecker; „Fast nur Krill“ (B4) ist unbedenklich.
- **IDs:** keine umbenannt, Alias vorhanden.
- **Verbindungssätze:** kommen nicht vor.

#### 10. Unsicher
- Meine Kinderlogik-Einteilung (Größe, nass oder trocken) ist grob und von mir festgelegt (`kinderlogik.cjs`).
- Ob 10- bis 12-Jährige die Mitte-Strategie (B10) oder das Ausschließen innerhalb einer Runde (B11) wirklich nutzen, zeigt nur ihre Rückmeldung.
- Sachfragen gehen an den `fakten-pruefer`: Biber und Robinie, Biber und Blätter (B1), Eisvogel und Säugetiere (B5), Löwe und Akazienblätter (B8).

#### Ideen
1. **Längen und Formen in beide Richtungen messen.** `messen-mit-r7.cjs` zählt nur, wie oft die richtige Antwort die einzige längste oder kürzeste ist, und drückt das gegen 0. Neu dazu: „Wie oft ist die einzige längste, kürzeste, formeinzige oder ‚und‘-einzige Antwort richtig?“ und die Mitte-Quote. Ziel ist ein Band um den Zufall, etwa 15 bis 35 %. Anlass B10: Mitte 37,5 % auf Profi, 57,1 % auf Entdecker; „und“-einzig 8 %. Skripte: `heur.cjs`, `mitte.cjs`.
2. **„Echte Fallen je Liste“ in Kinderlogik als Messskript**, aus Futterart, nass oder trocken und offensichtlicher Größe. Es meldet Listen mit höchstens einer echten Falle. Anlass: Es fand das Schnabeltier (0 echte Fallen) und den Hummer (1), die `messen-mit-r7.cjs` als „ohne Fachwissen 0 %“ durchlässt.

#### Für meine Anleitung
1. **Kartenzeile und Auflösung gegen die Fallen lesen** (R2 in Gegenrichtung über die Karte): Steht dort ein Oberbegriff wie „Blätter“ oder „Pflanzen“, sind Fallen aus Unterbegriffen für Kinder halb richtig, auch wenn die Spielantwort ihn nicht enthält. Anlass: der Biber.
2. **Bei Mittelwerten, die sinken, den Zähler nennen:** Kommen Tiere mit 0 % dazu, sinkt der Mittelwert, ohne dass eine Liste besser wird. Anlass: `kind-wasser.cjs` 12,5 → 7,5 % bei unverändertem Zähler.

## Entscheidung

Claude, 01.12.2026, nach allen drei Berichten. Grundsatz wie in Paket 1: Eine Falle muss sicher falsch sein, auch nach
Kinderlogik. Lässt sich das mit den vorhandenen Texten nicht halten, bleibt ein Tier auf „Profi vorerst nicht“.

### Der Kernfund: Giraffe und Koala fehlt eine dritte sichere Pflanzenfalle

Nach dem Fakten-Bericht sind bei der Giraffe nur „Bambus“ und „Eukalyptusblätter“ sicher falsch, beim Koala nur „Bambus“
und „Akazienblätter“. „Rinde und Wasserpflanzen“ ist bei beiden halb richtig (Rinde), „Nektar und Pollen“ bei beiden
über die Blüten. R3 verlangt 3 von 4 Fallen derselben Futterart (`tests/tier-fallen-muster.test.mjs`), R7 drei sichere.
Die allgemeinen Pflanzentexte („Pflanzen“, „Gräser und andere Pflanzen“, „Blätter und andere Pflanzenteile“, „Als
erwachsenes Tier vor allem Pflanzen“) sind bei jedem Pflanzenfresser halb richtig. Es fehlt also ein Text.

**Entscheidung, Weg 1:** Die Biber-Antwort wird genauer und nennt Bäume, die es in Afrika und Australien nicht gibt und
die Kinder kennen, etwa „Rinde von Birken und Pappeln“ (ADW Castor canadensis nennt die bevorzugten Bäume; die genaue
Wahl trifft der `karten-autor` mit Quelle). Dann ist dieser Text bei Giraffe, Koala und Panda sicher falsch, und beide
Tiere haben ihre dritte Pflanzenfalle. Bei der Biene nicht nehmen: Kinder kennen Weidenkätzchen als Bienenfutter, und
Bienen holen Harz an Pappelknospen. Dort tritt „Akazienblätter“ an seine Stelle (siehe Nr. 23).
**Rückfall, Weg 2:** Hält der `fakten-pruefer` Weg 1 nicht für sicher, bleiben Giraffe und Koala auf „Profi vorerst
nicht“. Panda, Biene und Biber kommen trotzdem zurück; „Akazienblätter“ und „Eukalyptusblätter“ sind dann auf Profi tote
Fallen und stehen als Ausnahmen im neuen Test (Nr. 30). Die Verbesserungen auf Entdecker (Giraffe „Akazienblätter“,
Auflösungen, Listen) gelten in beiden Wegen.

### Tabelle

| Nr. | Fund (wer) | Entscheidung | Grund |
|---|---|---|---|
| 1 | Giraffe P „Rinde und Wasserpflanzen“ halb richtig (Fakten 1) | ersetzen durch den neuen Biber-Text (Weg 1) | Giraffen fressen Rinde (SDZ Global Library, Dagg). |
| 2 | Koala P „Rinde und Wasserpflanzen“ halb richtig (Fakten 2, Kinder C11) | ersetzen durch den neuen Biber-Text (Weg 1) | Koalas kauen Rinde (Martin et al. 2020); die Zuhause-Auflösung sagt „Rinde“. |
| 3 | Koala P „Nektar und Pollen“ schwach halb richtig (Fakten) | ersetzen, 4. Falle aus einer anderen Futterart (z. B. „Ameisen und Termiten“) | Gleiches Maß wie bei der Giraffe; R3 erlaubt eine andere Futterart. |
| 4 | Eisvogel P „Krill“ halb richtig (Fakten 3) | gelöst über Nr. 20 („Fast nur Krill“ ist beim Eisvogel sicher falsch) | Krebstiere sind 5–33 % seines Futters, „fast nur“ nie. |
| 5 | Biber „Rinde“ ohne Kartenquelle (Fakten 4, Kinder A2, Stufen 9) | ADW Castor canadensis als Kartenquelle in `sources` und in `app/animal-inquiries.json` | Pflichtsatz Quelle; die alte Zeile war genauso unbelegt. |
| 6 | Zweierlei Maß Känguru/Giraffe (Fakten 5) | erledigt mit Nr. 1 | ADW „wood, bark, or stems“ gilt für beide. |
| 7 | Biber: „Blätter“ auf Karte und in der Auflösung neben zwei Blätter-Fallen (Stufen B1, Kinder C1, Fakten) | Kartenzeile und Auflösung ohne „Blätter“: Rinde (genaue Bäume nach Nr. 1), Zweige, Wasserpflanzen | Smithsonian „woody stems“ trägt es; die Fallen „Akazienblätter“ und „Eukalyptusblätter“ sind dann tragbar (Fakten, Stufen). Der Kinder-Vorschlag „Vor allem Robben“ ginge gegen R3 (nur 2 von 4 Pflanzen). |
| 8 | Koala-Auflösung zu absolut, Schachtelsatz (Fakten, Kinder A3) | beides zusammen: „Der Koala frisst Eukalyptusblätter. Für die meisten Pflanzenfresser sind sie giftig. Sein Körper ist daran angepasst. Ab und zu frisst er etwas Erde. Das hilft wohl beim Verdauen.“ | Kurze Sätze zum Vorlesen; „angepasst“ statt „verträgt“; „wohl“, weil der Grund nicht erforscht ist. Quelle SDZ („a little dirt … to help them digest“). |
| 9 | Giraffe-Auflösung erklärt „Akazie“ nicht (Kinder A1) | Kinder-Vorschlag übernehmen (Akazien = Bäume mit Dornen, Zunge, Spucke), der Kuh-Satz fällt weg | „Akazienblätter“ ist jetzt auch auf Entdecker richtig; 5- bis 7-Jährige kennen das Wort kaum. |
| 10 | Biber-Auflösung ohne Grund fürs Ablegen (Kinder A2) | Satz 3: „Für den Winter sammelt er Äste im Teich, als Vorrat unter dem Eis.“ | Stand so schon in der geprüften alten Fassung; Smithsonian „winter food supply“. |
| 11 | Waschbär „greift Früchte“, falsches „aber“ (Kinder A4) | Kinder-Vorschlag übernehmen („packt“, ohne „aber“) | Klingt natürlicher, gleiche Fakten. |
| 12 | Giraffe-Kartenzeile „Triebe“ (Kinder B1) | „Blätter und junge Zweige, oft von Akazien.“ (Wortlaut nach Kartenform) | Kinder kennen „Triebe“ kaum. Kartentext ändert sich ohnehin beim Biber, `core` und `offline-cold-full` laufen sowieso. |
| 13 | Waschbär E „Vor allem kleine Antilopen“ (Kinder C2) | → „Hirsche und Wildschweine“, wenn der `fakten-pruefer` Aas ausschließt; sonst „Zebras und Gnus“ mit Längenmessung | Die Karte sagt „kleine Tiere“; „Antilopen“ ist ein unbekanntes Wort. |
| 14 | Igel E „Akazienblätter“ neben „Blätter und andere Pflanzenteile“ (Kinder C3) und Pflanzenteile halb richtig (Fakten, ADW Früchte) | beide Funde zusammen lösen: keine Teilmenge, kein Oberbegriff mit Früchten; Längen messen | R4 wörtlich; ADW nennt Früchte. |
| 15 | Gepard P „Kleine wirbellose Tiere“ (Stufen B3, Kinder C4) | zurück zur Liste aus Paket 1: „Kaimane und Gürteltiere“, „Vor allem Robben“, „Vor allem Insekten“, „Verschiedene wirbellose Meerestiere“ | Schon geprüft und gemessen; „wirbellose“ zweimal und die Teilmenge „kleine Tiere“ fallen weg. |
| 16 | Biber E „Käfer, Raupen und Würmer“ neben „Kleine Beutetiere“ (Kinder C5) | → „Hirsche und Wildschweine“ | Keine Teilmenge; gleiche Länge wie die Antwort (nachmessen, falls sich die Biber-Antwort nach Nr. 1 ändert). |
| 17 | Biene E „Kleine Tiere“ (Kinder C6) | → „Zebras und Gnus“ | Insekten sind für Kinder kleine Tiere. |
| 18 | Walross E: drei Oberbegriff-Fallen (Kinder C7) | „Gräser und andere Pflanzen“ wieder heraus, Längen messen | Höchstens ein Oberbegriff je Liste. |
| 19 | Oberbegriff neben Unterbegriff auf Entdecker (Löwe, Feuersalamander, Aal, Delfin; Kinder C8) | wo es ohne Längenbruch geht, mit lösen; sonst BACKLOG | Niedrig, alter Muster-Rest aus Paket 1 (B10). |
| 20 | Blauwal immer kürzeste Antwort (Stufen B4, Entwurf Offen 1) | Antwort „Fast nur Krill“ (Kartenzeile), Alias „Krill“; jede Falle „Krill“ wird „Fast nur Krill“; Blauwal E „Pflanzliches Material“ → „Pflanzen“ | „Krill“ ist Profi-Wissen, die Länge verriet es. Panda ist danach oft kürzeste, das verrät nichts. |
| 21 | Blauwal P „Vor allem kleine Fische“ nur über „vor allem“ falsch (Fakten) | bleibt | Wie in Paket 1 entschieden; die Karte sagt „fast nur Krill“. Zählung der „vor allem“-Fallen als Idee ins BACKLOG. |
| 22 | Blauwal P „Vor allem kleine Säugetiere“ (Kinder C9) und Eisvogel P „Vor allem Robben“ (Stufen B5) | tauschen: Blauwal bekommt „Vor allem Robben“, Eisvogel „Vor allem kleine Säugetiere“ | Wal = Säugetier ist Kinderwissen; Robben neben einem 17-cm-Vogel sind fast Quatsch. R6 bleibt bei 7. Fakten prüft: Eisvögel fressen keine Säugetiere. |
| 23 | Biene: Begründung „Akazienhonig“ uneinheitlich (Fakten, Stufen B12) | einheitlich: „-blätter“ macht jeden Blätter-Text bei der Biene sicher falsch; „Akazienblätter“ darf in ihre Liste | Bienen fressen keine Blätter (Zoo Frankfurt). |
| 24 | Schnabeltier P ohne Fachwissen lösbar (Stufen B2, Kinder C10) | auf „Profi vorerst nicht“ | Alle Fallen fallen mit Entdecker-Wissen weg. Zurück mit genauerer Antwort (BACKLOG). Preis: „Kleine Wassertiere“ wird beim Kurzschnabeligel tot; der `karten-autor` prüft einen Tausch. |
| 25 | Schleiereule P: Meeresfalle zurück (Stufen B6) | hinnehmen | Kein besserer lebender Text über 27 Zeichen; „Fische, Vögel und auch tote Tiere“ wäre halb richtig. |
| 26 | Hummer P: zwei tote Fallen (Stufen B7) | vorerst behalten, genauere Antwort ins BACKLOG | „Profi vorerst nicht“ machte seinen Text in 4 Listen tot. |
| 27 | Löwe P „Insekten“ tot (Stufen B8) | → „Akazienblätter“ | Lebt (Giraffe), Kinderlogik gleich; Fakten prüft nebenbei. |
| 28 | Futter-Tipp schiebt Pflanzenfresser zu „Nektar und Pollen“ (Stufen B9, Fakten Hinweis) | Tipp je Futterart (`world-game-food-data.json`, `comparison`); Text vom `karten-autor`, nennt keine Antwort | Pflichtsatz „Hinweis passt nicht zu einer falschen Antwort“; Profi spielt jetzt Pflanzenfresser. |
| 29 | Panda E „Fisch und Meerestiere“ (Fakten, Nebenfund) | ersetzen durch einen sicher falschen Text | ADW nennt Fisch als seltenes Futter. |
| 30 | Tests (Stufen 7) | alle vier: Mindestzahl ≥ 2 × Rundengröße; mindestens 2 Futterarten mit je ≥ 4 Profi-Tieren (bei Weg 2: je ≥ 3, mit Grund im Kommentar); feste ID-Liste „Profi vorerst nicht“; keine tote Falle auf Profi mit schrumpfender Ausnahmeliste | Jede Regel aus Paket 1 und 2 als Test statt als Satz. |
| 31 | Wort-Quote ab 70 % falsch berichtet (Stufen 2) | im Entwurf berichtigen (wirbellose, raupen, fisch, vorwiegend) | Ehrliche Zahlen; `ratemuster` bleibt grün (unter 5 %). |
| 32 | Restrisiken (Giraffe P Eukalyptus, Koala P Akazie, Panda P Akazie/Eukalyptus, Chamäleon Akazie, Biber P Akazie/Eukalyptus; beim Einbau ergänzt: Giraffe P Bambus, Giraffe P Birke/Ahorn als Zoo-Futter, Biber P Akazie jetzt als Ausnahme) | bleiben | Kein Beleg gefunden (Fakten), als Fallen tragbar. Ergänzung nach der [Fakten-Prüfung beim Einbau](2026-12-01-fleisch-paket-2-einbau-fakten.md): Savannen-Bambus wächst auch in Giraffengebieten, Akazien auch in Gebieten des Bibers; ein Fraßbeleg fand sich nicht. |
| 33 | Panda und Biene so leicht wie Entdecker (Stufen 3), geschlossenes 5×5-Rätsel (Stufen B11) | hinnehmen | Halten die Pflanzentexte auf Profi lebendig; mehr Pflanzenfresser auf Profi (Känguru, Dromedar, Okapi mit genaueren Antworten) kommen ins BACKLOG. |

### Ideen und Anleitungen

- **BACKLOG (Ideen-Sammlung):** „vor allem“-Fallen zählen (Fakten 1); Test „Wort der eigenen Futterzeile in der Falle“
  mit der Lesart „Wort unbekannt“ (Kinder 1, deckt C1, C2, C4, C10); Wort-Erklärer im Tierspiel (Kinder 2); Längen und
  Formen in beide Richtungen messen, Band um den Zufall (Stufen 1, B10); „echte Fallen je Liste“ als Messskript
  (Stufen 2); Wasser-Abkürzung bei Wassertieren nach Kinderlogik (Autor 2); Experte-Aufgaben „Verbinden“ und „Fehler
  finden“ (Stufen 8).
- **Gleich in die Anleitungen (`.claude/agents/`):** `fakten-pruefer` 1–2 (Fallen untereinander abgleichen; „nicht
  lesbar“ selbst versuchen); `kinder-redaktion` 1–2 (Fallen gegen alle drei Auflösungen lesen; Besitzer über
  `animal.diet`, gespielt ist alles außer `profiVorerstNicht`); `stufen-pruefer` 1–2 (Karte und Auflösung gegen die
  Fallen; bei sinkendem Mittelwert den Zähler nennen); `karten-autor` (ADW „Food Habits“ und SDZ Global Library als
  Gegenleser, Fakten-Idee 2). Der feste Pfad in `messen-mit-r7.cjs` (Autor, Anleitung 2) wird im Skript selbst behoben.

### Nächste Schritte

1. `karten-autor` überarbeitet den Entwurf nach dieser Tabelle (Nr. 1–29, 31) mit Messung, in
   `2026-12-01-fleisch-paket-2-entwurf-2.md`.
2. Nachprüfung nur der geänderten Stellen: `fakten-pruefer` (Weg 1, Nr. 13, 22, 27, 29), `kinder-redaktion` (neue
   Texte, Tipp), `stufen-pruefer` (Messung, Weg 1 oder 2).
3. Einbau als eigener PR nach dem Schriften-PR, mit den Tests aus Nr. 30; danach `core` und `offline-cold-full`
   (Kartentexte ändern sich).
