# Fleisch-Paket 2: Spieltest am Handy (01.12.2026)

Helfer: `spieltester`, Rolle 10 Jahre, allein, Handy (WebKit mit iPhone-Profil, 390 × 844), Build von `f5d2d66`, [PR #133](https://github.com/Arizona2k/wunderkompass/pull/133). Kein Kindertest. Ergebnis: **nichts blockiert**, eine Profi-Runde bis zum Stempel, alle 21 Profi-Tiere kamen in den Lese-Läufen vor, keine Browser-Meldungen. Der Bericht steht unten unverändert, davor die Entscheidungen. Die Bilder liegen nur im Container (`.qa-output/spieltester/fleisch2/`).

## Entscheidungen

| Nr. | Befund | Entscheidung | Wo |
|---|---|---|---|
| W1 | „Experte“ nach fertiger Profi-Runde zeigt sofort die Endseite | BACKLOG, PR „Zurück im Spiel und ruhige Kacheln“: Stufenwechsel bietet eine neue Runde an. War schon vorher so und gilt für alle Spiele | `BACKLOG.md` |
| W2 | Neuladen und Zurück-Geste führen aus dem Spiel | Steht schon im PR „Zurück im Spiel und ruhige Kacheln“ (eigene Adresse fürs Spiel); Befund dort als Beleg verlinkt | `BACKLOG.md` |
| W3 | Pflanzenfresser selten je Profi-Runde (5 von 21 Tieren, erste Runde ohne) | BACKLOG, nächstes Futter-Paket: Idee „mindestens ein Tier je Futterart je Runde“. Rechnung: Ohne Zurücklegen hat etwa jede 16. Runde mit 8 Aufgaben keinen Pflanzenfresser. Honigbiene 1-mal in 96 Profi-Aufgaben ist Zufall (Experte: 4-mal) | `BACKLOG.md` |
| F1 | „Was ist neu?“ nennt Giraffe, Panda und Biber, nicht Koala und Biene | Abgelehnt: Der Satz stimmt („auch“), die Auswahl ist bewusst kurz ([Neuigkeit-Redaktion](2026-12-01-fleisch-paket-2-neuigkeit-redaktion.md), Zeile „Tiere in Satz 1“) | – |
| F2 | Foto verrät das Futter (Panda mit Bambus, Koala im Eukalyptus) | BACKLOG, Bilder-Strang: für das Futterspiel auf Profi ein Ausschnitt oder Foto ohne Futter, mit allen Tieren prüfen | `BACKLOG.md` |
| F3 | Ratemuster: Panda P „Vor allem Robben“ leicht auszuschließen; Biene „Nektar und Pollen“ als einzige Nicht-„…blätter“-Antwort; Biber-Rinde als Falle bei Koala und Giraffe | Panda: bewusst angenommen ([Entscheidungen 3](2026-12-01-fleisch-paket-2-entscheidungen-3.md), G4), im nächsten Futter-Paket nachmessen. Biene: nur eine Runde gesehen, „Bambus“ und „Ameisen und Termiten“ sind auch keine Blätter; Formmuster mit der Fallen-Werkbank messen. Biber: gewollt, Fallen sind Antworten anderer Tiere | `BACKLOG.md` |
| F4 | Panda, Biene, Koala zu leicht für Zehnjährige | Steht schon: Experte mit echter Übertragungsaufgabe | – |
| F5 | Tipp schiebt Antworten unter die Leiste | Steht schon (Umbau-Schritt 6, Fund 5) | – |
| F6 | Zwei „Fortsetzen“ übereinander; „Fortsetzen“ nach abgeschlossener Runde öffnet nur die Endseite | BACKLOG, PR „Zurück im Spiel und ruhige Kacheln“ | `BACKLOG.md` |
| F7 | Spielstempel nirgends als Bild | Steht schon („Stempel am Spielende“, Design-Umbau) | – |
| F8 | Rückmeldung „Wie kommt dieses Tier an sein Futter?“ passt bei Pflanzenfressern nur halb | BACKLOG, nächstes Futter-Paket: Schlussfrage je Futterart wie der Tipp, mit `karten-autor` und den drei Prüfern | `BACKLOG.md` |
| Idee 1, 2 | Eigene Spieladresse; sichtbarer Stempel | Stehen schon (W2, F7) | – |
| Anleitung 1, 2 | Tipp ist ein `summary`; Handlungsgrenze bei „Alle Wege“; Bildnamen je Lauf | Übernommen | `.claude/agents/spieltester.md` |

## Bericht

**Spieltest Fleisch-Paket 2, „Wer frisst was?“ (Rolle: 10 Jahre, allein, Handy)**

**1. Auftrag**
- Rolle: 10 Jahre, allein, liest flüssig.
- Gerät: Handy, WebKit mit iPhone-Profil, 390 × 844, echtes Tippen (`tap`).
- Stand: Build `spiel-f5d2d66` auf eigener Vorschau (Port 4490, Server-PID 14850, am Ende beendet).
- Gespielt wurde genau „Wer frisst was?“, nicht „Tier & Lebensraum“ oder „Wer lebt wo?“. Weg: Start, Spielen, „Wer frisst was?“.

**2. Ergebnis**
Ziel erreicht. Eine Profi-Runde (8 Aufgaben) lief bis „Eine ganze Runde gelöst!“, danach habe ich auf Experte gewechselt und eine neue Runde begonnen.
- Profi-Runde 1 hatte keinen Pflanzenfresser. Die beiden Pflanzenfresser kamen in der Experte-Runde (Großer Panda, Koala), bei beiden habe ich den Tipp genommen.
- Handlungen: rund 55 und damit über der Grenze von 30. Die Aufgaben sind zufällig und die Zurück-/Neuladen-Wege brauchten mehrere Läufe.
- Lese-Klicks, getrennt gezählt: Profi 53 + 450 (12 Runden, 96 Aufgaben), Experte 34 + 449 (12 Runden, 96 Aufgaben).
- In den Lese-Läufen kamen alle 21 Tiere vor, in Profi und in Experte.

**3. Ablauf** (Bilder unter `/home/user/wunderkompass/.qa-output/spieltester/fleisch2/`)
1. Spielliste und Spielstart: Das Spiel öffnet auf Entdecker (5 Aufgaben), die Adresse bleibt `#games`. Beim Start der Stufenwahl kam gleich eine neue Runde mit Bengaltiger.
2. Stufe „Ändern“, dann Profi: 8 Aufgaben, oben ein Link „Zu schwer? Zurück zu Entdecker“.
3. Aufgabe 1 Schleiereule, bewusst falsch „Vor allem Insekten“ (`01-p1-falsch.png`). Antwort: „Deine Antwort passt zu einem anderen Tier: Europäisches Chamäleon. Gesucht ist aber: Schleiereule.“ Danach richtig (`02-p1-richtig.png`): Auflösung, grüner Haken, andere Antworten gestrichelt, Knopf „Nächste Aufgabe“ sichtbar.
4. Aufgaben 2 bis 5: Seeadler, Feuersalamander, Gepard, Löwe, alle beim ersten Versuch richtig. Auflösungen passen zur Frage.
5. Mitten in Aufgabe 6 `goBack()` (die vorherigen Schritte waren Start, Spielen, Spiel): Ich lande auf der Startseite (`04-nach-zurueck.png`). Dort steht unter „Weiter entdecken“ „Wer frisst was? / Fortsetzen“. Es geht nichts verloren, „Fortsetzen“ führt zurück zu Aufgabe 6 von 8 mit derselben Frage.
6. Mitten in Aufgabe 6 `reload()`: Ich lande in der Spielliste (`05-nach-reload.png`). Die Runde ist gespeichert (Aufgabe 6, Profi). Zwei „Fortsetzen“-Knöpfe stehen dort übereinander.
7. Aufgaben 6 bis 8 (Bengaltiger, Walross, Eisbär) richtig, dann „Spielstempel sammeln“. Endseite „Eine ganze Runde gelöst! Alle 8 Aufgaben sind gelöst. Dein Spielstempel bleibt in deinem Entdeckerpass“ (`06-stempel.png`).
8. Nach dem Spielende `reload()` (`07-ende-reload.png`): Spielliste. Das Spiel steht als „Runde abgeschlossen“, „1 von 31 Angeboten ausprobiert und geschafft“. „Fortsetzen“ führt zur Endseite. `goBack()` von dort führt zur Startseite.
9. Stufe Experte, dann „Neue Runde“ (`08-experte-start.png`): Chamäleon, dann Großer Panda.
10. Panda mit Tipp (`10-panda-tipp.png`, `11-panda-antworten.png`): „Was wächst dort, wo das Tier lebt? Was davon frisst es, und welchen Teil? Lies jede Antwort bis zum Ende.“ Dann falsch „Eukalyptusblätter“ (`12-panda-falsch.png`): „passt zu einem anderen Tier: Koala“. Dann „Bambus“ richtig (`13-panda-richtig.png`).
11. Koala mit Tipp, „Eukalyptusblätter“ richtig (`14-koala-frage.png`, `15-koala-richtig.png`).
12. Karten geöffnet: Giraffe und Nordamerikanischer Biber (`02-karte-Biber.png`).
13. „Was ist neu?“ (`02-nach-klick.png` in der Lese-Wanderung, im Ordner als `17-was-ist-neu.png`/`02-nach-klick.png`).
14. Pass geöffnet (`19-pass.png`, `20-abzeichen.png`).

**4. Befunde**

*Blockierend:* keine.

*Wichtig*
- **Verwirrend, Experte nach fertigem Profi:** „Ändern“, dann „Experte“ nach einem abgeschlossenen Profi-Lauf zeigt sofort „Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.“ plus „Eine ganze Runde gelöst!“ (`08-experte-start.png`). Wer Experte wählt, will spielen und sieht eine Endseite. Er muss erst „Neue Runde“ finden. Vorschlag: bei Stufenwechsel (auch bei diesem Rückfall) eine neue Runde anbieten oder gleich starten, oder die Meldung deutlicher machen. Ob die Profi-Runde auch als Experte-Stempel zählt, habe ich nicht geprüft.
- **Verwirrend, Neuladen im Spiel:** Neuladen mitten in der Runde wirft aus dem Spiel in die Spielliste (`05-nach-reload.png`), und `goBack()` aus dem Spiel auf die Startseite, weil das Spiel keine eigene Adresse hat (bleibt `#games`). Es geht kein Fortschritt verloren, der Weg zurück ist durch „Fortsetzen“ klar. Am Handy ist die Zurück-Geste aber der Normalweg: Wer in Aufgabe 6 zurückwischt, sieht die Startseite statt der Spielliste. Vorschlag: eigene Adresse fürs laufende Spiel (z. B. `#games/<id>`), das war so schon vorher da. Es betrifft alle Spiele und gehört nicht zu diesem PR.
- **Wirkung auf den Lernpfad, Pflanzenfresser selten:** In Profi 1 von 8 bis 2 von 8 je Runde. Meine erste Profi-Runde hatte keinen. In 96 gelesenen Profi-Aufgaben: Koala 5, Biber 5, Panda 5, Giraffe 3, **Honigbiene nur 1**. In Experte: Biene 4, Biber 6, Koala 5, Panda 5, Giraffe 4. Das heißt, in einer Profi-Runde sieht man das Neue oft gar nicht (Vermutung: die Aufgaben kommen zufällig aus 21 Tieren).

*Feinschliff*
- **Was ist neu?** (`02-nach-klick.png`): „Als Profi oder Experte triffst du jetzt auch Giraffe, Panda und Biber.“ Koala und Honigbiene fehlen, obwohl sie auch neu sind. Sonst gut lesbar, kurzer Satz mit Giraffen-Zunge. Vorschlag: „Giraffe, Panda, Koala, Biber und Biene“.
- **Verrät:** Das Pandafoto zeigt den Panda mit Bambus im Mund (`09-panda-frage.png`), das Koalafoto zeigt ihn im Baum mit Blättern (`14-koala-frage.png`). Auf Profi/Experte verrät das Bild die Antwort. Die Karte „Wer frisst was?“ ist hier nicht strenger als sonst, aber „Bild zeigt das Futter“ gilt nur für die Pflanzenfresser-Fotos, nicht für Raubtiere. Vorschlag: ein Foto ohne Futter nehmen.
- **Ratemuster (Pflanzenfresser):**
  - Panda: „Vor allem Robben“ steht als Falle in 3 von 5 Profi-Fragen und ist für einen Panda offensichtlich falsch (Ausschluss ohne Wissen über „Robben“). Die Fallen „Eukalyptus“, „Akazien“, „Nektar“ sind dagegen die guten Antworten der anderen Tiere.
  - Honigbiene (Profi, 1-mal): „Nektar und Pollen“ ist die einzige Antwort, die kein „…blätter“ ist. Ein Kind, das nur „anders als die anderen“ sucht, trifft.
  - Biber: Die Antwort „Rinde von Birke und Ahorn“ ist als Falle in 7 Koala/Giraffe-Fragen zu sehen. Wer das merkt, rät „Rinde = Biber“ (Vermutung).
- **Allgemein, keine starken Muster:** In 96 Profi-Aufgaben war die richtige Antwort 25-mal die längste und 12-mal die kürzeste, die Position war gleichmäßig (19 / 25 / 30 / 22). Experte: 18-mal längste, 19-mal kürzeste. Keine Frage verrät eine andere ausdrücklich, aber „Eukalyptusblätter“ und „Akazienblätter“ tauchen in Fragen anderer Tiere als Falle auf, ein Kind, das gerade Koala gelöst hat, lernt daraus.
- **Zu leicht für 10 Jahre:** Panda (Bambus), Honigbiene (Nektar), Koala (Eukalyptus) kennt ein 10-jähriges Kind meist ohne Tipp. Der Tipp „Was wächst dort, wo das Tier lebt?“ ist bei diesen eher überflüssig, bei Biber und Giraffe hilfreicher.
- **Tipp verrät die Antwort nicht.** Er nennt weder Pflanze noch Tier. Er schiebt aber beim Aufklappen die Antworten unter die Leiste (`10-panda-tipp.png`); man muss rollen (`11-panda-antworten.png`). Danach scrollt die Seite von selbst zur Rückmeldung.
- **Doppelt:** In der Spielliste stehen zwei „Fortsetzen“ übereinander (Karte „Weiter entdecken“ und Knopf „Fortsetzen: Wer frisst was?“, `05-nach-reload.png`). Nach einer abgeschlossenen Runde bietet die Startseite weiter „Fortsetzen“ (`07-ende-reload.png`), und es öffnet nur die Endseite.
- **Stempel nicht sichtbar:** Die Endseite sagt „Dein Spielstempel bleibt in deinem Entdeckerpass“, zeigt aber nur einen Haken. Im Pass (`20-abzeichen.png`) steht „Erd-Abzeichen 0 von 12, Welt-Abzeichen 0 von 7“. Der Stempel ist nirgends als Bild zu sehen. Er zählt nur in „1 von 31 Angeboten“ und „Runde abgeschlossen“.
- **Wortlaut der Rückmeldung bei Pflanzenfressern:** „Wie kommt dieses Tier an sein Futter?“ (`12-panda-falsch.png`) passt nur halb, wenn das Tier Bambus kaut, und trägt beim Panda nichts zur Antwort bei. Nur ein Wort, kein Fehler.

*Was gut stimmt (Karte und Spiel):*
- Giraffe: Karte „Sie fressen Blätter und junge Zweige, oft von Akazien.“ Spiel „Akazienblätter“, Auflösung „In Afrika haben Akazien spitze Dornen. Die Giraffe zupft die Blätter mit ihrer langen Zunge ab“. Passt.
- Biber: Karte „Rinde und Zweige von Weide, Pappel, Birke und Ahorn, dazu Wasserpflanzen.“ Spiel „Rinde von Birke und Ahorn“, Auflösung nennt Zweige und Wasserpflanzen. Passt, nennt aber nur einen Teil der Bäume.
- Auflösungen nach „Richtig!“ passen bei allen 12 Aufgaben, die ich gespielt habe.

**5. Was Spaß machte**
- Die Rückmeldung bei falscher Antwort nennt das Tier, zu dem die Antwort passt („passt zu einem anderen Tier: Koala“). Das ist lehrreich und nicht entmutigend.
- Gute Fotos mit Namen und Lizenz, große Tippflächen (Antworten 362 × 56 px, Tipp 324 × 44 px, Knöpfe 48 px hoch), die Seite rollt von selbst zur Rückmeldung.
- Runde bleibt über Neuladen und Zurück erhalten, „Fortsetzen“ führt sicher zurück.

**6. Browser-Meldungen**
Keine. Keine Konsolenfehler, keine Seitenfehler, keine gescheiterten Anfragen in allen Läufen.

**7. Nicht geprüft**
Ton und „Vorlesen“, andere Browser als WebKit (Playwright-WebKit unter Linux, nicht ein echtes iPhone), Tablet und Rechner, Offline, ob die Profi-Runde als Experte-Stempel zählt, ob „Experte“ später eigene Aufgaben bekommt, eine zweite komplette Experte-Runde (nur 3 Aufgaben angefangen: Chamäleon, Panda, Koala).

**Ideen**
1. Eigene Adresse für das laufende Spiel (`#games/<id>`), damit Zurück-Geste und Neuladen im Spiel bleiben: Anlass: Befund oben, betrifft alle Spiele.
2. Spielstempel als sichtbares Bild am Spielende und im Pass: Anlass: Endseite verspricht den Stempel, zeigt nur einen Haken (Stilprobe C sagt, der Stempel kommt am Spielende).

**Für meine Anleitung**
1. Der „Tipp“ im Spiel ist ein aufklappbares Feld (`summary`), kein Knopf: `getByRole('button')` findet ihn nicht, mit `getByText('Brauchst du einen Tipp?')` geht es. Auf der Startseite ist „Was ist neu?“ ein Link, im Spiel ein Knopf.
2. Die Grenze von 30 Handlungen passt schlecht zu Zufallsspielen, wenn Zurück/Neuladen je einmal mitten im Spiel und am Ende dazukommen: sagen, dass das Lese-Skript und die Prüfwege nicht zählen, oder die Grenze für „Alle Wege“-Aufträge auf rund 50 setzen. Außerdem: Fortschritt im `bild`-Skript nummeriert je Skriptlauf neu (`01-…` gibt es mehrfach), darum Bildnamen mit Laufnamen versehen.
