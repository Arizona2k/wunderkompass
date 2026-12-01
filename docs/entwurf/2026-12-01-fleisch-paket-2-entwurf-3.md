# Fleisch-Paket 2, Entwurf 3 (Tierspiel `food`)

Helfer: `karten-autor` (opus/high), 01.12.2026. Im Projekt nichts geändert, gearbeitet nur im Scratchpad (`fleisch-2b/`, geht beim Chatwechsel verloren; das JSON unten reicht zum Einbau zusammen mit Entwurf 2). Basis `origin/test-live` 114e752, wie Entwurf 2. Grundlage: [Entscheidungen 2](2026-12-01-fleisch-paket-2-entscheidungen-2.md). Nichts davon ist von den Prüfern geprüft.

**Kurz:**
- E1, E2, E4, E5 und E6 übernommen; F3 bis F6 wie entschieden.
- **F1** geht mit den vorhandenen Texten nicht unter L 33 %. Eingesetzt: „Eukalyptusblätter“; damit hat der Waschbär auf Entdecker L 100 % (Offen 1).
- **F2** lässt sich nach Weg A nicht lösen: kein vorhandener Text passt, kein sinnvoller neuer Text mit Besitzer. Koala P bleibt wie in Entwurf 2 (Offen 2).
- Messkopie `neu3/`: Unit-Tests 583/583 grün.

## Was gegenüber Entwurf 2 neu ist

**Texte (E1 bis E6)**
- **E1** Giraffe `futter`: „In Afrika haben Akazien spitze Dornen. Die Giraffe zupft die Blätter mit ihrer langen Zunge ab. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.“ (152 Zeichen; 6/10/7 Wörter)
- **E2** Biber `futter`, Satz 3: „Für den Winter versenkt er Äste im Teich, als Vorrat unter dem Eis.“ (ganze Auflösung 174 Zeichen; 12/6/13 Wörter)
- **E3** bleibt wie entschieden.
- **E4** Pflanzen-Tipp (117 Zeichen), **E5** Mischkost-Tipp (118 Zeichen), Wortlaut im JSON.
- **E6** Kartenabsatz der Giraffe: „… zwischen spitzen Dornen.“ Derselbe Satz steht wörtlich in `app/animal-inquiries.json` (`evidence[].text`); der Test `animal-learning` verlangt die Absätze dort wörtlich (`tests/animal-learning.test.mjs`, Zeile 13). Beide Stellen ändern.

**Fallen (F1 bis F6)**
- **F1** Waschbär E: „Rinde von Birke und Ahorn“ → „Eukalyptusblätter“ (Abweichung, Offen 1).
- **F2** Koala P: nicht getauscht (Offen 2).
- **F3** Papageitaucher P: „Vor allem Robben“ → „Fast nur Krill“. ⚠ Die Kartenquelle selbst nennt Krill (Offen 3).
- **F4** Panda P: „Fast nur Krill“ → „Vor allem Robben“.
- **F5** Walhai P: „Vor allem kleine Säugetiere“ → „Kaimane und Gürteltiere“.
- **F6** Chamäleon E: „Akazienblätter“ → „Vorwiegend Pflanzen“.

## 1. Entwurf als JSON

Alle hier nicht genannten Felder wie in Entwurf 2 (`diet`, `kartenText`, `quellen`, `pvnMinus`, `pvnPlus`, `kat`, übrige Listen, Auflösungen von Koala und Waschbär). Bei `nahrung` ersetzt jede genannte Stufe die ganze Liste.

