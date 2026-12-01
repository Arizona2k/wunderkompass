# Fleisch-Paket 2: Stufen-Nachprüfung zu G3, G6, G7 und der Probe für E9

Stand: 01.12.2026. Bericht des `stufen-pruefer` (opus/high) zu den [Entscheidungen 3](2026-12-01-fleisch-paket-2-entscheidungen-3.md). Gemessen auf einer Kopie von Entwurf 3 (`neu3`) mit G3, G6 und G7 im Scratchpad; im Projekt nichts geändert. Messskripte aus `entwurf-2/mess/` (`messen-mit-r7.cjs`, `kind-wasser.cjs`, `je-tier.cjs`) und `probe-nr30.cjs`, dazu ein Probeskript für das Tipp-Echo.

## 1. G3: Papageitaucher Profi mit drei Fallen

**Blockierend für den Einbau:** `tests/world-game-runde.test.mjs:204` verlangt `profi.length >= 4`. Auf der Kopie ist der Test rot („nahrung animal-atlantic-puffin: Profi“).
- G3 nahm an, dass drei Fallen gehen, weil `antworten()` mit drei auskommt. Der Test verlangt aber vier.
- **Vorschlag:** Die Grenze 4 behalten und eine benannte Ausnahme eintragen: `{ 'animal-atlantic-puffin': 'G3, Krill nicht sicher falsch' }`. Dann schrumpft keine andere Liste still auf drei.
- Zeile 221 (Profi-Liste bei „Profi vorerst nicht“ ≥ 4) betrifft den Papageitaucher nicht.

**Übrige Unit-Tests:** 582 von 583 grün, auch `tier-fallen-muster` (6/6).
- `content-integrity` (Exporte) war zuerst rot, schon auf `neu3`: Der neue Giraffen-Absatz E6 war nicht exportiert. Nach `export-content.mjs` in der Kopie grün. Beim Einbau also `pnpm run export:data` nicht vergessen.

**Gespeicherte Runden:** Eine gespeicherte Profi-Runde mit „Fast nur Krill“ ist nicht mehr gültig. `validWorldGameOrder` (`app/world-game-bank.ts:30`) verlangt jede Antwort in den aktuellen Listen des Tiers, die Runde bekommt neue Antworten. Das passt.

**Feste Dreierwahl** (richtig: „Vor allem kleine Fische“, 23 Zeichen; Fallen 20, 24 und 27 Zeichen):
- Längste/kürzeste/Form einzig: 0/0/0 % (vorher 0/0/25 %).
- Kein Wort steht nur in der richtigen Antwort, außer „fische“, und das ist der Inhalt selbst.

**Profi gesamt (21 Profi-Tiere):**

| Wert | vorher | nachher |
|---|---|---|
| längste | 9,5 % | 9,5 % |
| kürzeste | 10,7 % | 10,7 % |
| Form einzig | 13,1 % | 11,9 % |
| Wasser-Abkürzung | 2,4 % | 2,4 % |
| tote Fallen | 2 (4,8 % der Aufgaben) | 2 (4,8 % der Aufgaben) |
| häufigster Fallentext | 7× „Akazienblätter“ | 7× „Akazienblätter“ |

„Fast nur Krill“ wird seltener (5× → 4×), bleibt aber lebendig, weil der Blauwal Profi spielt.

**Bleibt es fordernd?** Ja, knapp. Wer nur „Meeresvogel“ denkt, streicht „Ameisen und Termiten“ und „kleine Säugetiere“; übrig bleibt ein 50:50 zwischen Muscheln und Fischen. Mit Krill blieben im Mittel 2,5 Antworten, Raten traf 41,7 %, jetzt 50 %. Der Größen-Tipp (`hints.food`) trennt Muscheln und Fische nicht.

**Feste Dreierwahl kein Problem:** Die richtige Antwort ist ohnehin bei jeder Wiederholung gleich. Der Papageitaucher kommt in etwa 38 % der Profi-Runden (8 von 21). Fürs Lernen tragbar.

## 2. G6: Pflanzen-Tipp passt

