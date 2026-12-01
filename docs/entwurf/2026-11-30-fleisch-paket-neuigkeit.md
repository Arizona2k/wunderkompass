# Fleisch-Paket 1: Entwurf „Was ist neu?“ (karten-autor, 30.11.2026)

Bericht des `karten-autor` im Wortlaut. Geprüft wird unabhängig von der `kinder-redaktion` (Abschnitt unten, sobald da).

## Entwurf für „Was ist neu?“ (Fleisch-Paket 1, „Wer frisst was?“)

Ich habe nichts geändert, das hier ist nur der Entwurf. Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, `app/kern/neuigkeiten.ts`, `tests/neuigkeiten.test.mjs`, `app/world-game-tier-aufloesung.json`, `app/world-game-tier-fallen.json` und den Commit f8db84d.

**Fassung A (empfohlen):** oben in `NEUIGKEITEN` einfügen, vor `tier-aufloesung`. Beide haben dasselbe Datum, das erlaubt der Test.
```ts
  {id: 'raubtier-beute', datum: '2026-11-30', symbol: 'lupe', titel: 'Raubtiere: Wer jagt was?', text: 'In „Wer frisst was?“ rätst du jetzt, wen fünf Raubtiere jagen. Der Eisbär wartet an Löchern im Eis auf Robben.'},
```

**Fassung B (zweite Wahl):**
```ts
  {id: 'raubtier-beute', datum: '2026-11-30', symbol: 'lupe', titel: '„Wer frisst was?“ wird genauer', text: 'Bei Löwe, Gepard, Bengaltiger, Jaguar und Eisbär rätst du jetzt, was sie jagen. Der Gepard rennt bei der Jagd nur etwa 20 Sekunden.'},
```

- **ID:** `raubtier-beute` gibt es noch nicht (mit grep nachgesehen) und sie passt zum ID-Muster des Tests.
- **Symbol:** `lupe`, wie beim Tier-Eintrag `tier-aufloesung`.
- **„Fleisch“:** kommt in keiner Fassung vor, wird also auch nicht schlecht geredet. Die Fassungen sagen nur, was jetzt dazukommt.

## Quellen für das Beispiel
- **A (Eisbär):** Er stammt aus `app/world-game-tier-aufloesung.json`, Schlüssel `tiere["animal-polar-bear"].futter`: „Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen.“
  - Die richtige Antwort „Vor allem Robben“ steht in `app/world-catalog.json` unter `diet` beim Eisbären.
  - „Fünf Raubtiere“ beruht auf Commit f8db84d. Dort bekamen Löwe, Gepard, Bengaltiger, Jaguar und Eisbär eine neue `diet`.
- **B (Gepard):** Er stammt aus derselben Datei, Schlüssel `tiere["animal-cheetah"].futter`: „Dann rennt er los, doch nur etwa 20 Sekunden lang.“
- **Gleicher Stand:** Die Futter-Zeilen der fünf Karten passen zu den neuen Antworten, das habe ich nachgesehen.
- Der Eisbär ist zoologisch ein Raubtier. Neue Fakten kommen nicht hinzu, ein ⚠ ist darum nicht nötig.

## Zahlen (nachgezählt mit `node -e`, gleicher Satz-Zähler wie im Test)
| | Titel | Text | Sätze | Wörter je Satz | Wörter gesamt |
|---|---|---|---|---|---|
| A | 24 Zeichen, 4 Wörter | 110 Zeichen, 20 Wörter | 2 | 11 / 9 | 24 |
| B | 30 Zeichen, 5 Wörter | 131 Zeichen, 23 Wörter | 2 | 13 / 10 | 28 |

- **Grenzen des Tests:** höchstens 40 Zeichen im Titel, 160 im Text, 2 Sätze. Beide Fassungen bleiben darunter.
- **„?“ im Spielnamen:** Das „?“ in „Wer frisst was?“ zählt nicht als Satzende, weil danach das Anführungszeichen kommt und kein Leerzeichen.
- **Vergleich:** `tier-aufloesung` hat 4 + 20 = 24 Wörter, also genau so viel wie A.
- **Satzlänge:** Der erste Satz in B hat 13 Wörter, das ist etwas über der Regel. Das liegt an der Liste der fünf Tiere. Auch darum empfehle ich A.