```json
{
 "aufloesung": {
  "animal-giraffe": {"futter": "In Afrika haben Akazien spitze Dornen. Die Giraffe zupft die Blätter mit ihrer langen Zunge ab. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen."},
  "animal-north-american-beaver": {"futter": "Mit scharfen Zähnen nagt der Biber Rinde von Birke und Ahorn ab. Dazu frisst er Zweige und Wasserpflanzen. Für den Winter versenkt er Äste im Teich, als Vorrat unter dem Eis."}
 },
 "tipp": {
  "plant": "Was wächst dort, wo das Tier lebt? Welche Pflanze frisst es, oder welchen Teil davon? Lies jede Antwort bis zum Ende.",
  "mixed": "Frisst das Tier mehr Pflanzen oder mehr Tiere? Passen alle Teile einer Antwort zu ihm? Lies jede Antwort bis zum Ende."
 },
 "kartenAbsatz": {"animal-giraffe": [{"alt": "Mit der langen Zunge erreichen sie Blätter zwischen dornigen Zweigen.", "neu": "Mit der langen Zunge erreichen sie Blätter zwischen spitzen Dornen."}]},
 "nahrung": {
  "animal-raccoon": {"entdecker": ["Akazienblätter","Zebras und Gnus","Eukalyptusblätter"]},
  "animal-atlantic-puffin": {"entdecker": ["Als erwachsenes Tier vor allem Pflanzen","Nektar und Pollen","Rinde von Birke und Ahorn"], "profi": ["Ameisen und Termiten","Muscheln vom Meeresboden","Vor allem kleine Säugetiere","Fast nur Krill"]},
  "animal-giant-panda": {"profi": ["Akazienblätter","Eukalyptusblätter","Nektar und Pollen","Vor allem Robben"]},
  "animal-whale-shark": {"profi": ["Kaimane und Gürteltiere","Vor allem Robben","Muscheln vom Meeresboden","Nektar und Pollen"]},
  "animal-common-chameleon": {"entdecker": ["Eukalyptusblätter","Vorwiegend Pflanzen","Vor allem kleine Fische"]}
 }
}
```

- Papageitaucher Entdecker unverändert (stand schon in Entwurf 2), Profi neu.
- Tipp-Code wie in Entwurf 2 (Nr. 28), nur mit den Texten aus `tipp`.
- Diff Entwurf 2 → 3 berührt genau 5 Dateien: Fallen, Auflösungen, Katalog-Absatz, Inquiry-Evidence, zwei Tipp-Zeilen (`diff -r` geprüft).

## 2. Quellen (⚠ = besonders prüfen)

