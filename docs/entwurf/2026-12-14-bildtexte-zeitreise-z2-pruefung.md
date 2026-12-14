# Bildtexte Zeitreise Z2: Prüfung (14.12.2026)

Geprüft wird der [Entwurf des `karten-autor`](2026-12-14-bildtexte-zeitreise-z2-entwurf.md) für acht Geschichtskarten (Bilder aus dem [Bildbericht Z2](2026-12-14-zeitreise-z2-bilder.md)). Die Berichte stehen wörtlich darunter, in der Reihenfolge ihres Eintreffens; am Ende folgt „Entscheidung“.

Ideen und Vorschläge „Für meine Anleitung“ werden über die ganze Datei durchgezählt, in der Reihenfolge der Abschnitte (siehe „Was daraus wurde“ am Ende).

## Stufen

Helfer: `stufen-pruefer`, 14.12.2026. Ich habe keine Dateien im Repository geändert.

**Gelesen:**
- `docs/fehler-nicht-wiederholen.md`, ganz (Zeile 1 bis 127)
- meine Anleitung, S1 bis S7 in `docs/entwurf/2026-11-23-phase-1-ergaenzung-stufen.md` und Abschnitt B in `…-spannung.md`
- in `docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-pruefung.md` die Abschnitte „Stufen“ und „Stufen (Runde 2)“
- den Entwurf `docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-entwurf.md`
- die acht Karten ganz aus `app/world-catalog.json`, mit `kartenFragen` ausgegeben, dazu ihre `:mini`-Einträge aus `app/challenge-hints.json`
- die Reihenfolge im Kartenkopf (`app/kern/karte/wissenskarte.tsx`, Zeilen 206 bis 228): Bild mit Bildunterschrift und Nachweis, Titel, Einleitung, dann „Rate mal!“. „Ganz einfach“ (`learning.starter`), „Kurz erklärt“ und `surprise` stehen darunter. „Ordne richtig“ erscheint nur ab seiner eigenen Stufe (Zeile 289).
- die acht Bildvorschauen

Die Prüfungsdatei Z2 habe ich nicht gelesen.

**Gemessen** (Skripte unter `/tmp/claude-0/s/245646116875/scratchpad/z2pruef-stufen/`):
- `funk.mjs` ist eine wörtliche Kopie von `bildtextFunde`, `koederFunde`, `woerter` und `gleicherStamm` aus `tests/bildtext-hinweise.test.mjs`.
- `pruef.mjs` prüft die acht Karten mit Bildunterschrift und Urheber aus `z2text/check/entwurf.json`.
- `kandidaten.mjs` prüft meine Vorschläge für Hinweise.
- Den echten Test habe ich einzeln laufen lassen: 4 von 4 grün. Die Entwurfsbilder stehen noch nicht in `world-photos.json`, dieser Lauf belegt für Z2 also nichts.

### 1. Gesamteindruck

Alle acht Karten spielen auf allen drei Stufen nur die Entdecker-Hauptfrage. Gemessen: `moreQuestions`, `claims`, `challenges` und `ordnen` sind überall 0. Kein Bildtext verrät eine Antwort: `bildtextFunde` findet bei allen 8 Karten nichts. Bei Webb und Kompass macht das Bild die Frage nur ein wenig leichter, und das ist auf Entdecker in Ordnung. Bei der ISS steht die Antwort ohnehin schon im Kartentitel (alter Stand). Die echten Probleme liegen im alten Stand: zwei veraltete Hinweise (Webb, Mauer), ein Hinweis, der für Entdecker zu abstrakt ist (Web), und bei 5 von 8 Karten ist die richtige Antwort die einzige längste.

### 2. Einstufung (gelesen gegen Bildunterschrift, Urheberzeile, Label, Titel und Einleitung)

| Karte, Frage | Stufe | Wirkung des Bildtexts |
|---|---|---|
| `history-ww2` | Entdecker, bleibt | Kein Bezug zur Frage nach dem Frieden. Für den Test teilt „Menschen“ den Stamm mit der richtigen Antwort „…Menschenrechte“; das ist harmlos, weil es keine Falle ist. |
| `history-un` | Entdecker, bleibt | Viele Flaggen nebeneinander stützen „Zusammenarbeit“ leicht. Das ist ein kleiner Denkschritt und kein Ablesen. |
| `history-berlin_wall_fall` | Entdecker, bleibt | Keine Jahreszahl in Bildunterschrift und Urheber („SSGT F. Lee Corkran“). Auf dem Foto ist keine Zahl lesbar. Die Frage bleibt eine Erinnerungsfrage, siehe Befund 2. |
| `history-iss` | Entdecker, bleibt | Die Bildunterschrift schließt „Eine Tierart“ aus („Bewohner“) und „Ein Land auf der Erde“ („schweben“). Die Antwort steht aber schon fast wörtlich im Titel, siehe Befund 4. |
| `history-webb` | Entdecker, bleibt | „Stern“ in der Bildunterschrift teilt den Stamm mit der richtigen Antwort „Sterne und Galaxien erforschen“ (mit `woerter`/`gleicherStamm` gemessen). Leichter wird die Frage dadurch kaum, denn beide Fallen sind Quatsch und der Titel „Neue Bilder vom Universum“ zeigt schon dorthin. |
| `history-web` | Entdecker, bleibt | Kein Antworttext und kein Antwortstamm im Bildtext. In Kinderlogik teilen „Webseite“ und die Falle „Papierseiten“ das Wort „Seite“. Der Satz widerspricht der Falle aber eher (die Seite liegt auf einem Computer). Kein Befund. |
| `history-zero` | Entdecker, bleibt | Ziffern sieht man nur im Bild. Dort stehen 8 und 0 als heutige Ziffern unter den alten Zeichen, das löst „8 + 0“ nicht. Die Bildunterschrift hat keine Ziffer. |
| `history-compass` | Entdecker, bleibt | „Süden“ ist eine Richtung und zeigt leicht auf „Eine Richtung finden“. Das tun die Einleitung („zur Orientierung“) und der Titel schon. Auf Entdecker in Ordnung. |

**Zu Offen 3:** Ich stimme dem Entwurf zu. Keine Bildunterschrift muss wegen der Stufen geändert werden. Bei der Mauer ist die Unterschrift sogar ein Gewinn: Sie unterscheidet zwei Öffnungstage ohne Jahreszahl und ist gutes Futter für spätere Aufgaben (Abschnitt 4).

### 3. Befunde

**1. Webb-Hinweis (Offen 4), `app/challenge-hints.json` `history-webb:mini`: veraltet. Der Vorschlag ist fair, mit einer kleinen Änderung.**
- Heute lautet der Hinweis: „… Vergleiche seine Aufgabe mit der eines Fahrzeugs oder einer Telefonanlage.“ Die Antworten heißen aber „Eine Brücke bauen“ und „Alle Tiergeräusche hören“. Der zweite Satz führt also ins Leere.
- Prüfung des Vorschlags „Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“:
  - `koederFunde`: keine Treffer.
  - Er hat 95 Zeichen, liegt also im erlaubten Bereich.
  - Er nennt die richtige Antwort nicht.
- Für Entdecker passt er: ein Denkschritt (Himmel → Sterne).
- Kleiner Stolperstein in Kinderlogik: „am Himmel anschauen“ kann für ein 6-jähriges Kind auch „Vögel“ heißen (Fernglas), und das führt in die Nähe von „Tiergeräusche“.
- Empfohlene Fassung: **„Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr nachts am Himmel anschauen?“**
  - 102 Zeichen, `koederFunde` leer, nennt die richtige Antwort nicht.
- Die `kinder-redaktion` sollte gegenlesen: Satz 1 doppelt fast „ist ein großes Fernrohr im Weltall“ aus `learning.starter`. Für einen Hinweis ist das aber in Ordnung.
- Weitere Hinweise auf der Webb-Karte: keine. Es gibt nur `:mini`, kein `questionFeedback` und keine Zusatzfragen.

**2. Gleiches Problem auf der Mauer-Karte, `history-berlin_wall_fall:mini` (alter Stand).**
- Der Hinweis „Unterscheide die Öffnung der Grenzübergänge von der späteren staatlichen Wiedervereinigung …“ warnt vor einer Falle, die es nicht gibt. Die Antworten sind 1989, 1961 und 1903; 1990 kommt nicht vor.
- Für ein 6-jähriges Kind hilft er nicht („staatlichen Wiedervereinigung“).
- Vorschlag: **„Erst wurde die Mauer gebaut. 28 Jahre später gingen die Übergänge auf. Welche Zahl liegt am nächsten an heute?“**
  - 110 Zeichen.
  - Gegen Köder ist er sicher, denn die falschen Antworten sind Zahlen und `woerter` übergeht Ziffern.
  - Er nennt die Antwort nicht.
  - Er hilft Entdeckern („die späteste Zahl“) und lädt Größere zum Rechnen ein (1961 + 28).
  - „28 Jahre“ (13.08.1961 bis 09.11.1989) bitte vom `fakten-pruefer` bestätigen lassen.
  - Der Hinweis passt zur neuen Bildunterschrift; beide nennen kein Jahr.

