# Fleisch-Paket, Paket 1 „Raubtiere“: Prüfberichte

Geprüft wird `2026-11-30-fleisch-paket-entwurf-1.md` (Daten: `2026-11-30-fleisch-paket-1/entwurf.json`). Die Prüfer arbeiten gleichzeitig und unabhängig (`/textrunde`, Schritt 3). Ihre Berichte stehen hier unverändert, danach folgt die Entscheidungstabelle.

## Fakten

Bericht des `fakten-pruefer` (opus/high), eingegangen 30.11.2026, 18:06 Uhr deutscher Zeit, im Wortlaut unverändert (nur die Überschriften eine Ebene tiefer):

Fakten-Prüfbericht zum Fleisch-Paket 1, Raubtiere (`food`)

Geprüft habe ich `/home/user/wunderkompass/docs/entwurf/2026-11-30-fleisch-paket-entwurf-1.md` und `/home/user/wunderkompass/docs/entwurf/2026-11-30-fleisch-paket-1/entwurf.json` auf dem Branch `claude/loving-euler-7r1t6p` (Stand `32136b7`). Die Datei `…-pruefung-1.md` habe ich nicht gelesen. Vorher habe ich `docs/fehler-nicht-wiederholen.md` gelesen. Geändert habe ich nichts.

Ein Skript hat bestätigt: Alle Fallen im Entwurf sind wörtlich `diet`-Texte anderer Tiere (Weg A). Keine Falle ist gleich der richtigen Antwort ihres eigenen Tieres.

**Kurz:** Nichts ist fachlich falsch. Zwei Punkte sollte Claude vor dem Einbau entscheiden (B1 Jaguar-Antwort, B2 Antilopen-Falle beim Löwen). Dazu kommen vier kleine Textvorschläge und ein Altfund beim Papageitaucher.

---

### 1. Die fünf neuen richtigen Antworten

**Löwe „Zebras und Gnus“** (`animal-lion`, `animal.diet`)
- **Urteil:** stimmt.
- **Beleg:** Smithsonian, https://www.nationalzoo.si.edu/animals/lion: „Lions primarily eat large animals that weigh from 100 to 1,000 pounds … such as zebra and wildebeest.“
- **Zusatzbeleg:** Hayward und Kerley 2005, J. Zool. 267, Abstract über Crossref (doi 10.1017/S0952836905007508): „Gemsbok, buffalo, wildebeest, giraffe and zebra are significantly preferred.“

**Gepard „Vor allem kleine Antilopen“** (`animal-cheetah`)
- **Urteil:** stimmt.
- **Beleg:** Smithsonian, https://nationalzoo.si.edu/animals/cheetah: „Cheetahs eat small antelope including springbok, steenbok, duikers, impala and gazelles, as well as the young of larger animals including warthog, kudu, hartebeest, oryx, roan and sable.“

**Bengaltiger „Hirsche und Wildschweine“** (`animal-bengal-tiger`)
- **Urteil:** stimmt.
- **Beleg:** WWF, https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger: „Ausreichend große Beutetiere sind je nach Region die in Teilen Asiens beheimateten Sambar-Hirsche, aber auch Wildschweine oder Gaur“.

**Eisbär „Vor allem Robben“** (`animal-polar-bear`)
- **Urteil:** stimmt.
- **Belege:**
  - SDZ, https://animals.sandiegozoo.org/animals/polar-bear: „they dine primarily on seals“
  - WWF DE (Kartenquelle), https://www.wwf.de/themen-projekte/artenlexikon/eisbaer/: „erbeuten fast ausschließlich Robben“

**B1. Jaguar „Tapire und Gürteltiere“** (`animal-jaguar`)
- **Urteil:** stimmt mit Einschränkung. Nicht blockierend, aber **vor dem Einbau entscheiden**. Eine spätere Änderung bräuchte wieder einen Eintrag in `compatibleLegacy`, und die Antwortliste wächst nur.
- **Was die Kartenquellen sagen:**
  - WWF Schweiz, https://www.wwf.ch/de/tierarten/jaguar-der-im-fliegen-jagt: „wobei er grosse Tiere wie Hirsche, Tapire oder Gürteltiere bevorzugt“
  - SDZ, https://animals.sandiegozoo.org/animals/jaguar: „more than 85 species, including peccaries, deer, tapirs, cattle, and capybaras“
- **Was die Fachübersicht sagt:** Hayward u. a. 2016, Front. Ecol. Evol., https://www.frontiersin.org/articles/10.3389/fevo.2015.00148/full, wertet 3214 Jaguar-Risse aus.
  - Jaguare „significantly preferred capybara … and giant anteater …, and avoided agoutis, carnivorans, primates, black-eared opossum … and tapirs“.
  - Am häufigsten gefressen (je 16–21 %): „capybara, wild pig, caiman, collared peccary, nine-banded armadillo, giant anteater and white-nosed coati“.
- **Bewertung:**
  - Gürteltiere sind echtes Hauptfutter.
  - Tapire werden gefressen, aber seltener, als es sie gibt. Nach unserer Regel „Ein ‚frisst es auch‘ trägt keinen Platz in der Aufzählung“ ist „Tapire“ als Hauptfutter schwach belegt.
  - Die Antwort ist nicht falsch, weil sie kein „vor allem“ enthält und die Kartenquelle „bevorzugt“ sagt.
- **Vorschlag, falls Claude umstellen will:** „Kaimane und Gürteltiere“.
  - Belege: SDZ „spectacled caimans“; WWF CH „beisst … durch Krokodilhaut“; Hayward: caiman unter den häufigsten Beutetieren.
  - Vorteile: Kaimane gibt es nur in Amerika, als Falle bei Tiger, Löwe, Gepard und Eisbär ist der Text also sicher falsch. Die Auflösung mit den „harten Panzern“ passt dann noch besser.
  - Nötig wären: die Kartenzeile „Was frisst es?“ anpassen (Quelle steht schon auf der Karte) und das Wort „Kaiman“ von der `kinder-redaktion` prüfen lassen.
  - Bleibt es bei Tapiren, ist das vertretbar.
- **Bestätigt nebenbei:** Der Autor hat „Hirsche“ und „Hirsche und Wildschweine“ beim Jaguar zu Recht weggelassen. Hayward zählt „wild pig“ (verwilderte Hausschweine) und Weißwedelhirsche zu den häufigen Beutetieren.

---

### 2. Neue Fallen je Tier

**Löwe, Profi**
- „Tapire und Gürteltiere“: sicher falsch.
  - SDZ Tapir, https://animals.sandiegozoo.org/animals/tapir: „range that includes Mexico, Central America, South America, and Southeast Asia's Malaya and Sumatra“
  - SDZ Gürteltier, https://animals.sandiegozoo.org/animals/armadillo: „There are 20 armadillo species in the Americas“ (bei 20 Arten insgesamt)
  - Smithsonian Löwe: „lions now live only in Africa“, außer im Gir-Wald in Indien