## Wörter, die die `kinder-redaktion` ansehen sollte
- **„Raubtiere“ und „jagen“:** Beides kennen 6-Jährige.
- **„wen … jagen“** (A): bei Tieren umgangssprachlich üblich. Ist das zu salopp, ginge „welche Tiere fünf Raubtiere jagen“, das wiederholt aber „Tiere“.
- **„Beute“:** Das Wort habe ich bewusst weggelassen, so braucht es keine Erklärung.

## Umformuliert
keine

## Offen
1. **Verraten wir eine Lösung?** Beide Fassungen nennen die richtige Antwort für ein Tier (Eisbär: Robben, Gepard: Jagd). Das war bei `tier-aufloesung` mit dem Clownfisch genauso. Wer das vermeiden will, nimmt besser B: Dort steht kein Futter, nur wie der Gepard jagt.
2. **Profi fehlt:** Die neuen Profi-Fallen (Beute anderer Raubtiere) stehen in keiner Fassung. Mit zwei Sätzen und einem Beispiel war kein Platz. Der Titel „Wer jagt was?“ deutet es an. Bei Bedarf ginge für B: „Als Profi musst du wissen, wer was jagt.“ Dann müsste aber das Beispiel weg.
3. **Prüfung:** Vom Fakten-, Sprach- und Stufen-Prüfer ist noch nichts geprüft.

## Ideen
1. **Kartentext des Spiels:** In `app/world-games.tsx`, Zeile 29, steht „Pollen, Blätter oder Beutetiere? Finde passende Nahrung.“ Er passt noch, könnte jetzt aber genauer locken, zum Beispiel „Robben, Bambus oder Nektar? Wer frisst was?“. Ein kleiner Auftrag für mich, falls gewünscht.
2. **Nächste Pakete:** Kommen weitere Fleisch-Pakete, könnten die neuen Einträge dieselbe ID-Familie nutzen, also einen Eintrag ergänzen statt neue anzulegen. Sonst verdrängen viele Einträge vom selben Tag oben die anderen (es gibt nur 6 Plätze, `OBEN_HOECHSTENS`).

## Für meine Anleitung
1. Der Abschnitt zu „Was ist neu?“ könnte die genauen Testgrenzen nennen: Titel höchstens 40 Zeichen, Text höchstens 160 Zeichen, höchstens 2 Sätze. Dazu der Hinweis, dass „?“ oder „.“ direkt vor einem schließenden Anführungszeichen nicht als Satzende zählt. Ich musste das erst in `tests/neuigkeiten.test.mjs` nachlesen.
2. Ein Hinweis wäre hilfreich, dass die neuen richtigen Tier-Antworten in `app/world-catalog.json` unter `diet` stehen und nicht in den beiden Spieldateien. Der Auftrag nannte nur `world-game-tier-aufloesung.json` und `world-game-tier-fallen.json`.

---

# Prüfung durch die kinder-redaktion (30.11.2026, Wortlaut)

## Gesamteindruck
Beide Fassungen sind kurz und warm, und beide halten die Testgrenzen ein. Fassung A ist die bessere Grundlage, hat aber zwei Schwächen. Satz 1 liest sich so, als ginge es im ganzen Spiel jetzt nur noch um fünf Raubtiere. Und der Titel „Wer jagt was?“ klingt wie ein neues Spiel, das es nicht gibt. Note: **gut**, nach einer kleinen Umformung.

## Empfehlung (abgewandelte Fassung A)
```ts
{id: 'raubtier-beute', datum: '2026-11-30', symbol: 'lupe', titel: 'Raubtiere und ihre Beute', text: 'In „Wer frisst was?“ suchst du jetzt bei fünf Raubtieren ihre Beute. Der Eisbär wartet an Löchern im Eis, wo Robben Luft holen.'},
```
- **Titel:** 24 Zeichen, 4 Wörter.
- **Text:** 127 Zeichen, 2 Sätze nach dem Zähler des Tests (das „?“ vor „““ zählt nicht), 12 und 11 Wörter.
- **Zum Vergleich:** `tier-aufloesung` hat 156 Zeichen. Das Muster ist dasselbe: Satz 1 sagt, was neu ist, Satz 2 bringt ein Beispiel.
- Nachgezählt habe ich von Hand, nicht mit `node`.

## Gründe zu den vier Fragen