**3. Web-Hinweis, `history-web:mini` (alter Stand).**
- Text: „Vergleiche ein Verkehrsnetz mit einem Dienst, der dieses Netz benutzt. Müssen Netz und Dienst dasselbe sein?“
- Das ist der einzige Köder-Treffer der acht Karten: `history-web: dasselbe ~ dasselbe`. Er steht schon in `tests/fixtures/hinweis-koeder-bestand.json`, Zeile 31.
- Inhaltlich widerspricht der Hinweis der Falle „Beides ist genau dasselbe“. Er ist aber für Entdecker zu abstrakt („Verkehrsnetz“, „Dienst“).
- Vorschlag: **„Erst gab es die Straßen, dann fuhren Busse darauf. Beim Internet und beim Web war es auch so. Was war zuerst da?“**
  - 112 Zeichen, `koederFunde` leer.
  - Bitte nicht „genauso“ schreiben: Das trifft die Falle „genau dasselbe“ (gemessen: `genauso ~ genau`).
- Nebenwirkung: Der Eintrag in Zeile 31 der Bestandsliste trifft dann nicht mehr und muss gestrichen werden. Die Liste hat heute 100 Einträge; `BESTAND_HOECHSTENS` sinkt dann auf 99.
- Falls Claude den Hinweis behalten will, gehört das Paar mit Grund in `AUSNAHMEN` („Hinweis widerspricht der falschen Antwort“).

**4. ISS, Titel gegen Hauptfrage (alter Stand, gilt auf allen Stufen).**
- Der Titel „Ein gemeinsames Labor im Weltraum“ ist fast wörtlich die richtige Antwort „Ein gemeinsames Forschungslabor im Weltraum“. Er steht über „Rate mal!“.
- Auf Entdecker ist das als Erkennen vertretbar. Weil die Karte aber auf Profi und Experte nur diese Frage spielt, ist sie dort reines Ablesen.
- Das ist derselbe Fall wie der Flug-Titel in Z1. Die Abhilfe ist eine Profi-Frage (Abschnitt 4), kein neuer Titel.

**5. Ratemuster der acht Hauptfragen (Frage 4 des Auftrags), mit `node -e` gemessen:**
- Die richtige Antwort ist die einzige längste bei 5 von 8 Karten:
  - ww2: 44 gegen 22/20
  - UNO: 40 gegen 26/29
  - ISS: 43 gegen 21/12
  - Webb: 30 gegen 17/24
  - Kompass: 20 gegen 14/14
- Nicht auffällig sind Mauer (4/4/4), Web (33 gegen 25/33) und Null (1 gegen 1/2).
- Die einzige kürzeste ist sie bei keiner Karte.
- Alle Geschichtskarten: einzige längste bei 23 von 34 Hauptfragen, einzige kürzeste bei 2 von 34. 29 von 34 haben keine Zusatz- oder Challenge-Fragen.
- Auf Entdecker sind Quatsch-Fallen erlaubt. Längere Fallen bauen hier nur dann mit, wenn eine Karte ohnehin angefasst wird.

**6. ww2 ohne Hinweis:** Kein Befund. Alle 6 `sensitive`-Karten haben keinen Hinweis (gemessen), das ist also einheitlich und wohl Absicht. Die Frage ist ohne Hinweis machbar.

### 4. Lücken, Ideen 1 und 2 des Entwurfs, kurz eingeschätzt

**Idee 1, „Ordne richtig“ auf der Mauer-Karte:**
- So wie vorgeschlagen (3 Teile) ist sie **höchstens Profi**:
  - Die neue Bildunterschrift steht ganz oben und nennt „Öffnung → Brandenburger Tor kurz vor Weihnachten“.
  - `surprise` nennt „1989 → 1990“.
  - Beide Beziehungen stehen also wörtlich auf der Karte (Wiederfinden), bei nur 6 möglichen Reihenfolgen.
- Für **Experte** braucht es 4 bis 5 Teile mit einem Denkschritt:
  - friedliche Demonstrationen
  - Grenzübergänge öffnen
  - Übergang am Brandenburger Tor
  - Wiedervereinigung
  - eventuell den Mauerbau von der verlinkten Karte `history-berlin_wall_build`
- Glaubwürdige Verwechslungen, die die Aufgabe tragen:
  - „Mauerfall = Wiedervereinigung“
  - „Tor ging am selben Tag auf“
  - „Demonstrationen erst nach der Öffnung“; die Ursache muss das Kind selbst erschließen, denn die Karte sagt es nur in `more`.

**Idee 2, Profi-Frage zur Web-Karte („Warum klebte ‚Nicht ausschalten!‘ darauf?“):**
- Die Frage taugt für **Profi**, nicht für Experte. Beide Sätze der Bildunterschrift stehen direkt darüber, das Kind muss sie nur verbinden.
- Beste Falle: **„Sonst wäre das ganze Internet ausgefallen“**. Sie ist glaubwürdig, eindeutig falsch und trifft genau die Kernverwechslung der Karte (Web gegen Internet).
- „Er wurde sonst zu heiß“ ist schwach, denn Ausschalten kühlt.
- Halb richtige Fallen meiden, zum Beispiel „Sonst wäre Tims Arbeit verloren“.
- Auf gleiche Länge achten.
- Eine **Experten-Fassung** wäre „Fehler finden“: „Lena sagt: Wäre dieser Rechner ausgegangen, wäre das ganze Internet weg gewesen. Was stimmt nicht?“ Das Kind braucht dafür Bildunterschrift und `surprise` zusammen.

**Weitere passende Aufgabenarten aus S5:**
- **ISS, Profi:** „Warum schweben die Orangen?“
  - Falle: „Im Weltraum gibt es keine Schwerkraft“. Das ist das häufigste Missverständnis, glaubwürdig und eindeutig falsch.
  - Die Antwort steht in `surprise` unter der Frage, darum Profi und nicht Experte.
- **Kompass, Experte (übertragen):** Das rote Zeichen steht für Süden. Wohin steuert ein Seefahrer, der nach Norden will? Richtig wäre das Zeichen gegenüber. Den Wortlaut zur Nadel muss der `fakten-pruefer` mit RMG klären.
- **Null, Experte:** übertragen mit `surprise` („25 und 205“): „Welche Zahl sähe ohne Null aus wie 37?“ (307 oder 370).

### 5. Unsicher

- Ob 6-jährige Kinder „am Himmel“ mit Vögeln verbinden und ob sie „am nächsten an heute“ verstehen, kann nur Rückmeldung von echten Kindern klären.
- „28 Jahre“ und die Nadel-Aussage beim Kompass habe ich nicht gegen Quellen geprüft; das ist Sache des `fakten-pruefer`.
- Die Bildgrößen im Kartenkopf habe ich nicht gemessen, das macht der `design-pruefer`.

### Ideen

1. **Test „Hinweis zielt auf eine Falle, die es nicht gibt“:**
   - Was der Test tut: Er meldet `:mini`-Hinweise, die eine Jahreszahl oder ein Kernwort einer früheren Antwortfassung nennen, das in keiner heutigen Antwort und nirgends auf der Karte steht.
   - Möglicher Weg: Abgleich mit `retained-answer-wording` und der Antwortliste aus `scripts/antworten-stand.mjs`.
   - Anlass: Webb („Fahrzeug, Telefonanlage“) und Mauer („Wiedervereinigung“, 1990 ist keine Antwort). Beide sind veraltet, weil die Fallen später getauscht wurden.
   - Nutzen: Entdecker bekommen einen Hinweis, der wirklich hilft.
2. **Paket „Experte ehrlich machen“ zuerst mit den Karten beginnen, deren Antwort im Titel steht:**
   - Gemeint sind ISS und Flug, gemessen als fast wörtliche Übereinstimmung von Titel und richtiger Antwort.
   - Nutzen: Dort spielen Profi- und Experten-Kinder heute reines Ablesen. Eine einzige Profi-Frage je Karte (z. B. die Orangen) behebt das sofort.

### Für meine Anleitung

1. **Hinweise gegen die heutigen Antworten lesen:** Ein Satz, dass jeder Hinweis der Karte gegen die *heutigen* Antworten gelesen wird, nicht nur gegen Köder. Spricht er von einer Falle, die es nicht mehr gibt, ist das ein Befund. `koederFunde` findet das grundsätzlich nicht.
2. **Was über „Rate mal!“ steht:** Neben Bildtext, Nachweis und Titel steht auch die **Einleitung** (`intro`) im Kartenkopf über „Rate mal!“ (`wissenskarte.tsx`, Zeile 214). `learning.starter` („Ganz einfach“) und `surprise` stehen darunter. Die Anleitung nennt heute nur Bildtext, Nachweis und Titel.

## Kinder

