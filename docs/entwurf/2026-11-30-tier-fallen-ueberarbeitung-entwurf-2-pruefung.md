# Tier-Fallen, Entwurf 2: Prüfung und Entscheidungen

Entwürfe: [Paket A](2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-a.md) und [Paket B](2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-b.md) (Futter-Fallen, „Wer frisst was?“), [Paket C](2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-c.md) („Tier & Lebensraum“ und Texte). Auftrag: Abschnitt „Entscheidung“ in der [Prüfung zu Entwurf 1](2026-11-30-tier-fallen-ueberarbeitung-pruefung.md).

Die Prüfer lesen nur die Entwurfsdatei ihres Pakets und nicht die Berichte der anderen (unabhängige Prüfung, `/textrunde`). Paket C ging zuerst hinaus, weil es zuerst fertig war.

## Paket C

### Fakten

Helfer: `fakten-pruefer` (opus / high), 30.11.2026. Geprüft gegen `app/world-catalog.json`, `app/world-game-tier-fallen.json`, `app/world-game-tier-aufloesung.json`, `app/animal-inquiries.json`; alle genannten Quellen selbst geöffnet.

**Kurz:** Fast alle neuen Fallen sind für ihr Tier sicher falsch. Beim Seepferdchen widerspricht „Flüsse und Seen“ den eigenen Kartenquellen (einziger blockierender Fund). Beim Grasfrosch steckt die Schwäche in der richtigen Antwort „Gewässer, …“. Die Texte stimmen; beim Kanal-Satz ein genaueres Wort.

**Funde:**