**1. A oder B, Vorlesen, Wortwahl**
- **A ist besser.** Das Bild „Eisbär wartet am Eisloch“ sieht ein Kind sofort vor sich.
- **Schwächen von B:**
  - Satz 1 hat 13 Wörter, weil alle fünf Tiere aufgezählt werden. Beim Vorlesen ist das eine Liste vor dem eigentlichen Inhalt.
  - Der Gepard-Satz („rennt nur etwa 20 Sekunden“) hat mit dem Neuen nichts zu tun, denn es geht um Beute und nicht ums Rennen. „Nur 20 Sekunden“ klingt außerdem nach „langsam“ und kann Kinder verwirren.
  - „wird genauer“ ist ein Erwachsenenwort.
- **„wen … jagen“** ist nicht salopp, aber beim Vorlesen schwer: Der Nebensatz „wen fünf Raubtiere jagen“ stellt das Objekt vor das Subjekt. Ein 5-Jähriger hört dabei leicht „fünf Raubtiere“ als die Lösung.
- **„Beute“** ist im Spiel schon eingeführt: in der Spielkachel („Beutetiere“, `app/world-games.tsx:29`) und in den Auflösungen bei Löwe und Bengaltiger. Kinder kennen das Wort aus Tierbüchern. Es braucht darum keine Erklärung.
- **„rätst du“** ist nicht falsch, denn „Stimmt das?“ sagt auch „rate“. Das Spiel ist aber eine Auswahl, bei der man nachdenken soll. „suchst du“ passt besser zur Spielkachel („Finde passende Nahrung“) und klingt weniger nach Glücksspiel.

**2. Passt der Eintrag zum Spiel?**
- **So fragt das Spiel:** „Welche Beschreibung passt zur Nahrung? Tier: Löwe.“ (`app/world-game-bank.ts:63`).
- **„Jagen“ als Verb im Text:** Es geht um Nahrung, und der Spielname sagt „frisst“. Darum besser nicht „jagen“. Das Wort „Beute“ verbindet beides.
- **Missverständnis in A:** Mit „In „Wer frisst was?“ rätst du jetzt, wen fünf Raubtiere jagen“ klingt es, als ginge es im ganzen Spiel nur noch darum. Darum steht in meiner Fassung „bei fünf Raubtieren“: Das grenzt ein, und die übrigen Tiere sind wie vorher.
- **Titel:** „Raubtiere: Wer jagt was?“ ist fast der Spielname. Kind oder Elternteil suchen dann ein Spiel „Wer jagt was?“. „Raubtiere und ihre Beute“ hat dieses Problem nicht.
- **Auf Entdecker ändert sich nur der Wortlaut.** Die Fallen sind dort weiter nur Pflanzen (`app/world-game-tier-fallen.json`, z. B. Löwe: Pflanzen, Nektar und Pollen, Bambus). Der Eintrag verspricht daher richtigerweise nicht „schwerer“.
- **Nicht in jeder Runde dabei:** Eine Runde hat 5 oder 8 Aufgaben (`RUNDEN_GROESSE`). Die fünf Tiere kommen also nicht jedes Mal dran. Das verspricht keine der Fassungen, und so soll es bleiben.

**3. Wird eine Lösung verraten?**
- **Ja, beim Eisbären: „Robben“ ist seine richtige Antwort.** Ich halte das trotzdem für vertretbar.
  - Auf Entdecker ist die Eisbär-Frage ohnehin leicht, denn neben Robben stehen nur Pflanzen.
  - Auf Profi steht „Vor allem Robben“ als Falle beim Gepard und beim Bengaltiger (Zeilen 752 und 766). Wer aus der Neuigkeit „Eisbär – Robben“ kennt, schließt dort richtig aus. Das ist Lernen, kein Verraten.
  - Die anderen vier Tiere bleiben offen.
- `tier-aufloesung` macht es genauso: Die Seeanemone ist beim Clownfisch die Lebensraum-Antwort.
- **Mein Zusatz „wo Robben Luft holen“** steht in der Auflösung des Eisbären (`futter`). Er beantwortet die Frage, die ein Kind bei „Löcher im Eis“ sofort stellt („Warum dort?“). Damit lernt das Kind schon mit der Neuigkeit etwas über die Jagd.
- **Wer gar nichts verraten will:** Satz 2 als Lockfrage ohne Antwort, z. B. „Was fängt der Jaguar am Fluss?“ (8 Wörter, Text 101 Zeichen). Fragen gibt es in der Liste schon („Wie ist eine Zelle aufgebaut?“). Das Bild am Eisloch finde ich für Kleine aber stärker.