Helfer: `kinder-redaktion`, 14.12.2026. Überschriften eine Ebene tiefer gesetzt, sonst wörtlich.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` bis Zeile 127, meine Anleitung, `/textrunde` Schritt 2, die Z1-Entscheidungen der Runden 1 bis 3 und den Entwurf. Dazu die acht Karten in `app/world-catalog.json`, ihre `:mini`-Hinweise in `app/challenge-hints.json`, `kartenFragen` und `kartenbild.tsx`/`world-media.tsx` (wie die Nachweiszeile aussieht) und `app/kern/neuigkeiten.ts`. Alle acht Bildvorschauen habe ich mir selbst angesehen. Die Prüfdatei der anderen Prüfer habe ich nicht gelesen. Ich habe keine Datei geändert und keine Arbeitsdateien angelegt.

### 1. Gesamteindruck: gut

Die Bildunterschriften sind ruhig und kurz und zeigen auf etwas, das man im Bild findet. Keine verrät eine Antwort. Der Ton beim Zweiten Weltkrieg passt: Gedenkort statt Gewalt. Ich habe sechs kleinere Funde:
- „UNO“ steht vor der Erklärung, und Kinder kennen UNO als Kartenspiel.
- Bei der Mauer ist unklar, welche Öffnung gemeint ist.
- „Bewohner der ISS“ ohne „Raumstation“ lockt leicht zu „Ein Land auf der Erde“.
- „Hinten“ und „über Tausende Jahre“ lassen sich zweifach lesen.
- „Der Zettel“ steht im Bildtext, ohne vorher eingeführt zu sein.
- „Was ist neu?“ spannt „vom … bis zur ISS“, obwohl die Webb-Karte jünger ist.

### 2. Befunde je Karte

#### 1. history-ww2 (Westerplatte)
- **„Hinten auf dem Hügel“:** Das kann man zweifach lesen: hinten im Bild oder auf der Rückseite des Hügels. Außerdem sind die dunklen Säulen vorn viel größer. Ein Kind hält eher sie für das „hohe Denkmal“. Mit „Oben“ und „aus Stein“ ist es eindeutig, denn das graue Denkmal steht wirklich oben im Bild und oben auf dem Hügel.
- **„auf der Westerplatte“:** Kinder hören „Platte“ und denken an einen Gegenstand. Wenn man es ausdrücklich als Ortsnamen einführt, ist es klar. „Küste Polens“ (Genitiv) ist schwerer als „Küste von Polen“.
- **„Kriegsbeginn“:** Das passt. Kinder zerlegen es wie „Schulbeginn“, und das Intro sagt gleich danach, welcher Krieg und wann.
- **Ton:** passt. Es kommen keine Gewalt und keine Zahlen von Opfern vor.
- **Köder:** keiner. „Erinnern“ stützt eher die richtige Antwort „Gespräche, Zusammenarbeit …“.
- **Vorschlag caption:** „Oben auf dem Hügel siehst du ein hohes Denkmal aus Stein. Der Ort heißt Westerplatte und liegt an der Küste von Polen. Dort erinnern Menschen jedes Jahr am 1. September an den Kriegsbeginn.“
  - Die Sätze haben 11, 11 und 11 Wörter.
  - Zwischen „Steindenkmal“ (Alt-Text) und „Denkmal aus Stein“ gibt es keine gemeinsame Folge von 3 Wörtern.
- **alt_de:** passt.

#### 2. history-un (Flaggen in New York)
- **„UNO“, als Wort, das Kinder anders kennen:** Viele 5- bis 10-Jährige kennen UNO als Kartenspiel. Die Bildunterschrift steht vor dem Intro, und erst das Intro erklärt „Vereinte Nationen, kurz UNO“. „Das Haus der UNO“ klingt dann nach der Spielefirma.
  - Vorschlag: Die Bildunterschrift sagt „Vereinte Nationen“ wie der Titel, und „UNO“ kommt zuerst im Intro mit Erklärung.
- **„Haus“:** Das passt. Kinder verstehen es als Gebäude, ein Fachwort ist nicht nötig.
- **193:** Die Zahl allein ist für Kinder abstrakt. Ein Vergleich hilft (Prüfliste 9).
  - ⚠ „fast alle Länder der Welt“ muss der `fakten-pruefer` bestätigen.
- **Offen 2, New York neben San Francisco:** New York soll bleiben.
  - Ohne Stadt ist San Francisco der einzige Ort, der auf der Karte genannt wird. Das Kind hält das Foto dann still für San Francisco, und das wäre eine falsche Vorstellung.
  - Bei Tell Asmar wetteiferten zwei Orte um dieselbe Aussage („woher kommt die Tafel“). Hier meinen die zwei Orte Verschiedenes: Gründung 1945 und das Haus heute.
  - Das Wort „heute“ trennt die beiden. Es muss deshalb in der Bildunterschrift stehen, und das tut es.
  - Was wirklich stört, ist die Zeile „Wo?“: „Gründungskonferenz in San Francisco, USA; internationale Organisation“ ist schwer und erklärt New York nicht. Siehe Ideen 2.
- **Köder:** keiner.
- **Vorschlag caption:** „Diese Flaggen wehen in New York vor dem Haus der Vereinten Nationen. Heute gehören 193 Länder dazu, fast alle der Welt.“
  - Die Sätze haben 12 und 9 Wörter.
  - Mit dem Intro gibt es nur die gemeinsame Folge „Vereinten Nationen“, das sind 2 Wörter.
- **alt_de:** passt.

#### 3. history-berlin_wall_fall (Brandenburger Tor, Dezember)
- **„drei Wochen nach der Öffnung“ und dann „erst kurz vor Weihnachten einen Durchgang“:** Für ein Kind widerspricht sich das: War es nun offen oder nicht? Es fehlt, *was* sich geöffnet hatte.
- **Zeitformen:** Satz 1 steht in der Gegenwart (Foto vom 1. Dezember), Satz 2 im Rückblick („gab es erst“). Beim Vorlesen holpert das.
- **„Durchgang“:** Das Wort ist gut, `learning.starter` nutzt es auch („Durchgänge in der Berliner Mauer“).
- **Köder:** keiner. Es steht keine Jahreszahl da, und „Weihnachten“ und „Dezember“ zeigen auf keine Falle.
- **Vorschlag caption:** „Das Brandenburger Tor im Dezember. Andere Durchgänge in der Mauer sind schon drei Wochen offen. Hier geht erst kurz vor Weihnachten einer auf.“
  - Die Sätze haben 5, 9 und 8 Wörter.
  - Mit `learning.starter` gibt es höchstens 3 gemeinsame Wörter („Durchgänge in der“).
  - ⚠ Der `fakten-pruefer` muss „andere Durchgänge … schon drei Wochen offen“ prüfen (Übergänge seit der Nacht zum 10. November).
- **alt_de:** passt.

#### 4. history-iss (Orangen)
- **„Bewohner der ISS“:** Das Kind liest die Bildunterschrift vor dem Intro, „ISS“ ist dort noch nicht erklärt. „Bewohner“ und „Einzug“ ohne „Raumstation“ klingen nach einem Ort, an dem Leute wohnen. Das zieht leicht zur Falle „Ein Land auf der Erde“, die gleiche Bedeutung, nicht der gleiche Wortstamm (Regel aus Z1).
  - „Raumstation“ nimmt diesen Zug weg und verrät nichts Neues: Titel und Intro sagen „Labor im Weltraum“ und „Raumstation“ ohnehin.
- **„Bewohner“** selbst passt, Kinder kennen „Einwohner“ und „Hausbewohner“.
- **Namen:** Keine Namen in der Bildunterschrift, das passt (Lehre Z1).
- **Vorschlag caption:** „Die ersten Bewohner der Raumstation ISS, etwa einen Monat nach ihrem Einzug. Vor ihnen schweben drei Orangen.“ (12 und 5 Wörter)
- **alt_de, freiwillig:**
  - „Overalls“ ist ein englisches Wort. „Zwei tragen blaue Anzüge, einer ein dunkles T-Shirt.“ ist leichter.
  - Satz 3 sagt „Vor ihren Händen“, im Bild hängen die Orangen aber eher über den Händen: „Über ihren Händen hängen Orangen frei in der Luft.“

#### 5. history-webb (Südlicher Ringnebel, Label „Teleskopbild“)
- **„Nebel“ und „Südlicher“, Wörter, die Kinder anders kennen:**
  - „Nebel“ ist für Kinder Wetter. Der Satz erklärt es selbst, das passt.
  - „Südlicher“ bleibt unerklärt (südlich wovon?). Der Name ist für Große zum Nachschlagen wertvoll, darum lasse ich ihn stehen.
- **„Gas und Staub“:** passt, Kinder kennen beides aus dem Alltag.
- **„über Tausende Jahre“:** Das kann man zweifach lesen: „mehr als Tausende Jahre“ oder „während“. Kinder stolpern hier.
- **Gegenwart wäre richtiger und leichter:** NASA schreibt „has been sending out rings … for thousands of years“.
- **Vorschlag caption:** „Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel. Ein alter Stern bläst sie seit Tausenden von Jahren ins All.“ (10 und 11 Wörter)
- **Label „Teleskopbild“:** passt.
  - Es ist ehrlich und kurz. Auf der Karte heißt die Nachweiszeile „Teleskopbild: NASA, ESA, CSA, STScI …“, das liest sich als Urheber und nicht als „Unbekannt“ (Lehre Z1).
  - „Teleskop“ erklärt die Karte im `learning.starter` („großes Fernrohr“).
- **Köder:** keiner. „Stern“ macht die richtige Antwort etwas leichter, das ist Sache des `stufen-pruefer`.
- **alt_de:** passt.

#### 6. history-web (NeXT-Rechner)
- **„Der Zettel sagt …“:** Der bestimmte Artikel setzt einen Zettel voraus, den die Bildunterschrift nicht eingeführt hat; der Alt-Text ist auf der Karte unsichtbar.
  - Im Bild steht groß „PROPRIETE CERN“, und Kinder halten das leicht für den englischen Text.
  - „weiße“ zeigt auf den richtigen Fleck, „warnt“ sagt, wozu der Zettel da ist.
- **„gespeichert“:** passt, Kinder kennen „Spielstand speichern“.
- **„Webseite“:** passt besser als „Website“.
- **Köder:** keiner.
- **Vorschlag caption:** „Auf diesem Computer war die erste Webseite der Welt gespeichert. Der weiße Zettel warnt auf Englisch: Nicht ausschalten!“
  - Den Grund für die Warnung („sonst hätte niemand die Seite öffnen können“) bewusst *nicht* dazuschreiben. Sonst verrät die Bildunterschrift die Profi-Frage aus Idee 2 des Entwurfs.
- **alt_de:** passt.

#### 7. history-zero (Bakhshali-Zahlzeichen, Label „Historischer Druck“)
- **„Rechenbuch“, als Wort, das Kinder anders kennen:** Kinder denken an ihr Mathebuch mit Seiten. „auf Birkenrinde“ korrigiert das gleich und macht neugierig. Das passt.
- **Zwei Lesarten, freiwillig zu glätten:** Die Nachweiszeile lautet „Historischer Druck: Augustus Hoernle (1841-1918)“. Mit „So schrieb man …“ davor kann ein Kind Hoernle für den Schreiber des uralten Buchs halten. Außerdem zeigt der Druck auch unsere heutigen Ziffern, und „So schrieb man Zahlen“ deckt die mit ab.
  - Hält der `design-pruefer` den Punkt (etwa 4 px) für zu klein, löst der Ersatzsatz des Entwurfs („Ein Forscher hat die Zeichen vor langer Zeit abgedruckt.“) beides auf einmal. Dann ist er die bessere Wahl.
  - Sonst passt die Fassung.
- **Köder:** keiner. Kein „8“ und kein „0“ als Wort, „Null“ steht ohnehin im Titel.

#### 8. history-compass (chinesischer Kompass)
- **„steht für Süden“:** „steht für“ ist abstrakt, „bedeutet“ ist leichter.
- **„Kasten“ im Alt-Text:** Bei einer runden Holzschachtel stimmt „Dose“ eher mit dem Bild überein.
- **„Schiffskompass“:** passt, das Wort ist zusammengesetzt aus Bekanntem und greift den Titel „hilft auf See“ auf.
- **Köder:** keiner. „Süden“ ist eine Richtung und macht die richtige Antwort etwas leichter (Sache des `stufen-pruefer`).
- **Vorschlag caption:** „Ein Schiffskompass aus China, über 250 Jahre alt. Das rote Zeichen am Rand bedeutet Süden.“
- **Vorschlag alt_de, Satz 1:** „Eine runde Dose aus Holz hat einen dunklen Ring mit hellen Schriftzeichen.“

#### „Was ist neu?“ und Offen 5 (ein gemeinsamer Eintrag oder zwei)
- **Zählung:** Mit einem zweiten Eintrag stehen oben drei Bild-Einträge untereinander: der neue, `zeitreise-bilder` und `vier-neue-fotos`. Die Titel „Mehr Bilder für die Zeitreise“ und „Bilder für die Zeitreise“ stehen direkt übereinander, das ist Doppeltes. Außerdem rutscht `nichts-springt` nach „Früher“ (nachgezählt: neu plus `zeitreise-bilder`, `vier-neue-fotos`, `leiste-frei`, `memory-namen`, `kompass-marke`).
- **Empfehlung: ein gemeinsamer Eintrag.** `zeitreise-bilder` bleibt mit Titel „Bilder für die Zeitreise“ und Datum 2026-12-14 und bekommt einen neuen Text. So rutscht nichts nach „Früher“, und kein Titel steht doppelt da.
- **„bis zur ISS“ im Vorschlag des Entwurfs:** Das ist als Zeitspanne falsch. Die Webb-Karte (2022) ist jünger als die ISS-Karte (2000), und Kinder lesen „vom … bis …“ als Zeitleiste.
- **Vorschlag Text:** „Schon 16 Karten der Zeitreise haben Bilder, vom Steinwerkzeug bis zum Weltraumteleskop. Auf der Raumstation ISS schweben sogar Orangen in der Luft.“
  - Von Hand gezählt: 148 Zeichen und 2 Sätze mit 12 und 10 Wörtern; nachzählen mit dem Skript.
  - Die Orangen sind laut Entwurf am Handy gut zu sehen.
  - Der Satz verrät keine Antwort. Die ISS-Frage ist durch den Titel „Labor im Weltraum“ ohnehin leicht.
- **Falls doch zwei Einträge:** Der neue Titel sollte sich klar abheben, zum Beispiel „Zeitreise bis ins Weltall“ (25 Zeichen). Im Text dann „in der Luft“ statt „durch die Luft“, denn die Orangen schweben auf der Stelle.

#### Nebenbefunde aus der Nähe (Kein Bestandsschutz)
- **`history-berlin_wall_fall:mini`:** Der Hinweis ist veraltet. Er warnt vor der Wiedervereinigung, aber 1990 steht gar nicht unter den Antworten (1989, 1961, 1903). Außerdem ist er sprachlich für Erwachsene geschrieben („staatlichen Wiedervereinigung“, „Welches Ereignis wird in der Frage gesucht?“).
  - Vorschlag: „Lies „Kurz erklärt“ noch einmal. Dort steht der Tag, an dem die Durchgänge aufgingen.“
  - Er hat 83 Zeichen, nennt keine Antwort und teilt keinen Wortstamm mit 1961 oder 1903.
- **`history-webb:mini`:** Den Vorschlag des Entwurfs („Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“) halte ich für kindgerecht. Er lockt zu keiner Falle.
- **Gleiches Muster bei weiteren `:mini`-Hinweisen dieser Karten:** Auch sie sind abstrakt geschrieben:
  - Web: „Vergleiche ein Verkehrsnetz mit einem Dienst …“
  - Kompass: „Welche Art von Orientierung könnte ein Kompass liefern?“
  - UNO: „Welchen Zweck hätte ein Ort …“

  Siehe Ideen 1.

### 3. Vorschlag für `more` („Mehr erfahren“)

Nichts muss nach unten wandern. Die Bildtexte sind kurz. Den Grund für den „Nicht ausschalten“-Zettel (Web) und dass chinesische Kompasse nach Süden gelesen wurden (Kompass), sollte man eher in eine künftige Profi-Frage oder in `more` legen, nicht in die Bildunterschrift.

### 4. Unsicher

- **Webb:** Kinder halten den hellen Stern in der Mitte für den „alten Stern“, der die Wolke bläst. Laut Entwurf ist das der Begleitstern. In der Bildunterschrift halte ich das für hinnehmbar, der `fakten-pruefer` soll entscheiden.
- **Kompass:** Kinder kennen vom Wanderkompass „rot zeigt nach Norden“. „Das rote Zeichen bedeutet Süden“ kann kurz irritieren. Ich finde das eher anregend als verwirrend, kann es aber nicht messen. Rechts unten im Foto steht außerdem ein Museumsschild „4“, das Kinder für einen Teil des Kompasses halten könnten.
- **Größen:** Ob der Punkt bei der Null (etwa 4 px), das rote Zeichen (etwa 6 px) und das Westerplatte-Denkmal im Ausschnitt am Handy wirklich zu finden sind, entscheidet der `design-pruefer`. Ich habe nur die Vorschauen gesehen, nicht den Kartenkopf.
- **Fakten:** „fast alle der Welt“ (UNO) und „andere Durchgänge … schon drei Wochen offen“ (Mauer) muss der `fakten-pruefer` bestätigen.

### Ideen

1. **Die `:mini`-Hinweise der Geschichtskarten gegen die heutigen Antworten und in Kindersprache prüfen.**
   - **Anlass:** Zwei von acht Karten dieser Runde haben einen Hinweis zu Antworten, die es nicht mehr gibt. Webb nennt „Fahrzeug oder Telefonanlage“, die Mauer nennt die Wiedervereinigung. Drei weitere (Web, Kompass, UNO) sind abstrakt geschrieben.
   - **Nutzen:** Ein Kind, das um Hilfe tippt, bekommt heute bei diesen Karten einen Hinweis, der nicht zur Frage passt oder den es nicht versteht.
   - **Vorschlag:** Ein Paket in der `/textrunde`, nur Geschichtskarten mit genau einer Frage. Dazu als Test die Probe „Hinweis nennt kein Wort, das in keiner Antwort, keinem Absatz und keinem Fakt der Karte vorkommt und länger als 8 Buchstaben ist“. Diese Probe ist ungeprüft; vor dem Bau sollte sie an den alten Fällen rot belegt werden.
2. **Zeile „Wo?“ der UNO-Karte vereinfachen und New York erklären:** „Gegründet in San Francisco, USA. Ihr Haus steht heute in New York.“
   - **Nutzen:** Kurzfassung vorlesen liest „Gründungskonferenz … internationale Organisation“ heute als Fachsprache vor. Mit dem neuen Foto passen dann Bildtext und „Wo?“ zusammen, statt sich scheinbar zu widersprechen.
   - **Beleg:** Die Karte nennt schon die Quelle `un.org/en/visit/about-us`; ob sie den Sitz in New York trägt, prüft der `fakten-pruefer`.

### Für meine Anleitung

1. **Abkürzungen und Namen, die Kinder als Spiel oder Marke kennen** („UNO“ ist ein Kartenspiel), gegen die Lesereihenfolge prüfen: Die Bildunterschrift steht vor dem Intro. Ein Wort, das erst das Intro erklärt, ist in der Bildunterschrift noch unerklärt.
2. **Zeitspannen „vom … bis …“ in „Was ist neu?“** gegen die Jahre *aller* gemeinten Karten lesen, nicht nur gegen das Beispiel. Sonst endet die Spanne vor der jüngsten Karte (ISS 2000 gegen Webb 2022, Z2).

**Dateien:** Entwurf `/home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-entwurf.md`, Bildvorschauen in `/tmp/claude-0/s/245646116875/scratchpad/z2text/img/`.

## Fakten

Helfer: `fakten-pruefer`, 14.12.2026. Überschriften eine Ebene tiefer gesetzt, „Sources:“ als Überschrift, sonst wörtlich.

**Gelesen habe ich:**
- `docs/fehler-nicht-wiederholen.md` ganz, Zeilen 1 bis 127
- meine Anleitung
- den Entwurf `docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-entwurf.md`
- den Bildbericht `docs/entwurf/2026-12-14-zeitreise-z2-bilder.md`
- aus `…-z1-pruefung.md` die Entscheidungen der Runden 1 bis 3
- alle acht Karten in `app/world-catalog.json`, mit `kartenFragen` ausgegeben (Antworten und Hinweise)

Die acht Vorschaubilder habe ich selbst angesehen, den Kompassring vergrößert. Die Prüfungsdatei der anderen Prüfer habe ich nicht gelesen. Im Repository habe ich nichts geändert. Meine Arbeitsdateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/z2pruef-fakten/`.