- **Giraffe:** Savanne, Akazie, Blätter. Führt hin, nennt keine Antwort.
- **Biene:** Wiese, Blüte, „welchen Teil“: schützt vor „Akazienblätter“.
- **Biber:** Ufer und Bäume, „welchen Teil“: Rinde statt Blätter. Passt zu Kartenzeile und Auflösung.
- **Koala:** „Wald“ lässt an Birke und Ahorn denken. Echte, faire Profi-Falle. „Akazienblätter“ bleibt Restrisiko Nr. 32.
- **Panda:** „und welchen Teil?“ unterstellt einen Teil, „Bambus“ ist die ganze Pflanze. Schadet kaum (Panda und Bambus kennt fast jedes Kind). Möglicher Nachschliff, nicht nötig: „Was wächst dort, wo das Tier lebt? Frisst es alles davon oder nur einen Teil? Lies jede Antwort bis zum Ende.“

**„Profi vorerst nicht“:** Stamm „pflanz“ weg, Tipp-Echo 0 Treffer (vorher 6: Elefant, Känguru, Meeresschildkröte, Dromedar, Okapi, Schnecke). Rest-Echo, das die 5-Buchstaben-Regel nicht sieht: „Teil“ ↔ Okapi „Blätter und andere Pflanzenteile“. Okapi steht schon in der Kommentarliste aus E9; dort „auch Tipp-Wort Teil“ ergänzen.

## 3. G7: Mischkost-Tipp passt

- Kein Futterwort mehr, 0 Echo-Treffer (vorher 3: Gorilla, Orang-Utan, Strauß).
- „Passt jeder Teil?“ hilft beim Aussortieren.
- Für eine spätere Rückkehr auf Profi: „Was frisst das Tier alles?“ zieht leicht zur einzigen Dreier-Aufzählung (Lemur, Waschbär); dann „längste“ messen. Alle sieben stehen auf „Profi vorerst nicht“.

## 4. Probe für den Test „Tipp-Echo“ (E9)

Regel: Ein Wort der richtigen Antwort beginnt mit dem Stamm, und keine Falle derselben Liste hat ihn.

| Tipp | Entwurf 3 | neu |
|---|---|---|
| `plant` | rot, 6 Treffer | grün, 0 |
| `mixed` | rot, 3 Treffer | grün, 0 |
| `hints.food` | rot, 9 Treffer | rot, 9 Treffer (Tipp unverändert) |

Die 9 Treffer bei `hints.food` kommen alle vom Stamm „tiere“ aus „Große Tiere fressen …“ (Walhai E und P, Seeadler E, Feuersalamander E, Erdmännchen E und P, Strauß E, Grasfrosch E und P). Kein echtes Echo: „Tiere“ meint das fressende Tier. Mit E9 in der jetzigen Fassung wäre der Test sofort rot.
- **Vorschlag:** Stoppwörter `tier`/`tiere` mit Grund (das Wort meint das Tier, das frisst, und steht in jeder Frage).
- Wortanfang statt „irgendwo im Wort“: Als Teilwort käme „tiere“ in „Meerestiere“, „Beutetiere“ usw. auf 26 Treffer.

## Ideen

1. **Ausnahme statt Grenze:** Mindestlängen in `world-game-runde.test.mjs` über eine benannte Ausnahmeliste mit Nummer der Entscheidung, wie die Paarliste aus E10.
2. **Tipp-Echo auch für kurze Wörter:** zusätzlich „Teil“, „Blatt“, „Tier“ als ganze Wortteile mit Stoppliste prüfen (Anlass: Okapi „Pflanzenteile“).

## Für meine Anleitung

1. Vor einer Messung mit gekürzten Listen `grep -n "length >= " tests/world-game-runde.test.mjs` lesen: Mindestlängen stehen im Test, nicht im Rundencode.
2. Eine `neu*`-Messkopie hat nach Änderungen an Kartenabsätzen veraltete Exporte. Vor `pnpm test` auf der Kopie `node scripts/export-content.mjs` laufen lassen.

## Einordnung (Claude)

- **G3 bleibt**, mit der vorgeschlagenen benannten Ausnahme im Test (Grenze 4 bleibt für alle anderen). Das kommt als G10 in die Entscheidungen.
- **G6 bleibt** wie entschieden; der Panda-Nachschliff ist nicht nötig.
- **G7 bleibt.**
- **E9** bekommt Wortanfang statt Teilwort und die Stoppwörter `tier`/`tiere` mit Grund; Okapi in der Kommentarliste mit „auch Tipp-Wort Teil“. Die Idee „kurze Wörter“ deckt E9 mit dieser Ergänzung für Okapi ab; mehr nicht, damit der Test nicht zur Stoppliste verkommt.
- Idee 1 ist dieselbe Lösung wie bei G3 und kommt mit dem Einbau. Beide Anleitungs-Vorschläge kommen in `.claude/agents/stufen-pruefer.md`.