- **F1: Seepferdchen, Profi, „Flüsse und Seen“. Blockierend: ja.** Für dieses Tier stimmt die Falle teilweise, laut den zwei Quellen auf seiner eigenen Karte: Wildlife Trusts, https://www.wildlifetrusts.org/wildlife-explorer/marine/fish-including-sharks-skates-and-rays/short-snouted-seahorse („often in estuaries“, „recently been recorded in the Thames!“); MarLIN, https://www.marlin.ac.uk/species/detail/1788 („estuarine waters within the UK such as that in the river Thames“, „brackish lakes such as Lake Faro in Italy“). „Seen und Kanäle“ geht auch nicht (Brackwasserseen, Lagune Ria Formosa). Sicher falsch wären z. B. „Hecken, Gärten und Waldränder“ (wie bei der Sepia) oder „Arktis“ (für R6 ungünstig).
- **F2: Grasfrosch, richtige Antwort „Gewässer, Wälder und Gärten“ gegen die Meeres-Fallen. Nicht blockierend, Claude entscheidet.** Jede Meeresfalle ist für den Frosch falsch, aber „Gewässer“ ist Oberbegriff zu Ozean, Meeresboden und Riff: dasselbe Muster, das R2 bei der Nahrung verbietet. DWDS (Wortfeld „Geografie“ unter https://www.dwds.de/wb/Kanal) führt „Gewässer“ als Oberbegriff zu „Meer, Ozean“. Vorschlag: richtige Antwort „Teiche, Wälder und Gärten“ mit Alias in `compatibleLegacy` (Wildlife Trusts deckt das ganz; der neue `zuhause`-Text sagt es schon), sonst ins BACKLOG. Dazu: „Trockene offene Landschaften“ ist als Ganzes sicher falsch, aber „offen“ hat einen sachlichen Kern (Wildlife Trusts: „tussocky grassland“).
- **F3: Axolotl `zuhause`, „Kanäle sind Wasserwege, die Menschen gegraben haben.“ Nicht blockierend, stimmt mit Einschränkung.** DWDS trägt Bedeutung 1 („künstlicher Wasserlauf“; „einen Kanal bauen, graben, ausheben“). Aber: DWDS führt auch natürliche Meerengen als „Kanal“ (Ärmelkanal), und in Xochimilco sind die Kanäle die Wasserstreifen zwischen aufgeschütteten Inseln (Chinampas), nur zum Teil ausgehoben (Wikipedia als Einstieg: https://de.wikipedia.org/wiki/Xochimilco, https://en.wikipedia.org/wiki/Chinampa; UNESCO, Britannica, FAO nicht erreichbar). Vorschlag: „Kanäle sind Wasserwege, die Menschen gebaut haben.“ Übrige Sätze belegt (SDZ Axolotl: „inhabit still-water lakes“, „burrow into aquatic vegetation and mud“; Toronto Zoo: „shallow lagoons and canals of Lake Xochimilco“).
- **F4: Alte Lebensraum-Fallen mit „und“ (nicht im Auftrag). Nicht blockierend.** Weinbergschnecke E, „Küsten und offenes Meer“: „Küsten“ stimmt halb (Conchological Society, https://conchsoc.org/aids_to_id/helasp.php: „dunes, woods, rocks and hedgerows“; Mollusc Ireland: „Commonest in gardens and on sand dunes at the coast“); Vorschlag: gegen „Ozean“ tauschen. Löwe E, „Küsten und offenes Meer“: Wüstenlöwen jagen an der Skelettküste (nur Suchergebnis); ins nächste Lebensraum-Paket.
- **F5: Begründung im Entwurf passt nicht ganz zur Verteilung. Nicht blockierend.** „Seen und Kanäle“ kam laut Entwurf nur zu Tieren vom offenen Meer, Polarmeer oder tiefen Meeresboden, steht aber auch bei Löwe und Spinne (Landtiere), Hummer (flach an der Küste, Wildlife Trusts) und Papageitaucher. Die Fallen sind trotzdem sicher falsch; es zeigt nur, dass „Flüsse und Seen“ nicht von sich aus sicherer ist (F1).

**Geprüft und in Ordnung:** Grasfrosch P („Küstennaher Meeresboden“, „Korallenriffe …“, „Ozean“, „Trockene offene Landschaften“ mit dem Zusatz in F2), Grasfrosch E („Wüste“ neu, Rest mit F2), Axolotl P („Küsten und offenes Meer“; SDZ: „freshwater lakes and ponds“), Katta E („Felsiger Meeresboden“), „Seen und Kanäle“ bei Löwe E, Spinne E, Pinguin P, Blauwal P, Walhai P, Walross P, Papageitaucher P, Hummer P. „Flüsse und Seen“ bei Rotfuchs E/P und Schnecke E (Landtiere), Tümmler P (NOAA: „harbors, bays, gulfs, and estuaries“, keine Flüsse und Seen; reicht als Falle), Meeresschildkröte P (NOAA: „bays and estuaries“), Sepia P (MarLIN: Estuary, Lagunen, Brackwasser, keine Flüsse oder Seen). „Wiesen und Gärten“: nur Schreibweise. Neue richtige Antworten Axolotl „Seen und Kanäle“ (SDZ, Toronto Zoo) und Biene „Wiesen und Gärten“: stimmen. Texte: Erdmännchen (SDZ, „meist“ und Sonnenbrille gedeckt), Kaiserpinguin (AAD; DWDS/Pfeifer wörtlich: „griech. antarktikós … ‘dem Norden gegenüber, südlich’ … Im 19. Jh. werden dazu die Substantive Arktis f. und Antarktis f. … gebildet“; für Kinder vertretbar), Elefant (SDZ: „16 hours per day eating“; der Vergleich mit der Wachzeit ist eine Rechenhilfe, nur aus Suchergebnissen gestützt), Grasfrosch (Wildlife Trusts). Pflichtsätze: jede Sachaussage hat eine Quelle; die beiden neuen DWDS-Quellen stehen im JSON auch für `animal-inquiries.json`, die übrigen stehen dort schon.

**Nicht geprüft:** Zahlen in Abschnitt 4; UNESCO, Britannica, FAO zu Xochimilco (403/404); WWF zum Tümmler (403); Namib-Löwen nur aus Suchergebnissen; Wörter, Stufen, Denkfrage und Tipp (nicht Fach).

**Ideen:** (1) Meeres- und Küstentiere, die laut eigener Kartenquelle in Flussmündungen, Lagunen oder Brackwasser gehen (Seepferdchen, Sepia, Tümmler, Meeresschildkröte), in `app/world-game-habitat-data.json` als eigene Gruppe „Brackwasser möglich“ führen und für sie keine Fallen mit Binnengewässern zulassen, mit Unit-Test. (2) Lebensraum-Fallen mit „und“ einmal ganz durchsehen (wie R2 bei der Nahrung), im nächsten Lebensraum-Paket zusammen mit Offen 4 des Entwurfs.

**Für meine Anleitung:** (1) Fallen immer zuerst gegen die Kartenquellen dieses Tieres lesen, nicht nur gegen allgemeines Fachwissen; „der alte, schon geprüfte Wortlaut ist sicherer“ ist kein Beleg. (2) R2 gilt sinngemäß auch für Lebensräume: „Gewässer“ umfasst Meer und Ozean, „Küsten und …“ ist halb wahr bei Tieren, die an der Küste an Land leben.

### Kinder

Helfer: `kinder-redaktion` (opus / high), 30.11.2026. Gelesen: die Entwurfsdatei, zum Vergleich `app/world-game-tier-aufloesung.json`, `app/world-game-support.mjs` Z. 142–226 und die `habitat`-Werte im Katalog. Keine anderen Prüfberichte zu Entwurf 2.

**Gesamteindruck:** Gut. Die neuen Antworten sind für Kinder klar, „Kanal“ ist jetzt erklärt, und auf Entdecker steht kein schweres Wort aus R5 mehr. Zu ändern ist vor allem der Tipp, weil er fast dasselbe fragt wie die Denkfrage; dazu kleine Glättungen und ein Verstoß gegen R4 beim Hummer.

**Befunde:**

1. **Tipp `food` gegen Denkfrage (Offen 6). Blockierend: ja.** `hints.food` und `schluss` (Profi/Experte) fragen beide nach dem „wie“ beim Futter. Ein Kind holt sich den Tipp, antwortet falsch und bekommt dieselbe Frage noch einmal, ohne neue Hilfe. Entwurf 1 hatte der `stufen-pruefer` genau wegen dieser Doppelung abgelehnt, nur umgekehrt. Der Ersatz aus Offen 6 ist besser (Tipp fragt nach dem Ort, Denkfrage nach dem Weg ans Futter; passt auch zur Entdecker-Denkfrage „Pflanzen, andere Tiere oder beides?“). Vorschlag, drei kurze Sätze, leichter beim Vorlesen (91 Zeichen, nennt keine Antwort, passt zu keiner Falle): „Überlege: Wo lebt dieses Tier? Was gibt es dort zu fressen? Lies jede Antwort bis zum Ende.“ Die Fassung aus Offen 6 geht auch. Die Denkfrage selbst („Wie kommt dieses Tier an sein Futter?“, 7 Wörter) ist in Ordnung; nach „… Gesucht ist aber: Igel.“ meint „dieses Tier“ eindeutig das gesuchte Tier.
2. **Elefant `futter` (Offen 5). Nicht blockierend.** „Er frisst etwa 16 Stunden am Tag, also länger, als du wach bist.“ hat 13 Wörter (Grenze), und „also“ passt nicht (Vergleich, keine Folgerung). Vorschlag: die heutige Fassung lassen („… Er frisst etwa 16 Stunden am Tag. Das ist länger, als du wach bist.“).
3. **Erdmännchen `zuhause`. Nicht blockierend.** „meist in Höhlen anderer Tiere“ bleibt mehrdeutig (wohnen die anderen noch drin? weggenommen?). Vorschlag (170 Zeichen, 6/10/10 Wörter): „Erdmännchen wohnen im trockenen, offenen Land. Meist ziehen sie in Höhlen, die andere Tiere gegraben haben. Dunkle Flecken um die Augen wirken dort wie eine Sonnenbrille.“
4. **Kaiserpinguin `zuhause`. Nicht blockierend.** „…, denn die Arktis liegt ganz im Norden.“ behauptet einen Grund, den es so nicht gibt; „dem Norden gegenüber“ ist ungewohnte Wortstellung. Vorschlag (etwa 138 Zeichen, gleiche Quelle): „Der Kaiserpinguin lebt ganz im Süden der Erde, in der Antarktis. Antarktis heißt „gegenüber vom Norden“. Ganz im Norden liegt die Arktis.“ Ob das DWDS treu genug wiedergibt, entscheidet der `fakten-pruefer`.
5. **Grasfrosch `zuhause`. Nicht blockierend.** Satz 1 hat 13 Wörter (Grenze). „seine“ streichen: „Der Grasfrosch legt Eier in Teiche und jagt in Wald und Garten. Den Winter verbringt er ganz unten im Teich oder unter Holzstapeln.“ „Teich“ zweimal ist hinnehmbar (zwei verschiedene Sachen).
6. **Axolotl `zuhause`. Nicht blockierend, so übernehmen.** 164 Zeichen, 9/7/9 Wörter; „Kanäle sind Wasserwege, die Menschen gegraben haben“ räumt Fernseh-, YouTube- und Abwasserkanal aus. Ob „gegraben“ genau genug ist, prüft der `fakten-pruefer`.
7. **„Seen und Kanäle“ als Falle auf Entdecker (Löwe, Spinne). Nicht blockierend, lassen.** Dort erklärt niemand „Kanal“, aber schon „Seen“ macht die Antwort sicher falsch. Nicht tauschen: Sonst stünde der Text auf Entdecker nur noch als richtige Antwort des Axolotls (80-%-Regel).
8. **Grasfrosch Profi, „Trockene offene Landschaften“. Nicht blockierend.** „Gras“ steht nicht drin; den Ausschlag gibt „trocken“, und der Tipp im Lebensraum-Spiel fragt „nass oder trocken?“. Faire Denkfalle für 8 bis 12.
9. **Grasfrosch Profi, „Ozean“ gegen „Gewässer“. Nicht blockierend, aber ein Problem nach R4.** In Kindersprache heißt „Gewässer“ Teich, Bach oder See; „Ozean“ ist für den Grasfrosch auch für ein kundiges Kind falsch. Das eigentliche Problem: „Ozean“ ist Oberbegriff zu „Korallenriffe mit Seeanemonen“ und „Küstennaher Meeresboden“ in derselben Liste (Teilmenge, R4). Vorschlag: „Ozean“ gegen „Antarktis“ tauschen, falls R6 das zulässt; sonst hinnehmen und unter „Offen“ notieren.
10. **Hummer Entdecker, R4. Nicht blockierend, aber die Liste ist in diesem Entwurf geändert.** „Offene Landschaften“, „Trockene offene Landschaften“, „Blütenreiche Landschaften“: dreimal „Landschaften“, eine Teilmenge. Vorschlag: „Trockene offene Landschaften“ gegen „Gebirge“ tauschen; Längen und Vorrat nachrechnen.
11. **Neue Antworttexte allgemein: in Ordnung.** „Wiesen und Gärten“, „Küsten und offenes Meer“ gut verständlich; „Küstennaher Meeresboden“ nur auf Profi; „und“ statt „&“ umgesetzt; auf Entdecker keines der Wörter aus R5.

**Unsicher:** Die zeitliche Anordnung von Tipp und Denkfrage aus dem Code geschlossen, nicht im Browser angesehen. Längenquoten und 80-%-Werte für die Tausche in 9 und 10 nicht nachgerechnet. Grasfrosch Profi: Nur die richtige Antwort verbindet Land und Wasser; wer „Frösche leben an Land und im Wasser“ weiß, löst die Aufgabe ohne Süßwasser gegen Meer (bewertet der `stufen-pruefer`).

**Ideen:** (1) Wortprüfung für Entdecker-Listen als Test: in `tier-fallen-muster` die Wörter aus R5 in Entdecker-Listen verbieten, dazu eine Warnung bei gleichem Kernwort in einer Liste („Landschaften“ dreimal, „Meeresboden“ zweimal). (2) Kinderwörter für „-gewässer“: „Flussufer und Stillgewässer“ (Falle bei der Krake, Entdecker) und „Feuchte Wälder und Larvengewässer“ sind für 5 bis 7 kaum verständlich; im nächsten Lebensraum-Paket kindgerechte Wörter mit Alias in `compatibleLegacy`.

**Für meine Anleitung:** (1) Abschnitt „Tier-Spiele“: Fallen in `app/world-game-tier-fallen.json`, Auflösungen in `app/world-game-tier-aufloesung.json` (Grenzen nach `world-game-learning-copy`: 180 Zeichen, 13 Wörter je Satz), Tipp und Denkfrage in `app/world-game-support.mjs` (`hints`, `schluss`), nacheinander gezeigt, dürfen sich darum nicht wiederholen. (2) Vor dem Vorschlag, eine Falle zu streichen oder zu tauschen, prüfen, ob der Text sonst nur noch als richtige Antwort dasteht (80-%-Regel).

### Stufen

(folgt)

## Paket A und B

(folgt)

## Entscheidung

(folgt)