**Kurz:**
- **Ein echter Fund: das Mauer-Foto.** Es stammt nach dem Original-Bildtext des US-Verteidigungsministeriums (DoD) wohl aus der Zeit *nach* dem 22.12.1989. „Drei Wochen nach der Öffnung“ ist damit nicht belegt.
- **Webb:** „ein alter Stern“ geht. Neben dem hellen Stern im Bild lädt der Satz aber zu einer Fehlvorstellung ein.
- **Alles andere stimmt,** zum Teil mit kleinen Einschränkungen.

---

### 1. history-ww2 (westerplatte-denkmal)

**alt_de:** „Vorne stehen viele dunkle Säulen … Links oben ragt ein graues Steindenkmal …“
- **Urteil:** stimmt (mit dem Bild verglichen).
- **Beleg:** Commons „View across pillars towards Westerplatte monument from lower level“ (https://commons.wikimedia.org/wiki/File:06561_Westerplatte_pillars_monument.jpg).

**caption, Satz 1 und 2:** „Hinten auf dem Hügel siehst du ein hohes Denkmal. Es steht auf der Westerplatte an der Küste Polens.“
- **Urteil:** stimmt.
- **Größe:** Im Kopf ist das Denkmal etwa 25 × 60 px groß (Vorschau 80 × 190 von 960 px, Kopf etwa 300 px breit). „Siehst du“ ist also eingelöst.
- Die Westerplatte gehörte 1939 zur Freien Stadt Danzig, heute zu Polen. Der Satz sagt richtig „steht“, also heute.

**caption, Satz 3:** „Dort erinnern Menschen jedes Jahr am 1. September an den Kriegsbeginn.“
- **Urteil:** stimmt.
- **Beleg:**
  - IPN 2024: „The official commemorations marking the 85th anniversary of the outbreak of World War II began at 4.45 am at Westerplatte“ (https://eng.ipn.gov.pl/en/news/11454,…). Dazu IPN /news/11994 und /news/8753 aus anderen Jahren.
  - Polskie Radio 2026, 87. Jahrestag: „In Gdańsk, the commemoration traditionally began at 4:45 a.m., when the German battleship Schleswig-Holstein opened fire … at Westerplatte“ (https://polskieradio.pl/395/7784/Artykul/3726093,poland-marks-87th-anniversary-of-start-of-world-war-ii).
  - „Traditionally“ und die Meldungen mehrerer Jahrgänge (2019, 2024, 2025, 2026) tragen „jedes Jahr“.

**Wortanklang:** keiner zu den Antworten. „Menschen“ steckt nur in der richtigen Antwort „…Menschenrechte“, nicht in einer Falle.

### 2. history-un (un-flaggen-new-york)

**alt_de:**
- **Urteil:** stimmt. Auf den Masten sitzen goldene Kugeln, rechts ist ein heller Gebäuderand zu sehen.

**caption:** „Diese Flaggen wehen vor dem Haus der UNO in New York. Heute gehören 193 Länder zur UNO.“
- **Urteil:** stimmt.
- **Zugang:** un.org ging mit curl und allgemeiner Browser-Kennung (HTTP 200).
- **Beleg 193:** UN, „About Us“ (https://www.un.org/en/about-us): „Currently made up of 193 Member States“. Ebenso dort: „grown from the original 51 Member States in 1945 to the current 193 Member States“.
- **Beleg für den Ort:** UN at a glance (https://www.un.org/en/node/44724): „The 195 flags that fly outside the UN Headquarters in New York … represent the 193 Member States as well as two Observer States“.
- Die Commons-Kategorien nennen für das Foto nur Mitgliedstaaten (Indien bis Jamaika).

**Offen 2 (New York gegen San Francisco):**
- Fachlich ist beides richtig: In San Francisco war die Gründungskonferenz, in New York ist der Sitz.
- Ohne „New York“ läge der Fehlschluss „Foto aus San Francisco“ nahe.
- **Empfehlung:** New York lassen.

### 3. history-berlin_wall_fall (berlin-mauer-brandenburger-tor-1989): Befund

**caption:** „Das Brandenburger Tor im Dezember, drei Wochen nach der Öffnung. Genau hier gab es erst kurz vor Weihnachten einen Durchgang.“

**„Dezember“**
- **Urteil:** stimmt.

**„drei Wochen nach der Öffnung“ (also Aufnahme am 1.12.)**
- **Urteil:** nicht belegt, wahrscheinlich falsch.
- **Beleg 1, Upload-Kommentar:** Im Rohtext der eigenen Commons-Datei steht der englische Original-Bildtext des DoD (erster Upload 2006 von Wikifreund, wiederholt im Upload-Log von `BrandenburgerTorDezember1989-sw.jpg`): „Das Brandenburger Tor am 1. Dezember 1989. **Crowds throng around the Brandenburg Gate following the structure's official opening on December 22nd** * Quelle: DoD photo, USA“. Der Original-Bildtext legt das Foto also *nach* den 22. Dezember.
- **Beleg 2, Online-Katalog:** DPLA führt das Objekt unter genau diesem Titel (https://dp.la/item/675b03133f21a83ac143a3f2747c8c90). Ein Spiegel des Bestands im US-Nationalarchiv (getarchive) hat einen ähnlichen Titel: „A crowd gathers at the Berlin Wall near the Brandenburg Gate following the structure's official opening on December 22nd“, Fotograf Corkran. Beide Seiten sind per curl und WebFetch gesperrt (DPLA 202 ohne Inhalt, getarchive 403). Ich kenne die Titel nur aus der Websuche.
- **Beleg 3, Schwesterbilder:** Corkrans übrige Bilder dieser Serie stammen vom 21. und 22.12.1989. Etwa „East German guards wait for the official opening of the Brandenburg Gate“, DF-ST-91-03528 vom 22.12.1989 (https://commons.wikimedia.org/wiki/File:Volkspolizei_at_the_official_opening_of_the_Brandenburg_Gate.jpg), und der Kran vom 21.12.
- **Schluss:** „1989-12-01“ ist sehr wahrscheinlich nur ein Platzhalter für „Dezember 1989“; DoD-Datensätze setzen oft den Ersten des Monats.
- **Die Commons-Beschreibung widerspricht dem Original:** „Das Tor ist von der Ostberliner Seite bereits frei zugänglich, die offizielle Öffnung … steht noch bevor“. Das ist eine Deutung des Hochladers, nicht der Text des DoD.

**„Genau hier gab es erst kurz vor Weihnachten einen Durchgang.“**
- **Urteil:** stimmt als Tatsache.
- **Beleg:** Bundesregierung, „Brandenburger Tor endlich wieder offen“ (https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832): „Schon am Abend des Mauerfalls, am 9. November 1989, hatten hier tausende Menschen getanzt, die Mauer jedoch steht an dieser Stelle unbeschadet weiter. Am 22. Dezember 1989 … öffnet Kohl gemeinsam mit Modrow den neuen Grenzübergang Brandenburger Tor.“
- Als Satz ist er richtig, egal wann genau das Foto entstand.

**Vorschlag caption** (kein Tag, keine Wochenzahl, keine Ziffer, keine Antwort):
„Das Brandenburger Tor im Dezember. Genau hier gab es erst kurz vor Weihnachten einen Durchgang durch die Mauer.“

**Folgen:**
- Der Bildbericht nennt „Foto vom 01.12.1989“. Das Datum darf weder in den Nachweis noch in `transformations_de`.
- Der Ersatzsatz aus dem Entwurf („gut drei Wochen“) ist damit ebenfalls hinfällig.

**alt_de:**
- **Urteil:** stimmt (mit dem Bild verglichen).
- „Auch dort warten viele Menschen“ ist eine Deutung. Neutraler und sicher wäre „Auch dort stehen viele Menschen.“

### 4. history-iss (iss-expedition-1-orangen)

**Namen und Reihenfolge von links: Gidsenko, Shepherd, Krikaljow; Orangen; Zvezda**
- **Urteil:** stimmt.
- **Beleg, direkt in der Kartenquelle:** NASA, „Expedition 1 Kicks Off Science Aboard International Space Station“ (https://www.nasa.gov/missions/station/iss-research/expedition-1-kicks-off-science-aboard-international-space-station/), Bildtext: „Expedition 1 crew members eat fresh oranges in the Zvezda Service module. Pictured, from the left, are Russian cosmonaut Yuri Gidzenko, NASA astronaut William Shepherd, and Russian cosmonaut Sergei Krikalev.“
- Damit gibt es einen Beleg bei der NASA selbst, nicht nur den Text auf Commons.
- Am Bild selbst: Links trägt einer ein Namensschild mit kyrillischer Schrift, in der Mitte ist ein Mann im dunklen T-Shirt.
- **Deutsche Schreibweise:** de.wikipedia-Infoboxen „Juri Gidsenko“, „Sergei Krikaljow“ (`action=raw`).

**„Die ersten Bewohner der ISS“**
- **Urteil:** stimmt.
- **Beleg:** dieselbe NASA-Seite: „On November 2, 2000, … Gidzenko and … Krikalev and NASA astronaut Bill Shepherd commenced continuous operation“, „4-month mission“.

**„etwa einen Monat nach ihrem Einzug“ (4.12.2000)**
- **Urteil:** stimmt mit Einschränkung.
- Das Datum steht nur im NASA-Text auf Commons („ISS01-328-015 (4 December 2000)“).
- Die NASA-Seite oben zeigt das Bild ohne Datum. Die Bildsuche der NASA kennt die Nummer nicht. Der Gateway-Eintrag „ISS001-328-15“ (eol.jsc.nasa.gov) existiert, hat aber ein leeres Datumsfeld. Die Archivfassung der alten NASA-Seite war gesperrt (curl 403, WebFetch geht nicht für archive.org).
- 32 Tage sind „etwa ein Monat“.
- Wer ganz sicher gehen will, schreibt: „Die ersten Bewohner der ISS, einige Wochen nach ihrem Einzug.“

**„Vor ihnen schweben drei Orangen.“**
- **Urteil:** stimmt. Es sind genau drei zu sehen; die rechte ist halb geschält.

### 5. history-webb (webb-suedlicher-ringnebel)

**„Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel.“**
- **Urteil:** stimmt.
- **Beleg:** NASA (https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail): „planetary nebulae like this one – clouds of gas and dust expelled by dying stars“.
- Nebenbei: Die Seite nennt jetzt ebenfalls 2500 Lichtjahre. Der Entwurf nennt keine Entfernung, das ist richtig so.

**„über Tausende Jahre“**
- **Urteil:** stimmt.
- **Beleg:** NASA ebenda: „has been sending out rings of gas and dust for thousands of years in all directions“.

**„Ein alter Stern hat sie … ins All geblasen.“**
- **Urteil:** stimmt mit Einschränkung.
- Die Quellen sagen „dying star“ und „late stages of a star's life“ (ESA weic2207, https://esawebb.org/news/weic2207/).
- „Alt“ ist nicht falsch, aber unscharf: Den Begleitstern beschreibt NASA als „in an earlier stage of its stellar evolution“, obwohl er wohl ähnlich alt ist.

**Welcher Stern hell ist (wichtiger als das Wort):**
- ESA, Bildseite https://esawebb.org/images/weic2207b/: „The bright star at the centre of NGC 3132 … plays a supporting role … A second star, barely visible at lower left along one of the bright star's diffraction spikes, is the nebula's source.“
- Das Kind sieht in der Mitte nur den hellen Stern und liest darunter „Ein alter Stern hat sie … geblasen“. Daraus wird leicht der falsche Schluss „der helle Stern war es“.
- Der Alt-Text „Ganz innen strahlt ein heller Stern“ stimmt.
- **Vorschlag caption Satz 2:** „Ein Stern am Ende seines Lebens hat sie über Tausende Jahre ins All geblasen. Es war nicht der helle Stern in der Mitte, sondern sein schwacher Nachbar.“
- Wenn das zu lang ist, reicht Satz 1 allein. „Am Ende seines Lebens“ trägt die Quelle wörtlicher als „alt“.
- Der Nachbar ist im Kopf nicht zu sehen. Darum kein „siehst du“.

**alt_de „Ringsum funkeln viele kleine Lichtpunkte“**
- **Urteil:** stimmt, und zwar gut gewählt.
- NASA: „Most of the multi-colored points of light seen here are galaxies – not stars.“ Der Entwurf des Bildberichts („funkeln viele Sterne“) wäre falsch gewesen.

**Label „Teleskopbild“**
- **Urteil:** fachlich richtig.
- Es passt zum `surprise` der Karte und zu NASAs „Two cameras aboard Webb captured …“ (Infrarot, NIRCam).

**Offen 4, alter Hinweis `history-webb:mini`** („… Vergleiche seine Aufgabe mit der eines Fahrzeugs oder einer Telefonanlage.“, `app/challenge-hints.json`, Zeile 200)
- **Urteil:** unpassend, aber nicht „veraltet“.
- Laut `git log -S` hießen die Fallen seit der Entstehung (Commit 92b71781) immer „Eine Brücke bauen“ und „Alle Tiergeräusche hören“. Der Hinweis passte also nie zur Frage. Ersetzen ist richtig.

**Neuer Hinweis** „Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“
- **Urteil:** stimmt mit Einschränkung.
- „Teleskop = Fernrohr“ ist richtig. „Sehr groß“ gilt aber nicht für jedes Teleskop; es gibt kleine Fernrohre für Kinder.
- **Vorschlag:** „Das Webb-Teleskop ist ein riesiges Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“
- Selbst nachgesehen:
  - Die richtige Antwort steht nicht wörtlich darin.
  - Es ist kein Stamm aus „Brücke“, „bauen“, „Tiergeräusche“ oder „hören“ darin.
  - Die Länge liegt zwischen 20 und 350 Zeichen.
- Mit „riesiges“ statt „großes“ wiederholt der Satz nur drei Wörter aus `learning.starter` („ein großes Fernrohr im Weltall“).
- `koederFunde` habe ich nicht laufen lassen (siehe „Nicht geprüft“).

### 6. history-web (nextcube-erster-webserver)

**„Auf diesem Computer war die erste Webseite der Welt gespeichert.“**
- **Urteil:** stimmt.
- **Beleg 1:** CERN, Kartenquelle (https://home.cern/science/computing/the-birth-of-the-web/short-history-web/): „info.cern.ch was the address of the world's first website and Web server, running on a NeXT computer at CERN“.
- **Beleg 2:** CERN-Bildarchiv CERN-CO-0108006-1 (https://cds.cern.ch/images/CERN-CO-0108006-1): „The first web server: this NeXT machine was used by Tim Berners-Lee in 1990 to develop and run the first WWW server“.
- **Dass es dieser Rechner ist,** tragen drei Dinge:
  - der Zettel auf dem Foto, gleicher Wortlaut wie bei CERN
  - das Museumsschild, zitiert auf Commons: „using this Next computer as the first Web server“
  - die Commons-Beschreibung

**„Der Zettel sagt auf Englisch: Nicht ausschalten!“ und alt_de „weißer Zettel mit roter Schrift“**
- **Urteil:** stimmt.
- **Beleg:** CERN ebenda: „the computer had a hand-written label in red ink: ‚This machine is a server. DO NOT POWER IT DOWN!!‘“.
- „Nicht ausschalten!“ ist eine treue Kurzfassung.
- **Größe:** Der Zettel ist im Kopf (contain) etwa 32 × 20 px groß, als Fleck gut zu sehen.

**Kleiner Wortanklang:** „Webseite“ in der caption und „Papierseiten“ in einer Falle teilen den Stamm „Seite“. Er stützt die Falle aber nicht. Nur zur Kenntnis.

**transformations_de_zusatz:** „Aufgenommen 2005 im Museum Microcosm am CERN. Auf Commons von anderen Nutzern nachbearbeitet: Flecken und Blitzlicht-Spiegelung entfernt, Kontrast, Klarheit und Farbe verstärkt.“
- **Urteil:** Der Wortlaut stimmt, ein Beleg im Entwurf ist falsch zugeordnet.
- **Beleg:** Versionsgeschichte der Datei (per WebFetch gelesen, die API gab 429):

| Datum | Größe | Nutzer | Kommentar |
|---|---|---|---|
| 12.08.2006 | 1000 px | Wackymacs | Flecken, Blitzglanz |
| 22.09.2008 | 2048 px | Coolcaesar | Neu-Upload des **Originals** (Rohtext: „new upload … of the original JPEG file … in response to continued vandalism“) |
| 30.05.2010 | 2048 px | Aavindraa | „remove spottiness, remove large flash, improve contrast“ |
| 10.11.2022 | 2048 px | ein weiterer Nutzer | „Increased clarity by 15%, color by 15%“ |

- Die Bearbeitung von Wackymacs 2006 betraf die alte 1000-px-Fassung. Coolcaesars Neu-Upload von 2008 hat sie ersetzt; in der heutigen Datei steckt sie nicht.
- Der Satz bleibt richtig, denn 2010 und 2022 decken alle genannten Punkte. Als Beleg aber 2010 und 2022 nennen, nicht 2006.
- „Aufgenommen 2005 im Museum Microcosm“: Commons, Datum 2005-08-10, „displayed in 2005 at Microcosm“.

### 7. history-zero (bakhshali-zahlzeichen-hoernle)

**„Birkenrinde“**
- **Urteil:** stimmt.
- **Beleg:** Hoernle 1887, S. 7 (archive.org, Volltext `onbakshalimanusc00hoeruoft_djvu.txt`): „on leaves of birch-bark“. Bodleian (https://www.glam.ox.ac.uk/node/218481): „70 fragile leaves of birch bark“.

**„Rechenbuch“**
- **Urteil:** stimmt.
- **Beleg:** Hoernle: „The subject of the work, however, is arithmetic. It contains a great variety of problems relating to daily life.“ Das trägt „Rechenbuch“ besser als jede Umschreibung.

**„uralt“**
- **Urteil:** stimmt.
- Die Altersbestimmung ist umstritten. Bodleian nennt „3rd or 4th century“, weist aber selbst auf Teile aus „three different periods“ hin. Auch die jüngste Schätzung liegt über 1000 Jahre zurück. „Uralt“ ohne Zahl ist darum sicher.

**„Die Null war darin ein dicker Punkt.“**
- **Urteil:** stimmt.
- **Beleg:** Hoernle S. 7 und 8: „The dot is also used … as one of the ten fundamental figures … or the zero“ und „the dot therefore signified ‚naught‘, or stood in the place of the zero“. Bodleian: „The zero symbol that we use today evolved from a dot … seen throughout the Bakhshali manuscript“.
- Hoernle nennt auch eine zweite Bedeutung: Der Punkt stand ebenso für die gesuchte Zahl. Das weglassen ist eine zulässige Kürzung, sie erzeugt keine Fehlvorstellung.

**Druck von Hoernle 1887**
- **Urteil:** stimmt.
- **Beleg:** archive.org-Metadaten: „On the Bakshali manuscript“, 1887, Wien, A. Hölder. Im Volltext steht „The usual form, in which the numeral figures …“. Commons nennt dieselbe Seite.

**alt_de**
- **Urteil:** stimmt (mit dem Bild verglichen).
- Bei 1, 2 und 3 stehen zwei Formen mit „or“. Darunter stehen die Ziffern 1 bis 0, ganz rechts der Punkt.
- **Größe:** Der Punkt ist im Handy-Streifen etwa 4 px groß, wie im Entwurf. Die caption verspricht richtig kein Hinschauen.

### 8. history-compass (chinesischer-schiffskompass-1760)

**„Ein Schiffskompass aus China, über 250 Jahre alt.“**
- **Urteil:** stimmt.
- **Beleg:** RMG NAV0241 (https://www.rmg.co.uk/collections/objects/rmgc-object-42453): „Type: Mariner's compass“, „Date made: circa 1760“, „A Chinese compass“.
- Von 1760 bis 2026 sind es 266 Jahre. Das Polster genügt auch für „circa“.

**„Das rote Zeichen am Rand steht für Süden.“**
- **Urteil:** stimmt.
- **Beleg:** RMG ebenda: „The character indicating the direction ‚South‘ is red“. Dazu: „Beginning with the character in the South position … Wu“.
- Im Bild ist das rote Zeichen links 午 (Wu), genau das Südzeichen.
- RMG schreibt auch, die Nadel „points south“. Das passt zum Satz.

**alt_de „In der Mitte liegt eine kleine Nadel unter Glas“**
- **Urteil:** stimmt.
- RMG: „a bowl covered with glass containing a dry-pivot needle“ und „The north-south direction is indicated by a piece of metal over the glass“.
- Der lange dünne Strich quer über dem Glas ist dieses Metallstück. Die kleine dunkle Nadel darunter ist die Nadel. Der Alt-Text trifft das richtig.

**alt_de „dunklen Ring mit hellen Schriftzeichen“**
- **Urteil:** stimmt mit dem Foto überein, aber nicht mit dem Museumstext.
- Im vergrößerten Ausschnitt wirken die Zeichen golden auf dunklem Ring. RMG schreibt „all other characters are black“.
- Klären kann ich das nicht; vielleicht Blattgold oder Spiegelung, oder der Museumstext ist ungenau.
- **Vorschlag:** Den Streit umgehen mit „Ein runder Kasten aus Holz hat einen dunklen Ring mit Schriftzeichen.“ So steht nichts gegen die Quelle und nichts gegen das Bild.

**Größe:** Das rote Zeichen ist im Kopf (contain, etwa 224 px breit) etwa 5 bis 6 px groß. Ein roter Fleck bleibt erkennbar, ist aber knapp; das entscheidet der `design-pruefer`. Der Ersatzsatz „knapp 9 Zentimeter breit“ ist belegt: RMG „Overall: 56 mm x 89 mm“.

### „Was ist neu?“

**„Acht weitere Karten der Zeitreise zeigen jetzt Bilder. Auf der Raumstation ISS schweben sogar drei Orangen durch die Luft.“**
- **Urteil:** stimmt mit Einschränkung.
- Die Gegenwart „schweben“ klingt, als wäre es heute so; das Bild ist von 2000.
- **Vorschlag:** „Auf dem Bild von der Raumstation ISS schweben sogar drei Orangen.“
- Satz 1 stimmt nur, wenn wirklich alle acht eingebaut werden. Fallen UNO oder Null aus, die Zahl anpassen.

### Pflichtsätze, Wortanklänge

- **Antworten im Bildtext:** keine Antwort steht ganz in einer caption; selbst gelesen gegen `kartenFragen`, keine Ziffern bei Mauer und Null.
- **„Stimmt das?“:** Keine der acht Karten hat `claims`, also gibt es keinen Anklang.
- **Wortanklänge:** Einziger Stamm-Anklang ist „Webseite“ und „Papierseiten“ (siehe 6), harmlos.
- **Tierkarten:** keine, darum nichts zu `animal-inquiries.json`.
- **Fachwörter,** die Kinder anders kennen könnten (an die `kinder-redaktion`):
  - „Nebel“ (Webb): erklärt der Satz selbst.
  - „Durchgang“ (Mauer): neu im Vorschlag durch „durch die Mauer“ verankert.
  - „Rechenbuch“: Kinder kennen ein gedrucktes Schulbuch; das Label „Historischer Druck“ und „auf Birkenrinde“ fangen das ab.

### Quellenlage

- **Gut:** Für jede Aussage gibt es eine Fach- oder Behördenquelle: un.org, Bundesregierung, NASA (sogar die Kartenquelle der ISS zeigt das Foto), ESA/Webb, CERN samt Bildarchiv, Hoernle 1887 im Volltext, Bodleian, RMG, IPN und Polskie Radio.
- **Schwach:** das Datum des Mauer-Fotos. Die Commons-Beschreibung widerspricht dem Original-Bildtext. Das Datum des ISS-Fotos hängt allein am NASA-Text auf Commons.
- **Kartenquellen:** Die Quelle der UNO-Karte (un.org) trägt auch die neue Zahl. Die CERN-Kartenquelle trägt Bild und Zettel.

### Nicht geprüft

- **Original-Datensatz des Mauer-Fotos** beim US-Nationalarchiv und bei DPLA:
  - DPLA liefert per curl und WebFetch nur leere Seiten.
  - getarchive gibt auf beiden Wegen 403.
  - Den Weg über die Katalogschnittstelle des Nationalarchivs hat die Freigabe abgelehnt; ich habe ihn nicht umgangen.
  - Den DoD-Titel kenne ich aus dem Commons-Upload-Log und aus Suchtreffern, nicht aus dem Datensatz selbst. Ob unser Bild genau das DPLA-Objekt 675b0313… ist, ist darum nicht bestätigt.
- **ISS-Datum** an einer NASA-Seite: Die Archivfassung von spaceflight.nasa.gov war auf beiden Wegen gesperrt.
- **Farbe der Kompasszeichen am Original:** Die große Bildfassung gab 429. Ich habe nur die 960-px-Vorschau vergrößert.
- **`koederFunde` und `bildtext-hinweise`** für den neuen Webb-Hinweis und die Bildtexte: Die Bilder stehen noch nicht in `world-photos.json`. Ich habe nur von Hand gegen die Antworten gelesen.
- **Größen im Kartenkopf:** Ich habe sie nur aus den Vorschauen nachgerechnet, nicht am Gerät gemessen.

### Ideen

1. **„Stimmt das?“ zur Webb-Karte:** „Die meisten bunten Lichtpunkte auf diesem Bild sind Sterne.“ Das ist falsch; die Auflösung sagt, dass es Galaxien sind.
   - **Nutzen:** Kinder lernen, wie riesig der Blick ist. Das räumt die typische Gleichung „Lichtpunkt gleich Stern“ ab.
   - **Beleg:** NASA (Link oben): „Most of the multi-colored points of light seen here are galaxies – not stars.“
   - **Achtung:** „Galaxien“ steckt in der richtigen Antwort der Hauptfrage. Erst mit Profi- oder Experte-Fragen sinnvoll (Paket „Experte ehrlich machen“).
2. **Zahl zum Vergleichen auf der UNO-Karte:** „Vor dem Haus der UNO hängen 195 Flaggen: 193 Mitglieder und 2 Gäste.“ Das ginge als Profi-Frage oder als `more`-Satz.
   - **Nutzen:** Kinder können am Foto weiterdenken (warum mehr Flaggen als Mitglieder).
   - **Beleg:** UN at a glance (https://www.un.org/en/node/44724).

### Für meine Anleitung

1. **Fotos des US-Verteidigungsministeriums (DoD, „DF-ST-…“):** Ein Datum auf den Ersten des Monats ist oft nur ein Platzhalter für den Monat. Den englischen Original-Bildtext im Commons-Upload-Log („Original upload log“, erster Upload-Kommentar) lesen und gegen die Commons-Beschreibung halten; Schwesterbilder desselben Fotografen ansehen. DPLA und getarchive sperren curl und WebFetch. Anlass: Das Mauer-Foto, Z2, galt als „1. Dezember“, der DoD-Text sagt „following … December 22nd“.
2. **Versionsgeschichte auf Commons als Kette lesen:** Ein späterer Neu-Upload des Originals (etwa „new upload … of the original JPEG“) löscht frühere Retuschen. Nur die Bearbeitungen nach dem letzten Original-Upload gehören in `commons_bearbeitung`. Gibt die API 429, liefert WebFetch auf die Dateiseite die Tabelle „File history“. Anlass: First Web Server, Z2; die Bearbeitung von 2006 steckt nicht in der heutigen Datei.

### Sources

- [UN About Us](https://www.un.org/en/about-us)
- [UN at a glance](https://www.un.org/en/node/44724)
- [Bundesregierung: Brandenburger Tor endlich wieder offen](https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832)
- [Commons: BrandenburgerTorDezember1989.jpg](https://commons.wikimedia.org/wiki/File:BrandenburgerTorDezember1989.jpg)
- [Commons: Volkspolizei at the official opening of the Brandenburg Gate](https://commons.wikimedia.org/wiki/File:Volkspolizei_at_the_official_opening_of_the_Brandenburg_Gate.jpg)
- [DPLA: Crowds throng around the Brandenburg Gate …](https://dp.la/item/675b03133f21a83ac143a3f2747c8c90)
- [getarchive: A crowd gathers at the Berlin Wall …](https://nara.getarchive.net/media/a-crowd-gathers-at-the-berlin-wall-near-the-brandenburg-gate-following-the-0db4b8)
- [NASA: Expedition 1 Kicks Off Science](https://www.nasa.gov/missions/station/iss-research/expedition-1-kicks-off-science-aboard-international-space-station/)
- [NASA: Webb Captures Dying Star's Final Performance](https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail)
- [ESA/Webb weic2207b](https://esawebb.org/images/weic2207b/)
- [ESA/Webb weic2207](https://esawebb.org/news/weic2207/)
- [CERN: A short history of the Web](https://home.cern/science/computing/the-birth-of-the-web/short-history-web/)
- [CERN CDS: The first web server](https://cds.cern.ch/images/CERN-CO-0108006-1)
- [Commons: First Web Server.jpg](https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg)
- [Hoernle 1887, archive.org](https://archive.org/details/onbakshalimanusc00hoeruoft)
- [Bodleian/GLAM: Bakhshali manuscript](https://www.glam.ox.ac.uk/node/218481)
- [RMG NAV0241](https://www.rmg.co.uk/collections/objects/rmgc-object-42453)
- [IPN: Westerplatte 1 September 2024](https://eng.ipn.gov.pl/en/news/11454,Celebrations-at-the-Monument-to-the-Defenders-of-the-Coast-at-Westerplatte-1-Sep.html)
- [Polskie Radio: 87th anniversary](https://polskieradio.pl/395/7784/Artykul/3726093,poland-marks-87th-anniversary-of-start-of-world-war-ii)

## Was daraus wurde (Claude, 14.12.2026)

Gezählt über die ganze Datei: Stufen hat Ideen 1 und 2 und „Für meine Anleitung“ 1 und 2, Kinder hat Ideen 3 und 4 und „Für meine Anleitung“ 3 und 4, Fakten hat Ideen 5 und 6 und „Für meine Anleitung“ 5 und 6. Die Befunde zu den Bildtexten entscheidet der Abschnitt „Entscheidung“ (folgt, wenn alle Berichte da sind).

| Vorschlag | Entscheidung |
|---|---|
| Ideen 1 und 3 (Hinweise, die vor alten Fallen warnen oder zu abstrakt sind; Test dafür) | übernommen in `BACKLOG.md` beim Sichten der Hinweis-Köder: „vor Fallen warnen, die es nicht mehr gibt“. Webb und Mauer behebt Z2 selbst |
| Idee 2 (Experte zuerst bei ISS und Flug) | übernommen in `BACKLOG.md`, Paket „Experte ehrlich machen“: „deren Antwort im Titel steht“ |
| Idee 4 (Zeile „Wo?“ der UNO-Karte) | offen: kommt in die Entscheidung Z2; den Sitz in New York belegt die Fakten-Prüfung (un.org, „UN at a glance“) |
| Für meine Anleitung 1 (Hinweise gegen heutige Antworten) | übernommen in `.claude/agents/stufen-pruefer.md`: „gegen die heutigen Antworten der Karte lesen“ |
| Für meine Anleitung 2 (Einleitung über „Rate mal!“) | übernommen in `.claude/agents/stufen-pruefer.md`: „Kartentitel und auch die Einleitung“ |
| Für meine Anleitung 3 (Abkürzungen gegen die Lesereihenfolge) | übernommen in `.claude/agents/kinder-redaktion.md`: „als Spiel oder Marke kennen“ |
| Für meine Anleitung 4 (Zeitspannen in „Was ist neu?“) | übernommen in `.claude/agents/kinder-redaktion.md`: „gegen die Jahre aller gemeinten Karten lesen“ |
| Ideen 5 und 6 (Webb: Lichtpunkte sind meist Galaxien; UNO: 195 Flaggen) | übernommen in `BACKLOG.md` als Kandidaten im Paket „Experte ehrlich machen“: „Lichtpunkten auf diesem Bild“, „195 Flaggen“ |
| Für meine Anleitung 5 (DoD-Datum am Monatsersten) | übernommen in `.claude/agents/fakten-pruefer.md`: „oft nur ein Platzhalter für den Monat“; die Lehre steht auch in `.claude/agents/bild-recherche.md` |
| Für meine Anleitung 6 (Versionsgeschichte als Kette) | übernommen in `.claude/agents/fakten-pruefer.md`: „Versionsgeschichte auf Commons als Kette lesen“; die Lehre steht auch in `.claude/agents/bild-recherche.md` |