**4. Mögliche Titel**
- **Empfohlen:** „Raubtiere und ihre Beute“ (24 Zeichen).
- **Andere Möglichkeit mit Frage:** „Was fressen Löwe und Eisbär?“ (28 Zeichen). Der Titel macht neugierig und benutzt das Verb des Spiels. Er nennt aber den Eisbären doppelt, wenn Satz 2 bleibt.

## Unsicher
- Ob Kinder, die sich „Fleisch“ als richtige Antwort gemerkt haben, einen Satz dazu brauchen („Statt „Fleisch“ …“), kann ich nicht beurteilen. Ich rate ab: Kinder, die die alte Fassung nie gesehen haben, würde das verwirren, und die alte Antwort bleibt laut Auftrag gültig.

## Ideen
1. **Die Spielfrage ist für 5-Jährige steif.** „Welche Beschreibung passt zur Nahrung? Tier: Löwe.“ (`app/world-game-bank.ts:63`) hat zwei Erwachsenenwörter („Beschreibung“, „Nahrung“), und der Teil „Tier: Löwe.“ ist vorgelesen holprig.
   - Vorschlag: „Löwe: Was frisst es?“. Das passt zur Faktenzeile „Was frisst es?“ auf den Karten und kommt ohne Artikel je Tier aus.
   - Beim Lebensraum-Spiel lohnt sich derselbe Blick.
2. **Der Tipp hilft auf Profi bei den Raubtieren kaum.** Er fragt nach der Größe des Futters (`app/world-game-support.mjs:148`: „Größer als du, so groß wie deine Hand oder wie ein Krümel?“).
   - Auf Profi sind die Fallen jetzt fremde Beute, etwa beim Löwen „Kaimane und Gürteltiere“ gegen „Zebras und Gnus“, beim Bengaltiger „Vor allem Robben“. Die Größe trennt das nicht.
   - Ein Hinweis auf den Lebensraum würde helfen, fachlich echt und an das Lebensraum-Spiel angebunden: „Wo lebt das Tier? Seine Beute lebt in der Nähe.“
   - Er darf die Tipp-Frage danach nicht wiederholen (Fund vom 30.11.2026).

## Für meine Anleitung
1. **Abschnitt „Was ist neu?“ ergänzen:**
   - Wo die Einträge liegen (`app/kern/neuigkeiten.ts`).
   - Die Testgrenzen (Titel höchstens 40 Zeichen, Text höchstens 160 Zeichen, höchstens 2 Sätze, Satzende nach `/[.!?](\s|$)/`).
   - Das übliche Muster: Satz 1 sagt, was neu ist, Satz 2 bringt ein Beispiel.
   - Der Titel darf nicht wie ein Spielname klingen, den es nicht gibt.
2. **Prüfschritt für Beispiele in Neuigkeiten und Teasern:** das Beispiel gegen die Fallen beider Stufen lesen (`world-game-tier-fallen.json`). Es soll keine Lösung verraten, die nicht ohnehin offensichtlich ist. Ein Hinweis in der Anleitung, wo die Spielfrage steht (`app/world-game-bank.ts`, Zeile mit `question(`), hätte mir die Suche erspart.

---

# Entscheidung (Claude)

Eingebaut wird die Fassung der `kinder-redaktion` (abgewandelte Fassung A): Titel „Raubtiere und ihre Beute“, Text „In „Wer frisst was?“ suchst du jetzt bei fünf Raubtieren ihre Beute. Der Eisbär wartet an Löchern im Eis, wo Robben Luft holen.“ Gründe: grenzt auf fünf Tiere ein (das übrige Spiel bleibt gleich), kein Titel, der wie ein Spielname klingt, „Beute“ kennt das Spiel schon. Das Beispiel stammt wörtlich aus der geprüften Auflösung des Eisbären (`futter`), neue Fakten kommen nicht dazu. Dass „Robben“ die Eisbär-Lösung nennt, ist gewollt (wie beim Clownfisch in `tier-aufloesung`); auf Profi hilft es beim Ausschließen der Falle „Vor allem Robben“ bei Gepard und Bengaltiger.

Ideen der Helfer: Spielfrage kindgerechter („Löwe: Was frisst es?“, `app/world-game-bank.ts:63`) und ein Lebensraum-Tipp für Profi kommen ins BACKLOG (Ideen-Sammlung); Kartentext des Spiels (karten-autor, Idee 1) bleibt, er passt noch.