- „Vor allem kleine Fische“ und „Insekten“: sicher falsch. Smithsonian nennt in Notzeiten nur „smaller animals, from rodents to reptiles“.
- **B2. „Vor allem kleine Antilopen“ (⚠⚠ des Autors): stimmt mit Einschränkung.** Als Gesamtaussage ist die Falle falsch:
  - Smithsonian: „primarily … large animals“
  - Hayward und Kerley 2005: „Species outside the preferred weight range [190–550 kg] are generally avoided.“
  - Halb richtig ist sie trotzdem für Kinder mit Vorwissen. Gnus sind Antilopen (SDZ, https://animals.sandiegozoo.org/animals/antelope: „antelope as well as those such as impalas, gazelles, and gnu or wildebeest“). Außerdem fressen Löwen Impalas, die die Gepardenquelle zu den „small antelope“ zählt.
  - Nach R2 im strengen Sinn liegt kein Verstoß vor: „Kleine Antilopen“ umfasst keine Gnus.
  - Die Unterscheidung über die Größe trägt die Auflösung („Große Tiere wie Zebras“), und der Spieltipp verlangt sie („so groß wie du … wie ein Krümel“).
  - **Blockierend: nein. Claude entscheidet.**
  - Einen sauberen Ersatz gibt es im Vorrat nicht:
    - „Vor allem Robben“: Wüstenlöwen an der Skeleton Coast lebten 18 Monate zu 79 % (Beutezahl) beziehungsweise 86 % (Fleischmenge) von Meerestieren. Quelle: Stander 2019, Namibian J. Environment, nur über Suchzusammenfassung gelesen.
    - „Hirsche und Wildschweine“: Gir-Löwen jagen Hirsche und Wildschweine; schon vom Autor ausgeschlossen.
    - „Fische, Vögel und auch tote Tiere“: Löwen fressen Aas.
    - „Je nach Gruppe verschiedene Beutetiere“: Rudel spezialisieren sich.
    - „Ameisen und Termiten“ und „Kleine wirbellose Tiere“: verstoßen gegen R4 neben „Insekten“.
  - Möglichkeit, falls die App 3 Profi-Fallen erlaubt: die Falle ersatzlos streichen.

**Gepard, Profi und Entdecker**
- Alle Fallen sicher falsch: Tapire/Gürteltiere, Robben, kleine Fische, wirbellose Meerestiere, Gräser und andere Pflanzen, Vorwiegend Pflanzen, Bambus.
- Smithsonian zur Verbreitung: Afrika und „The Asiatic cheetah is known to survive in Iran“. Keine Tapire, Gürteltiere oder Robben im Gebiet.
- „Zebras und Gnus“ zu Recht weggelassen: Smithsonian „the young of larger animals“.

**Tiger, Profi und Entdecker**
- „Zebras und Gnus“, „Tapire und Gürteltiere“, „Vor allem Robben“: sicher falsch.
  - WWF: Bengaltiger nur in „Bangladesch, Bhutan, Indien und Nepal“.
  - ADW Schabrackentapir, https://animaldiversity.org/accounts/Tapirus_indicus/: „restricted to southern Vietnam, southern Cambodia, southern Myanmar (Burma), the Tak Province of Thailand, the Malay Peninsula, and Sumatra“. Keine Überschneidung mit dem Gebiet des Bengaltigers.
- „Vor allem kleine Antilopen“: stimmt mit Einschränkung, nicht blockierend.
  - Falsch ist die Falle nur über „vor allem kleine“, und das ist gut belegt. WWF: „Von Beute, die unter 50 Kilogramm wiegt, können sie sich auf Dauer nicht ernähren“.
  - **Achtung:** Im Tigergebiet gibt es Antilopen. SDZ Antilope: „The majority of antelope are native to Africa, but there are some living in the Middle East and Asia“; die Seite nennt die Hirschziegenantilope. Keine Auflösung, Denkfrage oder Erklärung darf begründen, dass es dort keine Antilopen gibt. Das gilt auch für Idee 2 des Autors (siehe unten).
- Entdecker (Blätter und andere Pflanzenteile, Bambus, Nektar und Pollen): sicher falsch. WWF: „reine Fleischfresser“.

**Jaguar, Profi und Entdecker**
- „Zebras und Gnus“: sicher falsch.
- „Vor allem kleine Antilopen“: sicher falsch. SDZ nennt Antilopen nur für Afrika und Asien; dazu das „vor allem“.
- „Vor allem Robben“: sicher falsch über „vor allem“. Das ⚠ mit den Seebären am Südrand des alten Gebiets ändert daran nichts. In den Quellen (SDZ, WWF CH, Hayward 2016) kommen keine Robben als Beute vor.
- „Kleine wirbellose Tiere“: sicher falsch. SDZ: „But most of a jaguar's prey is larger.“ Gürteltiere sind Säugetiere, also Wirbeltiere.
- Entdecker: sicher falsch.

**Eisbär, Profi**
- Zebras/Gnus, Tapire/Gürteltiere, kleine Antilopen: sicher falsch. In der Arktis leben keine Antilopen; Moschusochsen sind keine kleinen Antilopen.
- „Vor allem kleine Fische“: unverändert sicher falsch. SDZ nennt neben Robben nur „walrus, caribou, beached whales, grass, and seaweed“.
- „Hirsche und Wildschweine“ zu Recht weggelassen: SDZ nennt „caribou“.

**Papageitaucher, Profi**
- Neue Falle „Vor allem Robben“: sicher falsch.
- **Altfund (Kein Bestandsschutz), nicht blockierend: „Muscheln vom Meeresboden“.** Der Futterabsatz der Kartenquelle hat einen Nebensatz. Audubon, https://www.audubon.org/field-guide/bird/atlantic-puffin: „in addition to fish, it may include many crustaceans (such as euphausiid shrimp, mysids, copepods) as well as mollusks and marine worms.“
  - Muscheln vom Boden werden nicht genannt, und mit „vom Meeresboden“ bleibt die Falle wahrscheinlich falsch. Belegt ist sie aber nicht sicher.
  - Wenn Claude die Liste ohnehin anfasst, besser ersetzen.
  - **Nie als Falle beim Papageitaucher:** „Käfer, Raupen und Würmer“, „Mäuse, Würmer und Beeren“ (Würmer), „Krill“, „Kleine Tiere im Plankton“, „Verschiedene wirbellose Meerestiere“.

**Schleiereule „Hirsche und Wildschweine“**
- sicher falsch. BTO, https://www.bto.org/learn/about-birds/birdfacts/barn-owl: „a specialist predator of small mammals, in particular voles, mice, shrews and small rats …, but frogs and small birds are also taken“.

---

### 3. Auflösungstexte, Satz für Satz

**Löwe**
- Satz 1, „Große Tiere wie Zebras schafft der Löwe, weil mehrere Löwinnen zusammen jagen.“: stimmt mit Einschränkung, nicht blockierend.
  - Smithsonian: „Females … are the primary hunters“; „Depending on the prey item, several lions may stalk prey from different angles“.
  - Aber auch: „Nomadic males must hunt alone or scavenge“. Das „weil“ legt nahe, ein Löwe allein schaffe kein Zebra.
  - **Vorschlag:** „Große Tiere wie Zebras jagen Löwinnen oft gemeinsam.“
- Satz 2, „von verschiedenen Seiten“: stimmt (Smithsonian, s. o.).
- Satz 3, „stehlen … die Beute“: stimmt. Smithsonian: „Lions also steal kills from hyenas, leopards and other predators.“

**Gepard**
- Alle drei Sätze stimmen. Smithsonian:
  - „Cheetahs usually creep within 100 yards (91.4 meters) of an intended victim before the final acceleration.“
  - „Full sprints last about 20 seconds.“
- Die Zahl „etwa 20 Sekunden“ ist durch die Kartenquelle gedeckt.
- „nah heran“ heißt laut Quelle bis auf rund 90 m. Als „nah“ für Kinder ist das vertretbar.

**Tiger**
- Satz 1 und 2 stimmen. WWF: „Präferenz für große Beutetiere“, „Lauerjäger“, „nach einem kurzen, finalen Sprint“.
- Satz 3, „Mit einem Biss in den Nacken packt er die Beute.“: stimmt mit Einschränkung, nicht blockierend.
  - WWF: „durch einen gezielten Biss in den Nacken oder in die Kehle des Beutetieres, abhängig von dessen Größe“.
  - Satz 1 sagt „große Tiere“, und gerade bei großer Beute nennt die Quelle die Kehle mit.
  - **Vorschlag (11 Wörter):** „Er packt die Beute mit einem Biss in Nacken oder Kehle.“

**Jaguar**
- Satz 1, „lauert nachts“: stimmt mit kleiner Einschränkung.
  - SDZ: „stalk and ambush their ground-dwelling prey at night“, aber auch „they hunt both day and night“.
  - WWF CH: „jagt vorwiegend im Schutz der Dunkelheit“.
  - **Vorschlag:** „lauert meist nachts“.
- Satz 2 stimmt. WWF CH: „Er pirscht sich von hinten an und springt seiner Beute auf den Rücken.“
- Satz 3, „harte Panzer“: stimmt. WWF CH: „beisst er durch Krokodilhaut oder durch Panzer von Süsswasserschildkröten“; SDZ: „hard-shelled reptiles like turtles and tortoises“.
  - Das ⚠ des Autors ist ausgeräumt: Die Kartenquelle trägt den Satz.
  - Dass Jaguare Gürteltiere fressen, belegen WWF CH und Hayward 2016. Das Bild ist also kein Mythos.
  - Hinweis an die `kinder-redaktion`: Steht „Kleine wirbellose Tiere“ als Falle da, kann „Panzer“ auch an Krebspanzer denken lassen.

**Eisbär**
- Satz 1 stimmt. SDZ: „remain motionless for hours above a seal's breathing hole in the ice“.
- Satz 2 stimmt. SDZ: „sniff out a seal's den that has been covered with snow“.
- Satz 3, „Robben haben viel Fett“: stimmt, mit nur indirektem Beleg. SDZ: „the high-calorie diet that seals provide“. Der Satz ist alt und nicht blockierend.

**Chamäleon**
- Satz 1 stimmt. ADW, https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/: „insectivores, with a diet consisting of 88 to 100% arthropods“; Zunge „sticky“.
- Satz 2 stimmt dem Wortlaut nach: „The majority of species in these orders are flying insects, although Mediterranean chameleons wait until their prey is stationary to catch them.“
  - **Vorschlag, genauer und kindgerechter:** „Es wartet still, bis ein Insekt still sitzt.“ Gemeint ist das Insekt, das gelandet ist und nicht mehr fliegt.
- Satz 3 stimmt: „tongues, about as long as their bodies, … from relatively large distances“.

**Papageitaucher (`zuhause`)**
- Alle Sätze stimmen. Audubon:
  - „breeds in burrows and among rocks of sea islands“
  - „Both sexes help excavate.“
  - „Nests on islands where nesting sites provided by soil for burrows or crevices among rocks.“
  - „Outside of breeding season … usually well offshore, even far out in mid-ocean“
- „Erdhöhlen“ vereinfacht zulässig (manche brüten in Felsspalten). „oft auf Inseln“ ist vorsichtig und richtig.

---

### 4. Weg A bei Pflanzenfressern und bei der Schleiereule

Alle Ersetzungen sind sicher falsch:
- Elefant und Giraffe: „Zebras und Gnus“
- Känguru: „Vor allem kleine Antilopen“
- Koala: „Hirsche und Wildschweine“ (Entdecker und Profi)
- Biene, Dromedar, Gorilla: „Vor allem Robben“
- Okapi: „Tapire und Gürteltiere“ (Entdecker), „Hirsche und Wildschweine“ (Profi)
- Monarchfalter und Biene (Profi): nur „Fleisch“ gestrichen

Stichproben in den Kartenquellen:
- ADW Dromedar: „Dromedary camels are herbivorous.“
- SDZ Okapi: „leaves, twigs, fruits, and fungi … also eat clay“
- Zoo Frankfurt Biene: „Die Nahrung der erwachsenen Honigbienen besteht aus Nektar und Pollen.“

Nebenbei: Dass „Fleisch“ beim Gorilla wegfällt, ist fachlich ein Gewinn. Die Karte sagt dort „gelegentlich auch kleine Wirbellose“.

---

### 5. Offen 1: Gartenkreuzspinne

- **Urteil:** Der Autor hat recht. „Pflanzen“ wäre bei der Gartenkreuzspinne halb richtig.
- **Beleg:** Eggs und Sanders 2013, PLoS ONE 8(11): e82637, https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0082637 (Abstract selbst gelesen):
  - Untersucht wurden „Aculepeira ceropegia and Araneus diadematus“.
  - „We found that about 25% of juvenile orb-weaving spiders' diet consisted of pollen“
  - „these spiders need to be classified as omnivores rather than pure carnivores“
  - Araneus diadematus ist die Gartenkreuzspinne. Es geht um Jungtiere, also ist die Regel zu den Lebensstadien betroffen.
- Die Kartenquelle (Wildlife Trusts, über WebFetch gelesen) nennt nur Insekten und „prey“. Sie widerspricht also nicht.
- Fachlich ist „Profi vorerst nicht“ richtig.
- Die Ersatzliste des Autors ist fachlich sicher falsch („Fische, Vögel …“, „Vor allem kleine Fische“, „Kleine Wassertiere“, „Früchte, Nüsse und Krebse“).
  - Kleine Unsicherheit bei „Kleine Wassertiere“: Im Netz landen erwachsene Mücken und Eintagsfliegen, deren Larven im Wasser lebten. Als Fliegende sind sie keine Wassertiere mehr. Ich halte die Falle darum für vertretbar.

---

**Quellenlage:** Die Kartenquellen sind gut und tragen alle fünf Antworten und alle sieben Auflösungen: Smithsonian, WWF DE, WWF CH, SDZ, ADW, Audubon, BTO. Neue Kartenquellen braucht der Entwurf nicht, `animal-inquiries.json` bleibt unberührt. Die Fachübersichten von Hayward (Löwe 2005, Jaguar 2016) sind als Gegenprobe für „Hauptfutter“ stärker als Zoo-Seiten. Bei Jaguar und Tapir widersprechen sie WWF CH (B1).

**Nicht geprüft:**
- Britannica (Antilope, Gürteltier, Tapir, Gnu): 403 über curl **und** WebFetch. Ersetzt durch SDZ und ADW.
- Stander 2019 (Löwen an der Skeleton Coast): nur über eine Suchzusammenfassung, Originalartikel nicht geöffnet.
- Hayward 2016: nur das Abstract und Teile des Textes und der Tabelle 2 gelesen, nicht das letzte Drittel.
- Hayward und Kerley 2005: nur das Abstract über Crossref.
- Die Messwerte des Autors (R8, Quoten) und die Unit-Tests habe ich nicht nachgerechnet. Das ist nicht mein Fach.

**Für die Fakten benutzte Quellen (Links):**
- [Smithsonian Löwe](https://www.nationalzoo.si.edu/animals/lion)
- [Smithsonian Gepard](https://nationalzoo.si.edu/animals/cheetah)
- [WWF Bengal-Tiger](https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger)
- [WWF Eisbär](https://www.wwf.de/themen-projekte/artenlexikon/eisbaer/)
- [WWF CH Jaguar](https://www.wwf.ch/de/tierarten/jaguar-der-im-fliegen-jagt)
- [SDZ Jaguar](https://animals.sandiegozoo.org/animals/jaguar)
- [SDZ Eisbär](https://animals.sandiegozoo.org/animals/polar-bear)
- [SDZ Tapir](https://animals.sandiegozoo.org/animals/tapir)
- [SDZ Gürteltier](https://animals.sandiegozoo.org/animals/armadillo)
- [SDZ Antilope](https://animals.sandiegozoo.org/animals/antelope)
- [ADW Schabrackentapir](https://animaldiversity.org/accounts/Tapirus_indicus/)
- [ADW Chamäleon](https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/)
- [ADW Dromedar](https://animaldiversity.org/accounts/Camelus_dromedarius/)
- [Audubon Papageitaucher](https://www.audubon.org/field-guide/bird/atlantic-puffin)
- [BTO Schleiereule](https://www.bto.org/learn/about-birds/birdfacts/barn-owl)
- [Wildlife Trusts Gartenkreuzspinne](https://www.wildlifetrusts.org/wildlife-explorer/invertebrates/spiders/garden-spider)
- [Eggs und Sanders 2013](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0082637)
- [Hayward u. a. 2016, Jaguar](https://www.frontiersin.org/articles/10.3389/fevo.2015.00148/full)
- [Hayward und Kerley 2005, Löwe](https://doi.org/10.1017/S0952836905007508)
- [Löwen an der Skeleton Coast (Bericht)](https://africageographic.com/stories/beach-lions-hunting-seals-coastal-birds-namibia-35-years/)

---

### Ideen

1. **Liste „Nie als Falle“ je Tier, mit Beleg**, in `content/research/animals.json`, dazu ein Unit-Test.
   - Anlass: In diesem Paket hängen die Ausschlüsse an Nebenfutter, das in keiner Kartenzeile steht.
   - Beispiele:
     - Löwe: Robben (Stander 2019), Hirsche und Wildschweine (Gir)
     - Jaguar: Hirsche und Wildschweine (Hayward 2016: „wild pig“)
     - Eisbär: Hirsche (SDZ „caribou“)
     - Papageitaucher: Würmer, Krill, Plankton (Audubon)
     - Gartenkreuzspinne: Pflanzen (Eggs und Sanders)
   - Der Test macht jede künftige Falle rot, die ein Glied dieser Liste trifft. So muss das Wissen nicht in jedem Auftrag neu ausgegraben werden.
2. **Idee 2 des Autors nur ohne Erdteil-Logik umsetzen.** Die Denkfrage „Lebt diese Beute dort, wo das Tier jagt?“ führt beim Tiger zu einer Fehlvorstellung (Antilopen in Indien, SDZ) und beim Löwen auch (Löwen in Indien, Hirsche). Besser über die Größe fragen (Tipp und Auflösung tragen das) oder die Ausnahmen in die Auflösung schreiben.

### Für meine Anleitung

1. **Britannica sperrt beide Wege** (curl und WebFetch: 403). Für Verbreitungen SDZ und ADW nehmen. Für Studien liefert `https://api.crossref.org/works/<DOI>` oft das Abstract, wenn die Verlagsseite sperrt. PLoS und Frontiers gehen mit curl.
2. **Hauptfutter bei Raubtieren gegen eine Beutevorlieben-Studie prüfen.** Die Reihe von Hayward u. a. (Löwe, Tiger, Jaguar, Gepard, Leopard …) unterscheidet „preferred / in proportion / avoided“. Das beantwortet direkt die Frage „Hauptfutter oder frisst es auch?“ aus der Regel zu Aufzählungen. Zoo- und WWF-Seiten nennen dagegen oft nur Beispiele.

## Kinder

Bericht der `kinder-redaktion` (opus/high), eingegangen 30.11.2026, 18:00 Uhr deutscher Zeit, im Wortlaut unverändert (nur die Überschriften eine Ebene tiefer):

### Bericht kinder-redaktion: Fleisch-Paket, Entwurf 1

Geprüft habe ich `/home/user/wunderkompass/docs/entwurf/2026-11-30-fleisch-paket-entwurf-1.md`. Zum Vergleich habe ich die heutigen Listen in `app/world-game-tier-fallen.json`, die alten Auflösungen, den Tipp und die Denkfrage in `app/world-game-support.mjs` und die Regeln R1 bis R8 gelesen. Die Prüfdatei habe ich nicht gelesen. Geändert habe ich nichts.

#### 1. Gesamteindruck: **gut**, mit zwei Stellen, die vor dem Einbau geändert werden müssen

Die genaueren Antworten sind ein echter Gewinn: Mit „Zebras und Gnus“ oder „Vor allem Robben“ kann sich ein Kind etwas vorstellen, mit „Fleisch“ nicht. Auch die Rückmeldung „passt zu: Löwe“ lehrt so mehr.

Die Profi-Fallen sind fast alle nur über den Erdteil falsch. Zwei Auflösungen (Tiger, Jaguar) erklären aber nur, wie das Tier jagt. Ein Kind, das „Zebras und Gnus“ gewählt hat, liest „jagt große Tiere“ und denkt: „Zebras sind doch groß.“ Dazu kommt beim Löwen eine Falle, die nach Kinderbuch-Wissen halb stimmt.

#### 2. Befunde

**B1 · Löwe, Profi-Fallen: „Vor allem kleine Antilopen“ (blockierend: ja)**
- **Problem:** „Löwen jagen Antilopen“ steht in sehr vielen Kinderbüchern (dazu „König der Löwen“). Ein Kind mit diesem Wissen wählt die Falle und erfährt, sie gehöre zum Gepard. Falsch ist sie nur über „vor allem kleine“. Das ist genau der Fall „Fleisch stimmt halb“: Nach der Lesart des Kindes ist die Falle richtig. Der Autor markiert dieselbe Stelle als Fakten-Grenzfall (⚠⚠).
- **Vorschlag:** ersetzen durch „Vor allem Robben“. Die wenigen Namib-Löwen fallen über „vor allem“ heraus; das prüft der `fakten-pruefer`. Kein Kind verbindet Löwen mit Robben. Liste danach: `["Tapire und Gürteltiere","Vor allem Robben","Vor allem kleine Fische","Insekten"]`. Die richtige Antwort (15 Zeichen) ist weder die längste noch die kürzeste.
- **Ersatz:** „Vor allem kleine Säugetiere“; das bringt R6 auf 9.
- R8 muss danach neu gerechnet werden: „Antilopen“ steht dann in einer Profi-Liste weniger.
- Beim Tiger ist dieselbe Falle für Kinder unauffällig: Tiger und Antilopen kommen in Kinderbüchern kaum zusammen vor.

**B2 · Auflösungen Tiger und Jaguar erklären die Fallen nicht (blockierend: ja, aber schnell behoben)**
- **Problem:** Die Profi-Fallen sind über den Ort falsch (Zebras gibt es nur in Afrika, Tapire und Gürteltiere nur in Amerika). „Der Tiger jagt am liebsten große Tiere“ passt aber auch zu Zebras, Robben und Tapiren. „Tiere, die am Boden leben“ passt beim Jaguar auch zu Zebras und Antilopen. Das Kind lernt aus der Auflösung nicht, warum seine Wahl falsch war.
- Dazu schleichen drei von fünf Raubtieren in ihrer Auflösung (Löwe, Gepard, Tiger). Wer mehrere Runden spielt, liest immer dasselbe.
- **Vorschlag Tiger** (alle Sätze unter 12 Wörtern, etwa 160 Zeichen, keine Zahl): „Der Bengaltiger lebt in Asien und jagt am liebsten große Tiere. Er wartet gut versteckt, bis die Beute nah ist. Dann packt er sie mit einem Biss in den Nacken.“
  - Quelle WWF: Verbreitung, „Lauerjäger“, „Biss in den Nacken“.
  - So steht auch „Bengaltiger“ da wie in allen anderen Auflösungen, nicht nur „Tiger“. „sprintet“ fällt weg; „rennt“ wäre ohnehin kindgerechter.
- **Vorschlag Jaguar** (etwa 125 Zeichen): „Der Jaguar hat einen sehr kräftigen Biss. Damit knackt er sogar harte Panzer. Er jagt in Amerika, oft nachts aus dem Versteck.“
  - Der erste Satz nennt jetzt das Merkmal, das zu Gürteltieren führt. „Tiere, die am Boden leben“ (ein Nebensatz mit unklarem Merkmal) fällt weg.
  - Quellen: SDZ („all American“, „at night“, „ambush“, kräftige Kiefer).
  - „Panzer“ ist für Gürteltiere nicht eigens belegt (Hinweis des Autors), das entscheidet der `fakten-pruefer`. „Schildkröte“ darf nicht stehen, weil die Meeresschildkröte ein Spieltier ist.

**B3 · Auflösung Löwe (blockierend: nein, dringend empfohlen)**
- **Problem:** „Große Tiere wie Zebras schafft der Löwe, weil …“ beginnt mit dem Objekt; das ist für 5- bis 7-Jährige beim Vorlesen schwer. „schafft“ kann ein Kind als „schafft weg“ lesen. Außerdem springt das Subjekt vom Löwen zu den Löwinnen.
- **Vorschlag** (etwa 143 Zeichen, eine Gruppe von Löwinnen als Merkmal zuerst): „Bei Löwen jagen meist die Löwinnen, oft gemeinsam. Sie schleichen sich von verschiedenen Seiten an. So fangen sie sogar große Tiere wie Zebras.“
  - Der Satz vom Beutestehlen fällt aus Platzgründen weg; er steht schon in der alten Auflösung.
  - Quelle Smithsonian: „Females … primary hunters“, „several lions … from different angles“.

**B4 · Auflösung Gepard: das Wort „Antilopen“ wird nicht erklärt (nein)**
- **Problem:** Auf Entdecker ist „Vor allem kleine Antilopen“ die richtige Antwort. Viele 5- bis 7-Jährige kennen das Wort nicht und finden die Antwort nur, weil sie die übrigen ausschließen. Die Auflösung sollte darum zeigen, dass Antilopen flinke Tiere sind.
- **Vorschlag** (etwa 150 Zeichen, eine Zahl): „Kleine Antilopen sind flink, aber der Gepard ist noch schneller. Er schleicht sich erst nah heran. Dann rennt er los, doch nur etwa 20 Sekunden lang.“

**B5 · Auflösung Chamäleon (nein)**
- **Problem:** Auch hier steht das Objekt vorn („Insekten fängt das Chamäleon …“). „schnellt“ ist ein Wort aus Büchern, kaum aus der Kindersprache.
- **Vorschlag:** „Das Chamäleon fängt Insekten mit seiner klebrigen Zunge. Es wartet, bis ein Insekt sich nicht mehr bewegt. Dann schießt die Zunge weit heraus.“

**B6 · Eisbär und Papageitaucher (nein, sind in Ordnung)**
- „Luft holen“ ist gut: Kinder erfahren nebenbei, dass Robben atmen müssen. „wo“ als Bezugswort ist kindgerecht. „Meereis“ verstehen Kinder aus den Wortteilen.
- „Erdhöhlen“ verstehen Kinder. Etwas leichter wäre: „An der Küste gräbt er Höhlen in die Erde, oft auf Inseln.“ Das ist kein Muss.

**B7 · Fachwörter auf Entdecker (Frage 2; nein)**
- Unbekannte Wörter schaden in einer Falle kaum, wenn ein bekanntes Wort daneben steht und sie als Tier erkennbar macht:
  - „Zebras und Gnus“: Zebras kennt jedes Kind.
  - „Tapire und Gürteltiere“: Das Wort „-tiere“ verrät es.
  - „Hirsche und Wildschweine“ und „Robben“ kennen Kinder.
- Die Rückmeldung „passt zu: Löwe/Jaguar“ lehrt dann das neue Wort.
- **Ausnahme Känguru:** In „Vor allem kleine Antilopen“ steht nichts Bekanntes daneben. Ein 5-Jähriger kann „Antilopen“ für etwas Essbares aus Pflanzen halten, dann stehen zwei „Pflanzen“ zur Wahl.
  - **Vorschlag:** beim Känguru stattdessen „Hirsche und Wildschweine“ (Liste `["Hirsche und Wildschweine","Insekten","Fische, Vögel und auch tote Tiere"]`). Das ist keine Teilmenge einer anderen Falle, und die Länge ist fast gleich (24 statt 26 Zeichen).
- „Vorwiegend“ (Gepard, Entdecker) kennen 5- bis 7-Jährige nicht. Der Text gehört zum Gorilla und wird in Paket 2 ersetzt.

**B8 · Jaguar Profi: „Kleine wirbellose Tiere“ neben „Tapire und Gürteltiere“ (Frage 3, Offen 3; nein)**
- Die Gefahr ist klein. Im Sachunterricht lernen 8- bis 10-Jährige „wirbellos“ an Würmern, Schnecken, Insekten und Krebsen. Ein Kind könnte zwar „Panzer, also wirbellos“ denken.
- Wer aber weiß, dass Jaguare Gürteltiere fressen, nimmt die Antwort, in der das Gürteltier ausdrücklich steht, nicht den Oberbegriff. Wer es nicht weiß, sieht keine Teilmenge.
- Die Falle bleibt nach den Lesarten von Autor und Kind falsch. Laut Autor ist sie dort ohnehin nötig, weil sie sonst auf Profi immer richtig wäre (Feuersalamander). Behalten.

**B9 · Tipp „Ist das Futter so groß wie du, wie deine Hand oder wie ein Krümel?“ (Frage 4; nein)**
- Er passt und verrät nichts. Auf Entdecker hilft er gut: Zebras sind riesig, und „Große Tiere fressen nicht immer großes Futter“ schiebt beim Elefanten von den Zebras weg.
- **Lücke:** Jetzt ist die richtige Antwort oft größer als das Kind (Zebras, Robben, Tapire), dafür hat der Tipp keine Stufe.
  - **Vorschlag:** „Überlege: Ist das Futter größer als du, so groß wie deine Hand oder klein wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“ (etwa 160 Zeichen, nennt keine Antwort).
  - „Lies jede Antwort bis zum Ende“ passt jetzt besonders gut zu den vielen „Vor allem …“.
- **Einschränkung:** Bei den Profi-Listen der Raubtiere hilft die Größe wenig, weil fast alle Fallen große Tiere sind. Die Denkfrage „Wie kommt dieses Tier an sein Futter?“ hilft dort auch nicht (siehe Ideen).

**B10 · Teilmengen nach Kinderlogik (R4) und Wörter von der eigenen Karte (nein, teils neu)**
- **Neu, Entdecker bei Gepard, Tiger und Jaguar:** Ein Oberbegriff steht neben einem Unterbegriff, aus Kindersicht fast gleich:
  - „Gräser und andere Pflanzen“ und „Vorwiegend Pflanzen“ neben „Bambus“ (Gepard)
  - „Blätter und andere Pflanzenteile“ neben „Bambus“ und „Nektar und Pollen“ (Tiger)
  - „Gräser und andere Pflanzen“ neben „Eukalyptusblätter“ (Jaguar)
- Alle sind falsch, darum stimmt keine halb. Das Kind sieht aber „zwei gleiche Pflanzen und eine Tierantwort“. Auf Entdecker schadet das wenig, weil Pflanze gegen Tier ohnehin das Lernziel ist. Es verstößt aber wörtlich gegen R4.
  - **Vorschlag:** je Liste höchstens einen Pflanzen-Oberbegriff, z. B. Tiger `["Eukalyptusblätter","Bambus","Nektar und Pollen"]`. Dabei die Längen- und Formgründe des Autors gegen R4 abwägen; das entscheidet der `stufen-pruefer`.
- **Muster, Wörter von der eigenen Karte:**
  - „Vor allem kleine Säugetiere“ bleibt auf Entdecker bei Elefant und Dromedar. Auf beiden Karten steht „Tiergruppe: Säugetiere“. Gorilla und Orang-Utan haben das unverändert auch.
  - „Insekten“ steht als Falle bei der Honigbiene, deren Karte „Insekten“ als Tiergruppe nennt.
  - Ein kleines Kind sucht ein bekanntes Wort und findet es auf der Karte; die Falle wirkt dann halb richtig, wie bei Orang-Utan und Gorilla.
  - **Vorschlag Elefant:** „Vor allem kleine Säugetiere“ → „Vor allem Robben“ oder „Fische, Vögel und auch tote Tiere“.
  - **Vorschlag Biene:** „Insekten“ → „Käfer, Raupen und Würmer“. Das ist keine Teilmenge einer anderen Falle in der Liste.
  - Dromedar, Gorilla und Orang-Utan in Paket 2.
- **Alt und mit „Fleisch“ nicht behoben:**
  - Monarchfalter: „Kleine Wassertiere“ neben „Krebse, Fische und andere kleine Meerestiere“; aus Kindersicht sind Meerestiere eine Art Wassertiere.
  - Okapi: „Vor allem kleine Tiere“ und „Je nach Gruppe verschiedene Beutetiere“ umfassen aus Kindersicht alle anderen Fallen, auch die neuen „Tapire und Gürteltiere“.
  - Beide in Paket 2. „Je nach Gruppe …“ ist auf Entdecker zu abstrakt (das sagt auch der Autor).
- **Gepard Profi:** „Vor allem Robben“, „Vor allem kleine Fische“ und „Verschiedene wirbellose Meerestiere“ sind für Kinder alle Wassertiere. Mit „Gepard lebt nicht am Meer“ fallen damit drei von vier weg. Das ist R3 nach Kinderlogik; an den `stufen-pruefer`.
  - „Vor allem kleine Fische“ ist bei Katzen dagegen eine gute Falle („Katzen mögen Fisch“).
- **Schleiereule Profi:** „Hirsche und Wildschweine“ neben der richtigen Antwort „Vor allem kleine Säugetiere“ ist für Kinder nur über „kleine“ getrennt. Eine Eule, die Hirsche frisst, ist komisch und schnell ausgeschlossen, also eher zu leicht als verwirrend. Eine Frage für den `stufen-pruefer`.
- Gorilla, Koala, Okapi und Biene stehen auf „Profi vorerst nicht“. Ihre Profi-Listen (z. B. Gorilla mit „Vor allem Robben“ neben „Fisch und Meerestiere“) betreffen nur gespeicherte Runden.

#### 3. Vorschlag für „Mehr erfahren“

Entfällt: Der Entwurf ändert keine Kartentexte. Die Zeilen „Was frisst es?“ bleiben. Der Satz vom Beutestehlen beim Löwen steht in der alten Auflösung und muss nicht in die neue.

#### 4. Unsicher

- Ob die Auflösung nach jeder Antwort erscheint oder nur nach einer falschen. B2 wiegt schwerer, wenn sie gerade nach einer falschen Wahl kommt.
- Ob Kinder das Wort „Panzer“ beim Jaguar zuerst mit Schildkröte und Gürteltier verbinden oder mit dem Militär-Panzer. Im Satz mit „Biss“ und „knackt“ halte ich die Tier-Lesart für klar.
- Die Fakten: Namib-Löwen und Robben, Antilopen im Tigergebiet, Panzer bei Gürteltieren, Asien-Tapir. Das prüft der `fakten-pruefer`.
- Die Zahlen nach R8 nach meinen Tauschvorschlägen (Löwe, Känguru, Elefant, Biene) habe ich nicht gerechnet.

#### Ideen

1. **Profi-Denkfrage bei Tierfressern nach dem Ort.**
   - **Anlass:** In diesem Paket sind die Profi-Fallen fast alle nur über den Erdteil falsch. „Wie kommt dieses Tier an sein Futter?“ führt dort ins Leere (B2, B9).
   - **Vorschlag in Kinderworten:** „Wo lebt dieses Tier? Gibt es dort diese Beute?“ Der Autor hat dieselbe Idee (seine Idee 2). Nur für Profi und Experte, wenn die richtige Antwort Tiere nennt, weil Pflanzenfresser-Fallen über die Futterart falsch sind.
2. **Unit-Test „Wort der eigenen Tiergruppe in der Falle“.**
   - **Anlass:** B10: „Säugetiere“ bei Elefant und Dromedar, „Insekten“ bei der Biene; dazu die Lehre von Orang-Utan und Gorilla.
   - **Vorschlag:** Der Test meldet jede Futter-Falle, die das `animal.group` des gefragten Tiers enthält (Säugetiere, Insekten, Fische, Vögel …), außer sie steht in einer geprüften Ausnahmeliste. Das fängt die häufigste Halb-richtig-Falle nach Kinderlogik von selbst.

#### Für meine Anleitung

1. **Unveränderte Listen mitlesen:** Entwürfe zu Tier-Fallen zeigen oft nur die geänderten Listen. Für R4 und die Kinderlogik muss ich immer auch die unveränderten Listen desselben Tiers in `app/world-game-tier-fallen.json` lesen (hier Entdecker bei Löwe und Eisbär) und dazu die Karte (`animal.group`).
2. **Auflösungen gegen die Fallen lesen:** Eine Auflösung muss zu den Fallen passen, die das Tier wirklich hat. Sind die Fallen über den Erdteil falsch, muss die Auflösung den Ort nennen, nicht nur die Jagdweise. Dazu fehlt in der Anleitung, wann die Auflösung erscheint (nach jeder Antwort oder nur nach einer falschen), damit ich ihr Gewicht einschätzen kann.

## Stufen

Bericht des `stufen-pruefer` (opus/high), eingegangen 30.11.2026, 18:05 Uhr deutscher Zeit, im Wortlaut unverändert (nur die Überschriften eine Ebene tiefer):

### Stufen-Prüfung: Fleisch-Paket 1 (Raubtiere, „Wer frisst was?“)

Ich habe im Projekt nichts geändert. Gerechnet habe ich in eigenen Kopien von `32136b7` unter `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/stufen-fleisch/`: `basis`, `neu`, die vollen Kopien `voll-basis`, `voll-neu` und `voll-v4`, dazu mein Skript `kind-wasser.cjs`. Den Prüfbericht `…-pruefung-1.md` habe ich nicht gelesen.

#### 1. Gesamteindruck
Der Abstand zwischen den Stufen stimmt jetzt: Auf Entdecker heißt die Frage bei Raubtieren „Tier oder Pflanze?“, auf Profi „welche Beute in welchem Erdteil oder welcher Größe?“. Das ist ein deutlicher Sprung.
- Der wichtigste Gewinn: „Fleisch“ ist auf Profi weg (vorher richtig, sobald es dastand: 100 %), und kein Wort-Muster ist mehr übrig.
- Drei Profi-Listen bleiben fast auf Entdecker-Niveau: Gepard, Eisbär und Schleiereule. Für alle drei habe ich gemessene Ersatzlisten.
- Experte gibt es in den Welt-Spielen weiter nicht, Experte spielt Profi.

#### 2. Einstufung (Aufgabe `food:<tier>`)
- **Löwe:** Profi passt. Man muss den Erdteil kennen (Tapire) und die Beutegröße (kleine Antilopen). Ganz leicht wird es durch das bekannte Bild „Löwe jagt Zebras“, für 8 bis 10 Jahre ist das aber in Ordnung.
- **Gepard:** Profi nur mit Umbau (B1). Drei von vier Fallen kommen aus dem Meer.
- **Bengaltiger:** Profi passt. Er ist die beste der fünf Listen: alle Fallen sind Beute und nur über Erdteil oder Größe falsch.
- **Jaguar:** Profi passt. Viele Kinder halten ihn für ein Tier aus Afrika, das ist eine echte Wissensfrage.
- **Eisbär:** Profi nur mit Umbau (B2). Drei Fallen sind Savannen- oder Urwaldtiere, „Eisbär isst keine Zebras“ weiß schon ein Entdecker.
- **Schleiereule:** Profi nur mit Umbau (B3). Nach dem Entwurf bleibt nur „Vor allem kleine Fische“ als echte Falle übrig.
- **Papageitaucher:** Profi passt, knapp. „Vor allem Robben“ ist wegen der Größe fast Quatsch. Es ist aber die einzige Meeresfalle, die sicher falsch ist; Krill, Plankton und Meerestiere wären halb richtig.
- **Gartenkreuzspinne:** „Profi vorerst nicht“ (R7), Begründung unter Offen 1 in Abschnitt 3.
- **Entdecker bei den Pflanzenfressern** (Elefant, Giraffe, Känguru, Koala, Biene, Dromedar, Okapi): passt. „Zebras und Gnus“ bei der Giraffe oder „Vor allem Robben“ bei der Biene sind anschaulich und auf Entdecker erlaubt. „Tapire und Gürteltiere“ beim Okapi ist mit Vorlesen machbar, weil „Blätter und andere Pflanzenteile“ klar erkennbar ist.

#### 3. Befunde

**Zahlen nachgerechnet** (Punkt 1 des Auftrags)

Alle Kennzahlen des Autors stimmen:

| Kennzahl | Wert |
|---|---|
| Entdecker: einzige längste / einzige kürzeste | 27,0 / 14,7 % |
| Entdecker: Form einzigartig | 35,7 % |
| Profi: einzige längste / einzige kürzeste | 5,9 / 13,2 % |
| Profi: Form einzigartig | 26,5 % |
| Profi: ohne Fachwissen lösbar | 0 % |
| Profi: Wasser-Abkürzung | 7,4 % |
| Profi: höchste Nutzung eines Fallentexts (R6) | 8 (vorher 9) |
| Profi: Text ab 60 % richtig, wenn er dasteht | keiner |
| Immer längste oder kürzeste | keine neuen |

Bei den 18 Tieren, die der Entwurf ändert, stimmen auch die Werte je Tier, mit einer Ausnahme:

- **A1. Eisbär Entdecker, Form einzigartig: 0 % → 100 %** (nicht blockierend). Der Entwurf sagt „unverändert seit vorher“, das stimmt nicht. Gegen die Basis gemessen lag der Wert bei 0 %, denn „Fleisch“ hatte dieselbe Form wie „Bambus“. Jetzt ist „Vor allem Robben“ die einzige Antwort mit „Vor allem“.
  - Vorschlag: In der Entdecker-Liste „Eukalyptusblätter“ durch **„Vorwiegend Pflanzen“** ersetzen. Gemessen: L 0 / K 33 / Form 33 %, Entdecker gesamt Form 35,7 → 34,3 %.
  - Das ist dieselbe „vor allem“-Logik, mit der der Entwurf beim Löwen „Vor allem kleine Antilopen“ zulässt. Der `fakten-pruefer` muss es aber bestätigen (SDZ: Eisbären fressen auch Gras und Seetang).
  - Ausweichtext: „Vor allem Insekten“, gleiche Werte.
- **Nebenbei:** Auf Entdecker liegt „Vor allem kleine Fische“ neu bei 63,2 % („richtig, wenn es dasteht“), weil der Elefant diese Falle verliert. Der Entwurf nennt das nicht. Es bleibt unter 80 %.

**Neue Profi-Listen**

- **B1. Gepard Profi: „Wasser-Abkürzung“ in Kinderlogik** (nicht blockierend, aber gegen den Sinn von R3).
  - Gemessen: 3 von 4 Fallen klingen nach Meer: „Vor allem Robben“, „Vor allem kleine Fische“, „Verschiedene wirbellose Meerestiere“.
  - In jeder Runde stehen mindestens zwei davon da. In 25 % der Runden kommen alle drei Fallen aus dem Meer; dann reicht „Gepard lebt an Land“, also Entdecker-Wissen.
  - Vorher waren es 2 von 4 und 0 %. Das Messskript sieht das nicht, weil der Eisbär (Robben) in den Daten als Landtier gilt.
  - Vorschlag: „Vor allem kleine Fische“ durch **„Vor allem Insekten“** ersetzen, also `["Tapire und Gürteltiere","Vor allem Robben","Vor allem Insekten","Verschiedene wirbellose Meerestiere"]`.
  - Gemessen: L 25 / K 0 / Form 0 %, 4 von 4 gleiche Futterart, nur noch 2 von 4 aus dem Meer und nie alle drei. R6: „Vor allem kleine Fische“ 6 → 5, „Vor allem Insekten“ 2 → 3.
  - Fakten: Smithsonian nennt Antilopen, Hasen und Vögel, keine Insekten. Der `fakten-pruefer` muss es bestätigen.
- **B2. Eisbär Profi zu leicht** (nicht blockierend).
  - „Zebras und Gnus“, „Vor allem kleine Antilopen“ und „Tapire und Gürteltiere“ schließt jedes Kind über „kalt gegen warm“ aus. In 25 % der Runden fehlt „Vor allem kleine Fische“, die einzige echte Falle; dann ist die Aufgabe auf Entdecker-Niveau.
  - Vorschlag: „Tapire und Gürteltiere“ durch **„Muscheln vom Meeresboden“** ersetzen (Walross, gleiche Gegend und gleiches Meer): `["Zebras und Gnus","Vor allem kleine Antilopen","Muscheln vom Meeresboden","Vor allem kleine Fische"]`.
  - Gemessen: L 0 / K 25 / Form 0 %, kein Text ab 60 %. R6: Muscheln 5 → 6, Tapire 4 → 3.
  - Der `fakten-pruefer` prüft, ob Muscheln beim Eisbären sicher falsch sind (SDZ nennt nur das Walross selbst).
- **B3. Schleiereule Profi: Die beste Falle fiel weg** (nicht blockierend).
  - Statt „Vor allem Insekten“ steht jetzt „Hirsche und Wildschweine“. Eine Eule, die Hirsche frisst, ist über die Größe fast Quatsch, und der Tipp („so groß wie du?“) räumt sie sofort ab.
  - Übrig bleiben „Muscheln vom Meeresboden“ (Meer, die Eule lebt an Land), „Als erwachsenes Tier vor allem Pflanzen“ (auf Profi nie richtig) und als einzige echte Falle „Vor allem kleine Fische“.
  - Vorschlag: „Muscheln vom Meeresboden“ statt „Vor allem Insekten“ streichen: `["Vor allem Insekten","Hirsche und Wildschweine","Vor allem kleine Fische","Als erwachsenes Tier vor allem Pflanzen"]`.
  - Gemessen: L 25 / K 0 / Form 0 %. Der Tiger-Text behält seinen einzigen Platz auf Profi und bleibt unter 60 % (57 %). Keine Fallen mehr aus dem Meer. „Vor allem Insekten“ war schon in der Basis bei der Eule und wurde damals geprüft.
- **B1 bis B3 zusammen gemessen** (Kopie `voll-v4`):
  - Profi-Kennzahlen gleich gut wie im Entwurf: L 5,9 / K 13,2 %, Text-Quote ohne Befund, höchste Nutzung 8.
  - Mittel „alle Fallen aus dem Meer“ bei Landtieren: 7,1 → 3,6 %.
  - Alle 581 Unit-Tests grün, auch `ratemuster` ohne die Ausnahme.
- **B4. „Vor allem kleine Antilopen“ bei Löwe und Tiger** (Punkt 2 des Auftrags, nicht blockierend).
  - Für 10- bis 12-Jährige fair, weil die richtige Antwort daneben deutlich besser passt. Die Auflösung des Löwen („Große Tiere wie Zebras …“) und der Tipp zur Größe tragen den Unterschied.
  - Spitzfindig ist es nur für Kinder, die wissen, dass Gnus Antilopen sind. Dieser Fall ist selten; R2 bleibt beim `fakten-pruefer`.
  - Nicht einheitlich: Beim Löwen streicht der Entwurf „Vor allem Robben“ wegen der Namib-Löwen, lässt aber „Vor allem kleine Antilopen“ zu, obwohl beides nur über „vor allem“ falsch ist. Bitte einheitlich entscheiden. Die Liste würde ich lassen; jede Alternative bringt wieder Fallen aus dem Meer.
  - Längen, Form und Wörter verraten nichts: „und“ als einzige 19 %, „Vor allem“ als einzige 19 %, „kleine“ als einzige 29 %. Bei vier Antworten liegt Raten bei 25 %.

**Entdecker** (Punkt 3 des Auftrags)

- **C1. Kein neues Ratemuster.**
  - Antworten mit Beutetieren sind auf Entdecker in 55 % richtig, wenn sie dastehen (19 % der Aufgaben). Das folgt genau der Futterart, wie auf Entdecker gewollt.
  - Auf Profi ist eine Beute-Antwort, die als einzige dasteht, immer falsch (0 %). Das betrifft aber nur 9 % der Aufgaben, nämlich Papageitaucher und Eule, wo sie ohnehin über die Größe auffällt.
- **C2. Kein Bestandsschutz** (nicht blockierend, alter Stand): Diese Tiere lagen schon vorher über 33 % je Tier.
  - Papageitaucher: L 60 %, Form 100 %
  - Schleiereule: Form 60 %
  - Dromedar: Form 100 %
  - Biene: Form 50 %
  - dazu Meeresschildkröte, Sepia, Panda und Blauwal (immer längste oder kürzeste)
  - Gehört zu Paket 2.

**Offen 1: Spinne** (Punkt 4 des Auftrags)
- **D1. R7 ist richtig, ich empfehle es.**
  - Die Ersatzliste des Autors wäre schlechter: „Insekten“ (8 Zeichen) wäre in jeder Aufgabe die kürzeste Antwort (100 %).
  - Dazu klingen alle vier Fallen nach Wasser: Fische, Wassertiere, Krebse. „Insekten“ wäre dann immer die einzige Antwort ohne Wasser.
- **Preis von R7:** „Insekten“ ist auf Profi jetzt nie richtig. Es steht in 3 Listen (Löwe, Blauwal, Walhai), dort aber überall schon über Größe oder Land und Wasser leicht auszuschließen. Kein zusätzlicher Verlust.
- **Später (Weg C):** eine genauere Spinnen-Antwort. Die Karte nennt nur „Insekt im Netz“; eine Quelle für einzelne Beutetiere fehlt dort.

**Profi mit 17 Tieren** (Punkt 5 des Auftrags)
- **E1. Reicht knapp, nur 1 Tier Reserve** über den 16 des Tests „vorige Runde kommt nicht gleich wieder“ (8 je Runde). Kommt vor der Rückkehr der Pflanzenfresser auch nur ein weiteres Tier auf R7, wird der Test rot.
- **Abwechslung:** Nach zwei Profi-Runden hat ein Kind fast alle 17 Tiere gesehen.
- **Futterarten auf Profi:** Alle 17 Tiere fressen Tiere, keines Pflanzen, keines beides. Darum ist auf Profi jede Falle mit Pflanzen nie richtig: „Als erwachsenes Tier vor allem Pflanzen“ (4×), „Pflanzen und Rinde“ (2×), „Pflanzen“, „Vorwiegend Pflanzen“, „Nektar und Pollen“, „Früchte, Nüsse und Krebse“, „Mäuse, Würmer und Beeren“, dazu jetzt „Insekten“ (3×).
- **Anteil der Profi-Aufgaben mit mindestens einer nie richtigen Falle:** vorher 76,4 %, jetzt 57,4 %; im Mittel 2,34 echte Fallen statt 2,21. Das ist besser, aber Paket 2 sollte zuerst Pflanzenfresser auf Profi zurückbringen.

**Tests** (Punkt 6 des Auftrags)
- **F1.** `node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"` in der vollen Kopie nach `export-content.mjs`: **581 von 581 grün**. Dazu gehören `ratemuster` ohne die Ausnahme (die Ausnahme ist nachweislich entfernt), `tier-fallen-muster`, `world-game-runde` mit dem Test „vorige Runde“ und `welt-spiel-antworten`. Mit B1 bis B3 (`voll-v4`) ebenfalls 581 von 581 grün.
  - Ein erster Lauf in einer Teilkopie ohne Bilder hatte 15 Fehler. Das lag nur an fehlenden Dateien in der Kopie, nicht am Inhalt.
- **F2. Für den Einbau** (Code, nicht Schwierigkeit): `anwenden.cjs` schreibt `world-game-tier-fallen.json` und `world-game-tier-aufloesung.json` mit 1 statt 2 Leerzeichen Einrückung. Das ergibt rund 3300 Diff-Zeilen statt weniger als 100. Beim Einbau mit 2 Leerzeichen schreiben.

#### 4. Lücken
- „Wer frisst was?“ hat keine Experten-Aufgaben (Experte = Profi, E3). Die fünf neuen Antworten machen S5 Nr. 1 („zwei Tatsachen verbinden“) ohne neue Texte möglich. Zum Beispiel: „Der Jaguar jagt in Südamerika. Welche Beute findet er dort?“ mit den Fallen der anderen Raubtiere. Dabei verbindet das Kind Erdteil und Beute, und die Lösung steht nicht in einem Satz der Karte.
- Profi ist bei Säugetieren nur mit Raubtieren gefüllt. Für Pflanzenfresser auf Profi fehlen genauere Antworten (Paket 2).

#### 5. Unsicher
- Wie viele 10- bis 12-Jährige „Gnus sind Antilopen“ oder „Antilopen gibt es auch in Indien“ wissen und dadurch an „Vor allem kleine Antilopen“ hängen bleiben, kann nur die Rückmeldung echter Kinder zeigen.
- Ob Fünfjährige an „Tapire“ oder „Gnus“ beim Vorlesen stocken, beurteilt die `kinder-redaktion`.
- Die sachliche Seite meiner Ersatztexte (Gepard und Insekten, Eisbär und Muscheln, Eisbär „Vorwiegend Pflanzen“) muss der `fakten-pruefer` prüfen.

#### Ideen
1. **Kinderlogik-Messung für „Fallen aus dem Meer“ bei Landtieren ins Messskript** (Anlass B1). `messen-mit-r7.cjs` zählt eine Falle nur als Wasser, wenn ihr Besitzer ein Wassertier ist. Robben (Eisbär) oder Fische (Eisvogel) fallen so durch, obwohl Kinder sie mit „Meer“ verbinden. Mein `kind-wasser.cjs` (Wörter wie Fisch, Meer, Robben, Krill, Plankton, Muschel, Wasser, Krebs, Algen) fand den Gepard sofort. Als Unit-Test: „höchstens 2 von 4 Fallen aus dem Meer bei Landtieren auf Profi“.
2. **Denkfrage nach falscher Antwort bei Raubtieren** (unterstützt Idee 2 des Autors, mit Vorbehalt). „Wie kommt dieses Tier an sein Futter?“ passt nicht zu Fallen, die über den Erdteil falsch sind. Besser für Beutetexte: „Lebt diese Beute dort, wo dein Tier jagt?“, nur wenn die gewählte Falle ein Beutetext ist. Keine allgemeine Frage nach dem Ort: Beim Eisbären führt „Wo lebt es?“ zu Fischen (früherer Fund).

#### Für meine Anleitung
1. „Vorher“-Werte je Tier immer gegen die Basis messen (`je-tier.cjs` auf beiden Kopien), nicht aus dem Entwurf übernehmen. Hier stimmte „unverändert“ beim Eisbären nicht (Form 0 → 100 %).
2. `kat.json` kennt die neuen Texte nicht (Zebras, Antilopen, Hirsche, Tapire, Robben). Die Spalte „kat.json“ in `messen-mit-r7.cjs` behandelt sie darum alle als dieselbe Art. Satz in der Anleitung: „Neue Antworttexte vor dem Messen in `kat.json` eintragen“, oder das Skript bricht bei unbekannten Texten ab.

## Entscheidung

Entschieden von Claude am 30.11.2026. Die neue Fassung steht in `2026-11-30-fleisch-paket-1/entwurf.json`. Sie entsteht aus dem ersten Entwurf mit `2026-11-30-fleisch-paket-1/entscheidung.cjs`, so ist jede Änderung nachvollziehbar.

**Eine Regel für alle Fallen** (aus Kinder B1 und Stufen B4): Keine Falle darf nach Kinderwissen halb stimmen, auch wenn sie streng genommen falsch ist. Das war der Fehler von „Fleisch“. Darum fallen beim Löwen „Vor allem kleine Antilopen“ (Kinderbücher: „Löwen jagen Antilopen“) und „Vor allem Robben“ (Namib-Löwen) beide weg. Beim Tiger bleibt „Vor allem kleine Antilopen“: Tiger und Antilopen kommen in Kinderbüchern kaum zusammen vor, und die Falle ist über „vor allem kleine“ gut belegt falsch (Fakten, Kinder, Stufen B4).

| Nr. | Stelle | Fakten | Kinder | Stufen | Entscheidung |
|---|---|---|---|---|---|
| 1 | Jaguar, richtige Antwort „Tapire und Gürteltiere“ | B1: Tapire meidet der Jaguar laut Hayward 2016 („avoided“); Vorschlag „Kaimane und Gürteltiere“ | – | – | **„Kaimane und Gürteltiere“.** Jetzt entscheiden, später bräuchte es einen weiteren Alias. Kartenzeile „Was frisst es?“ wird „Sie fressen viele verschiedene Tiere, zum Beispiel Kaimane, Gürteltiere und Wasserschweine.“ (Hayward: Wasserschweine „significantly preferred“; SDZ: „capybaras“, „spectacled caimans“). Jede Falle „Tapire und Gürteltiere“ wird „Kaimane und Gürteltiere“ (Löwe P, Gepard P, Tiger P, Okapi E). Die Auflösung mit den „harten Panzern“ passt jetzt zu beiden Tieren. Nachprüfen: Fakten (Kartenzeile, Kaimane nur in Amerika), Kinder („Kaimane“, „Wasserschweine“). |
| 2 | Löwe P „Vor allem kleine Antilopen“ | B2: nicht blockierend, kein sauberer Ersatz im Vorrat | B1: blockierend, halb richtig nach Kinderwissen | B4: behalten, aber einheitlich mit Robben | **Ersetzt durch „Muscheln vom Meeresboden“** (Regel oben). Kein R4 neben „Insekten“, 2 von 4 Fallen aus dem Meer, nie alle drei. Gemessen: L 0 / K 25 / Form 25 %. Nachprüfen: Fakten. |
| 3 | Gepard P „Vor allem kleine Fische“ | – | B10: drei Meeresfallen | B1 | **Ersetzt durch „Vor allem Insekten“.** Nachprüfen: Fakten (Smithsonian nennt Antilopen, Hasen, Vögel). |
| 4 | Gepard E „Vorwiegend Pflanzen“ | – | B7: Wort unbekannt; B10: zwei Pflanzen-Oberbegriffe | – | **Ersetzt durch „Als erwachsenes Tier vor allem Pflanzen“.** Ohne eine „vor allem“-Falle wäre die richtige Antwort immer die einzige dieser Form. „Vorwiegend Pflanzen“ fällt mit Paket 2 ohnehin weg. Die Liste hat jetzt einen Pflanzen-Oberbegriff. Gemessen: L 0 / K 0 / Form 33 %. Nachprüfen: Kinder (langer Text auf Entdecker). |
| 5 | Eisbär E „Eukalyptusblätter“ | – | – | A1: Form 0 → 100 % | **Ersetzt durch „Als erwachsenes Tier vor allem Pflanzen“**, nicht durch „Vorwiegend Pflanzen“ (fällt in Paket 2 weg) und nicht durch „Vor allem Insekten“ (auf Entdecker bleibt die Frage bei Raubtieren „Tier oder Pflanze?“). Gemessen: K 33 / Form 33 %. Nachprüfen: Fakten (Eisbären fressen auch Gras und Seetang, aber nicht vor allem). |
| 6 | Eisbär P „Tapire und Gürteltiere“ | – | – | B2: zu leicht | **Ersetzt durch „Muscheln vom Meeresboden“.** Nachprüfen: Fakten. |
| 7 | Schleiereule P | sicher falsch | B10: Hirsche fast Quatsch | B3 | **Liste des `stufen-pruefer` übernommen:** Vor allem Insekten, Hirsche und Wildschweine, Vor allem kleine Fische, Als erwachsenes Tier vor allem Pflanzen. |
| 8 | Papageitaucher P „Muscheln vom Meeresboden“ | Altfund: nicht sicher belegt, nicht blockierend | – | „passt, knapp“ | **Bleibt vorerst.** Es ist die einzige Meeresfalle, die nicht halb richtig ist (Krill, Plankton, Würmer, Krebse sind es). Ohne sie wäre „Vor allem kleine Fische“ die einzige kleine Meeresbeute. Nachprüfen: Fakten sucht eine Futterstudie. Nennt sie Muscheln vom Meeresboden als Futter, kommt die Falle in Paket 2 weg. |
| 9 | Känguru E „Vor allem kleine Antilopen“ | sicher falsch | B7: Wort unbekannt, sonst nichts Bekanntes | – | **Ersetzt durch „Hirsche und Wildschweine“** (Vorschlag Kinder). |
| 10 | Elefant E „Vor allem kleine Säugetiere“ | – | B10: Wort der eigenen Tiergruppe | – | **Ersetzt durch „Vor allem Robben“.** Gemessen: K 33 / Form 33 %. |
| 11 | Biene E „Insekten“ | – | B10: Wort der eigenen Tiergruppe; Vorschlag „Käfer, Raupen und Würmer“ | – | **Ersetzt durch „Zebras und Gnus“**, nicht durch den Vorschlag: Mit dem langen Text wäre „Nektar und Pollen“ in 50 % der Aufgaben die einzige kürzeste Antwort (gemessen), mit „Zebras und Gnus“ in 17 %. Nachprüfen: Kinder. |
| 12 | Auflösung Löwe | Satz 1: das „weil“ stimmt nicht ganz | B3 | – | **„Bei Löwen jagen meist die Löwinnen, oft gemeinsam. Sie kommen von mehreren Seiten auf die Beute zu. So fangen sie sogar große Tiere wie Zebras.“** Statt „schleichen sich an“: Kinder B2 nennt drei schleichende Raubtiere. Quelle Smithsonian („from different angles“). |
| 13 | Auflösung Gepard | stimmt | B4 | – | **Vorschlag Kinder übernommen.** |
| 14 | Auflösung Tiger | Satz 3: Nacken oder Kehle | B2: blockierend, den Ort nennen | – | **„Der Bengaltiger lebt in Asien und jagt am liebsten große Tiere. Er wartet gut versteckt, bis die Beute nah ist. Dann packt er sie mit einem Biss in Nacken oder Kehle.“** Kein Satz, dass es in Asien keine Antilopen gibt (Fakten). |
| 15 | Auflösung Jaguar | „lauert meist nachts“; Panzer belegt | B2: blockierend | – | **Vorschlag Kinder übernommen** („oft nachts“ passt zu Fakten). |
| 16 | Auflösung Chamäleon | Satz 2: „bis ein Insekt still sitzt“ | B5 | – | **„Das Chamäleon fängt Insekten mit seiner klebrigen Zunge. Es wartet ruhig, bis ein Insekt still sitzt. Dann schießt die Zunge weit heraus.“** |
| 17 | Auflösungen Eisbär, Papageitaucher | stimmen | B6: in Ordnung | – | **Bleiben.** |
| 18 | Tipp „Wer frisst was?“ | – | B9: keine Stufe „größer als du“ | – | **Vorschlag Kinder übernommen:** „Überlege: Ist das Futter größer als du, so groß wie deine Hand oder klein wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“ |
| 19 | Jaguar P „Kleine wirbellose Tiere“ | sicher falsch | B8: behalten | – | **Bleibt.** |
| 20 | Gartenkreuzspinne auf „Profi vorerst nicht“ (R7) | in Ordnung | – | D1: empfohlen | **Übernommen.** 17 Tiere auf Profi, 1 Tier Reserve für den Test „vorige Runde“ (Stufen E1). Paket 2 bringt zuerst Pflanzenfresser zurück. |
| 21 | Pflanzen-Oberbegriffe auf Entdecker (R4) | – | B10 | – | **Höchstens ein Oberbegriff je Liste.** Tiger und Jaguar haben einen und bleiben, der Gepard hat jetzt einen. |
| 22 | Dromedar, Okapi, Monarchfalter, Gorilla, Orang-Utan; Altlasten auf Entdecker | – | B7, B10 | C2 | **Paket 2.** |
| 23 | `anwenden.cjs` schreibt falsch eingerückt | – | – | F2 | **Berichtigt:** Das Skript übernimmt die Einrückung jeder Datei (Fallen und Auflösungen 2, Antwortliste 1 Leerzeichen). Neu: Kartenzeilen und Tipp. |
| 24 | `messen-mit-r7.cjs` kennt neue Texte nicht | – | – | Anleitung 2 | **Berichtigt:** Neue Texte stehen in `kat.json`, und das Skript bricht bei einem unbekannten Text ab. |

**Messung der neuen Fassung** (Kopie mit allen Entscheidungen, gegen die Basis `test-live` gemessen):

| Kennzahl | Basis | erster Entwurf | neue Fassung |
|---|---|---|---|
| Entdecker: einzige längste / kürzeste | 25,2 / 15,8 % | 27,0 / 14,7 % | 26,3 / 14,7 % |
| Entdecker: Form einzigartig | 31,0 % | 35,7 % | 33,6 % |
| Profi: einzige längste / kürzeste | 2,8 / 15,3 % | 5,9 / 13,2 % | 5,9 / 13,2 % |
| Profi: Form einzigartig | 26,4 % | 26,5 % | 26,5 % |
| Profi: Text ab 60 % richtig, wenn er dasteht | „Fleisch“ 100 % | keiner | keiner |
| Profi: höchste Nutzung eines Fallentexts (R6) | 9 | 8 | 8 |
| Profi: Landtiere, bei denen alle Fallen nach Meer klingen (Kinderlogik, `kind-wasser.cjs`) | 5,6 % | 7,1 % | 3,6 % |

Je Tier liegen alle geänderten Listen bei höchstens 33 % (Entdecker) und 25 % (Profi). Darüber liegen nur Altlasten aus Paket 2 (Dromedar, Okapi, Papageitaucher und Schleiereule auf Entdecker).

**Nachprüfung** (nur das Geänderte, `/textrunde` Schritt 5): Fakten zu Nr. 1 bis 6 und 8; Kinder zu Nr. 1, 4, 11, 12, 14 und 18; Stufen zu den Listen in Nr. 1 bis 11.