- **E1 bis E6** wörtlich aus der Entscheidung; Belege dort und in den Nachprüfungen. E6 bringt keine neue Aussage (SDZ Giraffe, https://animals.sandiegozoo.org/animals/giraffe: „long thorns“, „reach around the thorns“).
- **F1 Waschbär E „Eukalyptusblätter“:** ADW *Procyon lotor*, https://animaldiversity.org/accounts/Procyon_lotor/ („Plant Foods: roots and tubers; seeds, grains, and nuts; fruit“, keine Blätter). Kein Wortstamm der Falle auf Karte oder in den Auflösungen. ⚠ In Kalifornien gibt es gepflanzte Eukalyptuswälder mit Waschbären; falsch ist die Falle über „…blätter“, nicht über den Ort.
- **F3 Papageitaucher P „Fast nur Krill“:** ADW *Fratercula arctica* („piscivorous, feeding on small oceanic fish … sometimes crustaceans are fed to the chicks“). ⚠ Audubon (Kartenquelle), https://www.audubon.org/field-guide/bird/atlantic-puffin: „The diet of Atlantic Puffin adults (especially in winter) is poorly known; in addition to fish, it may include many crustaceans (such as euphausiid shrimp …)“ – Euphausiiden sind Krill. Kein Anteil bekannt, „Fast nur“ ist für den Winter nicht sicher widerlegt. Früher abgelehnt: `2026-11-30-fleisch-paket-pruefung-1.md`, Zeile 115 („Nie als Falle beim Papageitaucher: … „Krill““). Rückfall „Vor allem Insekten“ ist sicher falsch (ADW: nur „fish, aquatic crustaceans“).
- **F4 Panda P „Vor allem Robben“:** ADW *Ailuropoda* („Bamboo … over 99%“); SDZG https://ielc.libguides.com/sdzg/factsheets/giantpanda/diet (Aas kleiner Huftiere, keine Robben).
- **F5 Walhai P „Kaimane und Gürteltiere“:** Georgia Aquarium (Kartenquelle), https://www.georgiaaquarium.org/animal/whale-shark/ („zooplankton … krill, jellies, copepods … small fishes“, „Can only swallow small prey“). Kaimane: Süßwasser Süd-/Mittelamerika; Gürteltiere: Land.
- **F6 Chamäleon E „Vorwiegend Pflanzen“:** ADW *Chamaeleo chamaeleon* („88 to 100% arthropods“).
- **F2 Koala, Restrisiko „Akazienblätter“:** ⚠ Kotfunde unter Akazien belegt, Fressen nicht. Melzer et al. 2014, https://connectsci.au/am/article/36/2/189/35910/The-habitat-and-diet-of-koalas-Phascolarctos (34 Baumarten, Nicht-Eukalypten nur kleine oder Spuren-Anteile); https://peerj.com/articles/6534 („almost exclusively“ Eukalyptus); https://pmc.ncbi.nlm.nih.gov/articles/PMC6448554.

## 3. Umformuliert

Keine neuen. Es bleiben die drei Aliasse aus Entwurf 2 (Giraffe „Pflanzen“ → „Akazienblätter“, Biber „Pflanzen und Rinde“ → „Rinde von Birke und Ahorn“, Blauwal „Krill“ → „Fast nur Krill“).

## 4. Zahlen

Gemessen auf `neu3/` (Entwurf 3) gegen `neu/` (Entwurf 2, Ausgaben byte-gleich mit den gesicherten aus Entwurf 2).

| Messung (Menge) | Entwurf 2 | Entwurf 3 | Zähler |
|---|---|---|---|
| Entdecker (48): einzige längste / kürzeste / Form | 22,6 / 13,9 / 19,4 % | **23,3 / 14,6 / 19,4 %** | L: Waschbär 33 → 100, Chamäleon 33 → 0; K: Chamäleon 0 → 33 |
| Profi (21 gespielt): L / K / Form | 8,3 / 10,7 / 11,9 % | **9,5 / 10,7 / 13,1 %** | L: Walhai 0 → 25; Form: Papageitaucher 0 → 25 |
| Profi ohne Fachwissen lösbar | 0 % | 0 % | |
| Wasser-Abkürzung Profi | 3,6 % | **2,4 %** | Papageitaucher fällt weg |
| Fälle über der Grenze je Tier (48 E, 21 P) | 4 | **5** | neu: Waschbär E L 100 |
| „Immer längste“ auf Entdecker | Schildkröte, Sepia | **dazu Waschbär** | Test prüft nur den Mittelwert (Grenze 40 %) |
| Tote Fallen Profi | 2 (Hummer) | 2 (Hummer) | |
| Häufigster Fallentext Profi | 7× (Akazienblätter, kleine Säugetiere) | **7× Akazienblätter** | |
| Wort-Quote Entdecker ab 70 % | raupen, wirbellose, fisch, vorwiegend | **raupen, wirbellose, fisch** | „vorwiegend“ 75 → 60 % |
| `kind-wasser` Profi / Entdecker | 5,0 / 9,0 % | 5,0 / 9,0 % | |

Je Tier (L/K/Form, E | P): Waschbär E 33/0/0 → **100/0/33**; Chamäleon E 33/0/33 → **0/33/0**; Papageitaucher P 0/0/0 → **0/0/25**; Panda P 0/100/0 unverändert; Walhai P 0/0/25 → **25/0/25**; Koala P unverändert.

Rückfall F3 „Vor allem Insekten“: Papageitaucher P 0/0/0, Profi-Form 11,9 %, Wasser-Abkürzung bleibt 3,6 %, „Vor allem Insekten“ dann 5× auf Profi.

Probe E7: 21 Tiere gespielt (≥ 16 verlangt), Futterarten animal 16, plant 5. „Profi vorerst nicht“: 27. Unit-Tests auf `neu3/`: 583/583 grün. Lint der neuen Skripte ohne Befund.

Tipps gegen alle Antworten ihrer Futterart (auch „Profi vorerst nicht“): keine Antwort steht wörtlich im Tipp. Gleicher Wortstamm „Pflanze“ bei sechs PVN-Tieren (Elefant, Känguru, Dromedar, Okapi, Schnecke, Meeresschildkröte) – Fall für den Kommentar aus E9. Mischkost: Beim Strauß („Vor allem Pflanzen, auch kleine Tiere“) fragt der Tipp genau das ab; vor einer Rückkehr eines Mischfressers den `stufen-pruefer` fragen.

## 5. Offen

1. **F1 unter L 33 % nicht machbar.** Waschbär-Antwort 25 Zeichen; jeder lebende Text ab 25 Zeichen ist schon abgelehnt, halb richtig oder Quatsch (Liste im Bericht des Helfers). Wahl: „Eukalyptusblätter“ annehmen (Waschbär spielt kein Profi, auf Entdecker entscheidet die Futterart) oder den Biber-Text behalten (L 33 %).
2. **F2 nach Weg A nicht lösbar.** Wege: (a) „Akazienblätter“ bleibt als Restrisiko Nr. 32, mit dem Tipp als Grund (**Empfehlung des Helfers**); (b) Koala zurück auf „Profi vorerst nicht“ macht „Eukalyptusblätter“ in vier Profi-Listen tot.
3. **F3:** Audubon-Stelle soll der `fakten-pruefer` entscheiden; ohne Anteil für den Winter rät der Helfer zum Rückfall „Vor allem Insekten“.
4. **E10 würde wie geplant rot:** Giraffe P „Bambus“ (Bambus auch in Afrika heimisch), Koala P „Akazienblätter“; auf PVN Känguru, Dromedar, Okapi. Erdteil-Felder ohne Regel: „Mehrere Kontinente“, „Europa und weitere Regionen“, „Ozean“. ⚠ Australien hat heimischen Bambus (*Bambusa arnhemica*, nicht nachgelesen). E10 braucht Ausnahmen mit Quelle oder prüft das Lebensgebiet statt des Erdteils.
5. **E6, Nachbarstelle:** `app/animal-inquiries.json` (Giraffe) fragt weiter „zwischen Zweigen“. Vorschlag je nur „Zweigen“ → „Dornen“ in Frage, beiden Feedbacks und Hinweis; Antworttexte bleiben. `app/animal-detective-clues.json` („zwischen dornigen Zweigen“) braucht nichts.
6. **Doppelte Bilder E1/E6** („spitze Dornen“, „lange Zunge“) an verschiedenen Orten; kurz für die `kinder-redaktion`.
7. **Walhai P:** „kleine“ steht nur noch in der richtigen Antwort; gewollt (K5), auf Profi keine Wort-Quote ab 70 %.

## Ideen

1. **Vorrats-Rechner für Fallen:** Skript, das für Tier, Stufe, Mindestlänge und Futterart alle lebenden `diet`-Texte auflistet, ohne „Nie als Falle“-Texte und frühere Ablehnungen. Anlass: F1 und F2 brauchten einen Durchgang von Hand über 42 Texte und ergaben „unmöglich“.

## Für meine Anleitung

1. Tier-Absätze (`paragraphs`) stehen wörtlich auch in `app/animal-inquiries.json` (`evidence[].text`, Test `animal-learning`); Frage, Feedback und Hinweis dort beziehen sich oft auf den Wortlaut. Wer einen Absatz ändert, liest beides mit.
2. Vor einem Ersatz auch die „Nie als Falle beim …“-Listen in den Prüfberichten (`*-pruefung*.md`) durchsuchen, und vorher nachsehen, ob es überhaupt einen lebenden Text in der nötigen Länge gibt.
